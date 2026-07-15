#!/usr/bin/env python3
"""C21: Custo-beneficio de hist(spoke+dead_Q) em N=10M.

Continua C20. Mantem N e modelo fixos, aumenta Q e mede ganho total por
hiperplano usado e ganho marginal por hiperplano extra.
"""

from __future__ import annotations

import json
from math import isqrt


LIMIT = 10_000_000
Q_CUTS = [223, 331, 467, 661, 887, 1223, 1601]
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
MIN_COUNT = 24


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


def key_for(row: dict[str, int], fields: tuple[str, ...]) -> tuple[int, ...]:
    return tuple(row[field] for field in fields)


def hist_model(
    train: list[dict[str, int]], test: list[dict[str, int]], fields: tuple[str, ...], fallback: float
) -> dict[str, object]:
    buckets: dict[tuple[int, ...], list[int]] = {}
    for row in train:
        buckets.setdefault(key_for(row, fields), []).append(row["gap"])
    means = {key: sum(values) / len(values) for key, values in buckets.items() if len(values) >= MIN_COUNT}
    used = 0
    err = 0.0
    for row in test:
        key = key_for(row, fields)
        if key in means:
            pred = means[key]
            used += 1
        else:
            pred = fallback
        err += abs(row["gap"] - pred)
    return {
        "mae": err / len(test),
        "coverage_pct": used / len(test) * 100,
        "bin_count": len(means),
    }


def evaluate_q(primes: list[int], q_cut: int, sqrt_limit: int) -> dict[str, object]:
    dead = build_dead_signature(primes, q_cut, LIMIT // W)
    rows = make_rows(primes, dead)
    split = int(len(rows) * 0.7)
    train = rows[:split]
    test = rows[split:]
    mean_gap = sum(row["gap"] for row in train) / len(train)
    baseline = sum(abs(row["gap"] - mean_gap) for row in test) / len(test)
    q_count = len([q for q in primes if 5 < q <= q_cut])
    models: dict[str, object] = {
        "dead_hist": hist_model(train, test, ("dead",), mean_gap),
        "spoke_dead_hist": hist_model(train, test, ("spoke", "dead"), mean_gap),
    }
    for model in models.values():
        model["improvement_pct"] = (1 - model["mae"] / baseline) * 100
    gain = models["spoke_dead_hist"]["improvement_pct"]
    return {
        "q_cut": q_cut,
        "q_count": q_count,
        "q_over_sqrt_pct": q_cut / sqrt_limit * 100,
        "dataset_size": len(rows),
        "train_size": len(train),
        "test_size": len(test),
        "baseline_mae": baseline,
        "models": models,
        "spoke_dead_gain_per_hyperplane": gain / q_count,
    }


def main() -> None:
    sqrt_limit = isqrt(LIMIT)
    primes, _ = sieve_primes(LIMIT)
    q_results = [evaluate_q(primes, q_cut, sqrt_limit) for q_cut in Q_CUTS]

    marginal = {}
    for prev, current in zip(q_results, q_results[1:]):
        prev_gain = prev["models"]["spoke_dead_hist"]["improvement_pct"]
        current_gain = current["models"]["spoke_dead_hist"]["improvement_pct"]
        extra_hyperplanes = current["q_count"] - prev["q_count"]
        gain = current_gain - prev_gain
        marginal[f"{prev['q_cut']}_to_{current['q_cut']}"] = {
            "gain_pct_points": gain,
            "extra_hyperplanes": extra_hyperplanes,
            "gain_per_extra_hyperplane": gain / extra_hyperplanes if extra_hyperplanes else 0.0,
        }

    best_total = max(q_results, key=lambda item: item["models"]["spoke_dead_hist"]["improvement_pct"])
    best_efficiency = max(q_results, key=lambda item: item["spoke_dead_gain_per_hyperplane"])
    print(
        json.dumps(
            {
                "status": "C21_CUSTO_BENEFICIO_10M_OK",
                "limit": LIMIT,
                "wheel": W,
                "prime_count": len(primes),
                "sqrt_limit": sqrt_limit,
                "min_count": MIN_COUNT,
                "q_results": q_results,
                "marginal_spoke_dead_gain": marginal,
                "best_total_gain_q": best_total["q_cut"],
                "best_efficiency_q": best_efficiency["q_cut"],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
