#!/usr/bin/env python3
"""C43: mapa da transicao em alpha para a regra 5 vs 10.

Refina C42 testando:

    alpha = 0.40, 0.50, 0.60

Mantem:

    N = 300M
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
import c42_sensibilidade_alpha_5_10_300m as c42


ALPHAS = [0.40, 0.50, 0.60]


def transition_summary(alpha_results: list[dict[str, object]]) -> dict[str, object]:
    rows = c42.rule_summary(alpha_results)["rows"]
    by_alpha = sorted(rows, key=lambda row: row["alpha"])
    sign_changes = []
    for prev, curr in zip(by_alpha, by_alpha[1:]):
        prev_delta = prev["size5_minus_size10_mask8_loss"]
        curr_delta = curr["size5_minus_size10_mask8_loss"]
        if prev_delta == 0 or curr_delta == 0 or (prev_delta > 0) != (curr_delta > 0):
            sign_changes.append(
                {
                    "from_alpha": prev["alpha"],
                    "to_alpha": curr["alpha"],
                    "from_delta_loss": prev_delta,
                    "to_delta_loss": curr_delta,
                }
            )
    return {
        "rows": rows,
        "sign_changes": sign_changes,
        "all_alpha_size10_better_loss": all(
            row["size5_minus_size10_mask8_loss"] > 0 for row in rows
        ),
        "all_alpha_size5_better_efficiency": all(
            row["size5_efficiency"] > row["size10_efficiency"] for row in rows
        ),
        "smallest_abs_delta_loss": min(
            rows,
            key=lambda row: abs(row["size5_minus_size10_mask8_loss"]),
        ),
    }


def main() -> None:
    print("[C43] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(c41.LIMIT, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(c41.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c41.LIMIT)
    windows = c41.build_windows(gap_records)

    masks = bytearray(c41.LIMIT // c26.WHEEL + 1)
    active = c26.active_qs(primes, max(q_cuts))
    q_index = 0
    alpha_results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C43] marcando ate alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        alpha_results.append(
            c42.evaluate_for_alpha(
                alpha,
                q_cut,
                q_index,
                bytearray(masks),
                windows,
            )
        )

    summary = transition_summary(alpha_results)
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
        "size5_wins_efficiency_all_alphas": summary["all_alpha_size5_better_efficiency"],
    }
    print(
        json.dumps(
            {
                "status": "C43_MAPA_TRANSICAO_ALPHA_300M_OK" if all(checks.values()) else "C43_INCONCLUSIVO",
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
                "transition_summary": summary,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
