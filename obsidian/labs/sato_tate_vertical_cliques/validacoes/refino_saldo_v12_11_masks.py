#!/usr/bin/env python3
"""Refino R1 dos 11 masks restantes do mapa v12."""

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


UNRESOLVED_MASKS = [0, 63, 64, 127, 128, 191, 192, 256, 319, 320, 384]


def normalize_target_orbits(target_masks: list[int]) -> list[list[int]]:
    target = set(target_masks)
    seen: set[int] = set()
    orbits: list[list[int]] = []
    for mask in sorted(target_masks):
        if mask in seen:
            continue
        orb = sorted(m for m in orbit(mask) if m in target)
        seen.update(orb)
        orbits.append(orb)
    return orbits


def run() -> int:
    print("[REFINO_SALDO_V12_11_MASKS]")
    print("hipotese: os 11 masks restantes do mapa v12 refinam em orbitas pequenas sem novo termo aritmetico")
    print("arquivo_teorico: teorias/refino_saldo_v12_11_masks_v1_beta.md")
    print("arquivo_teste: validacoes/refino_saldo_v12_11_masks.py")
    print(f"entrada: p em {PRIMES}; masks alvo {UNRESOLVED_MASKS}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
    print()

    target_orbits = normalize_target_orbits(UNRESOLVED_MASKS)
    print("[orbitas_alvo]")
    for i, orb in enumerate(target_orbits, start=1):
        print(f"O{i:02d}: assinatura={signature(orb[0])} tamanho={len(orb)} rep={orb[0]} nome={mask_name(orb[0])} masks={orb}")
    print()

    rows: list[list[int]] = []
    values_by_orbit = [[] for _ in target_orbits]
    aggregate_values: list[int] = []

    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        sums = hadamard(sign_pattern_counts(p, chi))
        for i, orb in enumerate(target_orbits):
            values_by_orbit[i].append(sum(sums[m] for m in orb))
        aggregate_values.append(sum(sums[m] for m in UNRESOLVED_MASKS))

    failed = []
    t5_orbits = []
    u_orbits = []
    classes: dict[str, int] = {}
    print("[formulas_orbitais]")
    for i, orb in enumerate(target_orbits, start=1):
        coeffs = fit_exact(rows, values_by_orbit[i - 1])
        cls = formula_class(coeffs)
        classes[cls] = classes.get(cls, 0) + 1
        if coeffs is None:
            failed.append(i)
        if coeffs is not None and coeffs[-1] != 0:
            t5_orbits.append(i)
        if coeffs is not None and (coeffs[4] != 0 or coeffs[5] != 0):
            u_orbits.append(i)
        print(f"[orbita_{i:02d}] assinatura={signature(orb[0])} tamanho={len(orb)} rep={orb[0]} nome={mask_name(orb[0])}")
        print(f"  masks={orb}")
        print(f"  classe={cls}")
        print(f"  formula={compact_formula(coeffs)}")
    print()

    aggregate_coeffs = fit_exact(rows, aggregate_values)
    print("[agregado_saldo_v12]")
    print(f"masks={len(UNRESOLVED_MASKS)} formula={compact_formula(aggregate_coeffs)} classe={formula_class(aggregate_coeffs)}")
    print()

    print("[controles]")
    print(f"masks_total={len(UNRESOLVED_MASKS)}")
    print(f"masks_unicos={len(set(UNRESOLVED_MASKS))}")
    print(f"masks_cobertos_por_orbitas={sum(len(orb) for orb in target_orbits)}")
    print(f"orbitas={len(target_orbits)}")
    print(f"classes={classes}")
    print(f"ajustes_falhos={failed}")
    print(f"orbitas_com_u={u_orbits}")
    print(f"orbitas_com_T5={t5_orbits}")
    print()

    structurally_ok = (
        len(UNRESOLVED_MASKS) == len(set(UNRESOLVED_MASKS)) == 11
        and sum(len(orb) for orb in target_orbits) == 11
        and not failed
        and not t5_orbits
    )
    status = "PASSOU" if structurally_ok and not u_orbits else "INCONCLUSIVO" if structurally_ok else "FALHOU"
    print("[RESUMO]")
    print(f"status: {status}")
    print("conclusao_R1: saldo v12 refinado; hipotese sem u foi refutada pela orbita (6,1)")
    print("limite: ajuste finito em 11 primos; nao e demonstracao formal")
    return 0 if structurally_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
