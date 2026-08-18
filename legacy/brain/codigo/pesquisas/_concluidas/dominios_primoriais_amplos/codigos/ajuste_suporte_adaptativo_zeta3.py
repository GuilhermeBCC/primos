#!/usr/bin/env python3
"""
Ajuste de suporte minimo adaptativo para decidir o controle de zeta(3).

Compara:
  - M210 cubico_spf
  - M210 quadratico_spf
  - M2310 quadratico_spf

Universo:
  bolha fixa X=200, n em (200, 200^3], sobrevivente ao crivo por p <= 200.

Rotulo:
  proper    = Omega(n)=2
  inherited = Omega(n)=1

Metodo:
  - divide a bolha em janelas internas;
  - treina em janelas anteriores e testa na proxima;
  - varre min_total por dominio;
  - calcula score robusto = media_spread * min_spread_positivo * cobertura_media.

Uso:
  python3 ajuste_suporte_adaptativo_zeta3.py [WINDOWS]

Padrao:
  WINDOWS=8
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
X = 200
TOP = X**3
DEFAULT_WINDOWS = 8
LABELS = (
    "M210 cubico_spf",
    "M210 quadratico_spf",
    "M2310 quadratico_spf",
)
SUPPORTS = {
    "M210 cubico_spf": (10, 20, 50, 100, 200, 500, 1000),
    "M210 quadratico_spf": (10, 20, 50, 100, 200, 500, 1000),
    "M2310 quadratico_spf": (3, 5, 10, 20, 50, 100, 200, 500),
}


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    if limit >= 0:
        spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if spf[i] == i:
            for j in range(i * i, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def omega(n: int, spf: list[int]) -> int:
    count = 0
    while n > 1:
        p = spf[n]
        count += 1
        n //= p
    return count


def update(counter: Counter, is_proper: bool) -> None:
    counter["total"] += 1
    if is_proper:
        counter["proper"] += 1
    else:
        counter["inherited"] += 1


def share(counter: Counter) -> float:
    return counter["proper"] / counter["total"] if counter["total"] else 0.0


def key_for(label: str, n: int, spf: list[int]) -> object:
    prefix, domain = label.split()
    m = int(prefix[1:])
    r = n % m
    p_mod = spf[n] % m
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    raise ValueError(f"Dominio desconhecido: {label}")


def window_for(n: int, windows: int) -> int:
    span = TOP - X
    idx = ((n - X - 1) * windows) // span
    return min(windows - 1, max(0, idx))


def build_records(spf: list[int], windows: int) -> dict[int, list[tuple[int, bool]]]:
    records: dict[int, list[tuple[int, bool]]] = {i: [] for i in range(windows)}
    for n in range(X + 1, TOP + 1):
        if spf[n] <= X:
            continue
        om = omega(n, spf)
        if om <= 2:
            records[window_for(n, windows)].append((n, om == 2))
    return records


def weighted_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda item: item[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in rows)
    target = max(1, int(total * fraction))
    picked = Counter()
    seen = 0
    for _, counter in ordered:
        if seen >= target:
            break
        remaining = target - seen
        take = min(counter["total"], remaining)
        if counter["total"]:
            ratio = take / counter["total"]
            picked["total"] += take
            picked["proper"] += counter["proper"] * ratio
            picked["inherited"] += counter["inherited"] * ratio
        seen += take
    return share(picked)


def train(label: str, train_ids: list[int], records: dict[int, list[tuple[int, bool]]], spf: list[int], min_total: int) -> dict[str, object]:
    global_counts: Counter = Counter()
    counters: dict[object, Counter] = defaultdict(Counter)
    for wid in train_ids:
        for n, is_proper in records[wid]:
            update(global_counts, is_proper)
            update(counters[key_for(label, n, spf)], is_proper)

    baseline = share(global_counts)
    scores = {
        key: share(counter) - baseline
        for key, counter in counters.items()
        if counter["total"] >= min_total
    }
    return {
        "baseline": baseline,
        "scores": scores,
        "cells": len(scores),
    }


def evaluate(label: str, test_id: int, records: dict[int, list[tuple[int, bool]]], spf: list[int], model: dict[str, object]) -> dict[str, float]:
    global_counts: Counter = Counter()
    covered: Counter = Counter()
    by_score: dict[float, Counter] = defaultdict(Counter)
    scores = model["scores"]  # type: ignore[assignment]
    for n, is_proper in records[test_id]:
        update(global_counts, is_proper)
        key = key_for(label, n, spf)
        if key not in scores:
            continue
        score = scores[key]
        update(covered, is_proper)
        update(by_score[score], is_proper)

    baseline = share(global_counts)
    rows = list(by_score.items())
    if rows and covered["total"]:
        top10 = weighted_bucket(rows, 0.10, reverse=True)
        bottom10 = weighted_bucket(rows, 0.10, reverse=False)
        coverage = covered["total"] / global_counts["total"] if global_counts["total"] else 0.0
    else:
        top10 = bottom10 = coverage = 0.0
    return {
        "baseline": baseline,
        "coverage": coverage,
        "cells": float(model["cells"]),
        "top10": top10,
        "bottom10": bottom10,
        "spread": top10 - bottom10,
    }


def run_setting(label: str, min_total: int, records: dict[int, list[tuple[int, bool]]], spf: list[int], windows: int) -> dict[str, object]:
    folds = []
    for test_id in range(1, windows):
        train_ids = list(range(test_id))
        model = train(label, train_ids, records, spf, min_total)
        result = evaluate(label, test_id, records, spf, model)
        folds.append(result)

    spreads = [row["spread"] for row in folds]
    coverages = [row["coverage"] for row in folds]
    cells = [row["cells"] for row in folds]
    mean_spread = sum(spreads) / len(spreads)
    min_spread = min(spreads)
    mean_coverage = sum(coverages) / len(coverages)
    mean_cells = sum(cells) / len(cells)
    robust_score = mean_spread * max(min_spread, 0.0) * mean_coverage
    return {
        "label": label,
        "min_total": min_total,
        "mean_spread": mean_spread,
        "min_spread": min_spread,
        "max_spread": max(spreads),
        "mean_coverage": mean_coverage,
        "mean_cells": mean_cells,
        "robust_score": robust_score,
        "folds": folds,
    }


def build_report(windows: int, records: dict[int, list[tuple[int, bool]]], results: list[dict[str, object]]) -> str:
    best_by_label = {}
    for label in LABELS:
        candidates = [row for row in results if row["label"] == label]
        best_by_label[label] = max(candidates, key=lambda row: row["robust_score"])
    best_global = max(results, key=lambda row: row["robust_score"])

    lines: list[str] = []
    lines.append("# Ajuste de Suporte Adaptativo zeta(3)")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/ajuste_suporte_adaptativo_zeta3.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append("- Bolha fixa: `X=200`, topo `8.000.000`.")
    lines.append("- Positivo: `Omega=2`, camada propria de `zeta(3)`.")
    lines.append("- Negativo: `Omega=1`, camada herdada de `zeta(2)`.")
    lines.append("- Score robusto: `media_spread * max(min_spread,0) * cobertura_media`.")
    lines.append(f"- Janelas internas: `{windows}`")
    lines.append("")
    lines.append("## Janelas")
    lines.append("")
    lines.append("| janela | registros | proper Omega=2 | share proper |")
    lines.append("|---:|---:|---:|---:|")
    for wid in range(windows):
        total = len(records[wid])
        proper = sum(1 for _, is_proper in records[wid] if is_proper)
        lines.append(f"| {wid} | {total} | {proper} | {proper / total if total else 0.0:.6f} |")
    lines.append("")
    lines.append("## Melhor ajuste por dominio")
    lines.append("")
    lines.append("| dominio | min_total | media spread | min spread | cobertura media | celulas medias | score robusto |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for label, row in sorted(best_by_label.items(), key=lambda item: item[1]["robust_score"], reverse=True):
        lines.append(
            f"| {label} | {row['min_total']} | {row['mean_spread']:.6f} | {row['min_spread']:.6f} | "
            f"{row['mean_coverage']:.6f} | {row['mean_cells']:.1f} | {row['robust_score']:.6f} |"
        )
    lines.append("")
    lines.append("## Sweep completo")
    lines.append("")
    lines.append("| dominio | min_total | media spread | min spread | cobertura media | celulas medias | score robusto |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for row in sorted(results, key=lambda item: (item["label"], item["min_total"])):
        lines.append(
            f"| {row['label']} | {row['min_total']} | {row['mean_spread']:.6f} | {row['min_spread']:.6f} | "
            f"{row['mean_coverage']:.6f} | {row['mean_cells']:.1f} | {row['robust_score']:.6f} |"
        )
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append(f"O melhor ajuste global pelo score robusto foi `{best_global['label']}` com `min_total={best_global['min_total']}`.")
    lines.append("")
    lines.append("A decisao deve considerar:")
    lines.append("")
    lines.append("- score robusto alto;");
    lines.append("- min spread positivo e alto;");
    lines.append("- cobertura media alta;");
    lines.append("- numero de celulas suficiente para nao virar memorizaçao local.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    windows = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_WINDOWS
    spf = sieve_spf(TOP)
    records = build_records(spf, windows)
    results: list[dict[str, object]] = []
    for label in LABELS:
        for support in SUPPORTS[label]:
            results.append(run_setting(label, support, records, spf, windows))

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"ajuste_suporte_adaptativo_zeta3_W{windows}_2026-05-08.md"
    report = build_report(windows, records, results)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
