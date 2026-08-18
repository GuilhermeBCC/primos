#!/usr/bin/env python3
"""Auditoria do mapa v12 de cobertura R3 dos 512 masks."""

from __future__ import annotations

from auditoria_agregada_10_50 import ORBITS_10, ORBITS_50
from auditoria_mapa_complemento_512_v11 import (
    BLOCK_20_MASKS,
    BLOCK_40_MASKS,
    BLOCK_51_MASKS,
    BLOCK_12_MASKS,
    BLOCK_11_MASKS,
    BLOCK_22_MASKS,
    BLOCK_30_MASKS,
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


BLOCK_10_MASKS = [mask for orbit, _ in ORBITS_10.values() for mask in orbit]
BLOCK_50_MASKS = [mask for orbit, _ in ORBITS_50.values() for mask in orbit]


def run() -> int:
    print("[AUDITORIA_MAPA_COMPLEMENTO_512_V12]")
    print("hipotese: blocos R3 cobrem 501 masks dos 512, com saldo complementar 11")
    print("arquivo_teorico: teorias/mapa_complemento_512_masks_v12_beta.md")
    print("arquivo_teste: validacoes/auditoria_mapa_complemento_512_v12.py")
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
        + BLOCK_30_MASKS
        + BLOCK_11_MASKS
        + BLOCK_12_MASKS
        + BLOCK_51_MASKS
        + BLOCK_20_MASKS
        + BLOCK_40_MASKS
        + BLOCK_10_MASKS
        + BLOCK_50_MASKS
    )
    unresolved = sorted(set(range(512)) - set(covered))
    overlap_ok = len(covered) == len(set(covered))
    block_10_sig_ok = all(signature(mask) == (1, 0) for mask in BLOCK_10_MASKS)
    block_50_sig_ok = all(signature(mask) == (5, 0) for mask in BLOCK_50_MASKS)
    counts_ok = (
        len(central_masks) == 36
        and len(RISK_MASKS) == 52
        and len(TRIANGLE_MASKS) == 42
        and len(L0_21_31_MASKS) == 105
        and len(L0_41_MASKS) == 45
        and len(BLOCK_32_MASKS) == 60
        and len(BLOCK_22_MASKS) == 45
        and len(BLOCK_30_MASKS) == 20
        and len(BLOCK_11_MASKS) == 18
        and len(BLOCK_12_MASKS) == 18
        and len(BLOCK_51_MASKS) == 18
        and len(BLOCK_20_MASKS) == 15
        and len(BLOCK_40_MASKS) == 15
        and len(BLOCK_10_MASKS) == 6
        and len(BLOCK_50_MASKS) == 6
        and len(covered) == 501
        and len(unresolved) == 11
        and block_10_sig_ok
        and block_50_sig_ok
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
    print(f"bloco_30_masks={len(BLOCK_30_MASKS)}")
    print(f"bloco_11_masks={len(BLOCK_11_MASKS)}")
    print(f"bloco_12_masks={len(BLOCK_12_MASKS)}")
    print(f"bloco_51_masks={len(BLOCK_51_MASKS)}")
    print(f"bloco_20_masks={len(BLOCK_20_MASKS)}")
    print(f"bloco_40_masks={len(BLOCK_40_MASKS)}")
    print(f"bloco_10_masks={len(BLOCK_10_MASKS)}")
    print(f"bloco_50_masks={len(BLOCK_50_MASKS)}")
    print(f"covered_total={len(covered)}")
    print(f"covered_unique={len(set(covered))}")
    print(f"unresolved_total={len(unresolved)}")
    print(f"overlap_ok={overlap_ok}")
    print(f"block_10_sig_ok={block_10_sig_ok}")
    print(f"block_50_sig_ok={block_50_sig_ok}")
    print(f"counts_ok={counts_ok}")
    print()
    print("[saldo_por_assinatura]")
    for sig in sorted(unresolved_by_signature):
        print(f"sig={sig} unresolved={unresolved_by_signature[sig]}")
    print()
    print(f"unresolved_masks={unresolved}")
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
        block_30_expected = 36 * p - 156
        block_11_expected = -12 * p * p + 96 * p - 192
        block_12_expected = 30 * p - 138
        block_51_expected = 12 * p - 108 - 12 * u
        block_20_expected = -9 * p * p + 75 * p - 156
        block_40_expected = -3 * p * p + 39 * p - 126
        block_10_expected = -6 * p * p + 42 * p - 72
        block_50_expected = 6 * p - 42
        covered_formula = 15 * t5 - 42 * p * p + 810 * p - 3474 + 12 * u * p - 222 * u

        central_direct = sum(restricted_sums[m] for m in central_masks)
        risk_direct = sum(restricted_sums[m] for m in RISK_MASKS)
        triangle_direct = sum(restricted_sums[m] for m in TRIANGLE_MASKS)
        l0_21_31_direct = sum(restricted_sums[m] for m in L0_21_31_MASKS)
        l0_41_direct = sum(restricted_sums[m] for m in L0_41_MASKS)
        block_32_direct = sum(restricted_sums[m] for m in BLOCK_32_MASKS)
        block_22_direct = sum(restricted_sums[m] for m in BLOCK_22_MASKS)
        block_30_direct = sum(restricted_sums[m] for m in BLOCK_30_MASKS)
        block_11_direct = sum(restricted_sums[m] for m in BLOCK_11_MASKS)
        block_12_direct = sum(restricted_sums[m] for m in BLOCK_12_MASKS)
        block_51_direct = sum(restricted_sums[m] for m in BLOCK_51_MASKS)
        block_20_direct = sum(restricted_sums[m] for m in BLOCK_20_MASKS)
        block_40_direct = sum(restricted_sums[m] for m in BLOCK_40_MASKS)
        block_10_direct = sum(restricted_sums[m] for m in BLOCK_10_MASKS)
        block_50_direct = sum(restricted_sums[m] for m in BLOCK_50_MASKS)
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
            and block_30_direct == block_30_expected
            and block_11_direct == block_11_expected
            and block_12_direct == block_12_expected
            and block_51_direct == block_51_expected
            and block_20_direct == block_20_expected
            and block_40_direct == block_40_expected
            and block_10_direct == block_10_expected
            and block_50_direct == block_50_expected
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
        print(f"  bloco_30: direto={block_30_direct} esperado={block_30_expected}")
        print(f"  bloco_11: direto={block_11_direct} esperado={block_11_expected}")
        print(f"  bloco_12: direto={block_12_direct} esperado={block_12_expected}")
        print(f"  bloco_51: direto={block_51_direct} esperado={block_51_expected}")
        print(f"  bloco_20: direto={block_20_direct} esperado={block_20_expected}")
        print(f"  bloco_40: direto={block_40_direct} esperado={block_40_expected}")
        print(f"  bloco_10: direto={block_10_direct} esperado={block_10_expected}")
        print(f"  bloco_50: direto={block_50_direct} esperado={block_50_expected}")
        print(f"  coberto_501: direto={covered_direct} esperado={covered_formula}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: mapa v12 atualiza cobertura R3 para 501 masks; 11 permanecem pendentes")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
