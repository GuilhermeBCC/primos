#!/usr/bin/env python3
"""Classifica e audita os termos cubicos de c4(Gamma_e)."""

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


OUTPUT_CSV = Path("resultados/classificacao_cubica_c4_gamma.csv")


def factor_key(f: Factor) -> tuple:
    return f


def triple_key(triple: tuple[Factor, Factor, Factor]) -> tuple[Factor, Factor, Factor]:
    return tuple(sorted(triple, key=factor_key))  # type: ignore[return-value]


def transform_triple(
    triple: tuple[Factor, Factor, Factor], perm: tuple[int, ...], swap_anchor: bool
) -> tuple[Factor, Factor, Factor]:
    return triple_key(tuple(transform_factor(f, perm, swap_anchor) for f in triple))


def triple_orbit(triple: tuple[Factor, Factor, Factor]) -> set[tuple[Factor, Factor, Factor]]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(transform_triple(triple, perm, swap))
    return out


def canonical_triple(triple: tuple[Factor, Factor, Factor]) -> tuple[Factor, Factor, Factor]:
    return min(triple_orbit(triple))


def format_factor(f: Factor) -> str:
    kind, a, b = f
    if kind == "A":
        return f"A{a + 1}{b}"
    return f"E{a + 1}{int(b) + 1}"


def format_triple(triple: tuple[Factor, Factor, Factor]) -> str:
    return "*".join(format_factor(f) for f in triple)


def triple_sums_many(
    triples: list[tuple[Factor, Factor, Factor]], p: int
) -> dict[tuple[Factor, Factor, Factor], int]:
    totals = {triple: 0 for triple in triples}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for triple in triples:
            totals[triple] += vals[triple[0]] * vals[triple[1]] * vals[triple[2]]
    return totals


def main() -> int:
    triples = [triple_key(t) for t in combinations(FACTORS, 3)]
    classes: dict[tuple[Factor, Factor, Factor], list[tuple[Factor, Factor, Factor]]] = defaultdict(list)
    for triple in triples:
        classes[canonical_triple(triple)].append(triple)

    direct_primes = [5, 13, 17]
    sums_by_prime = {p: triple_sums_many(triples, p) for p in direct_primes}

    class_rows = []
    value_ok = True
    orbit_ok = True
    for idx, rep in enumerate(sorted(classes), start=1):
        members = classes[rep]
        orbit_ok = orbit_ok and triple_orbit(rep) == set(members)
        values_by_p: dict[int, int] = {}
        for p in direct_primes:
            values = sorted({sums_by_prime[p][member] for member in members})
            value_ok = value_ok and len(values) == 1
            values_by_p[p] = values[0]
        class_rows.append(
            {
                "classe": f"C3_{idx:02d}",
                "representante": format_triple(rep),
                "tamanho": len(members),
                **{f"valor_p{p}": values_by_p[p] for p in direct_primes},
            }
        )

    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = ["classe", "representante", "tamanho"] + [f"valor_p{p}" for p in direct_primes]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(class_rows)

    total_ok = len(triples) == 364 and sum(len(v) for v in classes.values()) == 364
    size_hist: dict[int, int] = defaultdict(int)
    for members in classes.values():
        size_hist[len(members)] += 1

    all_ok = total_ok and orbit_ok and value_ok

    print("[VALIDACAO]")
    print("hipotese: os 364 termos cubicos de M4 se particionam em orbitas por S4 e troca global 0<->1")
    print("arquivo_teorico: teorias/classificacao_cubica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_cubica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), triplos sem repeticao")
    print("criterio_sucesso: 364 termos, orbitas completas, valores constantes por classe em primos pequenos")
    print("nivel_rigor: R1/R2 computacional")
    print()

    print(f"total_triplos={len(triples)}")
    print(f"classes={len(classes)}")
    print(f"size_hist={dict(sorted(size_hist.items()))}")
    print(f"total_ok={total_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print()
    print("[AMOSTRA_CLASSES]")
    for row in class_rows[:12]:
        vals = ", ".join(f"p{p}={row[f'valor_p{p}']}" for p in direct_primes)
        print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: classificacao cubica salva em resultados/classificacao_cubica_c4_gamma.csv")
    print("limite_da_validacao: nao deriva formulas fechadas, nao consolida grau 3 e nao valida W3")
    print("proximo_passo: escolher classes cubicas maiores/mais simples para derivacao por fibra")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
