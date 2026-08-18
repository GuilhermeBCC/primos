#!/usr/bin/env python3
"""C53: aplica o protocolo C57 em alpha=0.70.

Reproduz o controle negativo do C50 no ponto alpha=0.70, onde a fronteira
5 vs 10 quase empatou em C42, e reporta as metricas padrao do C57:

    B_excesso
    B_excesso/q_count
    H_massa
    H_residuo
"""

from __future__ import annotations

import json
import sys

import c26_alpha_fixo_10m_50m as c26
import c41_horizonte_5_10_300m as c41
import c50_controle_negativo_mask8_300m as c50


ALPHA = 0.70
PRIMARY_CONTROL = "shuffle_by_spoke"


def find_control(controls: list[dict[str, object]], name: str) -> dict[str, object]:
    for control in controls:
        if control["name"] == name:
            return control
    raise KeyError(name)


def protocol_metrics(
    spoke_by_size: dict[str, dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
    control: dict[str, object],
    q_count: int,
) -> dict[str, object]:
    rows = []
    for size in ["5", "10"]:
        l_base = spoke_by_size[size]["log_loss_bits"]["mean"]
        l_signature = real_by_size[size]["log_loss_bits"]["mean"]
        l_control = control["summary"]["by_size"][size]["loss_bits"]["mean"]
        b_raw = l_base - l_signature
        b_ctrl = l_base - l_control
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "horizon": int(size),
                "L_baseline_bits": l_base,
                "L_signature_bits": l_signature,
                "L_control_mean_bits": l_control,
                "B_raw_bits": b_raw,
                "B_ctrl_bits": b_ctrl,
                "B_excesso_bits": b_excesso,
                "B_excesso_per_q_bits": b_excesso / q_count,
                "real_beats_control_max": control["summary"]["by_size"][size]["real_gain_above_control_max"],
            }
        )
    h_real = (
        real_by_size["5"]["log_loss_bits"]["mean"]
        - real_by_size["10"]["log_loss_bits"]["mean"]
    )
    h_massa = control["summary"]["delta_loss_size5_minus_size10_bits"]["mean"]
    h_residuo = h_real - h_massa
    return {
        "primary_control": control["name"],
        "signature_rows": rows,
        "horizon_decomposition": {
            "H_real_bits": h_real,
            "H_massa_bits": h_massa,
            "H_residuo_bits": h_residuo,
            "H_massa_share": h_massa / h_real if h_real else None,
            "H_residuo_share": h_residuo / h_real if h_real else None,
            "H_massa_per_q_bits": h_massa / q_count,
            "H_residuo_per_q_bits": h_residuo / q_count,
        },
    }


def main() -> None:
    print("[C53] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(c50.LIMIT, ALPHA)
    primes, _is_prime = c26.sieve_primes(c50.LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, c50.LIMIT)
    windows = c41.build_windows(gap_records)

    print(f"[C53] alpha={ALPHA} Q={q_cut}", file=sys.stderr, flush=True)
    masks = bytearray(c50.LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)

    sample = c50.build_sample_arrays(windows, masks)
    spokes = sample["spokes"]
    targets = sample["targets"]
    real_masks = sample["real_masks"]
    starts = sample["window_starts"]
    ends = sample["window_ends"]

    print(f"[C53] registros amostrados={len(spokes)}", file=sys.stderr, flush=True)
    spoke_by_size = {}
    real_by_size = {}
    for size in c50.TRAIN_WINDOW_SIZES:
        key = str(size)
        print(f"[C53] real/spoke size={size}", file=sys.stderr, flush=True)
        spoke_by_size[key] = c50.evaluate_spoke_size(spokes, targets, starts, ends, size)
        real_by_size[key] = c50.evaluate_mask_size(
            spokes,
            targets,
            real_masks,
            starts,
            ends,
            spoke_by_size[key]["fold_losses"],
            size,
        )

    controls = [
        c50.evaluate_control_family(
            "shuffle_global",
            spokes,
            targets,
            real_masks,
            starts,
            ends,
            spoke_by_size,
            real_by_size,
        ),
        c50.evaluate_control_family(
            "shuffle_by_spoke",
            spokes,
            targets,
            real_masks,
            starts,
            ends,
            spoke_by_size,
            real_by_size,
        ),
    ]
    primary = find_control(controls, PRIMARY_CONTROL)
    protocol = protocol_metrics(spoke_by_size, real_by_size, primary, len(active_qs))
    checks = {
        "pi_300m_reference_ok": len(primes) == c50.PI_REFERENCE,
        "seed_count_ok": len(c50.SEEDS) == 20,
        "sample_all_test_windows_nonempty": all(
            ends[window] > starts[window]
            for window in c50.TEST_WINDOWS
        ),
        "real_gain_above_shuffle_global_max_all_sizes": all(
            controls[0]["summary"]["by_size"][str(size)]["real_gain_above_control_max"]
            for size in c50.TRAIN_WINDOW_SIZES
        ),
        "real_gain_above_shuffle_by_spoke_max_all_sizes": all(
            controls[1]["summary"]["by_size"][str(size)]["real_gain_above_control_max"]
            for size in c50.TRAIN_WINDOW_SIZES
        ),
        "B_excesso_positive_all_horizons": all(
            row["B_excesso_bits"] > 0 for row in protocol["signature_rows"]
        ),
        "B_excesso_per_q_positive_all_horizons": all(
            row["B_excesso_per_q_bits"] > 0 for row in protocol["signature_rows"]
        ),
        "H_massa_H_residuo_present": (
            protocol["horizon_decomposition"]["H_massa_bits"] is not None
            and protocol["horizon_decomposition"]["H_residuo_bits"] is not None
        ),
    }
    print(
        json.dumps(
            {
                "status": "C53_C57_ALPHA070_300M_OK" if all(checks.values()) else "C53_INCONCLUSIVO",
                "limit": c50.LIMIT,
                "pi_reference": c50.PI_REFERENCE,
                "prime_count": len(primes),
                "alpha": ALPHA,
                "q_cut": q_cut,
                "q_count": len(active_qs),
                "lambda": c50.LAMBDA,
                "sample_per_window": c50.SAMPLE_PER_WINDOW,
                "sampled_records": len(spokes),
                "sampled_counts_by_window": sample["sampled_counts_by_window"],
                "test_windows": c50.TEST_WINDOWS,
                "train_window_sizes": c50.TRAIN_WINDOW_SIZES,
                "seeds": c50.SEEDS,
                "protocol": {
                    "name": "C57",
                    "baseline": "spoke_only",
                    "signature": "mask8",
                    "primary_control": PRIMARY_CONTROL,
                    "cost": len(active_qs),
                    "cost_unit": "active primes q",
                },
                "real": {
                    "spoke_by_size": spoke_by_size,
                    "mask8_by_size": real_by_size,
                    "delta_loss_size5_minus_size10_bits": (
                        real_by_size["5"]["log_loss_bits"]["mean"]
                        - real_by_size["10"]["log_loss_bits"]["mean"]
                    ),
                    "delta_gain_size5_minus_size10_bits": (
                        real_by_size["5"]["gain_vs_spoke_bits"]["mean"]
                        - real_by_size["10"]["gain_vs_spoke_bits"]["mean"]
                    ),
                },
                "controls": controls,
                "protocol_metrics": protocol,
                "checks": checks,
                "observations": [
                    "Aplicacao amostrada do C57 por ausencia de numpy/compilador no ambiente.",
                    "O crivo, pi(N), mascaras e janelas sao de N=300M; a avaliacao supervisionada usa amostra deterministica por janela.",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
