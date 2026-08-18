#!/usr/bin/env python3
"""C44-C46: lote 1 para localizar a fronteira 5 vs 10.

C44/C45:
    alpha = 0.625, 0.650, 0.675 em N=300M
    desenho base: teste = janelas 20..29

C46:
    escolher o alpha com menor |loss(size5) - loss(size10)| no desenho base
    e repetir em desenhos deslocados:
        18..27
        15..24
"""

from __future__ import annotations

import json
import os
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c41_horizonte_5_10_300m as c41
import c42_sensibilidade_alpha_5_10_300m as c42


ALPHAS = [0.625, 0.650, 0.675]
BASELINE_TEST_WINDOWS = tuple(range(20, 30))
SHIFTED_DESIGNS = {
    "shift_minus2_18_27": tuple(range(18, 28)),
    "shift_minus5_15_24": tuple(range(15, 25)),
}
CHECKPOINT_PATH = "/tmp/c44_c46_lote1_fronteira_alpha_300m_checkpoint.json"


def evaluate_window_size_for_design(
    train_window_size: int,
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
    test_windows: tuple[int, ...],
) -> list[dict[str, object]]:
    results = []
    min_test = min(test_windows)
    for test_window in test_windows:
        train_windows = tuple(range(test_window - train_window_size, test_window))
        print(
            f"[C44-C46] size={train_window_size} train={train_windows[0]}..{train_windows[-1]} "
            f"test={test_window}",
            file=sys.stderr,
            flush=True,
        )
        prior, counts, totals, cost = c41.train_parts(windows, train_windows, feature_fns)
        model_results = c33.evaluate_lambda(
            c41.LAMBDA,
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
                "window_start": test_window * c41.WINDOW_SIZE,
                "window_end_exclusive": (test_window + 1) * c41.WINDOW_SIZE,
                "posterior_distance_windows": test_window - min_test + 1,
                "train_records": cost["train_records"],
                "feature_states": cost["feature_states"],
                "target_bins_by_feature": cost["target_bins_by_feature"],
                "test_records": len(windows[test_window]),
                "model_results": model_results,
                "strict_order_ok": c33.order_ok(model_results),
            }
        )
    return results


def paired_comparison_for_design(
    results_by_size: dict[str, list[dict[str, object]]],
    test_windows: tuple[int, ...],
) -> list[dict[str, object]]:
    five = {result["test_windows"][0]: result for result in results_by_size["5"]}
    ten = {result["test_windows"][0]: result for result in results_by_size["10"]}
    rows = []
    for test_window in test_windows:
        row = {
            "test_window": test_window,
            "window_start": test_window * c41.WINDOW_SIZE,
            "window_end_exclusive": (test_window + 1) * c41.WINDOW_SIZE,
            "models": {},
        }
        for model in c41.MODELS:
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


def evaluate_for_alpha_design(
    alpha: float,
    q_cut: int,
    q_count: int,
    masks: bytearray,
    windows: list[list[c33.Record]],
    design_name: str,
    test_windows: tuple[int, ...],
) -> dict[str, object]:
    print(
        f"[C44-C46] avaliando alpha={alpha} Q={q_cut} design={design_name}",
        file=sys.stderr,
        flush=True,
    )
    feature_fns = c33.build_features(masks)
    results_by_size = {
        str(size): evaluate_window_size_for_design(size, windows, feature_fns, test_windows)
        for size in c41.TRAIN_WINDOW_SIZES
    }
    aggregates = {
        size: c41.aggregate(results)
        for size, results in results_by_size.items()
    }
    paired = paired_comparison_for_design(results_by_size, test_windows)
    comparison = c41.comparison_summary(paired)
    checks = {
        "strict_order_all_sizes_all_windows": all(
            result["strict_order_ok"]
            for results in results_by_size.values()
            for result in results
        ),
        "both_sizes_all_test_windows": all(
            len(results) == len(test_windows)
            for results in results_by_size.values()
        ),
        "train_windows_nonnegative": all(
            min(result["train_windows"]) >= 0
            for results in results_by_size.values()
            for result in results
        ),
    }
    return {
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": q_count,
        "design_name": design_name,
        "test_windows": list(test_windows),
        "results_by_size": results_by_size,
        "aggregates": aggregates,
        "paired_comparison": paired,
        "comparison_summary": comparison,
        "checks": checks,
    }


