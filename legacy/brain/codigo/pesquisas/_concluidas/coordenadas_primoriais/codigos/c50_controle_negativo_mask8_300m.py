#!/usr/bin/env python3
"""C50: controle negativo para mask8 em N=300M.

Objetivo:
    testar se o ganho de `mask8` perto da fronteira alpha ~= 0.675 pode ser
    reproduzido por assinaturas embaralhadas com mesma marginal.

Controles:
    1. shuffle global de mask8 entre registros amostrados;
    2. shuffle pareado por spoke, preservando a marginal de mask8 dentro de cada spoke.

Nota metodologica:
    como o ambiente nao tem numpy/compilador, este teste usa amostra estratificada
    deterministica de 30k gaps por janela em N=300M. O ground truth e o crivo ainda
    sao feitos em N=300M.
"""

from __future__ import annotations

import json
import random
import sys
from math import log2, sqrt

import c26_alpha_fixo_10m_50m as c26
import c33_sensibilidade_suavizacao as c33
import c41_horizonte_5_10_300m as c41


LIMIT = c41.LIMIT
PI_REFERENCE = c41.PI_REFERENCE
ALPHA = 0.675
LAMBDA = c41.LAMBDA
SAMPLE_PER_WINDOW = 30_000
TEST_WINDOWS = tuple(range(20, 30))
TRAIN_WINDOW_SIZES = (5, 10)
SEEDS = tuple(range(1, 21))
CLASS_COUNT = len(c33.class_support())
MASK_STATE_COUNT = len(c26.SPOKES) * 256
SPOKE_STATE_COUNT = len(c26.SPOKES)
SPOKE_TO_INDEX = {spoke: idx for idx, spoke in enumerate(c26.SPOKES)}


