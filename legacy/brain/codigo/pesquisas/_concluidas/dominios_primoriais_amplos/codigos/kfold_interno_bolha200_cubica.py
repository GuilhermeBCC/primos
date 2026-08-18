#!/usr/bin/env python3
"""
K-fold interno dentro da bolha cubica X=200.

Objetivo:
  Separar robustez real de efeito de suporte baixo em dominios da camada
  propria de zeta(3).

Universo:
  n em (200, 200^3] sobrevivente ao crivo por p <= 200.

Rotulo:
  proper    = Omega(n)=2
  inherited = Omega(n)=1

Dominios:
  - M30/M210/M2310 quadratico_spf
  - M30/M210/M2310 cubico_spf
  - M2310 cubico_classe como controle geometrico puro

Uso:
  python3 kfold_interno_bolha200_cubica.py [WINDOWS]

Padrao:
  WINDOWS=8
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
X = 200
TOP = X**3
DEFAULT_WINDOWS = 8
MODULES = (30, 210, 2310)
DOMAINS = (
    "quadratico_spf",
    "cubico_spf",
)
EXTRA_CONTROLS = ("M2310 cubico_classe",)
MIN_TOTAL = {
    30: {"quadratico_spf": 100, "cubico_spf": 100},
    210: {"quadratico_spf": 50, "cubico_spf": 50},
    2310: {"quadratico_spf": 20, "cubico_spf": 20},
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
    parts = label.split()
    m = int(parts[0][1:])
    domain = parts[1]
    r = n % m
    p_mod = spf[n] % m
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    if domain == "cubico_classe":
        return pow(r, 3, m)
    raise ValueError(f"Dominio desconhecido: {label}")


def min_total_for(label: str) -> int:
    parts = label.split()
    m = int(parts[0][1:])
    domain = parts[1]
    if domain == "cubico_classe":
        return 1
    return MIN_TOTAL[m][domain]


def labels() -> list[str]:
    out = [f"M{m} {domain}" for m in MODULES for domain in DOMAINS]
    out.extend(EXTRA_CONTROLS)
    return out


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


def train(window_ids: list[int], records: dict[int, list[tuple[int, bool]]], spf: list[int]) -> dict[str, dict[str, object]]:
    global_counts: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {label: defaultdict(Counter) for label in labels()}
    for wid in window_ids:
        for n, is_proper in records[wid]:
            update(global_counts, is_proper)
            for label in labels():
                m = int(label.split()[0][1:])
                if gcd(n, m) != 1:
                    continue
                update(counters[label][key_for(label, n, spf)], is_proper)

    baseline = share(global_counts)
    models: dict[str, dict[str, object]] = {}
    for label in labels():
        min_total = min_total_for(label)
        scores = {
            key: share(counter) - baseline
            for key, counter in counters[label].items()
            if counter["total"] >= min_total
        }
        models[label] = {
            "baseline": baseline,
            "min_total": min_total,
            "scores": scores,
            "cells": len(scores),
        }
    return models


def evaluate(test_id: int, records: dict[int, list[tuple[int, bool]]], models: dict[str, dict[str, object]], spf: list[int]) -> dict[str, dict[str, float]]:
    global_counts: Counter = Counter()
    covered: dict[str, Counter] = {label: Counter() for label in labels()}
    by_score: dict[str, dict[float, Counter]] = {label: defaultdict(Counter) for label in labels()}

    for n, is_proper in records[test_id]:
        update(global_counts, is_proper)
        for label in labels():
            m = int(label.split()[0][1:])
            if gcd(n, m) != 1:
                continue
            scores = models[label]["scores"]  # type: ignore[assignment]
            key = key_for(label, n, spf)
            if key not in scores:
                continue
            score = scores[key]
            update(covered[label], is_proper)
            update(by_score[label][score], is_proper)

    baseline = share(global_counts)
    result: dict[str, dict[str, float]] = {}
    for label in labels():
        counts = covered[label]
        rows = list(by_score[label].items())
        if rows and counts["total"]:
            top10 = weighted_bucket(rows, 0.10, reverse=True)
            bottom10 = weighted_bucket(rows, 0.10, reverse=False)
            coverage = counts["total"] / global_counts["total"] if global_counts["total"] else 0.0
        else:
            top10 = bottom10 = coverage = 0.0
        result[label] = {
            "baseline": baseline,
            "coverage": coverage,
            "cells": float(models[label]["cells"]),
            "top10": top10,
            "bottom10": bottom10,
            "spread": top10 - bottom10,
            "lift_top": top10 - baseline,
            "lift_bottom": bottom10 - baseline,
        }
    return result


def aggregate(folds: list[dict[str, object]]) -> dict[str, dict[str, float]]:
    out: dict[str, dict[str, float]] = {}
    wins = Counter()
    for fold in folds:
        summaries = fold["summaries"]  # type: ignore[assignment]
        winner = max(summaries.items(), key=lambda item: item[1]["spread"])[0]
        wins[winner] += 1
    for label in labels():
        rows = [fold["summaries"][label] for fold in folds]  # type: ignore[index]
        spreads = [row["spread"] for row in rows]
        coverages = [row["coverage"] for row in rows]
        out[label] = {
            "mean_spread": sum(spreads) / len(spreads),
            "min_spread": min(spreads),
            "max_spread": max(spreads),
            "mean_coverage": sum(coverages) / len(coverages),
            "wins": float(wins[label]),
        }
    return out


def build_report(windows: int, records: dict[int, list[tuple[int, bool]]], folds: list[dict[str, object]]) -> str:
    agg = aggregate(folds)
    lines: list[str] = []
    lines.append("# K-fold Interno da Bolha X=200")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/kfold_interno_bolha200_cubica.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append("- Bolha fixa: `(200, 200^3]`.")
    lines.append("- Positivo: `Omega=2`, camada propria de `zeta(3)`.")
    lines.append("- Negativo: `Omega=1`, camada herdada de `zeta(2)`.")
    lines.append("- Produto excluido.")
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
    lines.append("## Resultado por fold")
    lines.append("")
    lines.append("| treino | teste janela | dominio | baseline | cobertura | celulas | top 10% | bottom 10% | spread |")
    lines.append("|---|---:|---|---:|---:|---:|---:|---:|---:|")
    for fold in folds:
        train_label = ",".join(str(w) for w in fold["train_windows"])  # type: ignore[index]
        summaries = fold["summaries"]  # type: ignore[assignment]
        for label, row in sorted(summaries.items(), key=lambda item: item[1]["spread"], reverse=True):
            lines.append(
                f"| {train_label} | {fold['test_window']} | {label} | {row['baseline']:.6f} | "
                f"{row['coverage']:.6f} | {int(row['cells'])} | {row['top10']:.6f} | "
                f"{row['bottom10']:.6f} | {row['spread']:.6f} |"
            )
    lines.append("")
    lines.append("## Agregado")
    lines.append("")
    lines.append("| dominio | media spread | min spread | max spread | cobertura media | vitorias |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for label, row in sorted(agg.items(), key=lambda item: item[1]["mean_spread"], reverse=True):
        lines.append(
            f"| {label} | {row['mean_spread']:.6f} | {row['min_spread']:.6f} | "
            f"{row['max_spread']:.6f} | {row['mean_coverage']:.6f} | {int(row['wins'])} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- Este teste fixa a escala `X=200`, então reduz o viés de treinar em bolhas pequenas.")
    lines.append("- Dominios com alta media, min spread positivo e cobertura alta sao candidatos mais robustos.")
    lines.append("- `M2310 cubico_classe` permanece como controle geometrico puro.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    windows = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_WINDOWS
    if windows < 3:
        raise SystemExit("Use pelo menos 3 janelas")
    spf = sieve_spf(TOP)
    records = build_records(spf, windows)
    folds: list[dict[str, object]] = []
    for test_id in range(1, windows):
        train_ids = list(range(test_id))
        models = train(train_ids, records, spf)
        summaries = evaluate(test_id, records, models, spf)
        folds.append(
            {
                "train_windows": train_ids,
                "test_window": test_id,
                "summaries": summaries,
            }
        )

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"kfold_interno_bolha200_cubica_W{windows}_2026-05-08.md"
    report = build_report(windows, records, folds)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
