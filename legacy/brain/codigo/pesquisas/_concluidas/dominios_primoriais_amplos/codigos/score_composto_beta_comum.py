#!/usr/bin/env python3
"""
Score composto beta_comum.

Diferenca para o beta anterior:
  todos os componentes sao treinados apenas no universo comum coprimo a 2310.

Componentes:
  M=30 ordered
  M=210 spf
  M=2310 spf

Uso:
  python3 score_composto_beta_comum.py [LIMIT] [TRAIN_END]

Padrao:
  LIMIT=10000000, TRAIN_END=5000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import omega_with_multiplicity, sieve_spf, units
from classificador_portais_holdout import feature_key, share, update, weighted_bucket


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_TRAIN_END = 5_000_000
COMPONENTS = (
    {"m": 30, "feature": "ordered", "min_total": 500},
    {"m": 210, "feature": "spf", "min_total": 500},
    {"m": 2310, "feature": "spf", "min_total": 500},
)


def is_common_candidate(n: int, is_prime: list[bool], common_units: set[int]) -> bool:
    return n % 2310 in common_units and not is_prime[n]


def build_key(component: dict[str, object], n: int, spf: list[int]) -> object:
    m = int(component["m"])
    p = spf[n]
    cofactor = n // p
    target = n % m
    q = (target * target) % m
    return feature_key(str(component["feature"]), q, p % m, cofactor % m)


def train(train_end: int, spf: list[int], is_prime: list[bool]) -> tuple[list[dict[str, object]], float]:
    common_units = set(units(2310))
    global_counts: Counter = Counter()
    counters: list[dict[object, Counter]] = [defaultdict(Counter) for _ in COMPONENTS]

    for n in range(2, train_end + 1):
        if not is_common_candidate(n, is_prime, common_units):
            continue
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        update(global_counts, is_semiprime)
        for idx, component in enumerate(COMPONENTS):
            update(counters[idx][build_key(component, n, spf)], is_semiprime)

    baseline = share(global_counts)
    trained: list[dict[str, object]] = []
    for component, by_key in zip(COMPONENTS, counters):
        min_total = int(component["min_total"])
        scores = {
            key: share(counter) - baseline
            for key, counter in by_key.items()
            if counter["total"] >= min_total
        }
        trained.append({**component, "scores": scores, "cells": len(scores), "baseline": baseline})
    return trained, baseline


def evaluate(limit: int, train_end: int, trained: list[dict[str, object]], spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    common_units = set(units(2310))
    global_counts: Counter = Counter()
    combo_counts: Counter = Counter()
    combo_by_score: dict[float, Counter] = defaultdict(Counter)
    strict_counts: Counter = Counter()
    strict_by_score: dict[float, Counter] = defaultdict(Counter)
    single_counts: dict[str, Counter] = {
        f"M{component['m']} {component['feature']}": Counter()
        for component in trained
    }
    single_by_score: dict[str, dict[float, Counter]] = {
        f"M{component['m']} {component['feature']}": defaultdict(Counter)
        for component in trained
    }
    hist: Counter = Counter()

    for n in range(train_end + 1, limit + 1):
        if not is_common_candidate(n, is_prime, common_units):
            continue
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        update(global_counts, is_semiprime)

        values: list[float] = []
        for component in trained:
            label = f"M{component['m']} {component['feature']}"
            scores = component["scores"]  # type: ignore[assignment]
            key = build_key(component, n, spf)
            if key not in scores:
                continue
            value = scores[key]
            values.append(value)
            update(single_counts[label], is_semiprime)
            update(single_by_score[label][value], is_semiprime)

        hist[len(values)] += 1
        if values:
            combo_score = sum(values) / len(values)
            update(combo_counts, is_semiprime)
            update(combo_by_score[combo_score], is_semiprime)
        if len(values) == len(trained):
            combo_score = sum(values) / len(values)
            update(strict_counts, is_semiprime)
            update(strict_by_score[combo_score], is_semiprime)

    def eval_rows(rows_by_score: dict[float, Counter], counts: Counter) -> dict[str, float]:
        rows = list(rows_by_score.items())
        baseline = share(counts)
        top = weighted_bucket(rows, 0.10, reverse=True)
        bottom = weighted_bucket(rows, 0.10, reverse=False)
        return {
            "total": float(counts["total"]),
            "baseline": baseline,
            "top": top,
            "bottom": bottom,
            "spread": top - bottom,
            "coverage": counts["total"] / global_counts["total"] if global_counts["total"] else 0.0,
        }

    singles = {
        label: eval_rows(single_by_score[label], counts)
        for label, counts in single_counts.items()
    }
    return {
        "global": global_counts,
        "combo": eval_rows(combo_by_score, combo_counts),
        "strict": eval_rows(strict_by_score, strict_counts),
        "singles": singles,
        "hist": hist,
    }


def markdown(limit: int, train_end: int, train_baseline: float, trained: list[dict[str, object]], result: dict[str, object]) -> str:
    global_counts = result["global"]  # type: ignore[assignment]
    hist = result["hist"]  # type: ignore[assignment]
    lines: list[str] = []
    lines.append("# Score Composto Beta Comum — Portais Primordiais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/score_composto_beta_comum.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Treino: `[2, {train_end}]`, restrito a compostos coprimos a `2310`.")
    lines.append(f"- Teste: `[{train_end + 1}, {limit}]`, restrito a compostos coprimos a `2310`.")
    lines.append("- Todos os componentes são treinados no mesmo universo comum.")
    lines.append(f"- Linha-base do treino comum: `{train_baseline:.6f}`")
    lines.append("")
    lines.append("## Componentes")
    lines.append("")
    lines.append("| M | feature | min total | células com score |")
    lines.append("|---:|---|---:|---:|")
    for component in trained:
        lines.append(f"| {component['m']} | {component['feature']} | {component['min_total']} | {component['cells']} |")
    lines.append("")
    lines.append("## Cobertura por quantidade de componentes")
    lines.append("")
    lines.append("| componentes disponíveis | quantidade no teste |")
    lines.append("|---:|---:|")
    for count in sorted(hist):
        lines.append(f"| {count} | {hist[count]} |")
    lines.append("")
    lines.append("## Avaliação")
    lines.append("")
    lines.append("| modo | total | cobertura | baseline teste | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    global_total = global_counts["total"]
    global_share = share(global_counts)
    lines.append(f"| universo comum | {global_total} | 1.000000 | {global_share:.6f} | - | - | - | - | - |")
    for label, stats in (("combo disponível", result["combo"]), ("combo estrito 3/3", result["strict"])):
        baseline = stats["baseline"]
        top = stats["top"]
        bottom = stats["bottom"]
        lines.append(
            f"| {label} | {int(stats['total'])} | {stats['coverage']:.6f} | {baseline:.6f} | "
            f"{top:.6f} | {top - baseline:.6f} | {bottom:.6f} | {bottom - baseline:.6f} | {stats['spread']:.6f} |"
        )
    singles = result["singles"]  # type: ignore[assignment]
    for label, stats in singles.items():
        baseline = stats["baseline"]
        top = stats["top"]
        bottom = stats["bottom"]
        lines.append(
            f"| controle {label} | {int(stats['total'])} | {stats['coverage']:.6f} | {baseline:.6f} | "
            f"{top:.6f} | {top - baseline:.6f} | {bottom:.6f} | {bottom - baseline:.6f} | {stats['spread']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- Esta versão remove a diferença de universo entre treino e teste dos componentes.")
    lines.append("- Se o combo disponível superar os controles de maior spread, a combinação adiciona informação; se não superar, o melhor controle isolado deve ser preferido.")
    lines.append("- O modo estrito deve ser lido junto com a cobertura, pois exige presença simultânea dos três scores.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    train_end = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TRAIN_END
    if not 2 <= train_end < limit:
        raise ValueError("TRAIN_END deve ser maior ou igual a 2 e menor que LIMIT")

    spf, is_prime = sieve_spf(limit)
    trained, train_baseline = train(train_end, spf, is_prime)
    result = evaluate(limit, train_end, trained, spf, is_prime)
    out = RESULTS / f"score_composto_beta_comum_train{train_end}_test{limit}_2026-05-08.md"
    out.write_text(markdown(limit, train_end, train_baseline, trained, result), encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(out.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
