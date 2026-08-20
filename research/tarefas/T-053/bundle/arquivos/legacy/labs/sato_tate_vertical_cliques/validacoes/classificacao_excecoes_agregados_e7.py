#!/usr/bin/env python3
"""Classifica excecoes e agregados por grau apos o contraexemplo p=61."""

from __future__ import annotations

import argparse
import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "classificacao_excecoes_agregados_e7.txt"
OUT_CSV = RESULTS / "classificacao_excecoes_agregados_e7.csv"
PATTERN_CSV = RESULTS / "classificacao_excecoes_agregados_e7_padroes.csv"
NFACTORS = len(FACTORS)


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def pattern_counts(p: int) -> Counter[tuple[int, int]]:
    counts: Counter[tuple[int, int]] = Counter()
    values = [x for x in range(p) if x not in (0, 1)]
    chi_table = [chi(x, p) for x in range(p)]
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
                    zeros = 0
                    negs = 0
                    for factor in FACTORS:
                        value = chi_table[factor_value(factor, xs, p) % p]
                        if value == 0:
                            zeros += 1
                        elif value < 0:
                            negs += 1
                    counts[(zeros, negs)] += 1
    return counts


def degree_totals(counts: Counter[tuple[int, int]]) -> dict[int, int]:
    totals = {degree: 0 for degree in range(NFACTORS + 1)}
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        for degree in range(nonzero + 1):
            totals[degree] += count * elementary_coeff(nonzero, negs, degree)
    return totals


def row_for_prime(p: int) -> tuple[dict[str, object], list[dict[str, object]]]:
    mod = p - 5
    counts = pattern_counts(p)
    totals = degree_totals(counts)
    d4_count = sum(counts.values())
    tail_residues = {
        f"tail_{start}_14_res": sum(totals[d] for d in range(start, NFACTORS + 1)) % mod
        for start in range(8, NFACTORS + 1)
    }
    e7_tail_residues = {
        f"e7_plus_tail_{start}_14_res": (totals[7] + sum(totals[d] for d in range(start, NFACTORS + 1))) % mod
        for start in range(8, NFACTORS + 1)
    }
    all_positive = sum(totals[d] for d in range(1, NFACTORS + 1))
    summary: dict[str, object] = {
        "p": p,
        "mod": mod,
        "d4_count": d4_count,
        "expected_d4": expected_d4_count(p),
        "d4_ok": d4_count == expected_d4_count(p),
        "pattern_count": len(counts),
        "e7_res": totals[7] % mod,
        "e8_res": totals[8] % mod,
        "e7_plus_e8_res": (totals[7] + totals[8]) % mod,
        "e7_plus_e8_div": (totals[7] + totals[8]) % mod == 0,
        "all_positive_res": all_positive % mod,
        "all_positive_div": all_positive % mod == 0,
        "nonzero_degree_residues": str([(d, totals[d] % mod) for d in range(NFACTORS + 1) if totals[d] % mod != 0]),
    }
    summary.update(tail_residues)
    summary.update(e7_tail_residues)

    pattern_rows: list[dict[str, object]] = []
    for zeros, negs in sorted(counts):
        count = counts[(zeros, negs)]
        nonzero = NFACTORS - zeros
        coeff_e7_e8 = elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)
        pattern_rows.append(
            {
                "p": p,
                "mod": mod,
                "zeros": zeros,
                "negs": negs,
                "count": count,
                "coeff_e7_e8": coeff_e7_e8,
                "contribution_e7e8": count * coeff_e7_e8,
                "residue_e7e8": (count * coeff_e7_e8) % mod,
            }
        )
    return summary, pattern_rows


def write_outputs(rows: list[dict[str, object]], pattern_rows: list[dict[str, object]], lines: list[str]) -> None:
    if rows:
        with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = list(rows[0].keys())
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
    if pattern_rows:
        with PATTERN_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = list(pattern_rows[0].keys())
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(pattern_rows)
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--primes", nargs="+", type=int, required=True)
    args = parser.parse_args()

    rows: list[dict[str, object]] = []
    all_pattern_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: apos p=61, o fechamento correto pode estar em outro agregado de graus",
        "arquivo_teorico: teorias/classificacao_excecoes_agregados_e7_v1.md",
        "arquivo_teste: validacoes/classificacao_excecoes_agregados_e7.py",
        "entrada: primos informados por --primes, 14 fatores de c4(Gamma_e), dominio D4",
        "criterio_sucesso: medir residuos por grau e agregados com sanity D4 por primo",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={args.primes}",
        "",
        "[POR_PRIMO]",
    ]

    for p in args.primes:
        row, pattern_rows = row_for_prime(p)
        rows.append(row)
        all_pattern_rows.extend(pattern_rows)
        lines.append(
            "p={p} mod={mod} d4_ok={d4_ok} pattern_count={pattern_count} "
            "e7_res={e7_res} e8_res={e8_res} e7+e8_res={e7_plus_e8_res} "
            "all_positive_res={all_positive_res} nonzero_degree_residues={nonzero_degree_residues}".format(**row)
        )
        lines.append(
            "  caudas="
            + str([(start, row[f"tail_{start}_14_res"], row[f"e7_plus_tail_{start}_14_res"]) for start in range(8, NFACTORS + 1)])
        )
        write_outputs(rows, all_pattern_rows, lines)
        print(lines[-2], flush=True)

    d4_all = all(bool(row["d4_ok"]) for row in rows)
    e7e8_all = all(bool(row["e7_plus_e8_div"]) for row in rows)
    all_positive_all = all(bool(row["all_positive_div"]) for row in rows)
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if d4_all else 'FALHOU'}",
            f"e7e8_all={e7e8_all}",
            f"all_positive_all={all_positive_all}",
            "resultado_obtido: classificacao_incremental_de_agregados",
            "limite_da_validacao: nao prova identidade; nao valida X_k/W_3; custo cresce rapidamente com p",
            "proximo_passo: se all_positive continuar fechando, buscar identidade elementar para prod(1+s_i)-1 por estratos de zeros",
        ]
    )
    write_outputs(rows, all_pattern_rows, lines)
    print("\n".join(lines))
    return 0 if d4_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
