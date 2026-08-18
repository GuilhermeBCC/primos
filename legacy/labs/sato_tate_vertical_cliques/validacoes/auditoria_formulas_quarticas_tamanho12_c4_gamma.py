#!/usr/bin/env python3
"""Audita formulas para as orbitas quarticas de tamanho 12 e subtotal parcial."""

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
from auditoria_subtotal_quartico_48_24_c4_gamma import formula_value, subtotal_48_24


TARGET_12 = {
    "A10*A11*E12*E13": ("3(p-3)(p-5)", lambda p: 3 * (p - 3) * (p - 5)),
    "A10*A11*E12*E34": ("-6(p-5)", lambda p: -6 * (p - 5)),
    "A10*A11*E23*E24": ("(p-5)(p-7)", lambda p: (p - 5) * (p - 7)),
    "A10*A20*E12*E34": ("-6(p-5)", lambda p: -6 * (p - 5)),
    "A10*A21*E12*E34": ("-6(p-5)", lambda p: -6 * (p - 5)),
    "E12*E13*E14*E23": ("2(p-4)(p-5)", lambda p: 2 * (p - 4) * (p - 5)),
}


def all_quartics() -> list[Quartic]:
    return [quartic_key(q) for q in combinations(FACTORS, 4)]


def subtotal_12(p: int) -> int:
    return 72 * (p - 7) * (p - 5)


def subtotal_48_24_12(p: int) -> int:
    return subtotal_48_24(p) + subtotal_12(p)


def main() -> int:
    quartics = all_quartics()
    classes: dict[Quartic, list[Quartic]] = {}
    for q in quartics:
        rep = canonical_quartic(q)
        classes.setdefault(rep, []).append(q)

    reps_by_name = {format_quartic(rep): rep for rep in classes}
    targets_closed = {**TARGET_48, **TARGET_24, **TARGET_12}
    target_reps_12 = [reps_by_name[name] for name in sorted(TARGET_12)]
    target_members_12 = sorted({member for rep in target_reps_12 for member in classes[rep]})
    target_reps_closed = [reps_by_name[name] for name in sorted(targets_closed)]
    target_members_closed = sorted({member for rep in target_reps_closed for member in classes[rep]})

    orbit_primes = [5, 13, 17]
    formula_primes = [5, 13, 17, 29, 37, 41, 53]
    orbit_sums = {p: quartic_sums_many(target_members_12, p) for p in orbit_primes}
    rep_sums_12 = {p: quartic_sums_many(target_reps_12, p) for p in formula_primes}
    rep_sums_closed = {p: quartic_sums_many(target_reps_closed, p) for p in formula_primes}

    size_ok = True
    value_ok = True
    formula_ok = True
    subtotal_ok = True
    coverage_ok = len(target_reps_closed) == 33 and len(target_members_closed) == 960

    print("[VALIDACAO]")
    print("hipotese: as 6 orbitas quarticas de tamanho 12 colapsam em formulas de borda")
    print("arquivo_teorico: teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py")
    print("entrada: representantes de tamanho 12 da classificacao quartica S1-255")
    print("criterio_sucesso: 6 orbitas tamanho 12, constancia em p=5,13,17, formulas e subtotal em 7 primos")
    print("nivel_rigor: R2 computacional/local")
    print()

    print(f"orbitas_tamanho12={len(target_reps_12)}")
    print(f"membros_tamanho12={len(target_members_12)}")
    print(f"orbitas_cobertas_48_24_12={len(target_reps_closed)}")
    print(f"membros_cobertos_48_24_12={len(target_members_closed)}")
    print(f"coverage_ok={coverage_ok}")
    print()

    for name in sorted(TARGET_12):
        rep = reps_by_name[name]
        members = classes[rep]
        formula_label, formula = TARGET_12[name]
        size_ok = size_ok and len(members) == 12
        print(f"[{name}] tamanho={len(members)} formula={formula_label}")
        for p in orbit_primes:
            values = sorted({orbit_sums[p][member] for member in members})
            expected = formula(p)
            ok = values == [expected]
            value_ok = value_ok and len(values) == 1
            formula_ok = formula_ok and ok
            print(f"  [orbita] p={p:2d} valores={values} esperado={expected} ok={ok}")
        for p in formula_primes:
            value = rep_sums_12[p][rep]
            expected = formula(p)
            ok = value == expected
            formula_ok = formula_ok and ok
            print(f"  [rep]    p={p:2d} valor={value} esperado={expected} ok={ok}")
        print()

    for p in formula_primes:
        direct_12 = 0
        direct_closed = 0
        for name in sorted(TARGET_12):
            rep = reps_by_name[name]
            direct_12 += len(classes[rep]) * rep_sums_12[p][rep]
        for name in sorted(targets_closed):
            rep = reps_by_name[name]
            direct_closed += len(classes[rep]) * rep_sums_closed[p][rep]
        expected_12 = subtotal_12(p)
        expected_closed = subtotal_48_24_12(p)
        ok = direct_12 == expected_12 and direct_closed == expected_closed
        subtotal_ok = subtotal_ok and ok
        print(
            f"[SUBTOTAL] p={p:2d} S12={direct_12}/{expected_12} "
            f"S48_24_12={direct_closed}/{expected_closed} ok={ok}"
        )

    all_ok = coverage_ok and size_ok and value_ok and formula_ok and subtotal_ok
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"size_ok={size_ok}")
    print(f"value_ok={value_ok}")
    print(f"formula_ok={formula_ok}")
    print(f"subtotal_ok={subtotal_ok}")
    print("subtotal_tamanho12: 72*(p-7)*(p-5)")
    print("subtotal_48_24_12: -24*(p-49)*(p-6)*(p-5)")
    print("cobertura: 960/1001 termos quarticos")
    print("limite_da_validacao: nao fecha as 7 orbitas quarticas restantes, nao valida X_k nem W_3")
    print("proximo_passo: derivar orbitas quarticas pequenas de tamanhos 8,6,3,2")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
