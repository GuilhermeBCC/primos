#!/usr/bin/env python3
"""C33: sensibilidade de suavizacao no teste OOS de gaps.

Repete C32 variando apenas a suavizacao condicional:

    lambda = 1, 5, 20, 100

Mantem o desenho temporal:

    treino = janelas anteriores
    teste = janela seguinte

Objetivo: verificar se a ordem operacional

    mask8 > pair_mask4 > dead_count > spoke_only > marginal

persiste fora da amostra.
"""

from __future__ import annotations

import json
import sys
from collections import Counter, defaultdict
from math import log2, sqrt
from typing import Callable

import c26_alpha_fixo_10m_50m as c26


LIMIT = 100_000_000
PI_REFERENCE = 5_761_455
WINDOW_SIZE = 10_000_000
ALPHAS = [0.07, 0.28, 0.50]
TEST_WINDOWS = [5, 6, 7, 8, 9]
MAX_GAP_CLASS = 512
OTHER_CLASS = 0
PRIOR_ALPHA = 1.0
LAMBDAS = [1.0, 5.0, 20.0, 100.0]
MODELS = ["marginal", "spoke_only", "dead_count", "pair_mask4", "mask8"]

Record = tuple[int, int, int]
FeatureFn = Callable[[Record], tuple[int, ...]]


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def gap_class(gap: int) -> int:
    if gap <= MAX_GAP_CLASS and gap % 2 == 0:
        return gap
    return OTHER_CLASS


def class_support() -> list[int]:
    return [OTHER_CLASS] + list(range(2, MAX_GAP_CLASS + 1, 2))


def pair_mask4(mask: int) -> int:
    value = 0
    for pair_index in range(4):
        if (mask >> (2 * pair_index)) & 0b11:
            value |= 1 << pair_index
    return value


def build_features(masks: list[int]) -> dict[str, FeatureFn]:
    return {
        "spoke_only": lambda record: (record[1],),
        "dead_count": lambda record: (record[1], masks[record[0]].bit_count()),
        "pair_mask4": lambda record: (record[1], pair_mask4(masks[record[0]])),
        "mask8": lambda record: (record[1], masks[record[0]]),
    }


