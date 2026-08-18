#!/usr/bin/env python3
"""C16: Predicao parcial de gaps em multiplas escalas.

Continua C15. Mede se os ganhos de dead_Q, assinatura parcial e histograma
persistem quando N cresce.
"""

from __future__ import annotations

import json
from math import isqrt, log


LIMITS = [500_000, 1_000_000, 2_000_000]
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
FIXED_Q_CUTS = [53, 101, 223]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def build_signature(primes: list[int], q_cut: int, max_giro: int) -> dict[str, list[int]]:
    load = [0] * (max_giro + 1)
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
                load[g] += 1
                masks[g] |= 1 << idx
                g += q
    dead = [m.bit_count() for m in masks]
    collision = [load[g] - dead[g] for g in range(max_giro + 1)]
    return {"load": load, "dead": dead, "collision": collision}


def linear_fit(train: list[tuple[list[float], float]]) -> list[float]:
    cols = len(train[0][0]) + 1
    a = [[0.0 for _ in range(cols)] for _ in range(cols)]
    b = [0.0 for _ in range(cols)]
    for features, y in train:
        row = [1.0] + features
        for i in range(cols):
            b[i] += row[i] * y
            for j in range(cols):
                a[i][j] += row[i] * row[j]
    for i in range(cols):
        a[i][i] += 1e-9
    for col in range(cols):
        pivot = max(range(col, cols), key=lambda r: abs(a[r][col]))
        a[col], a[pivot] = a[pivot], a[col]
        b[col], b[pivot] = b[pivot], b[col]
        div = a[col][col]
        for j in range(col, cols):
            a[col][j] /= div
        b[col] /= div
        for r in range(cols):
            if r == col:
                continue
            factor = a[r][col]
            for j in range(col, cols):
                a[r][j] -= factor * a[col][j]
            b[r] -= factor * b[col]
    return b


def predict(weights: list[float], features: list[float]) -> float:
    return weights[0] + sum(w * x for w, x in zip(weights[1:], features))


def mae(items: list[tuple[list[float], float]], weights: list[float]) -> float:
    return sum(abs(y - predict(weights, x)) for x, y in items) / len(items)


def make_rows(primes: list[int], signature: dict[str, list[int]], limit: int) -> list[dict[str, float]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > limit:
            continue
        g = p // W
        rows.append(
            {
                "p": float(p),
                "gap": float(nxt - p),
                "prev_gap": float(p - primes[i - 1]),
                "spoke": float(p % W),
                "load": float(signature["load"][g]),
                "dead": float(signature["dead"][g]),
                "collision": float(signature["collision"][g]),
                "logp": log(p),
            }
        )
    return rows


def as_items(rows: list[dict[str, float]], keys: tuple[str, ...]) -> list[tuple[list[float], float]]:
    return [([row[k] for k in keys], row["gap"]) for row in rows]


def eval_linear(train: list[dict[str, float]], test: list[dict[str, float]], keys: tuple[str, ...]) -> float:
    weights = linear_fit(as_items(train, keys))
    return mae(as_items(test, keys), weights)


def eval_histogram(train: list[dict[str, float]], test: list[dict[str, float]], fallback: float) -> dict[str, float]:
    bins: dict[str, list[float]] = {}
    for row in train:
        key = (
            f"{int(row['spoke'])}:"
            f"{int(row['dead'])}:"
            f"{min(16, int(row['load'] // 2) * 2)}:"
            f"{min(16, int(row['collision'] // 2) * 2)}"
        )
        bins.setdefault(key, []).append(row["gap"])
    means = {k: sum(v) / len(v) for k, v in bins.items() if len(v) >= 8}
    err = 0.0
    used = 0
    for row in test:
        key = (
            f"{int(row['spoke'])}:"
            f"{int(row['dead'])}:"
            f"{min(16, int(row['load'] // 2) * 2)}:"
            f"{min(16, int(row['collision'] // 2) * 2)}"
        )
        if key in means:
            pred = means[key]
            used += 1
        else:
            pred = fallback
        err += abs(row["gap"] - pred)
    return {"mae": err / len(test), "coverage_pct": used / len(test) * 100}


def evaluate_limit(limit: int) -> dict[str, object]:
    primes, _ = sieve_primes(limit)
    max_giro = limit // W
    q_cuts = sorted(set(FIXED_Q_CUTS + [isqrt(limit)]))
    q_results = []
    for q_cut in q_cuts:
        signature = build_signature(primes, q_cut, max_giro)
        rows = make_rows(primes, signature, limit)
        split = int(len(rows) * 0.7)
        train = rows[:split]
        test = rows[split:]
        mean_gap = sum(row["gap"] for row in train) / len(train)
        baseline = sum(abs(row["gap"] - mean_gap) for row in test) / len(test)

        models = {
            "dead": {"mae": eval_linear(train, test, ("dead",))},
            "load_dead_collision": {"mae": eval_linear(train, test, ("load", "dead", "collision"))},
            "partial_prev_gap": {"mae": eval_linear(train, test, ("load", "dead", "collision", "prev_gap"))},
            "partial_prev_gap_logp": {
                "mae": eval_linear(train, test, ("load", "dead", "collision", "prev_gap", "logp"))
            },
            "hist_spoke_dead_load_collision": eval_histogram(train, test, mean_gap),
        }
        for model in models.values():
            model["improvement_pct"] = (1 - model["mae"] / baseline) * 100

        q_results.append(
            {
                "q_cut": q_cut,
                "q_count": len([q for q in primes if 5 < q <= q_cut]),
                "dataset_size": len(rows),
                "train_size": len(train),
                "test_size": len(test),
                "baseline_mae": baseline,
                "models": models,
            }
        )

    return {
        "limit": limit,
        "prime_count": len(primes),
        "sqrt_limit": isqrt(limit),
        "q_cuts": q_results,
    }


def main() -> None:
    results = [evaluate_limit(limit) for limit in LIMITS]
    print(
        json.dumps(
            {
                "status": "C16_PREDICAO_MULTIESCALA_OK",
                "wheel": W,
                "limits": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
