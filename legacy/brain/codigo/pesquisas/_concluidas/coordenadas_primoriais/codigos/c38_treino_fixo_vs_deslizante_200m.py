#!/usr/bin/env python3
"""C38: treino fixo contra treino deslizante.

Compara dois regimes para cada janela posterior 100M..200M:

    fixo:      treina sempre em 0..100M
    deslizante: treina nas 10 janelas anteriores ao teste

Configuracao candidata:

    N = 200M
    alpha = 0.50
    lambda = 20

Objetivo: separar degradacao da assinatura de deriva marginal/local.
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c35_reproducao_200m_blocos_paridade as c35
import c37_degradacao_janelas_posteriores_200m as c37


FIXED_TRAIN_WINDOWS = tuple(range(0, 10))
TEST_WINDOWS = tuple(range(10, 20))


def train_on_windows(
    windows: list[list[c33.Record]],
    train_windows: tuple[int, ...],
    feature_fns: dict[str, c33.FeatureFn],
):
    train_records = list(c35.iter_windows(windows, train_windows))
    prior = c33.prior_distribution(train_records, c33.class_support())
    counts, totals = c33.train_counts(train_records, feature_fns)
    return prior, counts, totals, len(train_records)


def evaluate_window(
    mode: str,
    train_windows: tuple[int, ...],
    test_window: int,
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> dict[str, object]:
    prior, counts, totals, train_count = train_on_windows(windows, train_windows, feature_fns)
    test_records = windows[test_window]
    model_results = c33.evaluate_lambda(
        c35.LAMBDA,
        test_records,
        prior,
        feature_fns,
        counts,
        totals,
    )
    return {
        "name": f"{mode}_train_{train_windows[0]}_{train_windows[-1]}_test_{test_window}",
        "mode": mode,
        "train_windows": list(train_windows),
        "test_windows": [test_window],
        "window_start": test_window * c35.WINDOW_SIZE,
        "window_end_exclusive": (test_window + 1) * c35.WINDOW_SIZE,
        "distance_windows": test_window - max(train_windows),
        "train_records": train_count,
        "test_records": len(test_records),
        "model_results": model_results,
        "strict_order_ok": c33.order_ok(model_results),
    }


def fixed_and_rolling_results(
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> tuple[list[dict[str, object]], list[dict[str, object]]]:
    print("[C38] treinando fixo em janelas 0..9", file=sys.stderr, flush=True)
    fixed_prior, fixed_counts, fixed_totals, fixed_train_count = train_on_windows(
        windows,
        FIXED_TRAIN_WINDOWS,
        feature_fns,
    )
    fixed_results = []
    rolling_results = []
    for test_window in TEST_WINDOWS:
        print(f"[C38] fixed test_window={test_window}", file=sys.stderr, flush=True)
        fixed_model_results = c33.evaluate_lambda(
            c35.LAMBDA,
            windows[test_window],
            fixed_prior,
            feature_fns,
            fixed_counts,
            fixed_totals,
        )
        fixed_results.append(
            {
                "name": f"fixed_train_0_9_test_{test_window}",
                "mode": "fixed",
                "train_windows": list(FIXED_TRAIN_WINDOWS),
                "test_windows": [test_window],
                "window_start": test_window * c35.WINDOW_SIZE,
                "window_end_exclusive": (test_window + 1) * c35.WINDOW_SIZE,
                "distance_windows": test_window - max(FIXED_TRAIN_WINDOWS),
                "train_records": fixed_train_count,
                "test_records": len(windows[test_window]),
                "model_results": fixed_model_results,
                "strict_order_ok": c33.order_ok(fixed_model_results),
            }
        )

        rolling_train_windows = tuple(range(test_window - 10, test_window))
        print(
            f"[C38] rolling train={rolling_train_windows[0]}..{rolling_train_windows[-1]} "
            f"test_window={test_window}",
            file=sys.stderr,
            flush=True,
        )
        rolling_results.append(
            evaluate_window(
                "rolling10",
                rolling_train_windows,
                test_window,
                windows,
                feature_fns,
            )
        )
    return fixed_results, rolling_results


def paired_comparison(
    fixed_results: list[dict[str, object]],
    rolling_results: list[dict[str, object]],
) -> list[dict[str, object]]:
    comparisons = []
    for fixed, rolling in zip(fixed_results, rolling_results):
        model_delta = {}
        for model in c35.MODELS:
            fixed_loss = fixed["model_results"][model]["log_loss_bits"]
            rolling_loss = rolling["model_results"][model]["log_loss_bits"]
            fixed_gain = fixed["model_results"][model]["gain_vs_spoke_only_bits"]
            rolling_gain = rolling["model_results"][model]["gain_vs_spoke_only_bits"]
            model_delta[model] = {
                "fixed_log_loss_bits": fixed_loss,
                "rolling_log_loss_bits": rolling_loss,
                "rolling_loss_improvement_bits": fixed_loss - rolling_loss,
                "fixed_gain_vs_spoke_bits": fixed_gain,
                "rolling_gain_vs_spoke_bits": rolling_gain,
                "rolling_minus_fixed_gain_bits": rolling_gain - fixed_gain,
            }
        comparisons.append(
            {
                "test_window": fixed["test_windows"][0],
                "window_start": fixed["window_start"],
                "window_end_exclusive": fixed["window_end_exclusive"],
                "fixed_distance_windows": fixed["distance_windows"],
                "rolling_distance_windows": rolling["distance_windows"],
                "fixed_train_windows": fixed["train_windows"],
                "rolling_train_windows": rolling["train_windows"],
                "model_delta": model_delta,
            }
        )
    return comparisons


def comparison_summary(comparisons: list[dict[str, object]]) -> dict[str, object]:
    out = {}
    for model in c35.MODELS:
        loss_improvements = [
            item["model_delta"][model]["rolling_loss_improvement_bits"]
            for item in comparisons
        ]
        gain_deltas = [
            item["model_delta"][model]["rolling_minus_fixed_gain_bits"]
            for item in comparisons
        ]
        out[model] = {
            "rolling_loss_improvement_bits": c33.summarize(loss_improvements),
            "rolling_minus_fixed_gain_bits": c33.summarize(gain_deltas),
            "rolling_loss_better_windows": sum(value > 0 for value in loss_improvements),
            "rolling_gain_better_windows": sum(value > 0 for value in gain_deltas),
            "windows": len(comparisons),
        }
    return out


def trend_by_posterior_window(results: list[dict[str, object]]) -> dict[str, object]:
    posterior_distances = [
        float(result["test_windows"][0] - max(FIXED_TRAIN_WINDOWS))
        for result in results
    ]
    out = {}
    for model in c35.MODELS:
        losses = [
            result["model_results"][model]["log_loss_bits"]
            for result in results
        ]
        gains = [
            result["model_results"][model]["gain_vs_spoke_only_bits"]
            for result in results
        ]
        out[model] = {
            "loss_slope_bits_per_posterior_window": c37.linear_slope(posterior_distances, losses),
            "loss_pearson_vs_posterior_window": c37.pearson(posterior_distances, losses),
            "loss_last_minus_first_bits": losses[-1] - losses[0],
            "gain_slope_bits_per_posterior_window": c37.linear_slope(posterior_distances, gains),
            "gain_pearson_vs_posterior_window": c37.pearson(posterior_distances, gains),
            "gain_last_minus_first_bits": gains[-1] - gains[0],
        }
    return out


def slope_summary(
    fixed_results: list[dict[str, object]],
    rolling_results: list[dict[str, object]],
) -> dict[str, object]:
    fixed_trend = trend_by_posterior_window(fixed_results)
    rolling_trend = trend_by_posterior_window(rolling_results)
    out = {}
    for model in c35.MODELS:
        out[model] = {
            "fixed_loss_slope_bits_per_posterior_window": fixed_trend[model]["loss_slope_bits_per_posterior_window"],
            "rolling_loss_slope_bits_per_posterior_window": rolling_trend[model]["loss_slope_bits_per_posterior_window"],
            "loss_slope_reduction_bits_per_posterior_window": (
                fixed_trend[model]["loss_slope_bits_per_posterior_window"]
                - rolling_trend[model]["loss_slope_bits_per_posterior_window"]
            ),
            "fixed_gain_slope_bits_per_posterior_window": fixed_trend[model]["gain_slope_bits_per_posterior_window"],
            "rolling_gain_slope_bits_per_posterior_window": rolling_trend[model]["gain_slope_bits_per_posterior_window"],
            "gain_slope_improvement_bits_per_posterior_window": (
                rolling_trend[model]["gain_slope_bits_per_posterior_window"]
                - fixed_trend[model]["gain_slope_bits_per_posterior_window"]
            ),
            "fixed_loss_last_minus_first_bits": fixed_trend[model]["loss_last_minus_first_bits"],
            "rolling_loss_last_minus_first_bits": rolling_trend[model]["loss_last_minus_first_bits"],
            "fixed_gain_last_minus_first_bits": fixed_trend[model]["gain_last_minus_first_bits"],
            "rolling_gain_last_minus_first_bits": rolling_trend[model]["gain_last_minus_first_bits"],
        }
    return out


def main() -> None:
    print("[C38] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c35.LIMIT, c35.ALPHA)
    primes, _is_prime = c26.sieve_primes(c35.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c35.LIMIT)
    windows = c35.build_windows(gap_records)

    print(f"[C38] alpha={c35.ALPHA} Q={q_cut} lambda={c35.LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (c35.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    fixed_results, rolling_results = fixed_and_rolling_results(windows, feature_fns)
    comparisons = paired_comparison(fixed_results, rolling_results)
    slopes = slope_summary(fixed_results, rolling_results)
    summary = comparison_summary(comparisons)
    checks = {
        "pi_200m_reference_ok": len(primes) == c35.PI_REFERENCE,
        "fixed_strict_order_all_windows": all(result["strict_order_ok"] for result in fixed_results),
        "rolling_strict_order_all_windows": all(result["strict_order_ok"] for result in rolling_results),
        "rolling_mask8_loss_better_mean": summary["mask8"]["rolling_loss_improvement_bits"]["mean"] > 0,
        "rolling_pair_mask4_loss_better_mean": summary["pair_mask4"]["rolling_loss_improvement_bits"]["mean"] > 0,
        "rolling_dead_count_loss_better_mean": summary["dead_count"]["rolling_loss_improvement_bits"]["mean"] > 0,
        "rolling_mask8_reduces_loss_slope": slopes["mask8"]["loss_slope_reduction_bits_per_posterior_window"] > 0,
    }
    print(
        json.dumps(
            {
                "status": "C38_FIXO_VS_DESLIZANTE_OK" if all(checks.values()) else "C38_INCONCLUSIVO",
                "limit": c35.LIMIT,
                "pi_reference": c35.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c35.WINDOW_SIZE,
                "window_count": c35.WINDOW_COUNT,
                "fixed_train_windows": FIXED_TRAIN_WINDOWS,
                "test_windows": TEST_WINDOWS,
                "rolling_train_window_count": 10,
                "alpha": c35.ALPHA,
                "q_cut": q_cut,
                "q_count": len(active_qs),
                "lambda": c35.LAMBDA,
                "models": c35.MODELS,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "fixed_results": fixed_results,
                "rolling_results": rolling_results,
                "fixed_aggregate": c35.aggregate(fixed_results),
                "rolling_aggregate": c35.aggregate(rolling_results),
                "paired_comparison": comparisons,
                "comparison_summary": summary,
                "slope_summary": slopes,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
