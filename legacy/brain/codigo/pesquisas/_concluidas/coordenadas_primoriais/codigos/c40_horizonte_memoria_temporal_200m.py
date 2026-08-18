#!/usr/bin/env python3
"""C40: horizonte de memoria temporal.

Compara janelas locais de treino imediatamente anteriores ao teste:

    1, 3, 5, 10, 15 janelas

Configuracao candidata:

    N = 200M
    alpha = 0.50
    lambda = 20

Objetivo: estimar o menor horizonte local que recupera boa parte da
calibracao condicional observada em C38/C39, medindo log-loss, slope e custo.
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c35_reproducao_200m_blocos_paridade as c35
import c37_degradacao_janelas_posteriores_200m as c37


TRAIN_WINDOW_SIZES = [1, 3, 5, 10, 15]
POSTERIOR_TEST_WINDOWS = tuple(range(10, 20))
COMMON_TEST_WINDOWS = tuple(range(15, 20))


def train_parts(
    windows: list[list[c33.Record]],
    train_windows: tuple[int, ...],
    feature_fns: dict[str, c33.FeatureFn],
):
    train_records = list(c35.iter_windows(windows, train_windows))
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
    for test_window in POSTERIOR_TEST_WINDOWS:
        if test_window < train_window_size:
            continue
        train_windows = tuple(range(test_window - train_window_size, test_window))
        print(
            f"[C40] size={train_window_size} train={train_windows[0]}..{train_windows[-1]} "
            f"test={test_window}",
            file=sys.stderr,
            flush=True,
        )
        prior, counts, totals, cost = train_parts(windows, train_windows, feature_fns)
        model_results = c33.evaluate_lambda(
            c35.LAMBDA,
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
                "window_start": test_window * c35.WINDOW_SIZE,
                "window_end_exclusive": (test_window + 1) * c35.WINDOW_SIZE,
                "posterior_distance_windows": test_window - 9,
                "train_records": cost["train_records"],
                "feature_states": cost["feature_states"],
                "target_bins_by_feature": cost["target_bins_by_feature"],
                "test_records": len(windows[test_window]),
                "model_results": model_results,
                "strict_order_ok": c33.order_ok(model_results),
            }
        )
    return results


def trend_by_posterior_window(results: list[dict[str, object]]) -> dict[str, object]:
    xs = [float(result["posterior_distance_windows"]) for result in results]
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
            "loss_slope_bits_per_posterior_window": c37.linear_slope(xs, losses),
            "loss_pearson_vs_posterior_window": c37.pearson(xs, losses),
            "loss_last_minus_first_bits": losses[-1] - losses[0],
            "gain_slope_bits_per_posterior_window": c37.linear_slope(xs, gains),
            "gain_pearson_vs_posterior_window": c37.pearson(xs, gains),
            "gain_last_minus_first_bits": gains[-1] - gains[0],
        }
    return out


def cost_summary(results: list[dict[str, object]]) -> dict[str, object]:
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


def aggregate_window_size(results: list[dict[str, object]]) -> dict[str, object]:
    aggregate = c35.aggregate(results)
    costs = cost_summary(results)
    mask8_gain = aggregate["mask8"]["gain_vs_spoke_only_bits"]["mean"]
    mean_train_millions = costs["train_records"]["mean"] / 1_000_000.0
    aggregate["cost"] = costs
    aggregate["efficiency"] = {
        "mask8_gain_bits_per_million_train_records": (
            mask8_gain / mean_train_millions if mean_train_millions else None
        ),
        "mask8_log_loss_bits": aggregate["mask8"]["log_loss_bits"]["mean"],
        "mask8_gain_vs_spoke_bits": mask8_gain,
    }
    aggregate["trend_by_model"] = trend_by_posterior_window(results)
    return aggregate


def split_common_results(
    results_by_size: dict[str, list[dict[str, object]]],
) -> dict[str, list[dict[str, object]]]:
    common = {}
    common_set = set(COMMON_TEST_WINDOWS)
    for size, results in results_by_size.items():
        common[size] = [
            result
            for result in results
            if result["test_windows"][0] in common_set
        ]
    return common


def best_by_mask8_loss(aggregates: dict[str, dict[str, object]]) -> dict[str, object]:
    rows = []
    for size, aggregate in aggregates.items():
        rows.append(
            {
                "train_window_size": int(size),
                "mask8_log_loss_bits": aggregate["mask8"]["log_loss_bits"]["mean"],
                "mask8_gain_vs_spoke_bits": aggregate["mask8"]["gain_vs_spoke_only_bits"]["mean"],
                "mask8_gain_bits_per_million_train_records": aggregate["efficiency"]["mask8_gain_bits_per_million_train_records"],
                "train_records_mean": aggregate["cost"]["train_records"]["mean"],
            }
        )
    return {
        "min_mask8_log_loss": min(rows, key=lambda row: row["mask8_log_loss_bits"]),
        "max_mask8_gain": max(rows, key=lambda row: row["mask8_gain_vs_spoke_bits"]),
        "max_mask8_gain_per_million_train_records": max(
            rows,
            key=lambda row: row["mask8_gain_bits_per_million_train_records"],
        ),
        "rows": rows,
    }


def main() -> None:
    print("[C40] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c35.LIMIT, c35.ALPHA)
    primes, _is_prime = c26.sieve_primes(c35.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c35.LIMIT)
    windows = c35.build_windows(gap_records)

    print(f"[C40] alpha={c35.ALPHA} Q={q_cut} lambda={c35.LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (c35.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    results_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        results_by_size[str(size)] = evaluate_window_size(size, windows, feature_fns)

    common_results = split_common_results(results_by_size)
    aggregates_all_available = {
        size: aggregate_window_size(results)
        for size, results in results_by_size.items()
    }
    aggregates_common_windows = {
        size: aggregate_window_size(results)
        for size, results in common_results.items()
    }
    checks = {
        "pi_200m_reference_ok": len(primes) == c35.PI_REFERENCE,
        "strict_order_all_sizes_all_windows": all(
            result["strict_order_ok"]
            for results in results_by_size.values()
            for result in results
        ),
        "all_sizes_have_common_windows": all(
            len(results) == len(COMMON_TEST_WINDOWS)
            for results in common_results.values()
        ),
    }
    print(
        json.dumps(
            {
                "status": "C40_HORIZONTE_MEMORIA_TEMPORAL_OK" if all(checks.values()) else "C40_INCONCLUSIVO",
                "limit": c35.LIMIT,
                "pi_reference": c35.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c35.WINDOW_SIZE,
                "window_count": c35.WINDOW_COUNT,
                "posterior_test_windows": POSTERIOR_TEST_WINDOWS,
                "common_test_windows": COMMON_TEST_WINDOWS,
                "train_window_sizes": TRAIN_WINDOW_SIZES,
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
                "results_by_size": results_by_size,
                "aggregates_all_available": aggregates_all_available,
                "aggregates_common_windows": aggregates_common_windows,
                "best_all_available": best_by_mask8_loss(aggregates_all_available),
                "best_common_windows": best_by_mask8_loss(aggregates_common_windows),
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
