#!/usr/bin/env python3
"""Red team de e7+e8 por padroes em primos maiores."""

from __future__ import annotations

import csv
import argparse
from collections import Counter
from itertools import combinations
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "red_team_e7_e8_padroes_primos_maiores.txt"
OUT_CSV = RESULTS / "red_team_e7_e8_padroes_primos_maiores.csv"
SUMMARY_CSV = RESULTS / "red_team_e7_e8_padroes_primos_maiores_resumo.csv"
DEFAULT_PRIMES = [61, 73, 89]
NFACTORS = len(FACTORS)


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def coeff_e7_e8(zeros: int, negs: int) -> int:
    nonzero = NFACTORS - zeros
    return elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)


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


def degree_total_from_patterns(counts: Counter[tuple[int, int]], degree: int) -> int:
    total = 0
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        total += count * elementary_coeff(nonzero, negs, degree)
    return total


def zero_sum_subsets(items: list[tuple[int, int]], mod: int, max_size: int = 4) -> list[list[int]]:
    remaining = set(range(len(items)))
    groups: list[list[int]] = []
    changed = True
    while changed:
        changed = False
        for size in range(2, min(max_size, len(remaining)) + 1):
            found = None
            for combo in combinations(sorted(remaining), size):
                if sum(items[i][1] for i in combo) % mod == 0:
                    found = list(combo)
                    break
            if found is not None:
                groups.append(found)
                remaining.difference_update(found)
                changed = True
                break
    if remaining:
        groups.append(sorted(remaining))
    return groups


