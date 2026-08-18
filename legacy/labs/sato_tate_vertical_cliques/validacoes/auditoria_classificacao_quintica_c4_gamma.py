#!/usr/bin/env python3
"""Classifica e audita os termos quinticos de c4(Gamma_e)."""

from __future__ import annotations

import csv
from collections import defaultdict
from itertools import combinations, permutations
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import (
    FACTORS,
    Factor,
    chi,
    d4_tuples,
    factor_value,
    transform_factor,
)
from auditoria_classificacao_quartica_c4_gamma import format_factor


OUTPUT_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")


Quintic = tuple[Factor, Factor, Factor, Factor, Factor]


def factor_key(f: Factor) -> tuple:
    return f


def quintic_key(q: tuple[Factor, Factor, Factor, Factor, Factor]) -> Quintic:
    return tuple(sorted(q, key=factor_key))  # type: ignore[return-value]


def transform_quintic(q: Quintic, perm: tuple[int, ...], swap_anchor: bool) -> Quintic:
    return quintic_key(tuple(transform_factor(f, perm, swap_anchor) for f in q))  # type: ignore[arg-type]


def quintic_orbit(q: Quintic) -> set[Quintic]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(transform_quintic(q, perm, swap))
    return out


def canonical_quintic(q: Quintic) -> Quintic:
    return min(quintic_orbit(q))


def format_quintic(q: Quintic) -> str:
    return "*".join(format_factor(f) for f in q)


def quintic_sums_many(quintics: list[Quintic], p: int) -> dict[Quintic, int]:
    totals = {q: 0 for q in quintics}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for q in quintics:
            totals[q] += vals[q[0]] * vals[q[1]] * vals[q[2]] * vals[q[3]] * vals[q[4]]
    return totals


def main() -> int:
    quintics = [quintic_key(q) for q in combinations(FACTORS, 5)]
    classes: dict[Quintic, list[Quintic]] = defaultdict(list)
    for q in quintics:
        classes[canonical_quintic(q)].append(q)

    direct_primes = [5, 13]
    sums_by_prime = {p: quintic_sums_many(quintics, p) for p in direct_primes}

    class_rows = []
    value_ok = True
    orbit_ok = True
    for idx, rep in enumerate(sorted(classes), start=1):
        members = classes[rep]
        orbit_ok = orbit_ok and quintic_orbit(rep) == set(members)
        values_by_p: dict[int, int] = {}
        for p in direct_primes:
            values = sorted({sums_by_prime[p][member] for member in members})
            value_ok = value_ok and len(values) == 1
            values_by_p[p] = values[0]
        class_rows.append(
            {
                "classe": f"C5_{idx:02d}",
                "representante": format_quintic(rep),
                "tamanho": len(members),
                **{f"valor_p{p}": values_by_p[p] for p in direct_primes},
            }
        )

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = ["classe", "representante", "tamanho"] + [f"valor_p{p}" for p in direct_primes]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(class_rows)

    total_ok = len(quintics) == 2002 and sum(len(v) for v in classes.values()) == 2002
    size_hist: dict[int, int] = defaultdict(int)
    for members in classes.values():
        size_hist[len(members)] += 1

    all_ok = total_ok and orbit_ok and value_ok

    print("[VALIDACAO]")
    print("hipotese: os 2002 termos quinticos de M4 se particionam em orbitas por S4 e troca global 0<->1")
    print("arquivo_teorico: teorias/classificacao_quintica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_quintica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), quintuplos sem repeticao")
    print("criterio_sucesso: 2002 termos, orbitas completas, valores constantes por classe em p=5,13")
    print("nivel_rigor: R1/R2 computacional")
    print()

    print(f"total_quinticos={len(quintics)}")
    print(f"classes={len(classes)}")
    print(f"size_hist={dict(sorted(size_hist.items()))}")
    print(f"total_ok={total_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print()
    print("[AMOSTRA_CLASSES]")
    for row in class_rows[:18]:
        vals = ", ".join(f"p{p}={row[f'valor_p{p}']}" for p in direct_primes)
        print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: classificacao quintica salva em resultados/classificacao_quintica_c4_gamma.csv")
    print("limite_da_validacao: constancia por classe auditada em p=5,13; nao deriva formulas, nao consolida grau 5 e nao valida X_k ou W_3")
    print("proximo_passo: escolher orbitas quinticas maiores para derivacao por formula")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
