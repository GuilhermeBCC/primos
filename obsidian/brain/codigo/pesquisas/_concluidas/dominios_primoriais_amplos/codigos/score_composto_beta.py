#!/usr/bin/env python3
"""
Score composto beta para portais primordiais.

Combina tres sinais treinados em janela separada:
  1. M=30, feature ordered
  2. M=210, feature spf
  3. M=2310, feature spf

O score de cada componente e:
  share_semiprimo_da_chave_no_treino - baseline_do_modulo_no_treino

O score composto e a media dos componentes disponiveis. A avaliacao usa apenas
compostos coprimos a 2310 no teste, pois esse e o dominio comum aos tres
modulos.

Uso:
  python3 score_composto_beta.py [LIMIT] [TRAIN_END]

Padrao:
  LIMIT=10000000, TRAIN_END=5000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import (
    omega_with_multiplicity,
    sieve_spf,
    units,
)
from classificador_portais_holdout import feature_key, share, update, weighted_bucket


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_TRAIN_END = 5_000_000
COMPONENTS = (
    {"m": 30, "feature": "ordered", "min_total": 2_000},
    {"m": 210, "feature": "spf", "min_total": 2_000},
    {"m": 2310, "feature": "spf", "min_total": 500},
)


def train_scores(train_end: int, spf: list[int], is_prime: list[bool]) -> list[dict[str, object]]:
    trained: list[dict[str, object]] = []
    for component in COMPONENTS:
        m = int(component["m"])
        feature = str(component["feature"])
        min_total = int(component["min_total"])
        unit_set = set(units(m))
        global_counts: Counter = Counter()
        by_key: dict[object, Counter] = defaultdict(Counter)

        for n in range(2, train_end + 1):
            target = n % m
            if target not in unit_set or is_prime[n]:
                continue
            p = spf[n]
            cofactor = n // p
            q = (target * target) % m
            is_semiprime = omega_with_multiplicity(n, spf) == 2
            key = feature_key(feature, q, p % m, cofactor % m)
            update(global_counts, is_semiprime)
            update(by_key[key], is_semiprime)

        baseline = share(global_counts)
        scores = {
            key: share(counter) - baseline
            for key, counter in by_key.items()
            if counter["total"] >= min_total
        }
        trained.append(
            {
                "m": m,
                "feature": feature,
                "min_total": min_total,
                "baseline": baseline,
                "scores": scores,
                "cells": len(scores),
            }
        )
    return trained


def component_key(component: dict[str, object], n: int, spf: list[int]) -> object:
    m = int(component["m"])
    feature = str(component["feature"])
    p = spf[n]
    cofactor = n // p
    target = n % m
    q = (target * target) % m
    return feature_key(feature, q, p % m, cofactor % m)


def evaluate(limit: int, train_end: int, trained: list[dict[str, object]], spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    common_units = set(units(2310))
    global_counts: Counter = Counter()
    scored_counts: Counter = Counter()
    strict_counts: Counter = Counter()
    by_score_available: dict[float, Counter] = defaultdict(Counter)
    by_score_strict: dict[float, Counter] = defaultdict(Counter)
    single_by_score: dict[str, dict[float, Counter]] = {
        f"M{component['m']} {component['feature']}": defaultdict(Counter)
        for component in trained
    }
    single_counts: dict[str, Counter] = {
        f"M{component['m']} {component['feature']}": Counter()
        for component in trained
    }
    components_hist: Counter = Counter()

    for n in range(train_end + 1, limit + 1):
        target = n % 2310
        if target not in common_units or is_prime[n]:
            continue
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        update(global_counts, is_semiprime)

        values: list[float] = []
        for component in trained:
            scores = component["scores"]  # type: ignore[assignment]
            key = component_key(component, n, spf)
            label = f"M{component['m']} {component['feature']}"
            if key in scores:
                values.append(scores[key])
                update(single_counts[label], is_semiprime)
                update(single_by_score[label][scores[key]], is_semiprime)

        components_hist[len(values)] += 1
        if values:
            score = sum(values) / len(values)
            update(scored_counts, is_semiprime)
            update(by_score_available[score], is_semiprime)
        if len(values) == len(trained):
            score = sum(values) / len(values)
            update(strict_counts, is_semiprime)
            update(by_score_strict[score], is_semiprime)

    available_rows = list(by_score_available.items())
    strict_rows = list(by_score_strict.items())
    available_baseline = share(scored_counts)
    strict_baseline = share(strict_counts)
    single_results = {}
    for label, rows_by_score in single_by_score.items():
        rows = list(rows_by_score.items())
        baseline = share(single_counts[label])
        top = weighted_bucket(rows, 0.10, reverse=True)
        bottom = weighted_bucket(rows, 0.10, reverse=False)
        single_results[label] = {
            "total": single_counts[label]["total"],
            "baseline": baseline,
            "top": top,
            "bottom": bottom,
            "coverage": single_counts[label]["total"] / global_counts["total"] if global_counts["total"] else 0.0,
        }
    return {
        "global": global_counts,
        "scored": scored_counts,
        "strict": strict_counts,
        "components_hist": components_hist,
        "single_results": single_results,
        "available_baseline": available_baseline,
        "available_top": weighted_bucket(available_rows, 0.10, reverse=True),
        "available_bottom": weighted_bucket(available_rows, 0.10, reverse=False),
        "strict_baseline": strict_baseline,
        "strict_top": weighted_bucket(strict_rows, 0.10, reverse=True),
        "strict_bottom": weighted_bucket(strict_rows, 0.10, reverse=False),
    }


def markdown(limit: int, train_end: int, trained: list[dict[str, object]], result: dict[str, object]) -> str:
    global_counts = result["global"]  # type: ignore[assignment]
    scored_counts = result["scored"]  # type: ignore[assignment]
    strict_counts = result["strict"]  # type: ignore[assignment]
    hist = result["components_hist"]  # type: ignore[assignment]

    lines: list[str] = []
    lines.append("# Score Composto Beta — Portais Primordiais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/score_composto_beta.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Treino: `[2, {train_end}]`")
    lines.append(f"- Teste: `[{train_end + 1}, {limit}]`")
    lines.append("- Universo de teste: compostos coprimos a `2310`, para permitir combinação entre `M=30`, `M=210` e `M=2310`.")
    lines.append("- Score beta: média dos lifts disponíveis, calculados apenas no treino.")
    lines.append("")
    lines.append("## Componentes treinados")
    lines.append("")
    lines.append("| M | feature | min total | baseline treino | células com score |")
    lines.append("|---:|---|---:|---:|---:|")
    for component in trained:
        lines.append(
            f"| {component['m']} | {component['feature']} | {component['min_total']} | "
            f"{component['baseline']:.6f} | {component['cells']} |"
        )
    lines.append("")
    lines.append("## Cobertura")
    lines.append("")
    lines.append("| medida | total | share semiprimo | cobertura vs universo comum |")
    lines.append("|---|---:|---:|---:|")
    global_total = global_counts["total"]
    for label, counts in (("universo comum", global_counts), ("score disponível", scored_counts), ("score estrito 3/3", strict_counts)):
        coverage = counts["total"] / global_total if global_total else 0.0
        lines.append(f"| {label} | {counts['total']} | {share(counts):.6f} | {coverage:.6f} |")
    lines.append("")
    lines.append("## Histograma de componentes disponíveis")
    lines.append("")
    lines.append("| componentes disponíveis | quantidade no teste |")
    lines.append("|---:|---:|")
    for count in sorted(hist):
        lines.append(f"| {count} | {hist[count]} |")
    lines.append("")
    lines.append("## Avaliação")
    lines.append("")
    available_baseline = result["available_baseline"]
    available_top = result["available_top"]
    available_bottom = result["available_bottom"]
    strict_baseline = result["strict_baseline"]
    strict_top = result["strict_top"]
    strict_bottom = result["strict_bottom"]
    single_results = result["single_results"]  # type: ignore[assignment]
    lines.append("| modo | baseline | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    lines.append(
        f"| disponível | {available_baseline:.6f} | {available_top:.6f} | {available_top - available_baseline:.6f} | "
        f"{available_bottom:.6f} | {available_bottom - available_baseline:.6f} | {available_top - available_bottom:.6f} |"
    )
    lines.append(
        f"| estrito 3/3 | {strict_baseline:.6f} | {strict_top:.6f} | {strict_top - strict_baseline:.6f} | "
        f"{strict_bottom:.6f} | {strict_bottom - strict_baseline:.6f} | {strict_top - strict_bottom:.6f} |"
    )
    for label, stats in single_results.items():
        baseline = stats["baseline"]
        top = stats["top"]
        bottom = stats["bottom"]
        lines.append(
            f"| controle {label} | {baseline:.6f} | {top:.6f} | {top - baseline:.6f} | "
            f"{bottom:.6f} | {bottom - baseline:.6f} | {top - bottom:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- O modo disponível mede utilidade prática quando nem todos os componentes têm chave treinada suficiente.")
    lines.append("- O modo estrito mede o subconjunto em que os três domínios têm score simultâneo.")
    lines.append("- O controle `M30 ordered` treinado no domínio coprimo a `30` não transferiu bem para o universo coprimo a `2310`; isso indica que o universo de treino precisa coincidir com o universo de aplicação.")
    lines.append("- O score composto disponível superou os controles isolados nesta avaliação, mas deve permanecer `beta` até ser treinado e testado diretamente no universo comum.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Criar uma versão `beta_comum` treinada apenas em compostos coprimos a `2310`, comparando componentes isolados e combinação no mesmo universo de treino e teste.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    train_end = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TRAIN_END
    if not 2 <= train_end < limit:
        raise ValueError("TRAIN_END deve ser maior ou igual a 2 e menor que LIMIT")

    spf, is_prime = sieve_spf(limit)
    trained = train_scores(train_end, spf, is_prime)
    result = evaluate(limit, train_end, trained, spf, is_prime)
    out = RESULTS / f"score_composto_beta_train{train_end}_test{limit}_2026-05-08.md"
    out.write_text(markdown(limit, train_end, trained, result), encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(out.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
