#!/usr/bin/env python3
"""Classifica e audita os termos de grau 7 de c4(Gamma_e)."""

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


BASE = Path(__file__).resolve().parents[1]
OUTPUT_CSV = BASE / "resultados" / "classificacao_setima_c4_gamma.csv"
OUTPUT_TXT = BASE / "resultados" / "auditoria_classificacao_setima_c4_gamma.txt"


Septic = tuple[Factor, Factor, Factor, Factor, Factor, Factor, Factor]


def factor_key(f: Factor) -> tuple:
    return f


def septic_key(s: tuple[Factor, ...]) -> Septic:
    return tuple(sorted(s, key=factor_key))  # type: ignore[return-value]


def transform_septic(s: Septic, perm: tuple[int, ...], swap_anchor: bool) -> Septic:
    return septic_key(tuple(transform_factor(f, perm, swap_anchor) for f in s))


def septic_orbit(s: Septic) -> set[Septic]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(transform_septic(s, perm, swap))
    return out


def canonical_septic(s: Septic) -> Septic:
    return min(septic_orbit(s))


def format_septic(s: Septic) -> str:
    return "*".join(format_factor(f) for f in s)


def septic_sums_many(septics: list[Septic], p: int) -> dict[Septic, int]:
    totals = {s: 0 for s in septics}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for s in septics:
            prod = 1
            for f in s:
                prod *= vals[f]
            totals[s] += prod
    return totals


def main() -> int:
    septics = [septic_key(s) for s in combinations(FACTORS, 7)]
    classes: dict[Septic, list[Septic]] = defaultdict(list)
    for s in septics:
        classes[canonical_septic(s)].append(s)

    direct_primes = [5, 13]
    sums_by_prime = {p: septic_sums_many(septics, p) for p in direct_primes}

    class_rows = []
    value_ok = True
    orbit_ok = True
    for idx, rep in enumerate(sorted(classes), start=1):
        members = classes[rep]
        orbit_ok = orbit_ok and septic_orbit(rep) == set(members)
        values_by_p: dict[int, int] = {}
        for p in direct_primes:
            values = sorted({sums_by_prime[p][member] for member in members})
            value_ok = value_ok and len(values) == 1
            values_by_p[p] = values[0]
        v13 = values_by_p[13]
        class_rows.append(
            {
                "classe": f"C7_{idx:03d}",
                "representante": format_septic(rep),
                "tamanho": len(members),
                "valor_p5": values_by_p[5],
                "valor_p13": v13,
                "valor_p13_div_p_minus_5": v13 % (13 - 5) == 0,
                "valor_p13_over_p_minus_5": v13 // (13 - 5) if v13 % (13 - 5) == 0 else "",
            }
        )

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "classe",
            "representante",
            "tamanho",
            "valor_p5",
            "valor_p13",
            "valor_p13_div_p_minus_5",
            "valor_p13_over_p_minus_5",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(class_rows)

    total_ok = len(septics) == 3432 and sum(len(v) for v in classes.values()) == 3432
    size_hist: dict[int, int] = defaultdict(int)
    for members in classes.values():
        size_hist[len(members)] += 1

    div_pminus5_count = sum(1 for row in class_rows if row["valor_p13_div_p_minus_5"])
    all_ok = total_ok and orbit_ok and value_ok

    lines = [
        "[VALIDACAO]",
        "hipotese: os 3432 termos de grau 7 de M4 se particionam em orbitas por S4 e troca global 0<->1",
        "arquivo_teorico: teorias/classificacao_setima_c4_gamma_v1.md",
        "arquivo_teste: validacoes/auditoria_classificacao_setima_c4_gamma.py",
        "entrada: 14 fatores de c4(Gamma_e), setuplos sem repeticao",
        "criterio_sucesso: 3432 termos, orbitas completas, valores constantes por classe em p=5,13",
        "nivel_rigor: R1/R2 computacional",
        "",
        f"total_setimos={len(septics)}",
        f"classes={len(classes)}",
        f"size_hist={dict(sorted(size_hist.items()))}",
        f"total_ok={total_ok}",
        f"orbit_ok={orbit_ok}",
        f"value_ok={value_ok}",
        f"classes_divisiveis_por_p_minus_5_em_p13={div_pminus5_count}",
        f"classes_nao_divisiveis_por_p_minus_5_em_p13={len(class_rows) - div_pminus5_count}",
        "",
        "[AMOSTRA_CLASSES]",
    ]
    for row in class_rows[:18]:
        lines.append(
            f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} "
            f"p5={row['valor_p5']} p13={row['valor_p13']} div_p5={row['valor_p13_div_p_minus_5']}"
        )
    lines.extend(["", "[MAIORES_ORBITAS]"])
    for row in sorted(class_rows, key=lambda r: (-int(r["tamanho"]), r["classe"]))[:12]:
        lines.append(
            f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} "
            f"p5={row['valor_p5']} p13={row['valor_p13']} div_p5={row['valor_p13_div_p_minus_5']}"
        )
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if all_ok else 'FALHOU'}",
            "resultado_obtido: classificacao setima salva em resultados/classificacao_setima_c4_gamma.csv",
            "limite_da_validacao: constancia por classe auditada em p=5,13; etiqueta p-5 usa apenas p=13; nao deriva formulas e nao valida X_k ou W_3",
            "proximo_passo: diagnosticar orbitas setimas de maior tamanho contra familias baseline e fator p-5",
        ]
    )
    OUTPUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