def summarize_design_results(results: list[dict[str, object]]) -> dict[str, object]:
    rows = []
    for result in results:
        comparison = result["comparison_summary"]["mask8"]
        aggregate5 = result["aggregates"]["5"]
        aggregate10 = result["aggregates"]["10"]
        rows.append(
            {
                "alpha": result["alpha"],
                "q_cut": result["q_cut"],
                "q_count": result["q_count"],
                "design_name": result["design_name"],
                "test_windows": result["test_windows"],
                "size5_mask8_loss": aggregate5["mask8"]["log_loss_bits"]["mean"],
                "size10_mask8_loss": aggregate10["mask8"]["log_loss_bits"]["mean"],
                "size5_minus_size10_mask8_loss": comparison["size5_minus_size10_loss_bits"]["mean"],
                "size5_better_mask8_loss_windows": comparison["size5_better_loss_windows"],
                "size5_mask8_gain": aggregate5["mask8"]["gain_vs_spoke_only_bits"]["mean"],
                "size10_mask8_gain": aggregate10["mask8"]["gain_vs_spoke_only_bits"]["mean"],
                "size5_minus_size10_mask8_gain": comparison["size5_minus_size10_gain_bits"]["mean"],
                "size5_better_mask8_gain_windows": comparison["size5_better_gain_windows"],
                "size5_efficiency": aggregate5["efficiency"]["mask8_gain_bits_per_million_train_records"],
                "size10_efficiency": aggregate10["efficiency"]["mask8_gain_bits_per_million_train_records"],
                "strict_order_size5": aggregate5["strict_order_ok_folds"],
                "strict_order_size10": aggregate10["strict_order_ok_folds"],
            }
        )
    return {
        "rows": rows,
        "smallest_abs_delta_loss": min(
            rows,
            key=lambda row: abs(row["size5_minus_size10_mask8_loss"]),
        ),
        "all_size5_better_efficiency": all(
            row["size5_efficiency"] > row["size10_efficiency"]
            for row in rows
        ),
        "all_size10_better_loss": all(
            row["size5_minus_size10_mask8_loss"] > 0
            for row in rows
        ),
    }


def transition_estimate(rows: list[dict[str, object]]) -> dict[str, object]:
    ordered = sorted(rows, key=lambda row: row["alpha"])
    sign_changes = []
    for prev, curr in zip(ordered, ordered[1:]):
        x0 = prev["alpha"]
        x1 = curr["alpha"]
        y0 = prev["size5_minus_size10_mask8_loss"]
        y1 = curr["size5_minus_size10_mask8_loss"]
        if y0 == 0 or y1 == 0 or (y0 > 0) != (y1 > 0):
            if y1 == y0:
                alpha_zero = None
            else:
                alpha_zero = x0 - y0 * (x1 - x0) / (y1 - y0)
            sign_changes.append(
                {
                    "from_alpha": x0,
                    "to_alpha": x1,
                    "from_delta_loss": y0,
                    "to_delta_loss": y1,
                    "linear_zero_alpha": alpha_zero,
                }
            )
    return {
        "sign_changes": sign_changes,
        "linear_zero_alpha": sign_changes[0]["linear_zero_alpha"] if sign_changes else None,
        "smallest_abs_delta_loss": min(
            ordered,
            key=lambda row: abs(row["size5_minus_size10_mask8_loss"]),
        ),
    }


def result_key(alpha: float, design_name: str) -> str:
    return f"{alpha:.3f}:{design_name}"


def load_checkpoint() -> dict[str, object]:
    if not os.path.exists(CHECKPOINT_PATH):
        return {"results": {}}
    with open(CHECKPOINT_PATH, "r", encoding="utf-8") as handle:
        return json.load(handle)


def save_checkpoint(results: dict[str, dict[str, object]]) -> None:
    with open(CHECKPOINT_PATH, "w", encoding="utf-8") as handle:
        json.dump({"results": results}, handle)


