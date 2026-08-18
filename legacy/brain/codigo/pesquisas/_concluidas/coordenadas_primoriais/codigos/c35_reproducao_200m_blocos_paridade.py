#!/usr/bin/env python3
"""C35: reproducao em escala maior com folds de bloco/paridade.

Configuracao candidata herdada de C33/C34:

    N = 200M
    alpha = 0.50
    lambda = 20

Este primeiro teste em escala maior usa apenas folds de bloco/paridade para
controlar custo antes de expandir para leave-one-out.
"""

from __future__ import annotations

import json
import sys
from collections.abc import Iterable
from dataclasses import dataclass

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33


LIMIT = 200_000_000
PI_REFERENCE = 11_078_937
WINDOW_SIZE = 10_000_000
WINDOW_COUNT = LIMIT // WINDOW_SIZE
ALPHA = 0.50
LAMBDA = 20.0
MODELS = c33.MODELS


@dataclass(frozen=True)
class FoldSpec:
    name: str
    group: str
    train_windows: tuple[int, ...]
    test_windows: tuple[int, ...]


def window_index(record: c33.Record) -> int:
    n = record[0] * c26.WHEEL + record[1]
    idx = n // WINDOW_SIZE
    return min(idx, WINDOW_COUNT - 1)


def build_windows(records: list[c33.Record]) -> list[list[c33.Record]]:
    windows = [[] for _ in range(WINDOW_COUNT)]
    for record in records:
        windows[window_index(record)].append(record)
    return windows


def iter_windows(windows: list[list[c33.Record]], indices: tuple[int, ...]) -> Iterable[c33.Record]:
    for idx in indices:
        yield from windows[idx]


def count_windows(windows: list[list[c33.Record]], indices: tuple[int, ...]) -> int:
    return sum(len(windows[idx]) for idx in indices)


def fold_specs() -> list[FoldSpec]:
    all_windows = tuple(range(WINDOW_COUNT))
    midpoint = WINDOW_COUNT // 2
    prefix = tuple(range(0, midpoint))
    suffix = tuple(range(midpoint, WINDOW_COUNT))
    even = tuple(idx for idx in all_windows if idx % 2 == 0)
    odd = tuple(idx for idx in all_windows if idx % 2 == 1)
    return [
        FoldSpec("prefix_0_9_to_suffix_10_19", "block", prefix, suffix),
        FoldSpec("suffix_10_19_to_prefix_0_9", "block_reverse", suffix, prefix),
        FoldSpec("even_to_odd", "parity", even, odd),
        FoldSpec("odd_to_even", "parity", odd, even),
    ]


def evaluate_records(
    train_records: Iterable[c33.Record],
    test_records: Iterable[c33.Record],
    train_count: int,
    test_count: int,
    feature_fns: dict[str, c33.FeatureFn],
) -> dict[str, object]:
    train_list = list(train_records)
    support = c33.class_support()
    prior = c33.prior_distribution(train_list, support)
    counts, totals = c33.train_counts(train_list, feature_fns)
    model_results = c33.evaluate_lambda(
        LAMBDA,
        list(test_records),
        prior,
        feature_fns,
        counts,
        totals,
    )
    return {
        "train_records": train_count,
        "test_records": test_count,
        "model_results": model_results,
        "strict_order_ok": c33.order_ok(model_results),
    }


def evaluate_spec(
    spec: FoldSpec,
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> dict[str, object]:
    train_count = count_windows(windows, spec.train_windows)
    test_count = count_windows(windows, spec.test_windows)
    result = evaluate_records(
        iter_windows(windows, spec.train_windows),
        iter_windows(windows, spec.test_windows),
        train_count,
        test_count,
        feature_fns,
    )
    result.update(
        {
            "name": spec.name,
            "group": spec.group,
            "train_windows": list(spec.train_windows),
            "test_windows": list(spec.test_windows),
        }
    )
    return result


def aggregate(results: list[dict[str, object]]) -> dict[str, object]:
    out: dict[str, object] = {}
    for model in MODELS:
        losses = [
            result["model_results"][model]["log_loss_bits"]
            for result in results
        ]
        reductions = [
            result["model_results"][model]["reduction_vs_marginal_bits"]
            for result in results
        ]
        gains = [
            result["model_results"][model]["gain_vs_spoke_only_bits"]
            for result in results
        ]
        out[model] = {
            "log_loss_bits": c33.summarize(losses),
            "reduction_vs_marginal_bits": c33.summarize(reductions),
            "gain_vs_spoke_only_bits": c33.summarize(gains),
            "wins_vs_spoke_only": sum(value > 0 for value in gains),
            "folds": len(results),
        }
    out["strict_order_ok_folds"] = sum(result["strict_order_ok"] for result in results)
    return out


def aggregate_by_group(results: list[dict[str, object]]) -> dict[str, object]:
    groups = sorted({result["group"] for result in results})
    return {
        group: aggregate([result for result in results if result["group"] == group])
        for group in groups
    }


def main() -> None:
    print("[C35] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, ALPHA)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = build_windows(gap_records)

    print(f"[C35] alpha={ALPHA} Q={q_cut} lambda={LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    fold_results = []
    for spec in fold_specs():
        print(f"[C35] fold={spec.name}", file=sys.stderr, flush=True)
        fold_results.append(evaluate_spec(spec, windows, feature_fns))

    checks = {
        "pi_200m_reference_ok": len(primes) == PI_REFERENCE,
        "strict_order_all_block_parity_folds": all(result["strict_order_ok"] for result in fold_results),
        "mask8_beats_spoke_all_block_parity_folds": all(
            result["model_results"]["mask8"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
        "pair_mask4_beats_spoke_all_block_parity_folds": all(
            result["model_results"]["pair_mask4"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
        "dead_count_beats_spoke_all_block_parity_folds": all(
            result["model_results"]["dead_count"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C35_REPRODUCAO_200M_BLOCOS_PARIDADE_OK" if all(checks.values()) else "FALHA_C35",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": WINDOW_SIZE,
                "window_count": WINDOW_COUNT,
                "alpha": ALPHA,
                "q_cut": q_cut,
                "q_count": len(active_qs),
                "lambda": LAMBDA,
                "models": MODELS,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "fold_results": fold_results,
                "aggregate_all_folds": aggregate(fold_results),
                "aggregate_by_group": aggregate_by_group(fold_results),
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
