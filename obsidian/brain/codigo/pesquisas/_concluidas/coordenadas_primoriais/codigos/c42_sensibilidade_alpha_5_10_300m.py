#!/usr/bin/env python3
"""C42: sensibilidade a alpha para a regra 5 vs 10.

Repete o desenho do C41 em N=300M para:

    alpha = 0.28
    alpha = 0.70

Mantem:

    lambda = 20
    teste = 200M..300M
    horizontes = 5 e 10 janelas
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c41_horizonte_5_10_300m as c41


ALPHAS = [0.28, 0.70]


def evaluate_for_alpha(
    alpha: float,
    q_cut: int,
    q_count: int,
    masks: bytearray,
    windows: list[list[c33.Record]],
) -> dict[str, object]:
    print(f"[C42] avaliando alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
    feature_fns = c33.build_features(masks)
    results_by_size = {
        str(size): c41.evaluate_window_size(size, windows, feature_fns)
        for size in c41.TRAIN_WINDOW_SIZES
    }
    aggregates = {
        size: c41.aggregate(results)
        for size, results in results_by_size.items()
    }
    paired = c41.paired_comparison(results_by_size)
    comparison = c41.comparison_summary(paired)
    alpha_checks = {
        "strict_order_all_sizes_all_windows": all(
            result["strict_order_ok"]
            for results in results_by_size.values()
            for result in results
        ),
        "both_sizes_all_test_windows": all(
            len(results) == len(c41.TEST_WINDOWS)
            for results in results_by_size.values()
        ),
    }
    return {
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": q_count,
        "results_by_size": results_by_size,
        "aggregates": aggregates,
        "paired_comparison": paired,
        "comparison_summary": comparison,
        "checks": alpha_checks,
    }


def rule_summary(alpha_results: list[dict[str, object]]) -> dict[str, object]:
    rows = []
    for result in alpha_results:
        comparison = result["comparison_summary"]["mask8"]
        aggregate5 = result["aggregates"]["5"]
        aggregate10 = result["aggregates"]["10"]
        rows.append(
            {
                "alpha": result["alpha"],
                "q_cut": result["q_cut"],
                "q_count": result["q_count"],
                "size5_mask8_loss": aggregate5["mask8"]["log_loss_bits"]["mean"],
                "size10_mask8_loss": aggregate10["mask8"]["log_loss_bits"]["mean"],
                "size5_minus_size10_mask8_loss": comparison["size5_minus_size10_loss_bits"]["mean"],
                "size5_better_mask8_loss_windows": comparison["size5_better_loss_windows"],
                "size5_mask8_gain": aggregate5["mask8"]["gain_vs_spoke_only_bits"]["mean"],
                "size10_mask8_gain": aggregate10["mask8"]["gain_vs_spoke_only_bits"]["mean"],
                "size5_minus_size10_mask8_gain": comparison["size5_minus_size10_gain_bits"]["mean"],
                "size5_better_mask8_gain_windows": comparison["size5_better_gain_windows"],
                "size5_train_records_mean": aggregate5["cost"]["train_records"]["mean"],
                "size10_train_records_mean": aggregate10["cost"]["train_records"]["mean"],
                "size5_efficiency": aggregate5["efficiency"]["mask8_gain_bits_per_million_train_records"],
                "size10_efficiency": aggregate10["efficiency"]["mask8_gain_bits_per_million_train_records"],
            }
        )
    return {
        "rows": rows,
        "size10_wins_mask8_loss_all_alphas": all(
            row["size5_minus_size10_mask8_loss"] > 0 for row in rows
        ),
        "size5_wins_efficiency_all_alphas": all(
            row["size5_efficiency"] > row["size10_efficiency"] for row in rows
        ),
    }


def main() -> None:
    print("[C42] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(c41.LIMIT, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(c41.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c41.LIMIT)
    windows = c41.build_windows(gap_records)

    masks = bytearray(c41.LIMIT // c26.WHEEL + 1)
    active = c26.active_qs(primes, max(q_cuts))
    q_index = 0
    alpha_results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C42] marcando ate alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        alpha_results.append(
            evaluate_for_alpha(
                alpha,
                q_cut,
                q_index,
                bytearray(masks),
                windows,
            )
        )

    summary = rule_summary(alpha_results)
    checks = {
        "pi_300m_reference_ok": len(primes) == c41.PI_REFERENCE,
        "all_alpha_strict_order": all(
            result["checks"]["strict_order_all_sizes_all_windows"]
            for result in alpha_results
        ),
        "all_alpha_complete_windows": all(
            result["checks"]["both_sizes_all_test_windows"]
            for result in alpha_results
        ),
        "size10_wins_mask8_loss_all_alphas": summary["size10_wins_mask8_loss_all_alphas"],
        "size5_wins_efficiency_all_alphas": summary["size5_wins_efficiency_all_alphas"],
    }
    print(
        json.dumps(
            {
                "status": "C42_SENSIBILIDADE_ALPHA_5_10_300M_OK" if all(checks.values()) else "C42_INCONCLUSIVO",
                "limit": c41.LIMIT,
                "pi_reference": c41.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c41.WINDOW_SIZE,
                "window_count": c41.WINDOW_COUNT,
                "test_windows": c41.TEST_WINDOWS,
                "train_window_sizes": c41.TRAIN_WINDOW_SIZES,
                "alphas": ALPHAS,
                "lambda": c41.LAMBDA,
                "models": c41.MODELS,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "alpha_results": alpha_results,
                "rule_summary": summary,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
