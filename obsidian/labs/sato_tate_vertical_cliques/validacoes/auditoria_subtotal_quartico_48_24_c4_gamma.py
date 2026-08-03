#!/usr/bin/env python3
"""Audita o subtotal quartico das orbitas de tamanho 48 e 24."""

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


def all_quartics() -> list[Quartic]:
    return [quartic_key(q) for q in combinations(FACTORS, 4)]


def subtotal_48(p: int) -> int:
    return 48 * (p - 5) * (13 * p - 73)


def subtotal_24(p: int) -> int:
    return -24 * (p - 5) * (p * p - 26 * p + 127)


def subtotal_48_24(p: int) -> int:
    return subtotal_48(p) + subtotal_24(p)


def formula_value(entry, p: int) -> int:
    if isinstance(entry, tuple):
        return entry[1](p)
    return entry(p)


def main() -> int:
    quartics = all_quartics()
    classes: dict[Quartic, list[Quartic]] = {}
    for q in quartics:
        rep = canonical_quartic(q)
        classes.setdefault(rep, []).append(q)

    reps_by_name = {format_quartic(rep): rep for rep in classes}
    targets = {**TARGET_48, **TARGET_24}
    target_reps = [reps_by_name[name] for name in sorted(targets)]
    target_members = sorted({member for rep in target_reps for member in classes[rep]})

    direct_primes = [5, 13, 17, 29, 37, 41, 53]
    rep_sums_by_prime = {p: quartic_sums_many(target_reps, p) for p in direct_primes}

    coverage_ok = len(target_reps) == 27 and len(target_members) == 888
    formula_ok = True
    subtotal_ok = True

    print("[VALIDACAO]")
    print("hipotese: os blocos quarticos de tamanho 48 e 24 consolidam um subtotal polinomial")
    print("arquivo_teorico: teorias/subtotal_quartico_48_24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py")
    print("entrada: formulas S1-256 e S1-257, representantes e multiplicidades orbitais")
    print("criterio_sucesso: 27 orbitas, 888 membros, formulas por representante e subtotal em 7 primos")
    print("nivel_rigor: R2 computacional/local")
    print()

    print(f"orbitas_cobertas={len(target_reps)}")
    print(f"membros_cobertos={len(target_members)}")
    print(f"coverage_ok={coverage_ok}")
    print()

    for p in direct_primes:
        direct = 0
        expected_by_formulas = 0
        for name in sorted(targets):
            rep = reps_by_name[name]
            value = rep_sums_by_prime[p][rep]
            expected = formula_value(targets[name], p)
            ok = value == expected
            formula_ok = formula_ok and ok
            mult = len(classes[rep])
            direct += mult * value
            expected_by_formulas += mult * expected
        expected_subtotal = subtotal_48_24(p)
        ok_sub = direct == expected_by_formulas == expected_subtotal
        subtotal_ok = subtotal_ok and ok_sub
        print(
            f"p={p:2d} direto={direct} formulas={expected_by_formulas} "
            f"esperado={expected_subtotal} ok={ok_sub}"
        )

    all_ok = coverage_ok and formula_ok and subtotal_ok
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"formula_ok={formula_ok}")
    print(f"subtotal_ok={subtotal_ok}")
    print("subtotal_48: 48*(p - 5)*(13*p - 73)")
    print("subtotal_24: -24*(p-5)*(p^2 - 26*p + 127)")
    print("subtotal_48_24: -24*(p - 5)*(p^2 - 52*p + 273)")
    print("cobertura: 888/1001 termos quarticos")
    print("limite_da_validacao: nao fecha as 13 orbitas quarticas restantes, nao valida X_k nem W_3")
    print("proximo_passo: derivar orbitas quarticas de tamanho 12")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
