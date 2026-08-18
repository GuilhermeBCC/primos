#!/usr/bin/env python3
"""Refino R1 do saldo v9 na assinatura (5,1)."""

from __future__ import annotations

from refino_assinatura_32 import (
    FEATURES,
    PRIMES,
    compact_formula,
    feature_row,
    fit_exact,
    formula_class,
    hadamard,
    mask_name,
    orbit,
    chi_table,
    sign_pattern_counts,
    signature,
)


TARGET_SIGNATURE = (5, 1)
REFERENCE_SIGNATURE = (1, 2)


def normalize_orbits(target_masks: list[int]) -> list[list[int]]:
    seen: set[int] = set()
    orbits: list[list[int]] = []
    for mask in target_masks:
        if mask in seen:
            continue
        orb = [m for m in orbit(mask) if signature(m) == signature(mask)]
        seen.update(orb)
        orbits.append(orb)
    return orbits


def complement_orbit(orb: list[int]) -> list[int]:
    return sorted((511 ^ mask) for mask in orb)


def run() -> int:
    print("[REFINO_ASSINATURA_51]")
    print("hipotese: saldo v9 na assinatura (5,1) refina por orbitas S3 e testa complemento/translacao contra (1,2)")
    print("arquivo_teorico: teorias/refino_assinatura_51_v1_beta.md")
    print("arquivo_teste: validacoes/refino_assinatura_51.py")
    print(f"entrada: p em {PRIMES}; assinatura alvo {TARGET_SIGNATURE}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
    print()

    target_masks = sorted(m for m in range(512) if signature(m) == TARGET_SIGNATURE)
    reference_masks = sorted(m for m in range(512) if signature(m) == REFERENCE_SIGNATURE)
    orbits = normalize_orbits(target_masks)
    reference_orbits = normalize_orbits(reference_masks)
    target_orbit_sets = {tuple(orb) for orb in orbits}
    complemented_reference = [complement_orbit(orb) for orb in reference_orbits]
    complement_matches = [tuple(orb) in target_orbit_sets for orb in complemented_reference]

    rows: list[list[int]] = []
    values_by_orbit = [[] for _ in orbits]
    aggregate_values: list[int] = []

    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        sums = hadamard(sign_pattern_counts(p, chi))
        for i, orb in enumerate(orbits):
            values_by_orbit[i].append(sum(sums[m] for m in orb))
        aggregate_values.append(sum(sums[m] for m in target_masks))

    failed = []
    t5_orbits = []
    u_orbits = []
    classes: dict[str, int] = {}

    print("[comparacao_com_12]")
    print(f"orbitas_12={len(reference_orbits)}")
    print(f"orbitas_51={len(orbits)}")
    for i, (ref, comp, matched) in enumerate(zip(reference_orbits, complemented_reference, complement_matches), start=1):
        print(f"ref12_O{i:02d}={ref} complemento={comp} match_51={matched}")
    print()

    print("[orbitas]")
    for i, orb in enumerate(orbits, start=1):
        coeffs = fit_exact(rows, values_by_orbit[i - 1])
        cls = formula_class(coeffs)
        classes[cls] = classes.get(cls, 0) + 1
        if coeffs is None:
            failed.append(i)
        if coeffs is not None and coeffs[-1] != 0:
            t5_orbits.append(i)
        if coeffs is not None and (coeffs[4] != 0 or coeffs[5] != 0):
            u_orbits.append(i)
        print(f"[orbita_{i:02d}] assinatura={TARGET_SIGNATURE} tamanho={len(orb)} rep={orb[0]} nome={mask_name(orb[0])}")
        print(f"  masks={orb}")
        print(f"  classe={cls}")
        print(f"  formula={compact_formula(coeffs)}")

    aggregate_coeffs = fit_exact(rows, aggregate_values)
    covered_by_orbits = sum(len(orb) for orb in orbits)

    print()
    print("[agregado_assinatura_51]")
    print(f"masks={len(target_masks)} formula={compact_formula(aggregate_coeffs)} classe={formula_class(aggregate_coeffs)}")

    print()
    print("[controles]")
    print(f"masks_total={len(target_masks)}")
    print(f"masks_cobertos_por_orbitas={covered_by_orbits}")
    print(f"orbitas={len(orbits)}")
    print(f"classes={classes}")
    print(f"ajustes_falhos={failed}")
    print(f"orbitas_com_u={u_orbits}")
    print(f"orbitas_com_T5={t5_orbits}")
    print(f"complementos_12_em_51={complement_matches}")

    ok = (
        len(target_masks) == 18
        and covered_by_orbits == 18
        and not failed
        and not t5_orbits
    )
    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao_R1: assinatura (5,1) refinada por orbitas; formulas ainda exigem prova dedicada")
    print("limite: ajuste finito em 11 primos; nao e demonstracao formal")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
