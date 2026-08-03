#!/usr/bin/env python3
"""Audita as orbitas quarticas pequenas e consolida o bloco B4 total."""

from __future__ import annotations

from itertools import combinations

from auditoria_classificacao_quadratica_c4_gamma import FACTORS
from auditoria_classificacao_quartica_c4_gamma import (
    Quartic,
    canonical_quartic,
    format_quartic,
    quartic_key,
    quartic_sums_many,
)
from auditoria_formulas_quarticas_tamanho48_c4_gamma import TARGET_FORMULAS as TARGET_48
from auditoria_formulas_quarticas_tamanho24_c4_gamma import TARGET_FORMULAS as TARGET_24
from auditoria_formulas_quarticas_tamanho12_c4_gamma import TARGET_12, subtotal_48_24_12
from auditoria_subtotal_quartico_48_24_c4_gamma import formula_value


TARGET_SMALL = {
    "A10*A11*A20*A21": ("-(p-3)(p-4)(p-5)", lambda p: -(p - 3) * (p - 4) * (p - 5)),
    "A10*A20*A30*A40": ("3(p-3)(p-5)", lambda p: 3 * (p - 3) * (p - 5)),
    "A10*A20*A30*A41": ("-6(p-5)", lambda p: -6 * (p - 5)),
    "A10*A20*A31*A41": ("(p-5)(p-7)", lambda p: (p - 5) * (p - 7)),
    "A10*E12*E13*E14": ("3(p-3)(p-5)", lambda p: 3 * (p - 3) * (p - 5)),
    "A10*E23*E24*E34": ("-6(p-5)", lambda p: -6 * (p - 5)),
    "E12*E13*E24*E34": ("-(p-3)(p-4)(p-5)", lambda p: -(p - 3) * (p - 4) * (p - 5)),
}


def all_quartics() -> list[Quartic]:
    return [quartic_key(q) for q in combinations(FACTORS, 4)]


def subtotal_small(p: int) -> int:
    return -3 * (p - 5) * (3 * p * p - 33 * p + 112)


def b4_total(p: int) -> int:
    return -33 * (p - 5) * (p * p - 43 * p + 224)


def main() -> int:
    quartics = all_quartics()
    classes: dict[Quartic, list[Quartic]] = {}
    for q in quartics:
        rep = canonical_quartic(q)
        classes.setdefault(rep, []).append(q)

    reps_by_name = {format_quartic(rep): rep for rep in classes}
    targets_all = {**TARGET_48, **TARGET_24, **TARGET_12, **TARGET_SMALL}
    target_reps_small = [reps_by_name[name] for name in sorted(TARGET_SMALL)]
    target_members_small = sorted({member for rep in target_reps_small for member in classes[rep]})
    target_reps_all = [reps_by_name[name] for name in sorted(targets_all)]
    target_members_all = sorted({member for rep in target_reps_all for member in classes[rep]})

    orbit_primes = [5, 13, 17]
    formula_primes = [5, 13, 17, 29, 37, 41]
    orbit_sums = {p: quartic_sums_many(target_members_small, p) for p in orbit_primes}
    rep_sums_small = {p: quartic_sums_many(target_reps_small, p) for p in formula_primes}
    rep_sums_all = {p: quartic_sums_many(target_reps_all, p) for p in formula_primes}

    coverage_ok = len(target_reps_all) == 40 and len(target_members_all) == 1001
    size_ok = True
    value_ok = True
    formula_ok = True
    subtotal_ok = True

    print("[VALIDACAO]")
    print("hipotese: as 7 orbitas quarticas pequenas fecham o bloco quartico total como polinomio")
    print("arquivo_teorico: teorias/bloco_quartico_total_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_bloco_quartico_total_c4_gamma.py")
    print("entrada: classificacao S1-255 e formulas S1-256..S1-259")
    print("criterio_sucesso: 40 orbitas, 1001 termos, formulas pequenas e B4 total em 6 primos")
    print("nivel_rigor: R2 computacional/local")
    print()

    print(f"orbitas_pequenas={len(target_reps_small)}")
    print(f"membros_pequenos={len(target_members_small)}")
    print(f"orbitas_total={len(target_reps_all)}")
    print(f"membros_total={len(target_members_all)}")
    print(f"coverage_ok={coverage_ok}")
    print()

    for name in sorted(TARGET_SMALL):
        rep = reps_by_name[name]
        members = classes[rep]
        formula_label, formula = TARGET_SMALL[name]
        size_ok = size_ok and len(members) in {2, 3, 6, 8}
        print(f"[{name}] tamanho={len(members)} formula={formula_label}")
        for p in orbit_primes:
            values = sorted({orbit_sums[p][member] for member in members})
            expected = formula(p)
            ok = values == [expected]
            value_ok = value_ok and len(values) == 1
            formula_ok = formula_ok and ok
            print(f"  [orbita] p={p:2d} valores={values} esperado={expected} ok={ok}")
        for p in formula_primes:
            value = rep_sums_small[p][rep]
            expected = formula(p)
            ok = value == expected
            formula_ok = formula_ok and ok
            print(f"  [rep]    p={p:2d} valor={value} esperado={expected} ok={ok}")
        print()

    for p in formula_primes:
        direct_small = 0
        direct_total = 0
        for name in sorted(TARGET_SMALL):
            rep = reps_by_name[name]
            direct_small += len(classes[rep]) * rep_sums_small[p][rep]
        for name in sorted(targets_all):
            rep = reps_by_name[name]
            direct_total += len(classes[rep]) * rep_sums_all[p][rep]
            formula_ok = formula_ok and rep_sums_all[p][rep] == formula_value(targets_all[name], p)
        expected_small = subtotal_small(p)
        expected_total = b4_total(p)
        ok = direct_small == expected_small and direct_total == expected_total
        subtotal_ok = subtotal_ok and ok
        print(
            f"[SUBTOTAL] p={p:2d} Ssmall={direct_small}/{expected_small} "
            f"B4={direct_total}/{expected_total} ok={ok}"
        )

    all_ok = coverage_ok and size_ok and value_ok and formula_ok and subtotal_ok
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"size_ok={size_ok}")
    print(f"value_ok={value_ok}")
    print(f"formula_ok={formula_ok}")
    print(f"subtotal_ok={subtotal_ok}")
    print("subtotal_pequenas: -3*(p-5)*(3*p^2 - 33*p + 112)")
    print("B4_total: -33*(p-5)*(p^2 - 43*p + 224)")
    print("cobertura: 1001/1001 termos quarticos")
    print("limite_da_validacao: nao compara ainda P4 com R_ge4, nao valida X_k nem W_3")
    print("proximo_passo: comparar prefixo P4=C0+L+B2+B3+B4 contra M4 bruto")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
