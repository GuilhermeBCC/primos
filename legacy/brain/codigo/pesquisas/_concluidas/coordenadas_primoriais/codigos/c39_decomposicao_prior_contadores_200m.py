#!/usr/bin/env python3
"""C39: decomposicao da melhora do treino deslizante.

Decompoe a melhora observada em C38 entre:

    prior local + contadores fixos
    prior fixo  + contadores locais
    prior local + contadores locais

O objetivo e separar recalibracao marginal/prior de atualizacao condicional por
assinatura.
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c35_reproducao_200m_blocos_paridade as c35
import c38_treino_fixo_vs_deslizante_200m as c38


MODES = [
    "fixed_full",
    "local_prior_fixed_counts",
    "fixed_prior_local_counts",
    "local_full",
]


def train_parts(
    windows: list[list[c33.Record]],
    train_windows: tuple[int, ...],
    feature_fns: dict[str, c33.FeatureFn],
):
    train_records = list(c35.iter_windows(windows, train_windows))
    prior = c33.prior_distribution(train_records, c33.class_support())
    counts, totals = c33.train_counts(train_records, feature_fns)
    return prior, counts, totals, len(train_records)


def evaluate_mode(
    mode: str,
    train_windows: tuple[int, ...],
    test_window: int,
    train_count: int,
    test_records: list[c33.Record],
    prior,
    counts,
    totals,
    feature_fns: dict[str, c33.FeatureFn],
) -> dict[str, object]:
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
        "train_records": train_count,
        "test_records": len(test_records),
        "model_results": model_results,
        "strict_order_ok": c33.order_ok(model_results),
    }


def run_decomposition(
    windows: list[list[c33.Record]],
    feature_fns: dict[str, c33.FeatureFn],
) -> tuple[dict[str, list[dict[str, object]]], list[dict[str, object]]]:
    print("[C39] treinando fixo em janelas 0..9", file=sys.stderr, flush=True)
    fixed_prior, fixed_counts, fixed_totals, fixed_train_count = train_parts(
        windows,
        c38.FIXED_TRAIN_WINDOWS,
        feature_fns,
    )
    mode_results = {mode: [] for mode in MODES}
    decomposition = []
    for test_window in c38.TEST_WINDOWS:
        local_train_windows = tuple(range(test_window - 10, test_window))
        print(
            f"[C39] local train={local_train_windows[0]}..{local_train_windows[-1]} "
            f"test_window={test_window}",
            file=sys.stderr,
            flush=True,
        )
        local_prior, local_counts, local_totals, local_train_count = train_parts(
            windows,
            local_train_windows,
            feature_fns,
        )
        test_records = windows[test_window]
        window_modes = {
            "fixed_full": evaluate_mode(
                "fixed_full",
                c38.FIXED_TRAIN_WINDOWS,
                test_window,
                fixed_train_count,
                test_records,
                fixed_prior,
                fixed_counts,
                fixed_totals,
                feature_fns,
            ),
            "local_prior_fixed_counts": evaluate_mode(
                "local_prior_fixed_counts",
                c38.FIXED_TRAIN_WINDOWS,
                test_window,
                fixed_train_count,
                test_records,
                local_prior,
                fixed_counts,
                fixed_totals,
                feature_fns,
            ),
            "fixed_prior_local_counts": evaluate_mode(
                "fixed_prior_local_counts",
                local_train_windows,
                test_window,
                local_train_count,
                test_records,
                fixed_prior,
                local_counts,
                local_totals,
                feature_fns,
            ),
            "local_full": evaluate_mode(
                "local_full",
                local_train_windows,
                test_window,
                local_train_count,
                test_records,
                local_prior,
                local_counts,
                local_totals,
                feature_fns,
            ),
        }
        for mode, result in window_modes.items():
            mode_results[mode].append(result)
        decomposition.append(decompose_window(test_window, window_modes))
    return mode_results, decomposition


def decompose_window(test_window: int, window_modes: dict[str, dict[str, object]]) -> dict[str, object]:
    per_model = {}
    for model in c35.MODELS:
        fixed = window_modes["fixed_full"]["model_results"][model]
        prior = window_modes["local_prior_fixed_counts"]["model_results"][model]
        counts = window_modes["fixed_prior_local_counts"]["model_results"][model]
        local = window_modes["local_full"]["model_results"][model]

        fixed_loss = fixed["log_loss_bits"]
        prior_loss = prior["log_loss_bits"]
        counts_loss = counts["log_loss_bits"]
        local_loss = local["log_loss_bits"]
        prior_improvement = fixed_loss - prior_loss
        counts_improvement = fixed_loss - counts_loss
        full_improvement = fixed_loss - local_loss

        fixed_gain = fixed["gain_vs_spoke_only_bits"]
        prior_gain = prior["gain_vs_spoke_only_bits"]
        counts_gain = counts["gain_vs_spoke_only_bits"]
        local_gain = local["gain_vs_spoke_only_bits"]
        prior_gain_delta = prior_gain - fixed_gain
        counts_gain_delta = counts_gain - fixed_gain
        full_gain_delta = local_gain - fixed_gain

        per_model[model] = {
            "fixed_log_loss_bits": fixed_loss,
            "local_prior_fixed_counts_log_loss_bits": prior_loss,
            "fixed_prior_local_counts_log_loss_bits": counts_loss,
            "local_full_log_loss_bits": local_loss,
            "prior_only_loss_improvement_bits": prior_improvement,
            "counts_only_loss_improvement_bits": counts_improvement,
            "full_loss_improvement_bits": full_improvement,
            "loss_interaction_bits": full_improvement - prior_improvement - counts_improvement,
            "fixed_gain_vs_spoke_bits": fixed_gain,
            "local_prior_fixed_counts_gain_vs_spoke_bits": prior_gain,
            "fixed_prior_local_counts_gain_vs_spoke_bits": counts_gain,
            "local_full_gain_vs_spoke_bits": local_gain,
            "prior_only_gain_delta_bits": prior_gain_delta,
            "counts_only_gain_delta_bits": counts_gain_delta,
            "full_gain_delta_bits": full_gain_delta,
            "gain_interaction_bits": full_gain_delta - prior_gain_delta - counts_gain_delta,
        }
    return {
        "test_window": test_window,
        "window_start": test_window * c35.WINDOW_SIZE,
        "window_end_exclusive": (test_window + 1) * c35.WINDOW_SIZE,
        "model_decomposition": per_model,
    }


def decomposition_summary(decomposition: list[dict[str, object]]) -> dict[str, object]:
    out = {}
    for model in c35.MODELS:
        fields = [
            "prior_only_loss_improvement_bits",
            "counts_only_loss_improvement_bits",
            "full_loss_improvement_bits",
            "loss_interaction_bits",
            "prior_only_gain_delta_bits",
            "counts_only_gain_delta_bits",
            "full_gain_delta_bits",
            "gain_interaction_bits",
        ]
        model_out = {}
        for field in fields:
            values = [
                item["model_decomposition"][model][field]
                for item in decomposition
            ]
            model_out[field] = c33.summarize(values)
            model_out[f"{field}_positive_windows"] = sum(value > 0 for value in values)
        full_mean = model_out["full_loss_improvement_bits"]["mean"]
        prior_mean = model_out["prior_only_loss_improvement_bits"]["mean"]
        counts_mean = model_out["counts_only_loss_improvement_bits"]["mean"]
        interaction_mean = model_out["loss_interaction_bits"]["mean"]
        model_out["loss_contribution_share_of_full"] = {
            "prior_only": prior_mean / full_mean if full_mean else None,
            "counts_only": counts_mean / full_mean if full_mean else None,
            "interaction": interaction_mean / full_mean if full_mean else None,
        }
        out[model] = model_out
    return out


def aggregate_modes(mode_results: dict[str, list[dict[str, object]]]) -> dict[str, object]:
    return {
        mode: c35.aggregate(results)
        for mode, results in mode_results.items()
    }


def max_decomposition_identity_error(decomposition: list[dict[str, object]]) -> float:
    max_error = 0.0
    for item in decomposition:
        for model in c35.MODELS:
            fields = item["model_decomposition"][model]
            loss_error = abs(
                fields["full_loss_improvement_bits"]
                - fields["prior_only_loss_improvement_bits"]
                - fields["counts_only_loss_improvement_bits"]
                - fields["loss_interaction_bits"]
            )
            gain_error = abs(
                fields["full_gain_delta_bits"]
                - fields["prior_only_gain_delta_bits"]
                - fields["counts_only_gain_delta_bits"]
                - fields["gain_interaction_bits"]
            )
            max_error = max(max_error, loss_error, gain_error)
    return max_error


def main() -> None:
    print("[C39] preparando sieve e gaps N=200M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c35.LIMIT, c35.ALPHA)
    primes, _is_prime = c26.sieve_primes(c35.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c35.LIMIT)
    windows = c35.build_windows(gap_records)

    print(f"[C39] alpha={c35.ALPHA} Q={q_cut} lambda={c35.LAMBDA}", file=sys.stderr, flush=True)
    masks = [0] * (c35.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)
    feature_fns = c33.build_features(masks)

    mode_results, decomposition = run_decomposition(windows, feature_fns)
    summary = decomposition_summary(decomposition)
    mode_aggregates = aggregate_modes(mode_results)
    max_identity_error = max_decomposition_identity_error(decomposition)
    checks = {
        "pi_200m_reference_ok": len(primes) == c35.PI_REFERENCE,
        "strict_order_all_modes_all_windows": all(
            result["strict_order_ok"]
            for results in mode_results.values()
            for result in results
        ),
        "local_full_mask8_loss_better_mean": summary["mask8"]["full_loss_improvement_bits"]["mean"] > 0,
        "counts_only_mask8_loss_better_mean": summary["mask8"]["counts_only_loss_improvement_bits"]["mean"] > 0,
        "decomposition_identity_ok": max_identity_error < 1e-12,
    }
    print(
        json.dumps(
            {
                "status": "C39_DECOMPOSICAO_PRIOR_CONTADORES_OK" if all(checks.values()) else "C39_INCONCLUSIVO",
                "limit": c35.LIMIT,
                "pi_reference": c35.PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": c35.WINDOW_SIZE,
                "window_count": c35.WINDOW_COUNT,
                "fixed_train_windows": c38.FIXED_TRAIN_WINDOWS,
                "test_windows": c38.TEST_WINDOWS,
                "rolling_train_window_count": 10,
                "alpha": c35.ALPHA,
                "q_cut": q_cut,
                "q_count": len(active_qs),
                "lambda": c35.LAMBDA,
                "models": c35.MODELS,
                "modes": MODES,
                "gap_classes": {
                    "max_exact_even_gap": c33.MAX_GAP_CLASS,
                    "other_class": c33.OTHER_CLASS,
                    "class_count": len(c33.class_support()),
                },
                "mode_results": mode_results,
                "mode_aggregates": mode_aggregates,
                "decomposition_by_window": decomposition,
                "decomposition_summary": summary,
                "max_decomposition_identity_error": max_identity_error,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
