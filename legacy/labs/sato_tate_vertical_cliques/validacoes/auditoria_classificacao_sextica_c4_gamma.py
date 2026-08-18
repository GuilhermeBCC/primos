#!/usr/bin/env python3
"""Classifica e audita os termos sexticos de c4(Gamma_e)."""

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


OUTPUT_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")


Sextic = tuple[Factor, Factor, Factor, Factor, Factor, Factor]


def factor_key(f: Factor) -> tuple:
    return f


def sextic_key(s: tuple[Factor, Factor, Factor, Factor, Factor, Factor]) -> Sextic:
    return tuple(sorted(s, key=factor_key))  # type: ignore[return-value]


def transform_sextic(s: Sextic, perm: tuple[int, ...], swap_anchor: bool) -> Sextic:
    return sextic_key(tuple(transform_factor(f, perm, swap_anchor) for f in s))  # type: ignore[arg-type]


def sextic_orbit(s: Sextic) -> set[Sextic]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(transform_sextic(s, perm, swap))
    return out


def canonical_sextic(s: Sextic) -> Sextic:
    return min(sextic_orbit(s))


def format_sextic(s: Sextic) -> str:
    return "*".join(format_factor(f) for f in s)


def sextic_sums_many(sextics: list[Sextic], p: int) -> dict[Sextic, int]:
    totals = {s: 0 for s in sextics}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for s in sextics:
            totals[s] += vals[s[0]] * vals[s[1]] * vals[s[2]] * vals[s[3]] * vals[s[4]] * vals[s[5]]
    return totals


def main() -> int:
    sextics = [sextic_key(s) for s in combinations(FACTORS, 6)]
    classes: dict[Sextic, list[Sextic]] = defaultdict(list)
    for s in sextics:
        classes[canonical_sextic(s)].append(s)

    direct_primes = [5, 13]
    sums_by_prime = {p: sextic_sums_many(sextics, p) for p in direct_primes}

    class_rows = []
    value_ok = True
    orbit_ok = True
    for idx, rep in enumerate(sorted(classes), start=1):
        members = classes[rep]
        orbit_ok = orbit_ok and sextic_orbit(rep) == set(members)
        values_by_p: dict[int, int] = {}
        for p in direct_primes:
            values = sorted({sums_by_prime[p][member] for member in members})
            value_ok = value_ok and len(values) == 1
            values_by_p[p] = values[0]
        class_rows.append(
            {
                "classe": f"C6_{idx:03d}",
                "representante": format_sextic(rep),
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

    total_ok = len(sextics) == 3003 and sum(len(v) for v in classes.values()) == 3003
    size_hist: dict[int, int] = defaultdict(int)
    for members in classes.values():
        size_hist[len(members)] += 1

    all_ok = total_ok and orbit_ok and value_ok

    print("[VALIDACAO]")
    print("hipotese: os 3003 termos sexticos de M4 se particionam em orbitas por S4 e troca global 0<->1")
    print("arquivo_teorico: teorias/classificacao_sextica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_sextica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), sextuplos sem repeticao")
    print("criterio_sucesso: 3003 termos, orbitas completas, valores constantes por classe em p=5,13")
    print("nivel_rigor: R1/R2 computacional")
    print()
    print(f"total_sexticos={len(sextics)}")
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
    print("[MAIORES_ORBITAS]")
    for row in sorted(class_rows, key=lambda r: (-int(r["tamanho"]), r["classe"]))[:12]:
        vals = ", ".join(f"p{p}={row[f'valor_p{p}']}" for p in direct_primes)
        print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: classificacao sextica salva em resultados/classificacao_sextica_c4_gamma.csv")
    print("limite_da_validacao: constancia por classe auditada em p=5,13; nao deriva formulas, nao consolida grau 6 e nao valida X_k ou W_3")
    print("proximo_passo: diagnosticar orbitas sexticas de maior tamanho contra borda e u_p")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
