#!/usr/bin/env python3
"""
Ranking de portais condicionados por modulo.

Para compostos coprimos a M:
  q = (n mod M)^2 mod M
  portal_ordenado = (SPF(n) mod M, (n/SPF(n)) mod M)
  portal_nao_ordenado = sort(portal_ordenado)
  familia_spf = SPF(n) mod M

O ranking mede quais celulas concentram mais ou menos semiprimos que a
linha-base do modulo e que a linha-base da propria fibra quadratica.

Uso:
  python3 ranking_portais_condicionados.py [N]

Padrao: N=10000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import (
    MODULES,
    omega_with_multiplicity,
    sieve_spf,
    sorted_pair,
    units,
)


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_N = 10_000_000
MIN_TOTAL = {
    30: 5_000,
    210: 1_000,
    2310: 200,
}


def update_counter(counter: Counter, is_semiprime: bool) -> None:
    counter["total"] += 1
    if is_semiprime:
        counter["semiprime"] += 1
    else:
        counter["composite_3plus"] += 1


def summarize(counter: Counter, baseline: float, q_baseline: float) -> dict[str, float]:
    total = counter["total"]
    semiprime = counter["semiprime"]
    share = semiprime / total if total else 0.0
    return {
        "total": float(total),
        "semiprime": float(semiprime),
        "share": share,
        "lift_global": share - baseline,
        "lift_q": share - q_baseline,
    }


def analyze_module(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    unit_set = set(units(m))
    global_counts: Counter = Counter()
    q_counts: dict[int, Counter] = defaultdict(Counter)
    ordered: dict[tuple[int, tuple[int, int]], Counter] = defaultdict(Counter)
    unordered: dict[tuple[int, tuple[int, int]], Counter] = defaultdict(Counter)
    spf_family: dict[tuple[int, int], Counter] = defaultdict(Counter)
    examples: dict[tuple[str, object], list[int]] = defaultdict(list)

    for n in range(2, limit + 1):
        target = n % m
        if target not in unit_set or is_prime[n]:
            continue

        p = spf[n]
        cofactor = n // p
        omega = omega_with_multiplicity(n, spf)
        is_semiprime = omega == 2
        q = (target * target) % m
        ordered_pair = (p % m, cofactor % m)
        unordered_pair = sorted_pair(*ordered_pair)
        spf_mod = p % m

        update_counter(global_counts, is_semiprime)
        update_counter(q_counts[q], is_semiprime)
        update_counter(ordered[(q, ordered_pair)], is_semiprime)
        update_counter(unordered[(q, unordered_pair)], is_semiprime)
        update_counter(spf_family[(q, spf_mod)], is_semiprime)

        for kind, key in (
            ("ordered", (q, ordered_pair)),
            ("unordered", (q, unordered_pair)),
            ("spf", (q, spf_mod)),
        ):
            ex_key = (kind, key)
            if len(examples[ex_key]) < 4:
                examples[ex_key].append(n)

    baseline = global_counts["semiprime"] / global_counts["total"]
    q_baselines = {
        q: counts["semiprime"] / counts["total"]
        for q, counts in q_counts.items()
        if counts["total"]
    }

    def ranked_cells(source: dict[object, Counter], min_total: int) -> list[dict[str, object]]:
        rows: list[dict[str, object]] = []
        for key, counts in source.items():
            q = key[0]  # type: ignore[index]
            if counts["total"] < min_total:
                continue
            stats = summarize(counts, baseline, q_baselines[q])
            rows.append({"key": key, **stats})
        return rows

    min_total = MIN_TOTAL[m]
    ordered_rows = ranked_cells(ordered, min_total)
    unordered_rows = ranked_cells(unordered, min_total)
    spf_rows = ranked_cells(spf_family, max(min_total, 500))

    def positive(rows: list[dict[str, object]]) -> list[dict[str, object]]:
        return sorted(rows, key=lambda row: (row["lift_global"], row["total"]), reverse=True)[:12]

    def negative(rows: list[dict[str, object]]) -> list[dict[str, object]]:
        return sorted(rows, key=lambda row: (row["lift_global"], -row["total"]))[:12]

    return {
        "m": m,
        "limit": limit,
        "min_total": min_total,
        "global_total": global_counts["total"],
        "global_semiprime": global_counts["semiprime"],
        "baseline": baseline,
        "ordered_positive": positive(ordered_rows),
        "ordered_negative": negative(ordered_rows),
        "unordered_positive": positive(unordered_rows),
        "unordered_negative": negative(unordered_rows),
        "spf_positive": positive(spf_rows),
        "spf_negative": negative(spf_rows),
        "examples": examples,
    }


def fmt_key(kind: str, key: object) -> str:
    if kind == "spf":
        q, spf_mod = key  # type: ignore[misc]
        return f"q={q}, SPF={spf_mod}"
    q, pair = key  # type: ignore[misc]
    return f"q={q}, par={pair}"


def example_for(analysis: dict[str, object], kind: str, key: object) -> list[int]:
    examples = analysis["examples"]  # type: ignore[assignment]
    return examples[(kind, key)]


def write_table(lines: list[str], title: str, kind: str, rows: list[dict[str, object]], analysis: dict[str, object]) -> None:
    lines.append(f"### {title}")
    lines.append("")
    lines.append("| chave | total | share semiprimo | lift global | lift na fibra q | exemplos |")
    lines.append("|---|---:|---:|---:|---:|---|")
    for row in rows:
        key = row["key"]
        lines.append(
            f"| {fmt_key(kind, key)} | {int(row['total'])} | {row['share']:.6f} | "
            f"{row['lift_global']:.6f} | {row['lift_q']:.6f} | {example_for(analysis, kind, key)} |"
        )
    if not rows:
        lines.append("| - | - | - | - | - | - |")
    lines.append("")


def markdown(limit: int, analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Ranking de Portais Condicionados")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/ranking_portais_condicionados.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite analisado: `{limit}`")
    lines.append("- O ranking usa compostos coprimos ao módulo e separa semiprimos de compostos com 3+ fatores primos, contando multiplicidade.")
    lines.append("- `lift global` compara contra o share semiprimo do módulo; `lift na fibra q` compara contra a própria fibra quadrática.")
    lines.append("- O portal ordenado preserva a posição do SPF; o portal não ordenado mede apenas o produto modular.")
    lines.append("")
    lines.append("## Linhas-base")
    lines.append("")
    lines.append("| M | min total célula | compostos | semiprimos | share semiprimo base |")
    lines.append("|---:|---:|---:|---:|---:|")
    for analysis in analyses:
        lines.append(
            f"| {analysis['m']} | {analysis['min_total']} | {analysis['global_total']} | "
            f"{analysis['global_semiprime']} | {analysis['baseline']:.6f} |"
        )
    lines.append("")

    for analysis in analyses:
        lines.append(f"## M = {analysis['m']}")
        lines.append("")
        write_table(lines, "Portais ordenados de maior share", "ordered", analysis["ordered_positive"], analysis)
        write_table(lines, "Portais ordenados de menor share", "ordered", analysis["ordered_negative"], analysis)
        write_table(lines, "Portais não ordenados de maior share", "unordered", analysis["unordered_positive"], analysis)
        write_table(lines, "Portais não ordenados de menor share", "unordered", analysis["unordered_negative"], analysis)
        write_table(lines, "Famílias SPF de maior share", "spf", analysis["spf_positive"], analysis)
        write_table(lines, "Famílias SPF de menor share", "spf", analysis["spf_negative"], analysis)

    lines.append("## Leitura")
    lines.append("")
    lines.append("- Em `M=30`, portais de maior e menor share têm suporte alto e são adequados para o primeiro classificador experimental.")
    lines.append("- Em `M=210`, os portais de menor share com SPF residue `11` aparecem como candidatos a filtro de descarte.")
    lines.append("- Em `M=2310`, a agregação por família SPF é mais prudente que usar células extremas individuais; com suporte mínimo, os melhores portais individuais ainda podem ficar abaixo da linha-base.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Testar um classificador simples por ranking: dado `n`, calcular `q`, `SPF mod M` quando disponível e estimar se a região é favorável ou desfavorável para semiprimos.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_N
    spf, is_prime = sieve_spf(limit)
    analyses = [analyze_module(m, limit, spf, is_prime) for m in MODULES]
    out = RESULTS / f"ranking_portais_condicionados_N{limit}_2026-05-08.md"
    out.write_text(markdown(limit, analyses), encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(out.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