def window_index(record: Record) -> int:
    n = record[0] * c26.WHEEL + record[1]
    idx = n // WINDOW_SIZE
    return min(idx, (LIMIT // WINDOW_SIZE) - 1)


def build_windows(records: list[Record]) -> list[list[Record]]:
    windows = [[] for _ in range(LIMIT // WINDOW_SIZE)]
    for record in records:
        windows[window_index(record)].append(record)
    return windows


def prior_distribution(train_records: list[Record], support: list[int]) -> dict[int, float]:
    counts: Counter[int] = Counter(gap_class(record[2]) for record in train_records)
    total = len(train_records)
    denom = total + PRIOR_ALPHA * len(support)
    return {
        cls: (counts[cls] + PRIOR_ALPHA) / denom
        for cls in support
    }


def train_counts(
    train_records: list[Record],
    feature_fns: dict[str, FeatureFn],
) -> tuple[dict[str, dict[tuple[int, ...], Counter[int]]], dict[str, Counter[tuple[int, ...]]]]:
    counts: dict[str, dict[tuple[int, ...], Counter[int]]] = {
        model: defaultdict(Counter) for model in feature_fns
    }
    totals: dict[str, Counter[tuple[int, ...]]] = {
        model: Counter() for model in feature_fns
    }
    for record in train_records:
        target = gap_class(record[2])
        for model, feature_fn in feature_fns.items():
            feature = feature_fn(record)
            counts[model][feature][target] += 1
            totals[model][feature] += 1
    return counts, totals


def probability(
    model: str,
    record: Record,
    target: int,
    lambda_: float,
    prior: dict[int, float],
    feature_fns: dict[str, FeatureFn],
    counts: dict[str, dict[tuple[int, ...], Counter[int]]],
    totals: dict[str, Counter[tuple[int, ...]]],
) -> float:
    if model == "marginal":
        return prior[target]
    feature = feature_fns[model](record)
    feature_total = totals[model][feature]
    if feature_total == 0:
        return prior[target]
    target_count = counts[model][feature][target]
    return (target_count + lambda_ * prior[target]) / (feature_total + lambda_)


def evaluate_lambda(
    lambda_: float,
    test_records: list[Record],
    prior: dict[int, float],
    feature_fns: dict[str, FeatureFn],
    counts: dict[str, dict[tuple[int, ...], Counter[int]]],
    totals: dict[str, Counter[tuple[int, ...]]],
) -> dict[str, object]:
    losses = {model: 0.0 for model in MODELS}
    for record in test_records:
        target = gap_class(record[2])
        for model in MODELS:
            p = probability(model, record, target, lambda_, prior, feature_fns, counts, totals)
            losses[model] += -log2(p)
    n = len(test_records)
    marginal_loss = losses["marginal"] / n
    spoke_loss = losses["spoke_only"] / n
    model_results = {}
    for model in MODELS:
        avg_loss = losses[model] / n
        model_results[model] = {
            "log_loss_bits": avg_loss,
            "reduction_vs_marginal_bits": marginal_loss - avg_loss,
            "gain_vs_spoke_only_bits": spoke_loss - avg_loss,
        }
    return model_results


def order_ok(model_results: dict[str, object]) -> bool:
    return (
        model_results["mask8"]["log_loss_bits"]
        < model_results["pair_mask4"]["log_loss_bits"]
        < model_results["dead_count"]["log_loss_bits"]
        < model_results["spoke_only"]["log_loss_bits"]
        < model_results["marginal"]["log_loss_bits"]
    )


def evaluate_fold(
    train_records: list[Record],
    test_records: list[Record],
    feature_fns: dict[str, FeatureFn],
    train_window_count: int,
    test_window: int,
) -> dict[str, object]:
    support = class_support()
    prior = prior_distribution(train_records, support)
    counts, totals = train_counts(train_records, feature_fns)
    lambda_results = {}
    for lambda_ in LAMBDAS:
        model_results = evaluate_lambda(lambda_, test_records, prior, feature_fns, counts, totals)
        lambda_results[str(lambda_)] = {
            "model_results": model_results,
            "strict_order_ok": order_ok(model_results),
        }
    return {
        "train_window_count": train_window_count,
        "test_window": test_window,
        "train_records": len(train_records),
        "test_records": len(test_records),
        "lambda_results": lambda_results,
    }


def aggregate_lambda(folds: list[dict[str, object]], lambda_: float) -> dict[str, object]:
    key = str(lambda_)
    out = {}
    for model in MODELS:
        losses = [
            fold["lambda_results"][key]["model_results"][model]["log_loss_bits"]
            for fold in folds
        ]
        reductions = [
            fold["lambda_results"][key]["model_results"][model]["reduction_vs_marginal_bits"]
            for fold in folds
        ]
        gains = [
            fold["lambda_results"][key]["model_results"][model]["gain_vs_spoke_only_bits"]
            for fold in folds
        ]
        out[model] = {
            "log_loss_bits": summarize(losses),
            "reduction_vs_marginal_bits": summarize(reductions),
            "gain_vs_spoke_only_bits": summarize(gains),
            "wins_vs_spoke_only": sum(value > 0 for value in gains),
            "folds": len(folds),
        }
    out["strict_order_ok_folds"] = sum(
        fold["lambda_results"][key]["strict_order_ok"] for fold in folds
    )
    return out


def main() -> None:
    print("[C33] preparando sieve e gaps N=100M", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(LIMIT, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = build_windows(gap_records)

    masks = [0] * (LIMIT // c26.WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    alpha_results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C33] alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        feature_fns = build_features(masks)
        folds = []
        for test_window in TEST_WINDOWS:
            train_records = [
                record
                for idx in range(test_window)
                for record in windows[idx]
            ]
            folds.append(
                evaluate_fold(
                    train_records,
                    windows[test_window],
                    feature_fns,
                    train_window_count=test_window,
                    test_window=test_window,
                )
            )
        alpha_results.append(
            {
                "alpha": alpha,
                "q_cut": q_cut,
                "q_count": len(c26.active_qs(primes, q_cut)),
                "folds": folds,
                "aggregate_by_lambda": {
                    str(lambda_): aggregate_lambda(folds, lambda_)
                    for lambda_ in LAMBDAS
                },
            }
        )

    checks = {
        "pi_100m_reference_ok": len(primes) == PI_REFERENCE,
        "strict_order_all_folds_all_lambdas": all(
            fold["lambda_results"][str(lambda_)]["strict_order_ok"]
            for alpha_result in alpha_results
            for fold in alpha_result["folds"]
            for lambda_ in LAMBDAS
        ),
        "mask8_beats_spoke_all_folds_all_lambdas": all(
            fold["lambda_results"][str(lambda_)]["model_results"]["mask8"]["gain_vs_spoke_only_bits"] > 0
            for alpha_result in alpha_results
            for fold in alpha_result["folds"]
            for lambda_ in LAMBDAS
        ),
        "pair_mask4_beats_spoke_all_folds_all_lambdas": all(
            fold["lambda_results"][str(lambda_)]["model_results"]["pair_mask4"]["gain_vs_spoke_only_bits"] > 0
            for alpha_result in alpha_results
            for fold in alpha_result["folds"]
            for lambda_ in LAMBDAS
        ),
    }
    print(
        json.dumps(
            {
                "status": "C33_SENSIBILIDADE_SUAVIZACAO_OK" if all(checks.values()) else "FALHA_C33",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": WINDOW_SIZE,
                "test_windows": TEST_WINDOWS,
                "alphas": ALPHAS,
                "lambdas": LAMBDAS,
                "models": MODELS,
                "gap_classes": {
                    "max_exact_even_gap": MAX_GAP_CLASS,
                    "other_class": OTHER_CLASS,
                    "class_count": len(class_support()),
                },
                "alpha_results": alpha_results,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
