#!/usr/bin/env python3
"""C15: C6 revisitado com assinatura parcial por Q.

Objetivo:
  Avaliar predicao de gaps usando load_Q, dead_Q e collision_Q, sempre
  reportando o corte Q para separar predicao parcial de cascata completa.
"""

from __future__ import annotations

import json
from math import isqrt, log


LIMIT = 500_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
Q_CUTS = [0, 53, 101, 223, 707]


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
    if q_cut <= 5:
        return {"load": load, "dead": [0] * (max_giro + 1), "collision": [0] * (max_giro + 1)}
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


def mae(rows: list[tuple[list[float], float]], weights: list[float]) -> float:
    return sum(abs(y - predict(weights, x)) for x, y in rows) / len(rows)


def make_gap_rows(primes: list[int], signature: dict[str, list[int]]) -> list[dict[str, float]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > LIMIT:
            continue
        g = p // W
        rows.append(
            {
                "p": float(p),
                "gap": float(nxt - p),
                "prev_gap": float(p - primes[i - 1]),
                "logp": log(p),
                "spoke": float(p % W),
                "load": float(signature["load"][g]),
                "dead": float(signature["dead"][g]),
                "collision": float(signature["collision"][g]),
                "alive": float(len(SPOKES) - signature["dead"][g]),
            }
        )
    return rows


def as_items(rows: list[dict[str, float]], keys: tuple[str, ...]) -> list[tuple[list[float], float]]:
    return [([row[k] for k in keys], row["gap"]) for row in rows]


def eval_linear(train: list[dict[str, float]], test: list[dict[str, float]], keys: tuple[str, ...]) -> dict[str, object]:
    weights = linear_fit(as_items(train, keys))
    score = mae(as_items(test, keys), weights)
    return {"mae": score, "weights": weights}


def eval_histogram(
    train: list[dict[str, float]], test: list[dict[str, float]], fallback: float
) -> dict[str, object]:
    bins: dict[str, list[float]] = {}
    for row in train:
        key = (
            f"{int(row['spoke'])}:"
            f"{int(row['dead'])}:"
            f"{min(12, int(row['load'] // 2) * 2)}:"
            f"{min(12, int(row['collision'] // 2) * 2)}"
        )
        bins.setdefault(key, []).append(row["gap"])
    means = {k: sum(v) / len(v) for k, v in bins.items() if len(v) >= 5}
    err = 0.0
    used = 0
    for row in test:
        key = (
            f"{int(row['spoke'])}:"
            f"{int(row['dead'])}:"
            f"{min(12, int(row['load'] // 2) * 2)}:"
            f"{min(12, int(row['collision'] // 2) * 2)}"
        )
        pred = means.get(key, fallback)
        if key in means:
            used += 1
        err += abs(row["gap"] - pred)
    return {"mae": err / len(test), "coverage_pct": used / len(test) * 100}


def evaluate_q(primes: list[int], q_cut: int, max_giro: int) -> dict[str, object]:
    signature = build_signature(primes, q_cut, max_giro)
    rows = make_gap_rows(primes, signature)
    split = int(len(rows) * 0.7)
    train = rows[:split]
    test = rows[split:]
    mean_gap = sum(row["gap"] for row in train) / len(train)
    baseline = sum(abs(row["gap"] - mean_gap) for row in test) / len(test)

    models = {
        "prev_gap": eval_linear(train, test, ("prev_gap",)),
        "logp": eval_linear(train, test, ("logp",)),
        "load": eval_linear(train, test, ("load",)),
        "dead": eval_linear(train, test, ("dead",)),
        "collision": eval_linear(train, test, ("collision",)),
        "load_dead_collision": eval_linear(train, test, ("load", "dead", "collision")),
        "partial_prev_gap": eval_linear(train, test, ("load", "dead", "collision", "prev_gap")),
        "partial_prev_gap_logp": eval_linear(train, test, ("load", "dead", "collision", "prev_gap", "logp")),
        "hist_spoke_dead_load_collision": eval_histogram(train, test, mean_gap),
    }
    for item in models.values():
        item["improvement_pct"] = (1 - item["mae"] / baseline) * 100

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
    max_giro = LIMIT // W
    results = [evaluate_q(primes, q, max_giro) for q in Q_CUTS]
    print(
        json.dumps(
            {
                "status": "C15_PREDICAO_PARCIAL_GAPS_OK",
                "limit": LIMIT,
                "wheel": W,
                "q_cuts": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
