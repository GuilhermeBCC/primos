#!/usr/bin/env python3
"""C36: generalizacao temporal forte em N=200M.

Isola os dois folds temporais puros:

    treino 0..100M   -> teste 100M..200M
    treino 100M..200M -> teste 0..100M

Configuracao candidata:

    alpha = 0.50
    lambda = 20
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c35_reproducao_200m_blocos_paridade as c35


TEMPORAL_FOLDS = [
    c35.FoldSpec(
        "train_0_100m_test_100_200m",
        "forward_temporal",
        tuple(range(0, 10)),
        tuple(range(10, 20)),
    ),
    c35.FoldSpec(
        "train_100_200m_test_0_100m",
        "reverse_temporal",
        tuple(range(10, 20)),
        tuple(range(0, 10)),
    ),
]


def temporal_asymmetry(fold_results: list[dict[str, object]]) -> dict[str, object]:
    forward = next(result for result in fold_results if result["group"] == "forward_temporal")
    reverse = next(result for result in fold_results if result["group"] == "reverse_temporal")
    out = {}
    for model in c35.MODELS:
        forward_loss = forward["model_results"][model]["log_loss_bits"]
        reverse_loss = reverse["model_results"][model]["log_loss_bits"]
        forward_gain = forward["model_results"][model]["gain_vs_spoke_only_bits"]
        reverse_gain = reverse["model_results"][model]["gain_vs_spoke_only_bits"]
        out[model] = {
            "forward_log_loss_bits": forward_loss,
            "reverse_log_loss_bits": reverse_loss,
            "forward_minus_reverse_log_loss_bits": forward_loss - reverse_loss,
            "forward_gain_vs_spoke_bits": forward_gain,
            "reverse_gain_vs_spoke_bits": reverse_gain,
            "forward_minus_reverse_gain_bits": forward_gain - reverse_gain,
        }
    return out


def main() -> None:
    print("[C36] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c35.LIMIT, c35.ALPHA)
    primes, _is_prime = c26.sieve_primes(c35.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c35.LIMIT)
    windows = c35.build_windows(gap_records)

    print(f"[C36] alpha={c35.ALPHA} Q={q_cut} lambda={c35.LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (c35.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    fold_results = []
    for spec in TEMPORAL_FOLDS:
        print(f"[C36] fold={spec.name}", file=sys.stderr, flush=True)
        fold_results.append(c35.evaluate_spec(spec, windows, feature_fns))

    checks = {
        "pi_200m_reference_ok": len(primes) == c35.PI_REFERENCE,
        "strict_order_both_temporal_directions": all(result["strict_order_ok"] for result in fold_results),
        "mask8_beats_spoke_both_temporal_directions": all(
            result["model_results"]["mask8"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
        "pair_mask4_beats_spoke_both_temporal_directions": all(
            result["model_results"]["pair_mask4"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
        "dead_count_beats_spoke_both_temporal_directions": all(
            result["model_results"]["dead_count"]["gain_vs_spoke_only_bits"] > 0
            for result in fold_results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C36_GENERALIZACAO_TEMPORAL_200M_OK" if all(checks.values()) else "FALHA_C36",
                "limit": c35.LIMIT,
                "pi_reference": c35.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c35.WINDOW_SIZE,
                "window_count": c35.WINDOW_COUNT,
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
                "fold_results": fold_results,
                "aggregate_temporal_folds": c35.aggregate(fold_results),
                "temporal_asymmetry": temporal_asymmetry(fold_results),
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
