#!/usr/bin/env python3
"""
Analise cruzada: fibra quadratica x dominio de produto.

Para cada composto sobrevivente a roda M:
  target = n mod M
  fibra_quadratica = target^2 mod M
  par_produto = (SPF(n) mod M, (n/SPF(n)) mod M)

O objetivo e medir se a compressao quadratica ganha poder de separacao quando
combinada aos portais de produto.

Uso:
  python3 analise_cruzada_quadratico_produto.py [N]

Padrao: N=1000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd, log2
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_N = 1_000_000
MODULES = [30, 210, 2310]


def sieve_spf(limit: int) -> tuple[list[int], list[bool]]:
    spf = list(range(limit + 1))
    is_prime = [False, False] + [True] * (limit - 1)
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, limit + 1, i):
                is_prime[j] = False
                if spf[j] == j:
                    spf[j] = i
    return spf, is_prime


def omega_with_multiplicity(n: int, spf: list[int]) -> int:
    count = 0
    while n > 1:
        p = spf[n]
        count += 1
        n //= p
    return count


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def entropy(counter: Counter) -> float:
    total = sum(counter.values())
    if total == 0:
        return 0.0
    value = 0.0
    for count in counter.values():
        p = count / total
        value -= p * log2(p)
    return value


def sorted_pair(a: int, b: int) -> tuple[int, int]:
    return (a, b) if a <= b else (b, a)


def analyze_module(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    unit_set = set(units(m))
    q_classes = sorted({(r * r) % m for r in unit_set})

    by_q: dict[int, Counter] = {q: Counter() for q in q_classes}
    by_q_ordered: dict[int, Counter] = {q: Counter() for q in q_classes}
    type_by_q: dict[int, Counter] = {q: Counter() for q in q_classes}
    type_by_cell: dict[tuple[int, tuple[int, int]], Counter] = defaultdict(Counter)
    target_by_q: dict[int, Counter] = {q: Counter() for q in q_classes}
    examples: dict[tuple[int, tuple[int, int]], list[int]] = defaultdict(list)

    total_composites = 0
    total_semiprimes = 0

    for n in range(2, limit + 1):
        target = n % m
        if target not in unit_set or is_prime[n]:
            continue

        total_composites += 1
        omega = omega_with_multiplicity(n, spf)
        kind = "semiprime" if omega == 2 else "composite_3plus"
        if kind == "semiprime":
            total_semiprimes += 1

        p = spf[n]
        cofactor = n // p
        pair_ordered = (p % m, cofactor % m)
        pair = sorted_pair(*pair_ordered)
        q = (target * target) % m

        by_q[q][pair] += 1
        by_q_ordered[q][pair_ordered] += 1
        type_by_q[q][kind] += 1
        type_by_cell[(q, pair)][kind] += 1
        target_by_q[q][target] += 1
        if len(examples[(q, pair)]) < 4:
            examples[(q, pair)].append(n)

    q_rows = []
    for q in q_classes:
        total = sum(by_q[q].values())
        top_pair, top_count = by_q[q].most_common(1)[0] if by_q[q] else (None, 0)
        semiprime = type_by_q[q]["semiprime"]
        share = semiprime / total if total else 0.0
        unique_pairs = len(by_q[q])
        q_rows.append(
            {
                "q": q,
                "total": total,
                "semiprime": semiprime,
                "composite_3plus": type_by_q[q]["composite_3plus"],
                "semiprime_share": share,
                "unique_pairs": unique_pairs,
                "top_pair": top_pair,
                "top_count": top_count,
                "top_coverage": top_count / total if total else 0.0,
                "pair_entropy": entropy(by_q[q]),
                "top_targets": target_by_q[q].most_common(6),
            }
        )

    cell_rows = []
    for (q, pair), counts in type_by_cell.items():
        total = counts["semiprime"] + counts["composite_3plus"]
        if total < 20:
            continue
        share = counts["semiprime"] / total
        baseline = total_semiprimes / total_composites if total_composites else 0.0
        cell_rows.append(
            {
                "q": q,
                "pair": pair,
                "total": total,
                "semiprime": counts["semiprime"],
                "composite_3plus": counts["composite_3plus"],
                "semiprime_share": share,
                "lift_vs_baseline": share - baseline,
                "examples": examples[(q, pair)],
            }
        )

    high_semiprime = sorted(cell_rows, key=lambda row: (row["semiprime_share"], row["total"]), reverse=True)[:12]
    low_semiprime = sorted(cell_rows, key=lambda row: (row["semiprime_share"], -row["total"]))[:12]
    dominant_cells = sorted(cell_rows, key=lambda row: row["total"], reverse=True)[:12]

    return {
        "m": m,
        "q_classes": len(q_classes),
        "total_composites": total_composites,
        "total_semiprimes": total_semiprimes,
        "baseline_semiprime_share": total_semiprimes / total_composites if total_composites else 0.0,
        "q_rows": q_rows,
        "high_semiprime": high_semiprime,
        "low_semiprime": low_semiprime,
        "dominant_cells": dominant_cells,
    }


def fmt_pair(pair: object) -> str:
    if pair is None:
        return "-"
    return str(pair)


def markdown_report(limit: int, analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Análise Cruzada — Fibra Quadrática × Produto")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Script: `../codigos/analise_cruzada_quadratico_produto.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite analisado: `{limit}`")
    lines.append(f"- Módulos: `{', '.join(str(m) for m in MODULES)}`")
    lines.append("- Para cada composto coprimo a M, mede-se `q=(n mod M)^2 mod M` e o par `(SPF mod M, cofactor mod M)`.")
    lines.append("- Células com menos de 20 exemplos são excluídas dos rankings extremos para reduzir ruído.")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Resumo global")
    lines.append("")
    lines.append("| M | classes q | compostos | semiprimos | share semiprimo base |")
    lines.append("|---:|---:|---:|---:|---:|")
    for a in analyses:
        lines.append(
            f"| {a['m']} | {a['q_classes']} | {a['total_composites']} | {a['total_semiprimes']} | "
            f"{a['baseline_semiprime_share']:.6f} |"
        )
    lines.append("")

    for a in analyses:
        lines.append(f"## M = {a['m']}")
        lines.append("")
        lines.append("### Por fibra quadrática")
        lines.append("")
        lines.append("| q | total | semiprime share | pares únicos | top par | cobertura top par | entropia pares | targets principais |")
        lines.append("|---:|---:|---:|---:|---|---:|---:|---|")
        for row in a["q_rows"]:  # type: ignore[index]
            lines.append(
                f"| {row['q']} | {row['total']} | {row['semiprime_share']:.6f} | {row['unique_pairs']} | "
                f"{fmt_pair(row['top_pair'])} | {row['top_coverage']:.6f} | {row['pair_entropy']:.4f} | {row['top_targets']} |"
            )
        lines.append("")

        lines.append("### Células com maior share de semiprimos")
        lines.append("")
        lines.append("| q | par | total | share semiprimo | lift vs base | exemplos |")
        lines.append("|---:|---|---:|---:|---:|---|")
        for row in a["high_semiprime"]:  # type: ignore[index]
            lines.append(
                f"| {row['q']} | {row['pair']} | {row['total']} | {row['semiprime_share']:.6f} | "
                f"{row['lift_vs_baseline']:.6f} | {row['examples']} |"
            )
        lines.append("")

        lines.append("### Células com menor share de semiprimos")
        lines.append("")
        lines.append("| q | par | total | share semiprime | lift vs base | exemplos |")
        lines.append("|---:|---|---:|---:|---:|---|")
        for row in a["low_semiprime"]:  # type: ignore[index]
            lines.append(
                f"| {row['q']} | {row['pair']} | {row['total']} | {row['semiprime_share']:.6f} | "
                f"{row['lift_vs_baseline']:.6f} | {row['examples']} |"
            )
        lines.append("")

        lines.append("### Células dominantes por volume")
        lines.append("")
        lines.append("| q | par | total | share semiprimo | exemplos |")
        lines.append("|---:|---|---:|---:|---|")
        for row in a["dominant_cells"]:  # type: ignore[index]
            lines.append(
                f"| {row['q']} | {row['pair']} | {row['total']} | {row['semiprime_share']:.6f} | {row['examples']} |"
            )
        lines.append("")

    lines.append("## Leituras iniciais")
    lines.append("")
    lines.append("- O cruzamento é mais informativo que a fibra quadrática isolada quando alguma célula tem lift relevante contra o share base.")
    lines.append("- Células de alto share de semiprimos são candidatas para fatoração; células de baixo share ajudam a descartar regiões ruins.")
    lines.append("- Células dominantes por volume mostram onde os compostos intra-vazio realmente se acumulam.")
    lines.append("")
    lines.append("## Próximos passos")
    lines.append("")
    lines.append("1. Repetir em `N=10_000_000` para testar estabilidade dos lifts.")
    lines.append("2. Separar pares ordenados e não ordenados; SPF ordenado pode carregar mais informação.")
    lines.append("3. Medir targets específicos: `1`, `M-1`, `P# + 1 mod M` e residues de semiprimos escolhidos.")
    lines.append("4. Criar um filtro experimental: dado um target, ordenar portais por probabilidade empírica.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_N
    spf, is_prime = sieve_spf(limit)
    analyses = [analyze_module(m, limit, spf, is_prime) for m in MODULES]
    report = markdown_report(limit, analyses)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"cruzamento_quadratico_produto_N{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
