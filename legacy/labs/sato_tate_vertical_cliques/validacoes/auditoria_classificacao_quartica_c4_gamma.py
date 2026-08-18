#!/usr/bin/env python3
"""Classifica e audita os termos quarticos de c4(Gamma_e)."""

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


OUTPUT_CSV = Path("resultados/classificacao_quartica_c4_gamma.csv")


Quartic = tuple[Factor, Factor, Factor, Factor]


def factor_key(f: Factor) -> tuple:
    return f


def quartic_key(q: tuple[Factor, Factor, Factor, Factor]) -> Quartic:
    return tuple(sorted(q, key=factor_key))  # type: ignore[return-value]


def transform_quartic(q: Quartic, perm: tuple[int, ...], swap_anchor: bool) -> Quartic:
    return quartic_key(tuple(transform_factor(f, perm, swap_anchor) for f in q))  # type: ignore[arg-type]


def quartic_orbit(q: Quartic) -> set[Quartic]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(transform_quartic(q, perm, swap))
    return out


def canonical_quartic(q: Quartic) -> Quartic:
    return min(quartic_orbit(q))


def format_factor(f: Factor) -> str:
    kind, a, b = f
    if kind == "A":
        return f"A{a + 1}{b}"
    return f"E{a + 1}{int(b) + 1}"


def format_quartic(q: Quartic) -> str:
    return "*".join(format_factor(f) for f in q)


def quartic_sums_many(quartics: list[Quartic], p: int) -> dict[Quartic, int]:
    totals = {q: 0 for q in quartics}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for q in quartics:
            totals[q] += vals[q[0]] * vals[q[1]] * vals[q[2]] * vals[q[3]]
    return totals


def main() -> int:
    quartics = [quartic_key(q) for q in combinations(FACTORS, 4)]
    classes: dict[Quartic, list[Quartic]] = defaultdict(list)
    for q in quartics:
        classes[canonical_quartic(q)].append(q)

    direct_primes = [5, 13, 17]
    sums_by_prime = {p: quartic_sums_many(quartics, p) for p in direct_primes}

    class_rows = []
    value_ok = True
    orbit_ok = True
    for idx, rep in enumerate(sorted(classes), start=1):
        members = classes[rep]
        orbit_ok = orbit_ok and quartic_orbit(rep) == set(members)
        values_by_p: dict[int, int] = {}
        for p in direct_primes:
            values = sorted({sums_by_prime[p][member] for member in members})
            value_ok = value_ok and len(values) == 1
            values_by_p[p] = values[0]
        class_rows.append(
            {
                "classe": f"C4_{idx:02d}",
                "representante": format_quartic(rep),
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

    total_ok = len(quartics) == 1001 and sum(len(v) for v in classes.values()) == 1001
    size_hist: dict[int, int] = defaultdict(int)
    for members in classes.values():
        size_hist[len(members)] += 1

    all_ok = total_ok and orbit_ok and value_ok

    print("[VALIDACAO]")
    print("hipotese: os 1001 termos quarticos de M4 se particionam em orbitas por S4 e troca global 0<->1")
    print("arquivo_teorico: teorias/classificacao_quartica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_quartica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), quadruplos sem repeticao")
    print("criterio_sucesso: 1001 termos, orbitas completas, valores constantes por classe em primos pequenos")
    print("nivel_rigor: R1/R2 computacional")
    print()

    print(f"total_quarticos={len(quartics)}")
    print(f"classes={len(classes)}")
    print(f"size_hist={dict(sorted(size_hist.items()))}")
    print(f"total_ok={total_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print()
    print("[AMOSTRA_CLASSES]")
    for row in class_rows[:16]:
        vals = ", ".join(f"p{p}={row[f'valor_p{p}']}" for p in direct_primes)
        print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: classificacao quartica salva em resultados/classificacao_quartica_c4_gamma.csv")
    print("limite_da_validacao: nao deriva formulas fechadas, nao consolida grau 4 e nao valida X_k ou W_3")
    print("proximo_passo: escolher classes quarticas de maior impacto para derivacao por fibra")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