def main() -> None:
    print("[C44-C46] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    checkpoint = load_checkpoint()
    checkpoint_results: dict[str, dict[str, object]] = dict(checkpoint.get("results", {}))
    q_cuts = [c26.q_cut_for_alpha(c41.LIMIT, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(c41.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c41.LIMIT)
    windows = c41.build_windows(gap_records)

    masks = bytearray(c41.LIMIT // c26.WHEEL + 1)
    active = c26.active_qs(primes, max(q_cuts))
    q_index = 0
    masks_by_alpha: dict[float, tuple[int, int, bytearray]] = {}
    baseline_results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C44-C46] marcando ate alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        snapshot = bytearray(masks)
        masks_by_alpha[alpha] = (q_cut, q_index, snapshot)
        key = result_key(alpha, "baseline_20_29")
        if key in checkpoint_results:
            print(f"[C44-C46] reutilizando checkpoint {key}", file=sys.stderr, flush=True)
            baseline_results.append(checkpoint_results[key])
        else:
            result = evaluate_for_alpha_design(
                alpha,
                q_cut,
                q_index,
                snapshot,
                windows,
                "baseline_20_29",
                BASELINE_TEST_WINDOWS,
            )
            checkpoint_results[key] = result
            save_checkpoint(checkpoint_results)
            baseline_results.append(result)

    baseline_summary = summarize_design_results(baseline_results)
    boundary = transition_estimate(baseline_summary["rows"])
    critical_alpha = boundary["smallest_abs_delta_loss"]["alpha"]
    q_cut, q_count, critical_masks = masks_by_alpha[critical_alpha]

    shifted_results = []
    for design_name, test_windows in SHIFTED_DESIGNS.items():
        key = result_key(critical_alpha, design_name)
        if key in checkpoint_results:
            print(f"[C44-C46] reutilizando checkpoint {key}", file=sys.stderr, flush=True)
            shifted_results.append(checkpoint_results[key])
        else:
            result = evaluate_for_alpha_design(
                critical_alpha,
                q_cut,
                q_count,
                bytearray(critical_masks),
                windows,
                design_name,
                test_windows,
            )
            checkpoint_results[key] = result
            save_checkpoint(checkpoint_results)
            shifted_results.append(result)

    c46_results = [
        result
        for result in baseline_results
        if result["alpha"] == critical_alpha
    ] + shifted_results
    c46_summary = summarize_design_results(c46_results)
    checks = {
        "pi_300m_reference_ok": len(primes) == c41.PI_REFERENCE,
        "baseline_all_strict_order": all(
            result["checks"]["strict_order_all_sizes_all_windows"]
            for result in baseline_results
        ),
        "baseline_all_complete": all(
            result["checks"]["both_sizes_all_test_windows"]
            for result in baseline_results
        ),
        "c46_all_strict_order": all(
            result["checks"]["strict_order_all_sizes_all_windows"]
            for result in c46_results
        ),
        "c46_all_complete": all(
            result["checks"]["both_sizes_all_test_windows"]
            for result in c46_results
        ),
        "baseline_size5_wins_efficiency_all_alphas": baseline_summary["all_size5_better_efficiency"],
        "c46_size5_wins_efficiency_all_designs": c46_summary["all_size5_better_efficiency"],
    }
    print(
        json.dumps(
            {
                "status": "C44_C46_LOTE1_OK" if all(checks.values()) else "C44_C46_INCONCLUSIVO",
                "limit": c41.LIMIT,
                "pi_reference": c41.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c41.WINDOW_SIZE,
                "window_count": c41.WINDOW_COUNT,
                "baseline_test_windows": BASELINE_TEST_WINDOWS,
                "shifted_designs": {
                    name: windows_
                    for name, windows_ in SHIFTED_DESIGNS.items()
                },
                "train_window_sizes": c41.TRAIN_WINDOW_SIZES,
                "alphas": ALPHAS,
                "lambda": c41.LAMBDA,
                "models": c41.MODELS,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "baseline_results": baseline_results,
                "baseline_summary": baseline_summary,
                "transition_estimate": boundary,
                "critical_alpha": critical_alpha,
                "c46_shifted_results": shifted_results,
                "c46_summary": c46_summary,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
