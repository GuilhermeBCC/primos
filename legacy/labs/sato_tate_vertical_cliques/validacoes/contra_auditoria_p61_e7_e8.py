#!/usr/bin/env python3
"""Contra-audita o contraexemplo p=61 para e7+e8."""

from __future__ import annotations

import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "contra_auditoria_p61_e7_e8.txt"
OUT_CSV = RESULTS / "contra_auditoria_p61_e7_e8_padroes.csv"
P = 61
NFACTORS = len(FACTORS)
PREVIOUS_CSV = RESULTS / "red_team_e7_e8_padroes_primos_maiores.csv"


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def direct_coefficients(signs: list[int]) -> list[int]:
    coeffs = [0] * (NFACTORS + 1)
    coeffs[0] = 1
    max_degree = 0
    for sign in signs:
        if sign == 0:
            continue
        max_degree += 1
        for degree in range(max_degree, 0, -1):
            coeffs[degree] += sign * coeffs[degree - 1]
    return coeffs


def read_previous_rows() -> dict[tuple[int, int], tuple[int, int, int]]:
    if not PREVIOUS_CSV.exists():
        return {}
    rows: dict[tuple[int, int], tuple[int, int, int]] = {}
    with PREVIOUS_CSV.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if int(row["p"]) != P:
                continue
            key = (int(row["zeros"]), int(row["negs"]))
            rows[key] = (
                int(row["count"]),
                int(row["coeff_e7_e8"]),
                int(row["residue"]),
            )
    return rows


def main() -> int:
    p = P
    mod = p - 5
    values = [x for x in range(p) if x not in (0, 1)]
    chi_table = [chi(x, p) for x in range(p)]
    pattern_counts: Counter[tuple[int, int]] = Counter()
    direct_totals = {degree: 0 for degree in range(NFACTORS + 1)}
    d4_count = 0

    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 == x1 or x3 == x2:
                    continue
                for x4 in values:
                    if x4 == x1 or x4 == x2 or x4 == x3:
                        continue
                    xs = (x1, x2, x3, x4)
                    signs = [chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS]
                    zeros = signs.count(0)
                    negs = signs.count(-1)
                    pattern_counts[(zeros, negs)] += 1
                    coeffs = direct_coefficients(signs)
                    for degree, coeff in enumerate(coeffs):
                        direct_totals[degree] += coeff
                    d4_count += 1

    pattern_totals = {degree: 0 for degree in range(NFACTORS + 1)}
    pattern_rows: list[dict[str, object]] = []
    previous_rows = read_previous_rows()
    previous_mismatches: list[str] = []
    for zeros, negs in sorted(pattern_counts):
        count = pattern_counts[(zeros, negs)]
        nonzero = NFACTORS - zeros
        contribution_e7e8 = count * (
            elementary_coeff(nonzero, negs, 7)
            + elementary_coeff(nonzero, negs, 8)
        )
        residue = contribution_e7e8 % mod
        for degree in range(nonzero + 1):
            pattern_totals[degree] += count * elementary_coeff(nonzero, negs, degree)
        previous = previous_rows.get((zeros, negs))
        if previous is not None:
            prev_count, prev_coeff, prev_residue = previous
            coeff = elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)
            if (prev_count, prev_coeff, prev_residue) != (count, coeff, residue):
                previous_mismatches.append(
                    f"(z={zeros},n={negs}) anterior={(prev_count, prev_coeff, prev_residue)} atual={(count, coeff, residue)}"
                )
        pattern_rows.append(
            {
                "p": p,
                "mod": mod,
                "zeros": zeros,
                "negs": negs,
                "count": count,
                "coeff_e7": elementary_coeff(nonzero, negs, 7),
                "coeff_e8": elementary_coeff(nonzero, negs, 8),
                "coeff_e7_e8": elementary_coeff(nonzero, negs, 7)
                + elementary_coeff(nonzero, negs, 8),
                "contribution_e7e8": contribution_e7e8,
                "residue_e7e8": residue,
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "zeros",
            "negs",
            "count",
            "coeff_e7",
            "coeff_e8",
            "coeff_e7_e8",
            "contribution_e7e8",
            "residue_e7e8",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(pattern_rows)

    d4_ok = d4_count == expected_d4_count(p)
    direct_pattern_match = all(direct_totals[d] == pattern_totals[d] for d in range(NFACTORS + 1))
    g7 = direct_totals[7]
    g8 = direct_totals[8]
    tail_8_14 = sum(direct_totals[d] for d in range(8, NFACTORS + 1))
    all_positive = sum(direct_totals[d] for d in range(1, NFACTORS + 1))
    confirmed_counterexample = d4_ok and direct_pattern_match and ((g7 + g8) % mod == 40)

    lines = [
        "[VALIDACAO]",
        "hipotese: o contraexemplo p=61 para e7+e8 e real, nao artefato da agregacao por padroes",
        "arquivo_teorico: teorias/contra_auditoria_p61_e7_e8_v1.md",
        "arquivo_teste: validacoes/contra_auditoria_p61_e7_e8.py",
        "entrada: p=61, 14 fatores de c4(Gamma_e), dominio D4",
        "criterio_sucesso: soma direta por coeficientes elementares confirma ou refuta e7+e8_res=40 mod 56",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={p}",
        f"mod={mod}",
        f"d4_count={d4_count}",
        f"expected_d4={expected_d4_count(p)}",
        f"d4_ok={d4_ok}",
        f"pattern_count={len(pattern_counts)}",
        f"direct_pattern_match={direct_pattern_match}",
        f"previous_csv_mismatches={previous_mismatches}",
        "",
        "[GRAUS_DIRETOS]",
        f"grau7={g7}",
        f"grau7_res={g7 % mod}",
        f"grau8={g8}",
        f"grau8_res={g8 % mod}",
        f"grau7_plus_8={g7 + g8}",
        f"grau7_plus_8_res={(g7 + g8) % mod}",
        f"cauda8_14={tail_8_14}",
        f"cauda8_14_res={tail_8_14 % mod}",
        f"grau7_plus_cauda8_14={g7 + tail_8_14}",
        f"grau7_plus_cauda8_14_res={(g7 + tail_8_14) % mod}",
        f"todos_graus_positivos={all_positive}",
        f"todos_graus_positivos_res={all_positive % mod}",
        "",
        "[RESUMO]",
        f"status_global: {'PASSOU' if d4_ok and direct_pattern_match else 'FALHOU'}",
        f"resultado_obtido: {'contraexemplo_confirmado' if confirmed_counterexample else 'contraexemplo_nao_confirmado'}",
        f"confirmed_counterexample={confirmed_counterexample}",
        "limite_da_validacao: cobre apenas p=61; nao classifica todas as excecoes; nao valida X_k/W_3",
        "proximo_passo: pivotar para classificacao de excecoes por classes congruenciais e testar p=73/89 incrementalmente apenas depois de definir custo",
    ]
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if d4_ok and direct_pattern_match else 1


if __name__ == "__main__":
    raise SystemExit(main())
