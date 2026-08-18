#!/usr/bin/env python3
"""
Testa extrapolacao dos dois controles candidatos de zeta(3).

Treino:
  Bolha X=200, n em (200, 200^3], sobrevivente ao crivo por p <= 200.

Teste externo:
  Cascas numericas acima de 200^3:
    (200^3, 220^3] com crivo p <= 220
    (220^3, 240^3] com crivo p <= 240
    (240^3, 250^3] com crivo p <= 250

Controles:
  - M2310 quadratico_spf, min_total=3
  - M210 cubico_spf, min_total=10

Uso:
  python3 extrapolar_controles_zeta3.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
TRAIN_X = 200
TEST_SHELLS = (
    (200, 220),
    (220, 240),
    (240, 250),
)
CONTROLS = (
    ("M2310 quadratico_spf", 3),
    ("M210 cubico_spf", 10),
)
MAX_TOP = TEST_SHELLS[-1][1] ** 3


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
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    raise ValueError(f"Dominio desconhecido: {label}")


def records_for_bubble(x: int, spf: list[int]) -> list[tuple[int, bool]]:
    top = x**3
    records: list[tuple[int, bool]] = []
    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def records_for_shell(lo_x: int, hi_x: int, spf: list[int]) -> list[tuple[int, bool]]:
    lo = lo_x**3
    hi = hi_x**3
    records: list[tuple[int, bool]] = []
    for n in range(lo + 1, hi + 1):
        if spf[n] <= hi_x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def train(label: str, min_total: int, records: list[tuple[int, bool]], spf: list[int]) -> dict[str, object]:
    global_counts: Counter = Counter()
    counters: dict[object, Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(global_counts, is_proper)
        update(counters[key_for(label, n, spf)], is_proper)
    baseline = share(global_counts)
    scores = {
        key: share(counter) - baseline
        for key, counter in counters.items()
        if counter["total"] >= min_total
    }
    return {
        "label": label,
        "min_total": min_total,
        "baseline": baseline,
        "scores": scores,
        "cells": len(scores),
    }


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


def evaluate(model: dict[str, object], records: list[tuple[int, bool]], spf: list[int]) -> dict[str, float]:
    global_counts: Counter = Counter()
    covered: Counter = Counter()
    by_score: dict[float, Counter] = defaultdict(Counter)
    label = str(model["label"])
    scores = model["scores"]  # type: ignore[assignment]
    for n, is_proper in records:
        update(global_counts, is_proper)
        key = key_for(label, n, spf)
        if key not in scores:
            continue
        score = scores[key]
        update(covered, is_proper)
        update(by_score[score], is_proper)

    rows = list(by_score.items())
    baseline = share(global_counts)
    if rows and covered["total"]:
        top10 = weighted_bucket(rows, 0.10, reverse=True)
        bottom10 = weighted_bucket(rows, 0.10, reverse=False)
        coverage = covered["total"] / global_counts["total"] if global_counts["total"] else 0.0
    else:
        top10 = bottom10 = coverage = 0.0
    return {
        "baseline": baseline,
        "coverage": coverage,
        "top10": top10,
        "bottom10": bottom10,
        "spread": top10 - bottom10,
        "lift_top": top10 - baseline,
        "lift_bottom": bottom10 - baseline,
        "records": float(global_counts["total"]),
        "proper": float(global_counts["proper"]),
    }


def aggregate(rows: list[dict[str, object]]) -> dict[str, dict[str, float]]:
    out: dict[str, dict[str, float]] = {}
    labels = sorted({str(row["label"]) for row in rows})
    for label in labels:
        subset = [row for row in rows if row["label"] == label]
        spreads = [float(row["spread"]) for row in subset]
        coverages = [float(row["coverage"]) for row in subset]
        out[label] = {
            "mean_spread": sum(spreads) / len(spreads),
            "min_spread": min(spreads),
            "max_spread": max(spreads),
            "mean_coverage": sum(coverages) / len(coverages),
        }
    return out


def build_report(train_records: list[tuple[int, bool]], models: list[dict[str, object]], shell_records: dict[tuple[int, int], list[tuple[int, bool]]], rows: list[dict[str, object]]) -> str:
    agg = aggregate(rows)
    lines: list[str] = []
    lines.append("# Extrapolacao Externa dos Controles zeta(3)")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/extrapolar_controles_zeta3.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    proper_train = sum(1 for _, is_proper in train_records if is_proper)
    lines.append("## Treino")
    lines.append("")
    lines.append(f"- Bolha: `X={TRAIN_X}`, topo `{TRAIN_X**3}`.")
    lines.append(f"- Registros: `{len(train_records)}`.")
    lines.append(f"- `Omega=2`: `{proper_train}` (`{proper_train / len(train_records):.6f}`).")
    lines.append("")
    lines.append("## Modelos treinados")
    lines.append("")
    lines.append("| controle | min_total | celulas | baseline treino |")
    lines.append("|---|---:|---:|---:|")
    for model in models:
        lines.append(
            f"| {model['label']} | {model['min_total']} | {model['cells']} | {model['baseline']:.6f} |"
        )
    lines.append("")
    lines.append("## Cascas externas")
    lines.append("")
    lines.append("| casca | registros | Omega=2 | share proper |")
    lines.append("|---|---:|---:|---:|")
    for shell, records in shell_records.items():
        proper = sum(1 for _, is_proper in records if is_proper)
        lines.append(f"| `{shell[0]}^3..{shell[1]}^3` | {len(records)} | {proper} | {proper / len(records) if records else 0.0:.6f} |")
    lines.append("")
    lines.append("## Resultado externo")
    lines.append("")
    lines.append("| casca | controle | baseline teste | cobertura | top 10% | bottom 10% | spread |")
    lines.append("|---|---|---:|---:|---:|---:|---:|")
    for row in rows:
        lines.append(
            f"| `{row['shell']}` | {row['label']} | {row['baseline']:.6f} | {row['coverage']:.6f} | "
            f"{row['top10']:.6f} | {row['bottom10']:.6f} | {row['spread']:.6f} |"
        )
    lines.append("")
    lines.append("## Agregado")
    lines.append("")
    lines.append("| controle | media spread | min spread | max spread | cobertura media |")
    lines.append("|---|---:|---:|---:|---:|")
    for label, row in sorted(agg.items(), key=lambda item: item[1]["mean_spread"], reverse=True):
        lines.append(
            f"| {label} | {row['mean_spread']:.6f} | {row['min_spread']:.6f} | "
            f"{row['max_spread']:.6f} | {row['mean_coverage']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- Este teste usa cascas numericas acima de `200^3`, portanto avalia extrapolacao fora da bolha de treino.")
    lines.append("- O controle vencedor deve manter spread alto e cobertura alta nas tres cascas.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(MAX_TOP)
    train_records = records_for_bubble(TRAIN_X, spf)
    models = [train(label, min_total, train_records, spf) for label, min_total in CONTROLS]
    shell_records = {shell: records_for_shell(shell[0], shell[1], spf) for shell in TEST_SHELLS}
    rows: list[dict[str, object]] = []
    for shell, records in shell_records.items():
        for model in models:
            result = evaluate(model, records, spf)
            result.update(
                {
                    "shell": f"{shell[0]}^3..{shell[1]}^3",
                    "label": model["label"],
                }
            )
            rows.append(result)

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "extrapolacao_controles_zeta3_200_250_2026-05-08.md"
    report = build_report(train_records, models, shell_records, rows)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
