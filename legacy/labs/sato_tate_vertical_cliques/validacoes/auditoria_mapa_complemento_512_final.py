#!/usr/bin/env python3
"""Auditoria final dos 512 masks da expansao."""

from __future__ import annotations

from auditoria_agregada_saldo_v12 import SALDO_V12_MASKS, formula_saldo_v12
from auditoria_mapa_complemento_512_v12 import (
    BLOCK_10_MASKS,
    BLOCK_20_MASKS,
    BLOCK_40_MASKS,
    BLOCK_50_MASKS,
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
    t5_value,
    u_for_prime,
)


def formula_v12(p: int, u: int, t5: int) -> int:
    return 15 * t5 - 42 * p * p + 810 * p - 3474 + 12 * u * p - 222 * u


def formula_total(p: int, u: int, t5: int) -> int:
    return p**3 - 54 * p * p + 866 * p - 3579 + 12 * u * p - 228 * u + 15 * t5


def run() -> int:
    print("[AUDITORIA_MAPA_COMPLEMENTO_512_FINAL]")
    print("hipotese: mapa v12 + saldo v12 cobrem os 512 masks e recuperam a formula total")
    print("arquivo_teorico: teorias/mapa_complemento_512_masks_final_v1.md")
    print("arquivo_teste: validacoes/auditoria_mapa_complemento_512_final.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 de contabilidade global, herdando blocos locais R3")
    print()

    central_masks = T5_MASKS + CORRECTIVE_MASKS
    covered_v12 = (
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
    all_masks = covered_v12 + SALDO_V12_MASKS
    unresolved = sorted(set(range(512)) - set(all_masks))
    partition_ok = len(all_masks) == len(set(all_masks)) == 512 and not unresolved

    print("[cobertura]")
    print(f"covered_v12={len(covered_v12)}")
    print(f"saldo_v12={len(SALDO_V12_MASKS)}")
    print(f"total_masks={len(all_masks)}")
    print(f"total_unique={len(set(all_masks))}")
    print(f"unresolved_total={len(unresolved)}")
    print(f"partition_ok={partition_ok}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        sums = hadamard(restricted_pattern_counts(p, chi))
        v12_direct = sum(sums[m] for m in covered_v12)
        saldo_direct = sum(sums[m] for m in SALDO_V12_MASKS)
        total_direct = sum(sums)
        all_masks_direct = sum(sums[m] for m in all_masks)
        expected_v12 = formula_v12(p, u, t5)
        expected_saldo = formula_saldo_v12(p, u)
        expected_total = formula_total(p, u, t5)
        ok = (
            partition_ok
            and v12_direct == expected_v12
            and saldo_direct == expected_saldo
            and all_masks_direct == expected_total
            and total_direct == expected_total
            and v12_direct + saldo_direct == expected_total
        )
        print(f"p={p} u={u} T5={t5} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  v12={v12_direct} esperado_v12={expected_v12}")
        print(f"  saldo={saldo_direct} esperado_saldo={expected_saldo}")
        print(f"  total_por_particao={all_masks_direct} total_hadamard={total_direct} esperado_total={expected_total}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: cobertura completa dos 512 masks auditada")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
