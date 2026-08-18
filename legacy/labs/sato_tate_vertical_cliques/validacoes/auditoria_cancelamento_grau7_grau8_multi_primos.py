#!/usr/bin/env python3
"""Repete a decomposicao por grau em varios primos."""

from __future__ import annotations

import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, d4_tuples, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "auditoria_cancelamento_grau7_grau8_multi_primos.txt"
OUT_CSV = RESULTS / "cancelamento_grau7_grau8_multi_primos.csv"
PRIMES = [13, 17, 29, 37, 41, 53]
NFACTORS = len(FACTORS)


def chi_sanity(p: int) -> dict[str, int]:
    values = [chi(x, p) for x in range(p)]
    return {
        "zeros": values.count(0),
        "positivos": values.count(1),
        "negativos": values.count(-1),
        "soma": sum(values),
    }


def expected_sanity(p: int) -> dict[str, int]:
    return {"zeros": 1, "positivos": (p - 1) // 2, "negativos": (p - 1) // 2, "soma": 0}


def pattern_counts(p: int) -> Counter[tuple[int, int]]:
    counts: Counter[tuple[int, int]] = Counter()
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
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


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def degree_totals(counts: Counter[tuple[int, int]]) -> dict[int, int]:
    totals = {degree: 0 for degree in range(NFACTORS + 1)}
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        for degree in range(nonzero + 1):
            totals[degree] += count * elementary_coeff(nonzero, negs, degree)
    return totals


def row_for_prime(p: int) -> dict[str, object]:
    mod = p - 5
    sanity = chi_sanity(p)
    counts = pattern_counts(p)
    totals = degree_totals(counts)
    d4_count = sum(counts.values())
    expected_d4 = (p - 2) * (p - 3) * (p - 4) * (p - 5)
    tail_8_14 = sum(totals[d] for d in range(8, NFACTORS + 1))
    all_positive = sum(totals[d] for d in range(1, NFACTORS + 1))
    return {
        "p": p,
        "mod": mod,
        "sanity_ok": sanity == expected_sanity(p),
        "d4_ok": d4_count == expected_d4,
        "pattern_count": len(counts),
        "grau7": totals[7],
        "grau7_res": totals[7] % mod,
        "grau8": totals[8],
        "grau8_res": totals[8] % mod,
        "grau7_plus_8": totals[7] + totals[8],
        "grau7_plus_8_res": (totals[7] + totals[8]) % mod,
        "grau7_plus_8_div": (totals[7] + totals[8]) % mod == 0,
        "cauda8_14": tail_8_14,
        "cauda8_14_res": tail_8_14 % mod,
        "grau7_plus_cauda8_14": totals[7] + tail_8_14,
        "grau7_plus_cauda8_14_res": (totals[7] + tail_8_14) % mod,
        "grau7_plus_cauda8_14_div": (totals[7] + tail_8_14) % mod == 0,
        "todos_graus_positivos": all_positive,
        "todos_graus_positivos_res": all_positive % mod,
        "todos_graus_positivos_div": all_positive % mod == 0,
    }


def main() -> int:
    rows = [row_for_prime(p) for p in PRIMES]

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = list(rows[0].keys())
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    sanity_all = all(row["sanity_ok"] and row["d4_ok"] for row in rows)
    plus8_all = all(row["grau7_plus_8_div"] for row in rows)
    plus_tail_all = all(row["grau7_plus_cauda8_14_div"] for row in rows)
    positive_all = all(row["todos_graus_positivos_div"] for row in rows)

    lines = [
        "[VALIDACAO]",
        "hipotese: grau7+grau8 ou grau7+cauda8_14 cancela residuos modulo p-5 em varios primos",
        "arquivo_teorico: teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
        "arquivo_teste: validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py",
        "entrada: 14 fatores de c4(Gamma_e), dominio D4, primos 13,17,29,37,41,53",
        "criterio_sucesso: sanity e D4 passam; fechamento registrado sem CSV e sem interpolacao",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={PRIMES}",
        f"sanity_all={sanity_all}",
        f"grau7_plus_8_all={plus8_all}",
        f"grau7_plus_cauda8_14_all={plus_tail_all}",
        f"todos_graus_positivos_all={positive_all}",
        "",
        "[POR_PRIMO]",
    ]
    for row in rows:
        lines.append(
            "p={p} mod={mod} g7_res={grau7_res} g8_res={grau8_res} "
            "g7+g8_res={grau7_plus_8_res} g7+g8_div={grau7_plus_8_div} "
            "tail_res={cauda8_14_res} g7+tail_res={grau7_plus_cauda8_14_res} "
            "g7+tail_div={grau7_plus_cauda8_14_div} all_pos_res={todos_graus_positivos_res} "
            "all_pos_div={todos_graus_positivos_div}".format(**row)
        )

    if plus8_all:
        result = "grau7_plus_8_fecha_em_todos_os_primos"
    elif plus_tail_all:
        result = "grau7_plus_cauda8_14_fecha_em_todos_os_primos"
    else:
        result = "cancelamento_nao_e_uniforme_nos_primos"

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if sanity_all else 'FALHOU'}",
            f"resultado_obtido: {result}",
            "limite_da_validacao: seis primos pequenos; fechamento modular nao prova formula, nao valida X_k nem W_3",
            "proximo_passo: se fechamento for uniforme, buscar explicacao elementar por graus; se nao, isolar excecoes por primo",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if sanity_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
