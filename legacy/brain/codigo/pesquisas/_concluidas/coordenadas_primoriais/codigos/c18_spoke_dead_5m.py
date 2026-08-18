#!/usr/bin/env python3
"""C18: Spoke + dead_Q em N=5M.

Continua C17. Escala o modelo regularizado que sobreviveu ao ablation:
spoke + dead_Q, sem usar load_Q/collision_Q como bins finos.
"""

from __future__ import annotations

import json
from math import isqrt


LIMIT = 5_000_000
Q_CUTS = [223, 331]
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
MIN_COUNT_FLAT = 16
MIN_COUNT_HIER = 24


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def build_signature(primes: list[int], q_cut: int, max_giro: int) -> dict[str, list[int]]:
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
    return {"dead": [mask.bit_count() for mask in masks]}


def make_rows(primes: list[int], signature: dict[str, list[int]]) -> list[dict[str, int]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > LIMIT:
            continue
        g = p // W
        rows.append({"gap": nxt - p, "spoke": p % W, "dead": signature["dead"][g]})
    return rows


def linear_dead(train: list[dict[str, int]], test: list[dict[str, int]]) -> dict[str, float]:
    n = len(train)
    sx = sum(row["dead"] for row in train)
    sy = sum(row["gap"] for row in train)
    sxx = sum(row["dead"] * row["dead"] for row in train)
    sxy = sum(row["dead"] * row["gap"] for row in train)
    denom = n * sxx - sx * sx
    slope = 0.0 if denom == 0 else (n * sxy - sx * sy) / denom
    intercept = sy / n - slope * sx / n
    err = sum(abs(row["gap"] - (intercept + slope * row["dead"])) for row in test) / len(test)
    return {"mae": err, "intercept": intercept, "slope_dead": slope}


def key_for(row: dict[str, int], fields: tuple[str, ...]) -> tuple[int, ...]:
    return tuple(row[field] for field in fields)


def build_means(train: list[dict[str, int]], fields: tuple[str, ...], min_count: int) -> dict[tuple[int, ...], float]:
    buckets: dict[tuple[int, ...], list[int]] = {}
    for row in train:
        buckets.setdefault(key_for(row, fields), []).append(row["gap"])
    return {key: sum(values) / len(values) for key, values in buckets.items() if len(values) >= min_count}


def eval_flat(
    train: list[dict[str, int]], test: list[dict[str, int]], fallback: float, fields: tuple[str, ...], min_count: int
) -> dict[str, object]:
    means = build_means(train, fields, min_count)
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
    return {"mae": err / len(test), "coverage_pct": used / len(test) * 100}


def eval_hier(
    train: list[dict[str, int]],
    test: list[dict[str, int]],
    fallback: float,
    levels: list[tuple[str, ...]],
    min_count: int,
) -> dict[str, object]:
    means_by_level = [build_means(train, fields, min_count) for fields in levels]
    level_hits = {"+".join(fields): 0 for fields in levels}
    fallback_hits = 0
    used = 0
    err = 0.0
    for row in test:
        pred = fallback
        hit = ""
        for fields, means in zip(levels, means_by_level):
            key = key_for(row, fields)
            if key in means:
                pred = means[key]
                hit = "+".join(fields)
                break
        if hit:
            used += 1
            level_hits[hit] += 1
        else:
            fallback_hits += 1
        err += abs(row["gap"] - pred)
    total = len(test)
    return {
        "mae": err / total,
        "coverage_pct": used / total * 100,
        "fallback_pct": fallback_hits / total * 100,
        "level_hit_pct": {key: value / total * 100 for key, value in level_hits.items() if value},
    }


def evaluate_q(primes: list[int], q_cut: int) -> dict[str, object]:
    signature = build_signature(primes, q_cut, LIMIT // W)
    rows = make_rows(primes, signature)
    split = int(len(rows) * 0.7)
    train = rows[:split]
    test = rows[split:]
    mean_gap = sum(row["gap"] for row in train) / len(train)
    baseline = sum(abs(row["gap"] - mean_gap) for row in test) / len(test)

    models: dict[str, object] = {
        "dead_linear": linear_dead(train, test),
        "hist_spoke_dead_flat": eval_flat(train, test, mean_gap, ("spoke", "dead"), MIN_COUNT_FLAT),
        "hist_spoke_dead_hier": eval_hier(
            train, test, mean_gap, [("spoke", "dead"), ("dead",), ("spoke",)], MIN_COUNT_HIER
        ),
        "dead_hist": eval_flat(train, test, mean_gap, ("dead",), MIN_COUNT_HIER),
        "spoke_hist": eval_flat(train, test, mean_gap, ("spoke",), MIN_COUNT_HIER),
    }
    for model in models.values():
        model["improvement_pct"] = (1 - model["mae"] / baseline) * 100

    return {
        "q_cut": q_cut,
        "q_count": len([q for q in primes if 5 < q <= q_cut]),
        "dataset_size": len(rows),
        "train_size": len(train),
        "test_size": len(test),
        "baseline_mae": baseline,
        "models": models,
    }


def main() -> None:
    primes, _ = sieve_primes(LIMIT)
    results = [evaluate_q(primes, q_cut) for q_cut in Q_CUTS]
    print(
        json.dumps(
            {
                "status": "C18_SPOKE_DEAD_5M_OK",
                "limit": LIMIT,
                "wheel": W,
                "prime_count": len(primes),
                "sqrt_limit": isqrt(LIMIT),
                "min_count_flat": MIN_COUNT_FLAT,
                "min_count_hier": MIN_COUNT_HIER,
                "q_results": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
