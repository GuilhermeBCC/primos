#!/usr/bin/env python3
"""C66: audita controle esperado local contra seeds full-data agregadas.

Objetivo:
    verificar, em escala menor mas full-data, se o controle esperado local
    usado em C65 se aproxima do controle aleatorio por seeds com margens
    preservadas exatamente.

Desenho:
    - N=50M;
    - 20 janelas de 2.5M;
    - alphas 0.675 e 0.70;
    - horizontes 5 e 10;
    - todos os gaps, sem amostragem;
    - 20 seeds;
    - controle aleatorio preserva exatamente mask8 | janela, spoke e
      classe_de_gap | janela, spoke.

Nota:
    esta e uma auditoria de proximidade em escala menor, nao substitui o
    controle aleatorio full-data em N=200M/300M.
"""

from __future__ import annotations

import json
import random
import sys
from array import array
from math import log2, sqrt

import c26_alpha_fixo_10m_50m as c26
import c50_controle_negativo_mask8_300m as c50


LIMIT = 50_000_000
PI_REFERENCE = 3_001_134
WINDOW_COUNT = 20
WINDOW_SIZE = LIMIT // WINDOW_COUNT
ALPHAS = (0.675, 0.70)
TEST_WINDOWS = tuple(range(10, 20))
TRAIN_WINDOW_SIZES = (5, 10)
SEEDS = tuple(range(1, 21))
CLASS_COUNT = c50.CLASS_COUNT
SPOKE_STATE_COUNT = c50.SPOKE_STATE_COUNT
MASK_STATE_COUNT = c50.MASK_STATE_COUNT
LAMBDA = c50.LAMBDA
PRIOR_ALPHA = 1.0
SPOKE_TO_INDEX = c50.SPOKE_TO_INDEX
MASK_CLASS_SIZE = MASK_STATE_COUNT * CLASS_COUNT
SPOKE_CLASS_SIZE = SPOKE_STATE_COUNT * CLASS_COUNT
LOCAL_MASK_SIZE = MASK_STATE_COUNT
LOCAL_CLASS_SIZE = SPOKE_STATE_COUNT * CLASS_COUNT
PROXIMITY_THRESHOLD_BITS = 0.02


def zero_u32(size: int) -> array:
    return array("I", [0]) * size


def zero_f64(size: int) -> array:
    return array("d", [0.0]) * size


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def window_index(t: int, spoke: int) -> int:
    n = t * c26.WHEEL + spoke
    idx = n // WINDOW_SIZE
    return min(idx, WINDOW_COUNT - 1)


def prior_from_counts(prior_counts: list[float], train_total: float) -> list[float]:
    denom = train_total + PRIOR_ALPHA * CLASS_COUNT
    return [(count + PRIOR_ALPHA) / denom for count in prior_counts]


