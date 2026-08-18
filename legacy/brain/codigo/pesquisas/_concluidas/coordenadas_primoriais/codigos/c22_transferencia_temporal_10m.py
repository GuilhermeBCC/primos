#!/usr/bin/env python3
"""C22: Transferencia temporal de hist(spoke+dead_Q) em N=10M.

Treina os bins nos primeiros 70% das amostras e testa separadamente em
70-80%, 80-90% e 90-100%.
"""

from __future__ import annotations

import json
from math import isqrt


LIMIT = 10_000_000
Q_CUTS = [223, 887, 1601]
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
MIN_COUNT = 24
TEST_WINDOWS = [(0.7, 0.8), (0.8, 0.9), (0.9, 1.0)]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def build_dead_signature(primes: list[int], q_cut: int, max_giro: int) -> list[int]:
    masks = [0] * (max_giro + 1)
    for q in primes:
        if q <= 5:
            continue
        if q > q_cut:
            break
        inv_w = pow(W, -1, q)
        for idx, r in enumerate(SPOKES):
            h = (-r * inv_w) % q
            g_min = max(1, (q * q - r + W - 1) // W)
            g = h
            if g < g_min:
                g += ((g_min - g + q - 1) // q) * q
            while g <= max_giro:
                masks[g] |= 1 << idx
                g += q
    return [mask.bit_count() for mask in masks]


def make_rows(primes: list[int], dead: list[int]) -> list[dict[str, int]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > LIMIT:
            continue
        rows.append({"gap": nxt - p, "spoke": p % W, "dead": dead[p // W]})
    return rows


def key_for(row: dict[str, int]) -> tuple[int, int]:
    return (row["spoke"], row["dead"])


def train_hist(train: list[dict[str, int]]) -> dict[tuple[int, int], float]:
    buckets: dict[tuple[int, int], list[int]] = {}
    for row in train:
        buckets.setdefault(key_for(row), []).append(row["gap"])
    return {key: sum(values) / len(values) for key, values in buckets.items() if len(values) >= MIN_COUNT}


def eval_window(
    means: dict[tuple[int, int], float], fallback: float, rows: list[dict[str, int]]
) -> dict[str, float]:
    baseline_err = sum(abs(row["gap"] - fallback) for row in rows) / len(rows)
    hist_err = 0.0
    used = 0
    for row in rows:
        key = key_for(row)
        if key in means:
            pred = means[key]
            used += 1
        else:
            pred = fallback
        hist_err += abs(row["gap"] - pred)
    hist_mae = hist_err / len(rows)
    return {
        "size": len(rows),
        "baseline_mae": baseline_err,
        "hist_mae": hist_mae,
        "improvement_pct": (1 - hist_mae / baseline_err) * 100,
        "coverage_pct": used / len(rows) * 100,
    }


def evaluate_q(primes: list[int], q_cut: int, sqrt_limit: int) -> dict[str, object]:
    dead = build_dead_signature(primes, q_cut, LIMIT // W)
    rows = make_rows(primes, dead)
    train_end = int(len(rows) * 0.7)
    train = rows[:train_end]
    fallback = sum(row["gap"] for row in train) / len(train)
    means = train_hist(train)
    windows = {}
    weighted_err_baseline = 0.0
    weighted_err_hist = 0.0
    total_size = 0
    for start_frac, end_frac in TEST_WINDOWS:
        start = int(len(rows) * start_frac)
        end = int(len(rows) * end_frac)
        result = eval_window(means, fallback, rows[start:end])
        key = f"{int(start_frac * 100)}_{int(end_frac * 100)}"
        windows[key] = result
        weighted_err_baseline += result["baseline_mae"] * result["size"]
        weighted_err_hist += result["hist_mae"] * result["size"]
        total_size += result["size"]
    aggregate_baseline = weighted_err_baseline / total_size
    aggregate_hist = weighted_err_hist / total_size
    improvements = [item["improvement_pct"] for item in windows.values()]
    return {
        "q_cut": q_cut,
        "q_count": len([q for q in primes if 5 < q <= q_cut]),
        "q_over_sqrt_pct": q_cut / sqrt_limit * 100,
        "dataset_size": len(rows),
        "train_size": len(train),
        "bin_count": len(means),
        "train_mean_gap": fallback,
        "windows": windows,
        "aggregate": {
            "test_size": total_size,
            "baseline_mae": aggregate_baseline,
            "hist_mae": aggregate_hist,
            "improvement_pct": (1 - aggregate_hist / aggregate_baseline) * 100,
            "min_window_improvement_pct": min(improvements),
            "max_window_improvement_pct": max(improvements),
            "spread_pct_points": max(improvements) - min(improvements),
        },
    }


def main() -> None:
    sqrt_limit = isqrt(LIMIT)
    primes, _ = sieve_primes(LIMIT)
    q_results = [evaluate_q(primes, q_cut, sqrt_limit) for q_cut in Q_CUTS]
    print(
        json.dumps(
            {
                "status": "C22_TRANSFERENCIA_TEMPORAL_10M_OK",
                "limit": LIMIT,
                "wheel": W,
                "prime_count": len(primes),
                "sqrt_limit": sqrt_limit,
                "min_count": MIN_COUNT,
                "train_fraction": 0.7,
                "test_windows": TEST_WINDOWS,
                "q_results": q_results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
