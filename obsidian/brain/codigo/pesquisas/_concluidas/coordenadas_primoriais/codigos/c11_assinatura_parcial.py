#!/usr/bin/env python3
"""C11: Assinatura parcial dos hiperplanos.

Mede a curva de informacao ao usar apenas hiperplanos com q <= Q, onde
Q varia antes da cascata completa sqrt(N).
"""

from __future__ import annotations

import json
from math import isqrt, log, sqrt


LIMIT = 500_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
Q_CUTS = [7, 11, 17, 31, 53, 101, 223, 707]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def pearson(xs: list[float], ys: list[float]) -> float:
    n = len(xs)
    sx = sum(xs)
    sy = sum(ys)
    sxx = sum(x * x for x in xs)
    syy = sum(y * y for y in ys)
    sxy = sum(x * y for x, y in zip(xs, ys))
    den = (n * sxx - sx * sx) * (n * syy - sy * sy)
    if den <= 0:
        return 0.0
    return (n * sxy - sx * sy) / sqrt(den)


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


def build_partial_signature(primes: list[int], q_cut: int) -> dict[str, list[int]]:
    max_giro = LIMIT // W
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


def prime_counts_by_giro(is_prime: bytearray, full_giro_max: int) -> list[int]:
    counts = [0] * (full_giro_max + 1)
    for g in range(1, full_giro_max + 1):
        counts[g] = sum(1 for r in SPOKES if is_prime[W * g + r])
    return counts


def gap_rows(primes: list[int]) -> list[dict[str, float]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > LIMIT:
            continue
        rows.append(
            {
                "p": float(p),
                "giro": float(p // W),
                "gap": float(nxt - p),
                "prev_gap": float(p - primes[i - 1]),
                "logp": log(p),
            }
        )
    return rows


def evaluate_gap_model(rows: list[dict[str, float]], signature: dict[str, list[int]]) -> dict[str, float]:
    split = int(len(rows) * 0.7)
    train_rows = rows[:split]
    test_rows = rows[split:]
    train_mean = sum(r["gap"] for r in train_rows) / len(train_rows)
    baseline = sum(abs(r["gap"] - train_mean) for r in test_rows) / len(test_rows)

    def items(source: list[dict[str, float]], keys: tuple[str, ...]) -> list[tuple[list[float], float]]:
        result = []
        for r in source:
            g = int(r["giro"])
            feature_map = {
                "load": float(signature["load"][g]),
                "dead": float(signature["dead"][g]),
                "collision": float(signature["collision"][g]),
                "prev_gap": r["prev_gap"],
                "logp": r["logp"],
            }
            result.append(([feature_map[k] for k in keys], r["gap"]))
        return result

    out = {"baseline_mae": baseline}
    for name, keys in {
        "load": ("load",),
        "dead": ("dead",),
        "load_collision": ("load", "collision"),
        "load_collision_prev_gap": ("load", "collision", "prev_gap"),
    }.items():
        weights = linear_fit(items(train_rows, keys))
        score = mae(items(test_rows, keys), weights)
        out[f"{name}_mae"] = score
        out[f"{name}_improvement_pct"] = (1 - score / baseline) * 100
    return out


def evaluate_cut(
    q_cut: int, primes: list[int], is_prime: bytearray, prime_counts: list[int], rows: list[dict[str, float]]
) -> dict[str, object]:
    full_giro_max = (LIMIT - max(SPOKES)) // W
    signature = build_partial_signature(primes, q_cut)
    reconstruction_matches = 0
    total_abs_error = 0
    for g in range(1, full_giro_max + 1):
        reconstructed = len(SPOKES) - signature["dead"][g]
        actual = prime_counts[g]
        if reconstructed == actual:
            reconstruction_matches += 1
        total_abs_error += abs(reconstructed - actual)

    gs = range(1, full_giro_max + 1)
    fertility_corr = pearson([float(signature["load"][g]) for g in gs], [float(prime_counts[g]) for g in gs])
    dead_corr = pearson([float(signature["dead"][g]) for g in gs], [float(prime_counts[g]) for g in gs])
    gap_eval = evaluate_gap_model(rows, signature)
    q_count = len([q for q in primes if 5 < q <= q_cut])

    return {
        "q_cut": q_cut,
        "q_count": q_count,
        "fertility_corr_load": fertility_corr,
        "fertility_corr_dead": dead_corr,
        "exact_giro_reconstruction_pct": reconstruction_matches / full_giro_max * 100,
        "mean_abs_prime_count_error": total_abs_error / full_giro_max,
        **gap_eval,
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    full_giro_max = (LIMIT - max(SPOKES)) // W
    prime_counts = prime_counts_by_giro(is_prime, full_giro_max)
    rows = gap_rows(primes)
    cuts = [q for q in Q_CUTS if q <= isqrt(LIMIT)]
    results = [evaluate_cut(q, primes, is_prime, prime_counts, rows) for q in cuts]
    report = {
        "status": "C11_ASSINATURA_PARCIAL_OK",
        "limit": LIMIT,
        "wheel": W,
        "full_giro_max": full_giro_max,
        "gap_dataset_size": len(rows),
        "q_cuts": results,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
