#!/usr/bin/env python3
"""C64: controle negativo local para mask8.

Objetivo:
    testar o R3 parcial de C63 contra um controle negativo mais forte:

        shuffle_by_window_spoke

    Esse controle embaralha `mask8` apenas dentro de cada grupo
    (janela, spoke), preservando marginais locais `mask8 | janela, spoke`
    na amostra e quebrando a associacao registro-a-registro com a classe de gap.

Escopo:
    - N=200M e N=300M;
    - alpha=0.675 e 0.70;
    - horizontes 5 e 10;
    - 20 seeds;
    - amostra estratificada de 30k gaps por janela.

Nota:
    full-data segue bloqueado no ambiente atual; C64 fortalece o controle
    amostrado preservando marginais locais adicionais.
"""

from __future__ import annotations

import json
import random
import sys

import c26_alpha_fixo_10m_50m as c26
import c35_reproducao_200m_blocos_paridade as c35
import c41_horizonte_5_10_300m as c41
import c50_controle_negativo_mask8_300m as c50


ALPHAS = (0.675, 0.70)
TRAIN_WINDOW_SIZES = c50.TRAIN_WINDOW_SIZES
SEEDS = c50.SEEDS
CONTROL_NAME = "shuffle_by_window_spoke"


def shuffle_by_window_spoke(
    values: list[int],
    spokes: list[int],
    starts: list[int],
    ends: list[int],
    seed: int,
) -> list[int]:
    rng = random.Random(seed)
    out = [0] * len(values)
    for window_idx in range(len(starts)):
        positions_by_spoke = [[] for _ in range(c50.SPOKE_STATE_COUNT)]
        for idx in range(starts[window_idx], ends[window_idx]):
            positions_by_spoke[spokes[idx]].append(idx)
        for positions in positions_by_spoke:
            shuffled = [values[idx] for idx in positions]
            rng.shuffle(shuffled)
            for idx, value in zip(positions, shuffled):
                out[idx] = value
    return out


def evaluate_local_control(
    spokes: list[int],
    targets: list[int],
    real_masks: list[int],
    starts: list[int],
    ends: list[int],
    spoke_by_size: dict[str, dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
) -> dict[str, object]:
    print(f"[C64] controle {CONTROL_NAME}", file=sys.stderr, flush=True)
    seed_results = []
    for seed in SEEDS:
        print(f"[C64] {CONTROL_NAME} seed={seed}", file=sys.stderr, flush=True)
        mask_values = shuffle_by_window_spoke(real_masks, spokes, starts, ends, seed)
        by_size = {}
        for size in TRAIN_WINDOW_SIZES:
            key = str(size)
            by_size[key] = c50.evaluate_mask_size(
                spokes,
                targets,
                mask_values,
                starts,
                ends,
                spoke_by_size[key]["fold_losses"],
                size,
            )
        seed_results.append({"seed": seed, "by_size": by_size})
    return {
        "name": CONTROL_NAME,
        "preserved_marginals": ["window", "spoke", "mask8 | window, spoke"],
        "broken_association": "mask8 registro-a-registro com classe de gap dentro de cada janela/spoke",
        "seed_results": seed_results,
        "summary": c50.summarize_seed_results(seed_results, real_by_size),
    }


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
                "real_beats_control_max": control["summary"]["by_size"][size][
                    "real_gain_above_control_max"
                ],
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


def build_scale(limit: int) -> tuple[list[int], list[list[tuple[int, int, int]]]]:
    print(f"[C64] preparando sieve e gaps N={limit}", file=sys.stderr, flush=True)
    primes, _is_prime = c26.sieve_primes(limit)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, limit)
    if limit == c35.LIMIT:
        windows = c35.build_windows(gap_records)
    elif limit == c41.LIMIT:
        windows = c41.build_windows(gap_records)
    else:
        raise ValueError(limit)
    return primes, windows


