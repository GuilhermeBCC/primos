#!/usr/bin/env python3
"""C41: candidatos de memoria 5 e 10 em escala maior.

Testa os horizontes locais escolhidos em C40:

    5 janelas  = candidato custo-beneficio
    10 janelas = candidato conservador de menor log-loss

em escala maior:

    N = 300M
    teste = 200M..300M, janelas 20..29

Configuracao:

    alpha = 0.50
    lambda = 20
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c37_degradacao_janelas_posteriores_200m as c37


LIMIT = 300_000_000
PI_REFERENCE = 16_252_325
WINDOW_SIZE = 10_000_000
WINDOW_COUNT = LIMIT // WINDOW_SIZE
ALPHA = 0.50
LAMBDA = 20.0
TRAIN_WINDOW_SIZES = [5, 10]
TEST_WINDOWS = tuple(range(20, 30))
MODELS = c33.MODELS


def window_index(record: c33.Record) -> int:
    n = record[0] * c26.WHEEL + record[1]
    idx = n // WINDOW_SIZE
    return min(idx, WINDOW_COUNT - 1)


def build_windows(records: list[c33.Record]) -> list[list[c33.Record]]:
    windows = [[] for _ in range(WINDOW_COUNT)]
    for record in records:
        windows[window_index(record)].append(record)
    return windows


def iter_windows(windows: list[list[c33.Record]], indices: tuple[int, ...]):
    for idx in indices:
        yield from windows[idx]


def train_parts(
    windows: list[list[c33.Record]],
    train_windows: tuple[int, ...],
    feature_fns: dict[str, c33.FeatureFn],
):
    train_records = list(iter_windows(windows, train_windows))
    prior = c33.prior_distribution(train_records, c33.class_support())
    counts, totals = c33.train_counts(train_records, feature_fns)
    cost = {
        "train_records": len(train_records),
        "feature_states": {
            model: len(totals[model])
            for model in totals
        },
        "target_bins_by_feature": {
            model: sum(len(counter) for counter in counts[model].values())
            for model in counts
        },
    }
    return prior, counts, totals, cost


def evaluate_window_size(
    train_window_size: int,
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> list[dict[str, object]]:
    results = []
    for test_window in TEST_WINDOWS:
        train_windows = tuple(range(test_window - train_window_size, test_window))
        print(
            f"[C41] size={train_window_size} train={train_windows[0]}..{train_windows[-1]} "
            f"test={test_window}",
            file=sys.stderr,
            flush=True,
        )
        prior, counts, totals, cost = train_parts(windows, train_windows, feature_fns)
        model_results = c33.evaluate_lambda(
            LAMBDA,
            windows[test_window],
            prior,
            feature_fns,
            counts,
            totals,
        )
        results.append(
            {
                "train_window_size": train_window_size,
                "train_windows": list(train_windows),
                "test_windows": [test_window],
                "window_start": test_window * WINDOW_SIZE,
                "window_end_exclusive": (test_window + 1) * WINDOW_SIZE,
                "posterior_distance_windows": test_window - min(TEST_WINDOWS) + 1,
                "train_records": cost["train_records"],
                "feature_states": cost["feature_states"],
                "target_bins_by_feature": cost["target_bins_by_feature"],
                "test_records": len(windows[test_window]),
                "model_results": model_results,
                "strict_order_ok": c33.order_ok(model_results),
            }
        )
    return results


def summarize_cost(results: list[dict[str, object]]) -> dict[str, object]:
    out: dict[str, object] = {
        "train_records": c33.summarize([result["train_records"] for result in results]),
        "test_records": c33.summarize([result["test_records"] for result in results]),
        "feature_states": {},
        "target_bins_by_feature": {},
    }
    for model in ["spoke_only", "dead_count", "pair_mask4", "mask8"]:
        out["feature_states"][model] = c33.summarize(
            [result["feature_states"][model] for result in results]
        )
        out["target_bins_by_feature"][model] = c33.summarize(
            [result["target_bins_by_feature"][model] for result in results]
        )
    return out


def trend_by_window(results: list[dict[str, object]]) -> dict[str, object]:
    xs = [float(result["posterior_distance_windows"]) for result in results]
    out = {}
    for model in MODELS:
        losses = [
            result["model_results"][model]["log_loss_bits"]
            for result in results
        ]
        gains = [
            result["model_results"][model]["gain_vs_spoke_only_bits"]
            for result in results
        ]
        out[model] = {
            "loss_slope_bits_per_window": c37.linear_slope(xs, losses),
            "loss_pearson_vs_window": c37.pearson(xs, losses),
            "loss_last_minus_first_bits": losses[-1] - losses[0],
            "gain_slope_bits_per_window": c37.linear_slope(xs, gains),
            "gain_pearson_vs_window": c37.pearson(xs, gains),
            "gain_last_minus_first_bits": gains[-1] - gains[0],
        }
    return out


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
    cost = summarize_cost(results)
    mask8_gain = out["mask8"]["gain_vs_spoke_only_bits"]["mean"]
    mean_train_millions = cost["train_records"]["mean"] / 1_000_000.0
    out["strict_order_ok_folds"] = sum(result["strict_order_ok"] for result in results)
    out["cost"] = cost
    out["trend_by_model"] = trend_by_window(results)
    out["efficiency"] = {
        "mask8_gain_bits_per_million_train_records": (
            mask8_gain / mean_train_millions if mean_train_millions else None
        ),
        "mask8_log_loss_bits": out["mask8"]["log_loss_bits"]["mean"],
        "mask8_gain_vs_spoke_bits": mask8_gain,
    }
    return out


def paired_comparison(results_by_size: dict[str, list[dict[str, object]]]) -> list[dict[str, object]]:
    five = {result["test_windows"][0]: result for result in results_by_size["5"]}
    ten = {result["test_windows"][0]: result for result in results_by_size["10"]}
    rows = []
    for test_window in TEST_WINDOWS:
        row = {
            "test_window": test_window,
            "window_start": test_window * WINDOW_SIZE,
            "window_end_exclusive": (test_window + 1) * WINDOW_SIZE,
            "models": {},
        }
        for model in MODELS:
            loss5 = five[test_window]["model_results"][model]["log_loss_bits"]
            loss10 = ten[test_window]["model_results"][model]["log_loss_bits"]
            gain5 = five[test_window]["model_results"][model]["gain_vs_spoke_only_bits"]
            gain10 = ten[test_window]["model_results"][model]["gain_vs_spoke_only_bits"]
            row["models"][model] = {
                "loss_size5_bits": loss5,
                "loss_size10_bits": loss10,
                "size5_minus_size10_loss_bits": loss5 - loss10,
                "gain_size5_bits": gain5,
                "gain_size10_bits": gain10,
                "size5_minus_size10_gain_bits": gain5 - gain10,
            }
        rows.append(row)
    return rows


def comparison_summary(rows: list[dict[str, object]]) -> dict[str, object]:
    out = {}
    for model in MODELS:
        loss_deltas = [
            row["models"][model]["size5_minus_size10_loss_bits"]
            for row in rows
        ]
        gain_deltas = [
            row["models"][model]["size5_minus_size10_gain_bits"]
            for row in rows
        ]
        out[model] = {
            "size5_minus_size10_loss_bits": c33.summarize(loss_deltas),
            "size5_better_loss_windows": sum(value < 0 for value in loss_deltas),
            "size5_minus_size10_gain_bits": c33.summarize(gain_deltas),
            "size5_better_gain_windows": sum(value > 0 for value in gain_deltas),
            "windows": len(rows),
        }
    return out


def main() -> None:
    print("[C41] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, ALPHA)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = build_windows(gap_records)

    print(f"[C41] alpha={ALPHA} Q={q_cut} lambda={LAMBDA}", file=sys.stderr, flush=True)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    results_by_size = {
        str(size): evaluate_window_size(size, windows, feature_fns)
        for size in TRAIN_WINDOW_SIZES
    }
    aggregates = {
        size: aggregate(results)
        for size, results in results_by_size.items()
    }
    paired = paired_comparison(results_by_size)
    comparison = comparison_summary(paired)
    checks = {
        "pi_300m_reference_ok": len(primes) == PI_REFERENCE,
        "strict_order_all_sizes_all_windows": all(
            result["strict_order_ok"]
            for results in results_by_size.values()
            for result in results
        ),
        "both_sizes_all_test_windows": all(
            len(results) == len(TEST_WINDOWS)
            for results in results_by_size.values()
        ),
    }
    print(
        json.dumps(
            {
                "status": "C41_5_10_300M_OK" if all(checks.values()) else "C41_INCONCLUSIVO",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": WINDOW_SIZE,
                "window_count": WINDOW_COUNT,
                "test_windows": TEST_WINDOWS,
                "train_window_sizes": TRAIN_WINDOW_SIZES,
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
                "results_by_size": results_by_size,
                "aggregates": aggregates,
                "paired_comparison": paired,
                "comparison_summary": comparison,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