def build_count_windows(primes: list[int], masks: bytearray) -> dict[str, object]:
    mask_counts = [zero_u32(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    spoke_counts = [zero_u32(SPOKE_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    class_counts = [zero_u32(CLASS_COUNT) for _ in range(WINDOW_COUNT)]
    local_mask_marginals = [zero_u32(LOCAL_MASK_SIZE) for _ in range(WINDOW_COUNT)]
    local_class_marginals = [zero_u32(LOCAL_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    window_totals = [0] * WINDOW_COUNT

    for idx in range(1, len(primes) - 1):
        p = primes[idx]
        nxt = primes[idx + 1]
        if p <= c26.WHEEL or nxt > LIMIT:
            continue
        spoke = p % c26.WHEEL
        spoke_idx = SPOKE_TO_INDEX.get(spoke)
        if spoke_idx is None:
            continue
        t = p // c26.WHEEL
        cls = c50.gap_class_index(nxt - p)
        window = window_index(t, spoke)
        mask = masks[t]
        mask_state = spoke_idx * 256 + mask
        mask_counts[window][mask_state * CLASS_COUNT + cls] += 1
        spoke_counts[window][spoke_idx * CLASS_COUNT + cls] += 1
        class_counts[window][cls] += 1
        local_mask_marginals[window][mask_state] += 1
        local_class_marginals[window][spoke_idx * CLASS_COUNT + cls] += 1
        window_totals[window] += 1

    return {
        "mask_counts": mask_counts,
        "spoke_counts": spoke_counts,
        "class_counts": class_counts,
        "local_mask_marginals": local_mask_marginals,
        "local_class_marginals": local_class_marginals,
        "window_totals": window_totals,
    }


def build_expected_local_counts(counts: dict[str, object]) -> list[array]:
    expected = [zero_f64(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    local_mask_marginals = counts["local_mask_marginals"]
    local_class_marginals = counts["local_class_marginals"]
    for window in range(WINDOW_COUNT):
        for spoke_idx in range(SPOKE_STATE_COUNT):
            total = 0
            class_base = spoke_idx * CLASS_COUNT
            mask_base = spoke_idx * 256
            for cls in range(CLASS_COUNT):
                total += local_class_marginals[window][class_base + cls]
            if total == 0:
                continue
            for mask in range(256):
                mask_count = local_mask_marginals[window][mask_base + mask]
                if mask_count == 0:
                    continue
                state = mask_base + mask
                scale = mask_count / total
                out_base = state * CLASS_COUNT
                for cls in range(CLASS_COUNT):
                    class_count = local_class_marginals[window][class_base + cls]
                    if class_count:
                        expected[window][out_base + cls] = scale * class_count
    return expected


def count_sampled_classes(sampled: list[int], class_counts: list[int]) -> list[int]:
    out = [0] * CLASS_COUNT
    if not sampled:
        return out
    sampled.sort()
    cls = 0
    cumulative = class_counts[0]
    for value in sampled:
        while value >= cumulative:
            cls += 1
            cumulative += class_counts[cls]
        out[cls] += 1
    return out


def draw_row_counts(row_total: int, remaining_class_counts: list[int], rng: random.Random) -> list[int]:
    remaining_total = sum(remaining_class_counts)
    if row_total == 0:
        return [0] * CLASS_COUNT
    if row_total == remaining_total:
        selected = list(remaining_class_counts)
        for cls in range(CLASS_COUNT):
            remaining_class_counts[cls] = 0
        return selected
    if row_total <= remaining_total - row_total:
        sampled = rng.sample(range(remaining_total), row_total)
        selected = count_sampled_classes(sampled, remaining_class_counts)
        for cls in range(CLASS_COUNT):
            remaining_class_counts[cls] -= selected[cls]
        return selected

    excluded_total = remaining_total - row_total
    sampled = rng.sample(range(remaining_total), excluded_total)
    excluded = count_sampled_classes(sampled, remaining_class_counts)
    selected = [remaining_class_counts[cls] - excluded[cls] for cls in range(CLASS_COUNT)]
    for cls in range(CLASS_COUNT):
        remaining_class_counts[cls] = excluded[cls]
    return selected


def build_random_local_counts(counts: dict[str, object], seed: int) -> list[array]:
    rng = random.Random(seed)
    randomized = [zero_u32(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    local_mask_marginals = counts["local_mask_marginals"]
    local_class_marginals = counts["local_class_marginals"]
    for window in range(WINDOW_COUNT):
        for spoke_idx in range(SPOKE_STATE_COUNT):
            mask_base = spoke_idx * 256
            class_base = spoke_idx * CLASS_COUNT
            mask_values = [
                mask
                for mask in range(256)
                if local_mask_marginals[window][mask_base + mask]
            ]
            remaining_class_counts = [
                local_class_marginals[window][class_base + cls]
                for cls in range(CLASS_COUNT)
            ]
            for offset, mask in enumerate(mask_values):
                row_total = local_mask_marginals[window][mask_base + mask]
                if offset == len(mask_values) - 1:
                    selected = remaining_class_counts
                    remaining_class_counts = [0] * CLASS_COUNT
                else:
                    selected = draw_row_counts(row_total, remaining_class_counts, rng)
                out_base = (mask_base + mask) * CLASS_COUNT
                for cls, value in enumerate(selected):
                    if value:
                        randomized[window][out_base + cls] = value
    return randomized


def sum_class_counts(class_counts: list[array], start_window: int, end_window: int) -> list[float]:
    out = [0.0] * CLASS_COUNT
    for window in range(start_window, end_window + 1):
        arr = class_counts[window]
        for cls in range(CLASS_COUNT):
            out[cls] += arr[cls]
    return out


def sum_state_counts(
    window_counts: list[array],
    state_count: int,
    start_window: int,
    end_window: int,
) -> tuple[list[float], list[float]]:
    size = state_count * CLASS_COUNT
    counts = [0.0] * size
    totals = [0.0] * state_count
    for window in range(start_window, end_window + 1):
        arr = window_counts[window]
        for idx, value in enumerate(arr):
            if value:
                counts[idx] += value
                totals[idx // CLASS_COUNT] += value
    return counts, totals


def evaluate_counts(
    train_counts: list[float],
    train_totals: list[float],
    test_counts: array,
    state_count: int,
    prior: list[float],
) -> tuple[float, float]:
    loss = 0.0
    test_total = 0.0
    for state in range(state_count):
        state_total = train_totals[state]
        base = state * CLASS_COUNT
        for cls in range(CLASS_COUNT):
            count = test_counts[base + cls]
            if not count:
                continue
            if state_total:
                p = (train_counts[base + cls] + LAMBDA * prior[cls]) / (state_total + LAMBDA)
            else:
                p = prior[cls]
            loss += count * -log2(p)
            test_total += count
    return loss / test_total, test_total


def evaluate_model(
    window_counts: list[array],
    class_counts: list[array],
    state_count: int,
    train_window_size: int,
) -> dict[str, object]:
    fold_losses = []
    fold_totals = []
    for test_window in TEST_WINDOWS:
        train_start = test_window - train_window_size
        train_end = test_window - 1
        prior_counts = sum_class_counts(class_counts, train_start, train_end)
        train_total = sum(prior_counts)
        prior = prior_from_counts(prior_counts, train_total)
        train_counts, train_totals = sum_state_counts(
            window_counts,
            state_count,
            train_start,
            train_end,
        )
        loss, test_total = evaluate_counts(
            train_counts,
            train_totals,
            window_counts[test_window],
            state_count,
            prior,
        )
        fold_losses.append(loss)
        fold_totals.append(test_total)
    return {
        "train_window_size": train_window_size,
        "log_loss_bits": summarize(fold_losses),
        "fold_losses": fold_losses,
        "fold_test_totals": fold_totals,
    }


def metrics_from_control(
    spoke_by_size: dict[str, dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
    control_by_size: dict[str, dict[str, object]],
    q_count: int,
) -> list[dict[str, float]]:
    rows = []
    for size in ["5", "10"]:
        l_base = spoke_by_size[size]["log_loss_bits"]["mean"]
        l_real = real_by_size[size]["log_loss_bits"]["mean"]
        l_control = control_by_size[size]["log_loss_bits"]["mean"]
        b_raw = l_base - l_real
        b_ctrl = l_base - l_control
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "horizon": int(size),
                "L_control_bits": l_control,
                "B_ctrl_bits": b_ctrl,
                "B_excesso_bits": b_excesso,
                "B_excesso_per_q_bits": b_excesso / q_count,
            }
        )
    return rows


def evaluate_control_by_size(
    window_counts: list[array],
    class_counts: list[array],
) -> dict[str, dict[str, object]]:
    return {
        str(size): evaluate_model(window_counts, class_counts, MASK_STATE_COUNT, size)
        for size in TRAIN_WINDOW_SIZES
    }


def run_alpha(primes: list[int], alpha: float) -> dict[str, object]:
    print(f"[C66] alpha={alpha}", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, alpha)
    active_qs = c26.active_qs(primes, q_cut)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    for q in active_qs:
        c26.mark_q(masks, q)
    counts = build_count_windows(primes, masks)
    expected_counts = build_expected_local_counts(counts)

    spoke_by_size = {}
    real_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        print(f"[C66] real alpha={alpha} horizonte={size}", file=sys.stderr, flush=True)
        spoke_by_size[key] = evaluate_model(
            counts["spoke_counts"], counts["class_counts"], SPOKE_STATE_COUNT, size
        )
        real_by_size[key] = evaluate_model(
            counts["mask_counts"], counts["class_counts"], MASK_STATE_COUNT, size
        )
    expected_by_size = evaluate_control_by_size(expected_counts, counts["class_counts"])
    expected_rows = metrics_from_control(
        spoke_by_size,
        real_by_size,
        expected_by_size,
        len(active_qs),
    )

    seed_rows_by_horizon = {5: [], 10: []}
    for seed in SEEDS:
        print(f"[C66] random alpha={alpha} seed={seed}", file=sys.stderr, flush=True)
        random_counts = build_random_local_counts(counts, seed)
        control_by_size = evaluate_control_by_size(random_counts, counts["class_counts"])
        for row in metrics_from_control(
            spoke_by_size,
            real_by_size,
            control_by_size,
            len(active_qs),
        ):
            seed_rows_by_horizon[row["horizon"]].append(
                {
                    "seed": seed,
                    "L_control_bits": row["L_control_bits"],
                    "B_ctrl_bits": row["B_ctrl_bits"],
                    "B_excesso_bits": row["B_excesso_bits"],
                    "B_excesso_per_q_bits": row["B_excesso_per_q_bits"],
                }
            )

    comparison_rows = []
    for expected in expected_rows:
        horizon = expected["horizon"]
        seed_rows = seed_rows_by_horizon[horizon]
        random_b = [row["B_excesso_bits"] for row in seed_rows]
        random_l = [row["L_control_bits"] for row in seed_rows]
        random_per_q = [row["B_excesso_per_q_bits"] for row in seed_rows]
        b_stats = summarize(random_b)
        l_stats = summarize(random_l)
        per_q_stats = summarize(random_per_q)
        comparison_rows.append(
            {
                "horizon": horizon,
                "expected_L_control_bits": expected["L_control_bits"],
                "random_L_control_bits": l_stats,
                "expected_B_excesso_bits": expected["B_excesso_bits"],
                "random_B_excesso_bits": b_stats,
                "expected_B_excesso_per_q_bits": expected["B_excesso_per_q_bits"],
                "random_B_excesso_per_q_bits": per_q_stats,
                "expected_minus_random_mean_bits": expected["B_excesso_bits"] - b_stats["mean"],
                "abs_expected_minus_random_mean_bits": abs(expected["B_excesso_bits"] - b_stats["mean"]),
                "expected_within_random_min_max": (
                    b_stats["min"] <= expected["B_excesso_bits"] <= b_stats["max"]
                ),
                "random_all_positive": all(value > 0 for value in random_b),
            }
        )
    checks = {
        "pi_50m_reference_ok": len(primes) == PI_REFERENCE,
        "full_data_used": sum(counts["window_totals"]) > 2_000_000,
        "seed_count_20": len(SEEDS) == 20,
        "random_B_excesso_positive_all_horizons": all(
            row["random_all_positive"] for row in comparison_rows
        ),
        "expected_close_to_random_mean_all_horizons": all(
            row["abs_expected_minus_random_mean_bits"] <= PROXIMITY_THRESHOLD_BITS
            for row in comparison_rows
        ),
    }
    return {
        "status": "OK" if all(checks.values()) else "INCONCLUSIVO",
        "limit": LIMIT,
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": len(active_qs),
        "total_gap_records_full_data": sum(counts["window_totals"]),
        "window_totals": counts["window_totals"],
        "spoke_by_size": spoke_by_size,
        "mask8_by_size": real_by_size,
        "expected_rows": expected_rows,
        "comparison_rows": comparison_rows,
        "checks": checks,
    }


def main() -> None:
    print("[C66] preparando sieve N=50M", file=sys.stderr, flush=True)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    alpha_results = [run_alpha(primes, alpha) for alpha in ALPHAS]
    checks = {
        "pi_50m_reference_ok": len(primes) == PI_REFERENCE,
        "both_alphas_present": len(alpha_results) == 2,
        "all_alpha_results_ok": all(result["status"] == "OK" for result in alpha_results),
        "all_random_B_excesso_positive": all(
            result["checks"]["random_B_excesso_positive_all_horizons"]
            for result in alpha_results
        ),
        "all_expected_close_to_random": all(
            result["checks"]["expected_close_to_random_mean_all_horizons"]
            for result in alpha_results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C66_CONTROLE_ESPERADO_PROXIMO_A_SEEDS_50M_OK"
                if all(checks.values())
                else "C66_INCONCLUSIVO",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_count": WINDOW_COUNT,
                "window_size": WINDOW_SIZE,
                "test_windows": TEST_WINDOWS,
                "train_window_sizes": TRAIN_WINDOW_SIZES,
                "alphas": ALPHAS,
                "seeds": SEEDS,
                "proximity_threshold_bits": PROXIMITY_THRESHOLD_BITS,
                "control_random": "shuffle agregado exato preservando mask8 | janela, spoke",
                "control_expected": "controle esperado preservando mask8 | janela, spoke",
                "alpha_results": alpha_results,
                "checks": checks,
                "limitations": [
                    "auditoria em N=50M, nao N=200M/300M",
                    "janelas de 2.5M para permitir horizontes 5 e 10 em 20 janelas",
                    "proximidade nao prova equivalencia assintotica",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