def evaluate_cell(
    limit: int,
    pi_reference: int,
    test_windows: tuple[int, ...],
    primes: list[int],
    windows: list[list[tuple[int, int, int]]],
    alpha: float,
) -> dict[str, object]:
    print(f"[C64] celula N={limit} alpha={alpha}", file=sys.stderr, flush=True)
    c50.TEST_WINDOWS = test_windows
    q_cut = c26.q_cut_for_alpha(limit, alpha)
    masks = bytearray(limit // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)

    sample = c50.build_sample_arrays(windows, masks)
    spokes = sample["spokes"]
    targets = sample["targets"]
    real_masks = sample["real_masks"]
    starts = sample["window_starts"]
    ends = sample["window_ends"]

    print(f"[C64] registros amostrados={len(spokes)}", file=sys.stderr, flush=True)
    spoke_by_size = {}
    real_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        print(f"[C64] real/spoke size={size}", file=sys.stderr, flush=True)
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

    control = evaluate_local_control(
        spokes,
        targets,
        real_masks,
        starts,
        ends,
        spoke_by_size,
        real_by_size,
    )
    protocol = protocol_metrics(spoke_by_size, real_by_size, control, len(active_qs))
    checks = {
        "pi_reference_ok": len(primes) == pi_reference,
        "seed_count_ok": len(SEEDS) == 20,
        "sample_all_test_windows_nonempty": all(
            ends[window] > starts[window]
            for window in test_windows
        ),
        "real_gain_above_window_spoke_control_max_all_sizes": all(
            control["summary"]["by_size"][str(size)]["real_gain_above_control_max"]
            for size in TRAIN_WINDOW_SIZES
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
    return {
        "status": "OK" if all(checks.values()) else "INCONCLUSIVO",
        "limit": limit,
        "pi_reference": pi_reference,
        "prime_count": len(primes),
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": len(active_qs),
        "lambda": c50.LAMBDA,
        "sample_per_window": c50.SAMPLE_PER_WINDOW,
        "sampled_records": len(spokes),
        "sampled_counts_by_window": sample["sampled_counts_by_window"],
        "test_windows": test_windows,
        "train_window_sizes": TRAIN_WINDOW_SIZES,
        "seeds": SEEDS,
        "control": control,
        "protocol_metrics": protocol,
        "checks": checks,
    }


def main() -> None:
    scales = [
        {
            "limit": c35.LIMIT,
            "pi_reference": c35.PI_REFERENCE,
            "test_windows": tuple(range(10, 20)),
        },
        {
            "limit": c41.LIMIT,
            "pi_reference": c41.PI_REFERENCE,
            "test_windows": tuple(range(20, 30)),
        },
    ]
    cells = []
    for scale in scales:
        primes, windows = build_scale(scale["limit"])
        for alpha in ALPHAS:
            cells.append(
                evaluate_cell(
                    scale["limit"],
                    scale["pi_reference"],
                    scale["test_windows"],
                    primes,
                    windows,
                    alpha,
                )
            )
    checks = {
        "four_cells_present": len(cells) == 4,
        "all_cells_ok": all(cell["status"] == "OK" for cell in cells),
        "all_ground_truth_ok": all(cell["checks"]["pi_reference_ok"] for cell in cells),
        "all_20_seeds": all(cell["checks"]["seed_count_ok"] for cell in cells),
        "all_real_beats_local_control_max": all(
            cell["checks"]["real_gain_above_window_spoke_control_max_all_sizes"]
            for cell in cells
        ),
        "all_B_excesso_positive": all(
            cell["checks"]["B_excesso_positive_all_horizons"]
            for cell in cells
        ),
        "all_B_excesso_per_q_positive": all(
            cell["checks"]["B_excesso_per_q_positive_all_horizons"]
            for cell in cells
        ),
    }
    print(
        json.dumps(
            {
                "status": "C64_CONTROLE_LOCAL_WINDOW_SPOKE_OK"
                if all(checks.values())
                else "C64_INCONCLUSIVO",
                "control_name": CONTROL_NAME,
                "preserved_marginals": ["mask8 | window, spoke"],
                "broken_association": "associacao registro-a-registro entre mask8 e classe de gap",
                "sample_or_full_data": "amostrado",
                "full_data_status": "bloqueado no ambiente atual sem numpy/compilador/runtime JS",
                "cells": cells,
                "checks": checks,
                "not_supported": [
                    "resultado full-data",
                    "lei geral dos gaps",
                    "resultado assintotico",
                    "causalidade estrutural forte",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