def test_involution(items: list[tuple[int, int]], mod: int, name: str) -> tuple[bool, list[str]]:
    by_n = {n: residue for n, residue in items}
    used: set[int] = set()
    ok = True
    messages: list[str] = []
    for n, residue in sorted(by_n.items()):
        if n in used:
            continue
        if name == "14-n":
            m = 14 - n
        elif name == "15-n":
            m = 15 - n
        elif name == "adjacent":
            m = n + 1 if n % 2 == 0 else n - 1
        else:
            raise ValueError(name)
        if m not in by_n:
            ok = False
            messages.append(f"n={n} sem_par={m} residue={residue}")
            used.add(n)
            continue
        pair_sum = (residue + by_n[m]) % mod
        if pair_sum:
            ok = False
            messages.append(f"n={n},m={m} soma={pair_sum}")
        else:
            messages.append(f"n={n},m={m} soma=0")
        used.add(n)
        used.add(m)
    return ok, messages


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--primes",
        nargs="+",
        type=int,
        default=DEFAULT_PRIMES,
        help="Primos p == 1 mod 4 a auditar. Default: 61 73 89.",
    )
    args = parser.parse_args()
    primes = args.primes

    pattern_rows: list[dict[str, object]] = []
    summary_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: o fechamento e7+e8 modulo p-5 por padroes sobrevive em primos maiores",
        "arquivo_teorico: teorias/red_team_e7_e8_padroes_primos_maiores_v1.md",
        "arquivo_teste: validacoes/red_team_e7_e8_padroes_primos_maiores.py",
        "entrada: 14 fatores de c4(Gamma_e), dominio D4, primos maiores informados por --primes",
        "criterio_sucesso: e7+e8_res=0 modulo p-5 e sanity D4 em todos os primos",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={primes}",
        "",
        "[POR_PRIMO]",
    ]

    sanity_all = True
    e7e8_all = True
    small_groups_all = True
    simple_all = True
    for p in primes:
        mod = p - 5
        counts = pattern_counts(p)
        d4_ok = sum(counts.values()) == expected_d4_count(p)
        e7 = degree_total_from_patterns(counts, 7)
        e8 = degree_total_from_patterns(counts, 8)
        nonzero_items: list[tuple[int, int]] = []
        nonzero_details: list[tuple[int, int, int, int, int]] = []
        patternwise_div = True
        for zeros, negs in sorted(counts):
            count = counts[(zeros, negs)]
            coeff = coeff_e7_e8(zeros, negs)
            contribution = count * coeff
            residue = contribution % mod
            divisible = residue == 0
            if not divisible:
                patternwise_div = False
                nonzero_items.append((negs, residue))
                nonzero_details.append((zeros, negs, count, coeff, residue))
            pattern_rows.append(
                {
                    "p": p,
                    "mod": mod,
                    "zeros": zeros,
                    "negs": negs,
                    "count": count,
                    "coeff_e7_e8": coeff,
                    "contribution": contribution,
                    "residue": residue,
                    "divisible": divisible,
                }
            )

        total_res = (e7 + e8) % mod
        groups = zero_sum_subsets(nonzero_items, mod)
        involutions = {
            name: test_involution(nonzero_items, mod, name)
            for name in ["14-n", "15-n", "adjacent"]
        }
        if patternwise_div:
            classification = "padrao_a_padrao"
        elif any(ok for ok, _messages in involutions.values()):
            classification = "involucao_simples"
        elif all(sum(nonzero_items[i][1] for i in group) % mod == 0 for group in groups):
            classification = "agrupamentos_pequenos"
        else:
            classification = "cancelamento_global_sem_pareamento"

        sanity_all = sanity_all and d4_ok
        e7e8_all = e7e8_all and total_res == 0
        small_groups_all = small_groups_all and classification in {
            "padrao_a_padrao",
            "involucao_simples",
            "agrupamentos_pequenos",
        }
        simple_all = simple_all and classification in {"padrao_a_padrao", "involucao_simples"}

        lines.append(
            f"p={p} mod={mod} d4_ok={d4_ok} pattern_count={len(counts)} "
            f"e7_res={e7 % mod} e8_res={e8 % mod} e7e8_res={total_res} "
            f"patternwise_div={patternwise_div} nonzero_count={len(nonzero_items)} "
            f"classification={classification}"
        )
        if nonzero_details:
            lines.append(f"  residuos_naozero={nonzero_details}")
        for name, (ok, messages) in involutions.items():
            lines.append(f"  involucao={name} ok={ok} detalhes={messages}")
        lines.append("  grupos_zero=" + str([[nonzero_items[i] for i in group] for group in groups]))

        summary_rows.append(
            {
                "p": p,
                "mod": mod,
                "d4_ok": d4_ok,
                "pattern_count": len(counts),
                "e7_residue": e7 % mod,
                "e8_residue": e8 % mod,
                "e7e8_residue": total_res,
                "patternwise_div": patternwise_div,
                "nonzero_count": len(nonzero_items),
                "classification": classification,
                "involution_14_minus_n": involutions["14-n"][0],
                "involution_15_minus_n": involutions["15-n"][0],
                "involution_adjacent": involutions["adjacent"][0],
                "zero_groups": str([[nonzero_items[i] for i in group] for group in groups]),
            }
        )

        with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = [
                "p",
                "mod",
                "zeros",
                "negs",
                "count",
                "coeff_e7_e8",
                "contribution",
                "residue",
                "divisible",
            ]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(pattern_rows)

        with SUMMARY_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = [
                "p",
                "mod",
                "d4_ok",
                "pattern_count",
                "e7_residue",
                "e8_residue",
                "e7e8_residue",
                "patternwise_div",
                "nonzero_count",
                "classification",
                "involution_14_minus_n",
                "involution_15_minus_n",
                "involution_adjacent",
                "zero_groups",
            ]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(summary_rows)

        OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
        print(lines[-1], flush=True)

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "zeros",
            "negs",
            "count",
            "coeff_e7_e8",
            "contribution",
            "residue",
            "divisible",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(pattern_rows)

    with SUMMARY_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "d4_ok",
            "pattern_count",
            "e7_residue",
            "e8_residue",
            "e7e8_residue",
            "patternwise_div",
            "nonzero_count",
            "classification",
            "involution_14_minus_n",
            "involution_15_minus_n",
            "involution_adjacent",
            "zero_groups",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(summary_rows)

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if sanity_all and e7e8_all else 'FALHOU'}",
            f"resultado_obtido: {'fechamento_sobreviveu_primos_maiores' if e7e8_all else 'fechamento_falhou'}",
            f"sanity_all={sanity_all}",
            f"e7e8_all={e7e8_all}",
            f"simple_all={simple_all}",
            f"small_groups_all={small_groups_all}",
            "limite_da_validacao: os primos auditados nesta execucao nao provam lei geral; agrupamentos pequenos nao sao prova canonica; nao valida X_k/W_3",
            "proximo_passo: se houver falha, contra-auditar o primeiro contraexemplo por caminho independente antes de interpretar",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if sanity_all and e7e8_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
