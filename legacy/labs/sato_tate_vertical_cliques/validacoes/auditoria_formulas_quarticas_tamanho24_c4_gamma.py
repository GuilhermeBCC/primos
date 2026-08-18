#!/usr/bin/env python3
"""Audita formulas candidatas para as orbitas quarticas de tamanho 24."""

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


F_A = "(p-5)(p-7)"
F_B = "2(p-4)(p-5)"
F_C = "-6(p-5)"
F_D = "-(p-3)(p-4)(p-5)"


TARGET_FORMULAS = {
    "A10*A11*A20*A30": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*A11*A20*A31": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*A11*A20*E12": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*A11*A20*E34": (F_C, lambda p: -6 * (p - 5)),
    "A10*A11*E12*E23": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*A20*A30*E12": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*A20*A30*E14": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*A20*A31*E12": (F_C, lambda p: -6 * (p - 5)),
    "A10*A20*A31*E34": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*A20*E13*E14": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*A20*E13*E23": (F_D, lambda p: -(p - 3) * (p - 4) * (p - 5)),
    "A10*A20*E13*E24": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*A21*E13*E14": (F_C, lambda p: -6 * (p - 5)),
    "A10*A21*E13*E23": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*A21*E13*E24": (F_A, lambda p: (p - 5) * (p - 7)),
    "A10*E12*E13*E23": (F_B, lambda p: 2 * (p - 4) * (p - 5)),
    "A10*E12*E23*E24": (F_A, lambda p: (p - 5) * (p - 7)),
}


def all_quartics() -> list[Quartic]:
    return [quartic_key(q) for q in combinations(FACTORS, 4)]


def subtotal_formula(p: int) -> int:
    return 24 * (
        7 * (p - 5) * (p - 7)
        + 6 * 2 * (p - 4) * (p - 5)
        + 3 * (-6 * (p - 5))
        - (p - 3) * (p - 4) * (p - 5)
    )


def main() -> int:
    quartics = all_quartics()
    classes: dict[Quartic, list[Quartic]] = {}
    for q in quartics:
        rep = canonical_quartic(q)
        classes.setdefault(rep, []).append(q)

    reps_by_name = {format_quartic(rep): rep for rep in classes}
    missing = sorted(set(TARGET_FORMULAS) - set(reps_by_name))
    target_reps = [reps_by_name[name] for name in sorted(TARGET_FORMULAS)]
    target_members = sorted({member for rep in target_reps for member in classes[rep]})

    orbit_primes = [5, 13, 17]
    formula_primes = [5, 13, 17, 29, 37, 41, 53]
    orbit_sums_by_prime = {p: quartic_sums_many(target_members, p) for p in orbit_primes}
    rep_sums_by_prime = {p: quartic_sums_many(target_reps, p) for p in formula_primes}

    size_ok = True
    value_ok = True
    formula_ok = True
    subtotal_ok = True
    family_counts: dict[str, int] = {}

    print("[VALIDACAO]")
    print("hipotese: as 17 orbitas quarticas de tamanho 24 colapsam em quatro formulas de borda")
    print("arquivo_teorico: teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py")
    print("entrada: representantes de tamanho 24 da classificacao quartica S1-255")
    print("criterio_sucesso: 17 orbitas tamanho 24, constancia orbital em p=5,13,17 e formula correta em 7 primos")
    print("nivel_rigor: R2 computacional/local")
    print()

    print(f"missing_reps={missing}")
    print(f"orbitas_testadas={len(target_reps)}")
    print(f"membros_testados={len(target_members)}")
    print()

    for name in sorted(TARGET_FORMULAS):
        rep = reps_by_name[name]
        members = classes[rep]
        formula_label, formula = TARGET_FORMULAS[name]
        family_counts[formula_label] = family_counts.get(formula_label, 0) + 1
        size_ok = size_ok and len(members) == 24
        print(f"[{name}] tamanho={len(members)} formula={formula_label}")
        for p in orbit_primes:
            values = sorted({orbit_sums_by_prime[p][member] for member in members})
            expected = formula(p)
            ok = values == [expected]
            value_ok = value_ok and len(values) == 1
            formula_ok = formula_ok and ok
            print(f"  [orbita] p={p:2d} valores={values} esperado={expected} ok={ok}")
        for p in formula_primes:
            value = rep_sums_by_prime[p][rep]
            expected = formula(p)
            ok = value == expected
            formula_ok = formula_ok and ok
            print(f"  [rep]    p={p:2d} valor={value} esperado={expected} ok={ok}")
        print()

    for p in formula_primes:
        direct_subtotal = 0
        for name in sorted(TARGET_FORMULAS):
            rep = reps_by_name[name]
            direct_subtotal += len(classes[rep]) * rep_sums_by_prime[p][rep]
        expected_subtotal = subtotal_formula(p)
        ok = direct_subtotal == expected_subtotal
        subtotal_ok = subtotal_ok and ok
        print(f"[SUBTOTAL] p={p:2d} direto={direct_subtotal} esperado={expected_subtotal} ok={ok}")

    all_ok = not missing and size_ok and value_ok and formula_ok and subtotal_ok
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"size_ok={size_ok}")
    print(f"value_ok={value_ok}")
    print(f"formula_ok={formula_ok}")
    print(f"subtotal_ok={subtotal_ok}")
    print(f"family_counts={dict(sorted(family_counts.items()))}")
    print("subtotal_tamanho24: -24*(p-5)*(p^2 - 26*p + 127)")
    print("limite_da_validacao: nao fecha as demais 13 orbitas quarticas, nao valida X_k nem W_3")
    print("proximo_passo: consolidar subtotal 48+24 ou derivar orbitas quarticas de tamanho 12")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
