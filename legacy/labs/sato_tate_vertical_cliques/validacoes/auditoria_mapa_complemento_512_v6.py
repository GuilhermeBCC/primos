#!/usr/bin/env python3
"""Auditoria do mapa v6 de cobertura R3 dos 512 masks."""

from __future__ import annotations

from auditoria_agregada_22 import ORBITS as ORBITS_22
from auditoria_mapa_complemento_512_v5 import (
    BLOCK_32_MASKS,
    CORRECTIVE_MASKS,
    L0_21_31_MASKS,
    L0_41_MASKS,
    PRIMES,
    RISK_MASKS,
    T5_MASKS,
    TRIANGLE_MASKS,
    chi_table,
    hadamard,
    restricted_pattern_counts,
    signature,
    t5_value,
    u_for_prime,
)


BLOCK_22_MASKS = [mask for orbit, _ in ORBITS_22.values() for mask in orbit]


def run() -> int:
    print("[AUDITORIA_MAPA_COMPLEMENTO_512_V6]")
    print("hipotese: blocos R3 cobrem 385 masks dos 512, com saldo complementar 127")
    print("arquivo_teorico: teorias/mapa_complemento_512_masks_v6_beta.md")
    print("arquivo_teste: validacoes/auditoria_mapa_complemento_512_v6.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R2/R3 de contabilidade; formulas dos blocos herdadas de provas R3")
    print()

    central_masks = T5_MASKS + CORRECTIVE_MASKS
    covered = (
        central_masks
        + RISK_MASKS
        + TRIANGLE_MASKS
        + L0_21_31_MASKS
        + L0_41_MASKS
        + BLOCK_32_MASKS
        + BLOCK_22_MASKS
    )
    unresolved = sorted(set(range(512)) - set(covered))
    overlap_ok = len(covered) == len(set(covered))
    block_22_sig_ok = all(signature(mask) == (2, 2) for mask in BLOCK_22_MASKS)
    counts_ok = (
        len(central_masks) == 36
        and len(RISK_MASKS) == 52
        and len(TRIANGLE_MASKS) == 42
        and len(L0_21_31_MASKS) == 105
        and len(L0_41_MASKS) == 45
        and len(BLOCK_32_MASKS) == 60
        and len(BLOCK_22_MASKS) == 45
        and len(covered) == 385
        and len(unresolved) == 127
        and block_22_sig_ok
    )

    unresolved_by_signature: dict[tuple[int, int], int] = {}
    for mask in unresolved:
        unresolved_by_signature[signature(mask)] = unresolved_by_signature.get(signature(mask), 0) + 1

    print("[cobertura]")
    print(f"central_masks={len(central_masks)}")
    print(f"risco_masks={len(RISK_MASKS)}")
    print(f"triangulo_bordas_masks={len(TRIANGLE_MASKS)}")
    print(f"l0_21_31_masks={len(L0_21_31_MASKS)}")
    print(f"l0_41_masks={len(L0_41_MASKS)}")
    print(f"bloco_32_masks={len(BLOCK_32_MASKS)}")
    print(f"bloco_22_masks={len(BLOCK_22_MASKS)}")
    print(f"covered_total={len(covered)}")
    print(f"covered_unique={len(set(covered))}")
    print(f"unresolved_total={len(unresolved)}")
    print(f"overlap_ok={overlap_ok}")
    print(f"block_22_sig_ok={block_22_sig_ok}")
    print(f"counts_ok={counts_ok}")
    print()
    print("[saldo_por_assinatura]")
    for sig in sorted(unresolved_by_signature):
        print(f"sig={sig} unresolved={unresolved_by_signature[sig]}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))

        central_expected = 15 * t5 - 42 * u - 84
        risk_expected = 45 * p - 315 + 2 * u * p - 44 * u
        triangle_expected = 36 * p - 252 + 4 * u * (p - 10)
        l0_21_31_expected = -6 * p * p + 198 * p - 822
        l0_41_expected = 6 * u * p + 30 * p - 60 * u - 246
        block_32_expected = 60 * p - 396 - 24 * u
        block_22_expected = -6 * p * p + 105 * p - 369
        covered_formula = 15 * t5 - 12 * p * p + 474 * p - 2484 + 12 * u * p - 210 * u

        central_direct = sum(restricted_sums[m] for m in central_masks)
        risk_direct = sum(restricted_sums[m] for m in RISK_MASKS)
        triangle_direct = sum(restricted_sums[m] for m in TRIANGLE_MASKS)
        l0_21_31_direct = sum(restricted_sums[m] for m in L0_21_31_MASKS)
        l0_41_direct = sum(restricted_sums[m] for m in L0_41_MASKS)
        block_32_direct = sum(restricted_sums[m] for m in BLOCK_32_MASKS)
        block_22_direct = sum(restricted_sums[m] for m in BLOCK_22_MASKS)
        covered_direct = sum(restricted_sums[m] for m in covered)

        ok = (
            overlap_ok
            and counts_ok
            and central_direct == central_expected
            and risk_direct == risk_expected
            and triangle_direct == triangle_expected
            and l0_21_31_direct == l0_21_31_expected
            and l0_41_direct == l0_41_expected
            and block_32_direct == block_32_expected
            and block_22_direct == block_22_expected
            and covered_direct == covered_formula
        )
        print(f"p={p} u={u} T5={t5} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  central: direto={central_direct} esperado={central_expected}")
        print(f"  risco_52: direto={risk_direct} esperado={risk_expected}")
        print(f"  triangulo_42: direto={triangle_direct} esperado={triangle_expected}")
        print(f"  l0_21_31: direto={l0_21_31_direct} esperado={l0_21_31_expected}")
        print(f"  l0_41: direto={l0_41_direct} esperado={l0_41_expected}")
        print(f"  bloco_32: direto={block_32_direct} esperado={block_32_expected}")
        print(f"  bloco_22: direto={block_22_direct} esperado={block_22_expected}")
        print(f"  coberto_385: direto={covered_direct} esperado={covered_formula}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: mapa v6 atualiza cobertura R3 para 385 masks; 127 permanecem pendentes")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
