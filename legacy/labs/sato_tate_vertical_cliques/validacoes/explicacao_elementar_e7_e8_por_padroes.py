#!/usr/bin/env python3
"""Audita e7+e8 por padroes (zeros, negativos)."""

from __future__ import annotations

import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, d4_tuples, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "explicacao_elementar_e7_e8_por_padroes.txt"
OUT_CSV = RESULTS / "e7_e8_por_padroes.csv"
PRIMES = [13, 17, 29, 37, 41, 53]
NFACTORS = len(FACTORS)


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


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


def coeff_e7_e8(zeros: int, negs: int) -> int:
    nonzero = NFACTORS - zeros
    return elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)


def degree_total_from_patterns(counts: Counter[tuple[int, int]], degree: int) -> int:
    total = 0
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        total += count * elementary_coeff(nonzero, negs, degree)
    return total


def main() -> int:
    csv_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: fechamento e7+e8 modulo p-5 decorre de padroes (zeros, negativos)",
        "arquivo_teorico: teorias/explicacao_elementar_e7_e8_por_padroes_v1.md",
        "arquivo_teste: validacoes/explicacao_elementar_e7_e8_por_padroes.py",
        "entrada: 14 fatores de c4(Gamma_e), dominio D4, seis primos",
        "criterio_sucesso: reproduzir grau7+grau8 e classificar mecanismo por padroes",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={PRIMES}",
        "",
        "[POR_PRIMO]",
    ]

    sanity_all = True
    e7e8_all = True
    patternwise_all = True
    for p in PRIMES:
        mod = p - 5
        counts = pattern_counts(p)
        d4_ok = sum(counts.values()) == expected_d4_count(p)
        e7 = degree_total_from_patterns(counts, 7)
        e8 = degree_total_from_patterns(counts, 8)
        e7e8 = e7 + e8
        patternwise_div = True
        nonzero_pattern_residues = []
        for zeros, negs in sorted(counts):
            count = counts[(zeros, negs)]
            coeff = coeff_e7_e8(zeros, negs)
            contribution = count * coeff
            residue = contribution % mod
            row = {
                "p": p,
                "mod": mod,
                "zeros": zeros,
                "negs": negs,
                "count": count,
                "coeff_e7_e8": coeff,
                "contribution": contribution,
                "residue": residue,
                "divisible": residue == 0,
            }
            csv_rows.append(row)
            if residue != 0:
                patternwise_div = False
                nonzero_pattern_residues.append((zeros, negs, count, coeff, residue))
        sanity_all = sanity_all and d4_ok
        e7e8_all = e7e8_all and (e7e8 % mod == 0)
        patternwise_all = patternwise_all and patternwise_div
        mechanism = "padrao_a_padrao" if patternwise_div else "cancelamento_entre_padroes"
        lines.append(
            f"p={p} mod={mod} d4_ok={d4_ok} pattern_count={len(counts)} "
            f"e7_res={e7 % mod} e8_res={e8 % mod} e7e8_res={e7e8 % mod} "
            f"patternwise_div={patternwise_div} mecanismo={mechanism}"
        )
        if nonzero_pattern_residues:
            lines.append(f"  residuos_naozero={nonzero_pattern_residues}")

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = ["p", "mod", "zeros", "negs", "count", "coeff_e7_e8", "contribution", "residue", "divisible"]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(csv_rows)

    if patternwise_all:
        result = "fechamento_padrao_a_padrao"
    elif e7e8_all:
        result = "fechamento_por_cancelamento_entre_padroes"
    else:
        result = "fechamento_falhou_em_algum_primo"

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if sanity_all and e7e8_all else 'FALHOU'}",
            f"resultado_obtido: {result}",
            f"patternwise_all={patternwise_all}",
            f"e7e8_all={e7e8_all}",
            "limite_da_validacao: explica os seis primos por padroes, mas nao prova congruencia geral nem valida X_k/W_3",
            "proximo_passo: se cancelamento for entre padroes, tentar provar congruencia das contagens de padroes modulo p-5",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if sanity_all and e7e8_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
