#!/usr/bin/env python3
"""C37: degradacao temporal por janela posterior.

Treina em 0..100M e testa separadamente:

    100M..110M, 110M..120M, ..., 190M..200M

Configuracao candidata:

    N = 200M
    alpha = 0.50
    lambda = 20

Objetivo: medir se a ordem operacional persiste por janela e se o ganho
degrada com a distancia temporal ao bloco de treino.
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c35_reproducao_200m_blocos_paridade as c35


TRAIN_WINDOWS = tuple(range(0, 10))
TEST_WINDOWS = tuple(range(10, 20))


def linear_slope(xs: list[float], ys: list[float]) -> float:
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    denom = sum((x - mean_x) ** 2 for x in xs)
    if denom == 0:
        return 0.0
    return sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys)) / denom


def pearson(xs: list[float], ys: list[float]) -> float | None:
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    var_x = sum((x - mean_x) ** 2 for x in xs)
    var_y = sum((y - mean_y) ** 2 for y in ys)
    if var_x == 0 or var_y == 0:
        return None
    cov = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys))
    return cov / (var_x * var_y) ** 0.5


def train_once(
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> tuple[
    dict[int, float],
    dict[str, dict[tuple[int, ...], object]],
    dict[str, object],
    int,
]:
    train_records = list(c35.iter_windows(windows, TRAIN_WINDOWS))
    prior = c33.prior_distribution(train_records, c33.class_support())
    counts, totals = c33.train_counts(train_records, feature_fns)
    return prior, counts, totals, len(train_records)


def evaluate_test_window(
    test_window: int,
    windows: list[list[c33.Record]],
    prior: dict[int, float],
    feature_fns: dict[str, c33.FeatureFn],
    counts,
    totals,
    train_count: int,
) -> dict[str, object]:
    test_records = windows[test_window]
    model_results = c33.evaluate_lambda(
        c35.LAMBDA,
        test_records,
        prior,
        feature_fns,
        counts,
        totals,
    )
    distance = test_window - max(TRAIN_WINDOWS)
    return {
        "name": f"train_0_100m_test_{test_window * 10}_{(test_window + 1) * 10}m",
        "group": "posterior_window",
        "train_windows": list(TRAIN_WINDOWS),
        "test_windows": [test_window],
        "window_start": test_window * c35.WINDOW_SIZE,
        "window_end_exclusive": (test_window + 1) * c35.WINDOW_SIZE,
        "distance_windows": distance,
        "train_records": train_count,
        "test_records": len(test_records),
        "model_results": model_results,
        "strict_order_ok": c33.order_ok(model_results),
    }


def trend_by_model(window_results: list[dict[str, object]]) -> dict[str, object]:
    distances = [float(result["distance_windows"]) for result in window_results]
    out = {}
    for model in c35.MODELS:
        losses = [
            result["model_results"][model]["log_loss_bits"]
            for result in window_results
        ]
        gains = [
            result["model_results"][model]["gain_vs_spoke_only_bits"]
            for result in window_results
        ]
        out[model] = {
            "loss_slope_bits_per_window": linear_slope(distances, losses),
            "loss_pearson_vs_distance": pearson(distances, losses),
            "loss_last_minus_first_bits": losses[-1] - losses[0],
            "gain_slope_bits_per_window": linear_slope(distances, gains),
            "gain_pearson_vs_distance": pearson(distances, gains),
            "gain_last_minus_first_bits": gains[-1] - gains[0],
            "loss_first_window_bits": losses[0],
            "loss_last_window_bits": losses[-1],
            "gain_first_window_bits": gains[0],
            "gain_last_window_bits": gains[-1],
        }
    return out


def main() -> None:
    print("[C37] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c35.LIMIT, c35.ALPHA)
    primes, _is_prime = c26.sieve_primes(c35.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c35.LIMIT)
    windows = c35.build_windows(gap_records)

    print(f"[C37] alpha={c35.ALPHA} Q={q_cut} lambda={c35.LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (c35.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    print("[C37] treinando em janelas 0..9", file=sys.stderr, flush=True)
    prior, counts, totals, train_count = train_once(windows, feature_fns)

    window_results = []
    for test_window in TEST_WINDOWS:
        print(f"[C37] test_window={test_window}", file=sys.stderr, flush=True)
        window_results.append(
            evaluate_test_window(
                test_window,
                windows,
                prior,
                feature_fns,
                counts,
                totals,
                train_count,
            )
        )

    checks = {
        "pi_200m_reference_ok": len(primes) == c35.PI_REFERENCE,
        "strict_order_all_posterior_windows": all(
            result["strict_order_ok"] for result in window_results
        ),
        "mask8_beats_spoke_all_posterior_windows": all(
            result["model_results"]["mask8"]["gain_vs_spoke_only_bits"] > 0
            for result in window_results
        ),
        "pair_mask4_beats_spoke_all_posterior_windows": all(
            result["model_results"]["pair_mask4"]["gain_vs_spoke_only_bits"] > 0
            for result in window_results
        ),
        "dead_count_beats_spoke_all_posterior_windows": all(
            result["model_results"]["dead_count"]["gain_vs_spoke_only_bits"] > 0
            for result in window_results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C37_DEGRADACAO_JANELAS_POSTERIORES_OK" if all(checks.values()) else "FALHA_C37",
                "limit": c35.LIMIT,
                "pi_reference": c35.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c35.WINDOW_SIZE,
                "window_count": c35.WINDOW_COUNT,
                "train_windows": TRAIN_WINDOWS,
                "test_windows": TEST_WINDOWS,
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
                "window_results": window_results,
                "aggregate_posterior_windows": c35.aggregate(window_results),
                "trend_by_model": trend_by_model(window_results),
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