def sample_window(records: list[c33.Record], sample_size: int) -> list[c33.Record]:
    if len(records) <= sample_size:
        return list(records)
    n = len(records)
    return [records[(i * n) // sample_size] for i in range(sample_size)]


def gap_class_index(gap: int) -> int:
    if gap <= c33.MAX_GAP_CLASS and gap % 2 == 0:
        return gap // 2
    return 0


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def build_sample_arrays(
    windows: list[list[c33.Record]],
    masks: bytearray,
) -> dict[str, object]:
    spokes: list[int] = []
    targets: list[int] = []
    real_masks: list[int] = []
    starts: list[int] = []
    ends: list[int] = []
    sampled_counts = []
    for window in windows:
        starts.append(len(spokes))
        sample = sample_window(window, SAMPLE_PER_WINDOW)
        sampled_counts.append(len(sample))
        for record in sample:
            spokes.append(SPOKE_TO_INDEX[record[1]])
            targets.append(gap_class_index(record[2]))
            real_masks.append(masks[record[0]])
        ends.append(len(spokes))
    return {
        "spokes": spokes,
        "targets": targets,
        "real_masks": real_masks,
        "window_starts": starts,
        "window_ends": ends,
        "sampled_counts_by_window": sampled_counts,
    }


def prior_from_counts(prior_counts: list[int], train_total: int) -> list[float]:
    denom = train_total + c33.PRIOR_ALPHA * CLASS_COUNT
    return [
        (count + c33.PRIOR_ALPHA) / denom
        for count in prior_counts
    ]


def evaluate_spoke_size(
    spokes: list[int],
    targets: list[int],
    starts: list[int],
    ends: list[int],
    train_window_size: int,
) -> dict[str, object]:
    fold_losses = []
    for test_window in TEST_WINDOWS:
        train_start = starts[test_window - train_window_size]
        train_end = ends[test_window - 1]
        test_start = starts[test_window]
        test_end = ends[test_window]
        prior_counts = [0] * CLASS_COUNT
        counts = [0] * (SPOKE_STATE_COUNT * CLASS_COUNT)
        totals = [0] * SPOKE_STATE_COUNT
        for idx in range(train_start, train_end):
            cls = targets[idx]
            state = spokes[idx]
            prior_counts[cls] += 1
            counts[state * CLASS_COUNT + cls] += 1
            totals[state] += 1
        prior = prior_from_counts(prior_counts, train_end - train_start)
        loss = 0.0
        for idx in range(test_start, test_end):
            cls = targets[idx]
            state = spokes[idx]
            total = totals[state]
            if total:
                p = (counts[state * CLASS_COUNT + cls] + LAMBDA * prior[cls]) / (total + LAMBDA)
            else:
                p = prior[cls]
            loss += -log2(p)
        fold_losses.append(loss / (test_end - test_start))
    return {
        "train_window_size": train_window_size,
        "log_loss_bits": summarize(fold_losses),
        "fold_losses": fold_losses,
    }


def evaluate_mask_size(
    spokes: list[int],
    targets: list[int],
    mask_values: list[int],
    starts: list[int],
    ends: list[int],
    spoke_fold_losses: list[float],
    train_window_size: int,
) -> dict[str, object]:
    fold_losses = []
    fold_gains = []
    for fold_idx, test_window in enumerate(TEST_WINDOWS):
        train_start = starts[test_window - train_window_size]
        train_end = ends[test_window - 1]
        test_start = starts[test_window]
        test_end = ends[test_window]
        prior_counts = [0] * CLASS_COUNT
        counts = [0] * (MASK_STATE_COUNT * CLASS_COUNT)
        totals = [0] * MASK_STATE_COUNT
        for idx in range(train_start, train_end):
            cls = targets[idx]
            state = spokes[idx] * 256 + mask_values[idx]
            prior_counts[cls] += 1
            counts[state * CLASS_COUNT + cls] += 1
            totals[state] += 1
        prior = prior_from_counts(prior_counts, train_end - train_start)
        loss = 0.0
        for idx in range(test_start, test_end):
            cls = targets[idx]
            state = spokes[idx] * 256 + mask_values[idx]
            total = totals[state]
            if total:
                p = (counts[state * CLASS_COUNT + cls] + LAMBDA * prior[cls]) / (total + LAMBDA)
            else:
                p = prior[cls]
            loss += -log2(p)
        avg_loss = loss / (test_end - test_start)
        fold_losses.append(avg_loss)
        fold_gains.append(spoke_fold_losses[fold_idx] - avg_loss)
    return {
        "train_window_size": train_window_size,
        "log_loss_bits": summarize(fold_losses),
        "gain_vs_spoke_bits": summarize(fold_gains),
        "fold_losses": fold_losses,
        "fold_gains_vs_spoke": fold_gains,
    }


def shuffle_global(values: list[int], seed: int) -> list[int]:
    out = list(values)
    random.Random(seed).shuffle(out)
    return out


def shuffle_by_spoke(values: list[int], spokes: list[int], seed: int) -> list[int]:
    rng = random.Random(seed)
    out = [0] * len(values)
    positions_by_spoke = [[] for _ in range(SPOKE_STATE_COUNT)]
    for idx, spoke in enumerate(spokes):
        positions_by_spoke[spoke].append(idx)
    for positions in positions_by_spoke:
        shuffled = [values[idx] for idx in positions]
        rng.shuffle(shuffled)
        for idx, value in zip(positions, shuffled):
            out[idx] = value
    return out


def summarize_seed_results(
    seed_results: list[dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
) -> dict[str, object]:
    by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        losses = [result["by_size"][key]["log_loss_bits"]["mean"] for result in seed_results]
        gains = [result["by_size"][key]["gain_vs_spoke_bits"]["mean"] for result in seed_results]
        by_size[key] = {
            "loss_bits": summarize(losses),
            "gain_vs_spoke_bits": summarize(gains),
            "real_loss_minus_control_mean": real_by_size[key]["log_loss_bits"]["mean"] - (sum(losses) / len(losses)),
            "real_gain_minus_control_mean": real_by_size[key]["gain_vs_spoke_bits"]["mean"] - (sum(gains) / len(gains)),
            "real_gain_above_control_max": real_by_size[key]["gain_vs_spoke_bits"]["mean"] > max(gains),
        }
    deltas_loss = [
        result["by_size"]["5"]["log_loss_bits"]["mean"] - result["by_size"]["10"]["log_loss_bits"]["mean"]
        for result in seed_results
    ]
    deltas_gain = [
        result["by_size"]["5"]["gain_vs_spoke_bits"]["mean"] - result["by_size"]["10"]["gain_vs_spoke_bits"]["mean"]
        for result in seed_results
    ]
    return {
        "seeds": len(seed_results),
        "by_size": by_size,
        "delta_loss_size5_minus_size10_bits": summarize(deltas_loss),
        "delta_gain_size5_minus_size10_bits": summarize(deltas_gain),
    }


def evaluate_control_family(
    name: str,
    spokes: list[int],
    targets: list[int],
    real_masks: list[int],
    starts: list[int],
    ends: list[int],
    spoke_by_size: dict[str, dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
) -> dict[str, object]:
    print(f"[C50] controle {name}", file=sys.stderr, flush=True)
    seed_results = []
    for seed in SEEDS:
        print(f"[C50] {name} seed={seed}", file=sys.stderr, flush=True)
        if name == "shuffle_global":
            mask_values = shuffle_global(real_masks, seed)
        elif name == "shuffle_by_spoke":
            mask_values = shuffle_by_spoke(real_masks, spokes, seed)
        else:
            raise ValueError(name)
        by_size = {}
        for size in TRAIN_WINDOW_SIZES:
            key = str(size)
            by_size[key] = evaluate_mask_size(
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
        "name": name,
        "seed_results": seed_results,
        "summary": summarize_seed_results(seed_results, real_by_size),
    }


def main() -> None:
    print("[C50] preparando sieve e gaps N=300M", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, ALPHA)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = c41.build_windows(gap_records)

    print(f"[C50] alpha={ALPHA} Q={q_cut}", file=sys.stderr, flush=True)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    active_qs = c26.active_qs(primes, q_cut)
    for q in active_qs:
        c26.mark_q(masks, q)

    sample = build_sample_arrays(windows, masks)
    spokes = sample["spokes"]
    targets = sample["targets"]
    real_masks = sample["real_masks"]
    starts = sample["window_starts"]
    ends = sample["window_ends"]

    print(f"[C50] registros amostrados={len(spokes)}", file=sys.stderr, flush=True)
    spoke_by_size = {}
    real_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        print(f"[C50] real/spoke size={size}", file=sys.stderr, flush=True)
        spoke_by_size[key] = evaluate_spoke_size(spokes, targets, starts, ends, size)
        real_by_size[key] = evaluate_mask_size(
            spokes,
            targets,
            real_masks,
            starts,
            ends,
            spoke_by_size[key]["fold_losses"],
            size,
        )

    controls = [
        evaluate_control_family(
            "shuffle_global",
            spokes,
            targets,
            real_masks,
            starts,
            ends,
            spoke_by_size,
            real_by_size,
        ),
        evaluate_control_family(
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

    real_delta_loss = real_by_size["5"]["log_loss_bits"]["mean"] - real_by_size["10"]["log_loss_bits"]["mean"]
    real_delta_gain = real_by_size["5"]["gain_vs_spoke_bits"]["mean"] - real_by_size["10"]["gain_vs_spoke_bits"]["mean"]
    checks = {
        "pi_300m_reference_ok": len(primes) == PI_REFERENCE,
        "seed_count_ok": len(SEEDS) == 20,
        "sample_all_test_windows_nonempty": all(
            ends[window] > starts[window]
            for window in TEST_WINDOWS
        ),
        "real_gain_above_shuffle_global_max_all_sizes": all(
            controls[0]["summary"]["by_size"][str(size)]["real_gain_above_control_max"]
            for size in TRAIN_WINDOW_SIZES
        ),
        "real_gain_above_shuffle_by_spoke_max_all_sizes": all(
            controls[1]["summary"]["by_size"][str(size)]["real_gain_above_control_max"]
            for size in TRAIN_WINDOW_SIZES
        ),
    }
    print(
        json.dumps(
            {
                "status": "C50_CONTROLE_NEGATIVO_MASK8_300M_OK" if all(checks.values()) else "C50_INCONCLUSIVO",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "alpha": ALPHA,
                "q_cut": q_cut,
                "q_count": len(active_qs),
                "lambda": LAMBDA,
                "sample_per_window": SAMPLE_PER_WINDOW,
                "sampled_records": len(spokes),
                "sampled_counts_by_window": sample["sampled_counts_by_window"],
                "test_windows": TEST_WINDOWS,
                "train_window_sizes": TRAIN_WINDOW_SIZES,
                "seeds": SEEDS,
                "class_count": CLASS_COUNT,
                "real": {
                    "spoke_by_size": spoke_by_size,
                    "mask8_by_size": real_by_size,
                    "delta_loss_size5_minus_size10_bits": real_delta_loss,
                    "delta_gain_size5_minus_size10_bits": real_delta_gain,
                },
                "controls": controls,
                "checks": checks,
                "observations": [
                    "Controle estratificado por amostra devido a ausencia de numpy/compilador no ambiente.",
                    "O crivo, pi(N), mascaras e janelas sao de N=300M; a avaliacao supervisionada usa amostra deterministica por janela.",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
