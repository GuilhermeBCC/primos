#!/usr/bin/env python3
"""C34: estabilidade OOS por particoes alternativas de janelas.

Usa a configuracao candidata escolhida em C33:

    alpha = 0.50
    lambda = 20

O teste troca o desenho rolling-prefix de C32/C33 por folds disjuntos:

    prefixo -> sufixo
    sufixo -> prefixo
    pares -> impares
    impares -> pares
    leave-one-window-out

Objetivo: verificar se a ordem operacional

    mask8 > pair_mask4 > dead_count > spoke_only > marginal

persiste fora da amostra quando a particao das janelas muda.
"""

from __future__ import annotations

import json
import sys
from dataclasses import dataclass

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33


LIMIT = 100_000_000
PI_REFERENCE = 5_761_455
WINDOW_SIZE = 10_000_000
ALPHA = 0.50
LAMBDA = 20.0
WINDOW_COUNT = LIMIT // WINDOW_SIZE
MODELS = c33.MODELS


@dataclass(frozen=True)
class FoldSpec:
    name: str
    group: str
    train_windows: tuple[int, ...]
    test_windows: tuple[int, ...]


def records_for_windows(windows: list[list[c33.Record]], indices: tuple[int, ...]) -> list[c33.Record]:
    return [record for idx in indices for record in windows[idx]]


def fold_specs() -> list[FoldSpec]:
    all_windows = tuple(range(WINDOW_COUNT))
    prefix = tuple(range(0, 5))
    suffix = tuple(range(5, 10))
    even = tuple(idx for idx in all_windows if idx % 2 == 0)
    odd = tuple(idx for idx in all_windows if idx % 2 == 1)
    specs = [
        FoldSpec("prefix_0_4_to_suffix_5_9", "block", prefix, suffix),
        FoldSpec("suffix_5_9_to_prefix_0_4", "block_reverse", suffix, prefix),
        FoldSpec("even_to_odd", "parity", even, odd),
        FoldSpec("odd_to_even", "parity", odd, even),
    ]
    for test_window in all_windows:
        train = tuple(idx for idx in all_windows if idx != test_window)
        specs.append(
            FoldSpec(
                f"leave_one_out_test_{test_window}",
                "leave_one_out",
                train,
                (test_window,),
            )
        )
    return specs


def evaluate_spec(
    spec: FoldSpec,
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> dict[str, object]:
    train_records = records_for_windows(windows, spec.train_windows)
    test_records = records_for_windows(windows, spec.test_windows)
    support = c33.class_support()
    prior = c33.prior_distribution(train_records, support)
    counts, totals = c33.train_counts(train_records, feature_fns)
    model_results = c33.evaluate_lambda(
        LAMBDA,
        test_records,
        prior,
        feature_fns,
        counts,
        totals,
    )
    return {
        "name": spec.name,
        "group": spec.group,
        "train_windows": list(spec.train_windows),
        "test_windows": list(spec.test_windows),
        "train_records": len(train_records),
        "test_records": len(test_records),
        "model_results": model_results,
        "strict_order_ok": c33.order_ok(model_results),
    }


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
    print("[C34] preparando sieve e gaps N=100M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, ALPHA)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = c33.build_windows(gap_records)

    print(f"[C34] alpha={ALPHA} Q={q_cut} lambda={LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (LIMIT // c26.WHEEL + 1)
    for q in c26.active_qs(primes, q_cut):
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    results = []
    for spec in fold_specs():
        print(f"[C34] fold={spec.name}", file=sys.stderr, flush=True)
        results.append(evaluate_spec(spec, windows, feature_fns))

    checks = {
        "pi_100m_reference_ok": len(primes) == PI_REFERENCE,
        "strict_order_all_alternative_folds": all(result["strict_order_ok"] for result in results),
        "mask8_beats_spoke_all_alternative_folds": all(
            result["model_results"]["mask8"]["gain_vs_spoke_only_bits"] > 0
            for result in results
        ),
        "pair_mask4_beats_spoke_all_alternative_folds": all(
            result["model_results"]["pair_mask4"]["gain_vs_spoke_only_bits"] > 0
            for result in results
        ),
        "dead_count_beats_spoke_all_alternative_folds": all(
            result["model_results"]["dead_count"]["gain_vs_spoke_only_bits"] > 0
            for result in results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C34_FOLDS_ALTERNATIVOS_OOS_OK" if all(checks.values()) else "FALHA_C34",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": WINDOW_SIZE,
                "window_count": WINDOW_COUNT,
                "alpha": ALPHA,
                "q_cut": q_cut,
                "q_count": len(c26.active_qs(primes, q_cut)),
                "lambda": LAMBDA,
                "models": MODELS,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "fold_results": results,
                "aggregate_all_folds": aggregate(results),
                "aggregate_by_group": aggregate_by_group(results),
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
