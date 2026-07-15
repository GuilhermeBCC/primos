#!/usr/bin/env python3
"""C10: Assinatura de hiperplanos como feature primaria.

Aplica a formula validada h(q,r) = -r W^-1 mod q nas frentes C3/C6:

1. Reconstruir, giro a giro, quais spokes da roda 30 sao mortos pela uniao
   dos hiperplanos.
2. Medir correlacao entre carga de hiperplanos e fertilidade do giro.
3. Testar features derivadas da assinatura em predicao simples de gaps.

Este script nao e motor de performance; e validacao estatistica local.
"""

from __future__ import annotations

import json
from math import gcd, isqrt, log, sqrt


LIMIT = 500_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    if limit >= 0:
        sieve[0] = 0
    if limit >= 1:
        sieve[1] = 0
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
    """OLS pequeno com intercepto. Retorna pesos [b, w1, ...]."""
    cols = len(train[0][0]) + 1
    a = [[0.0 for _ in range(cols)] for _ in range(cols)]
    b = [0.0 for _ in range(cols)]
    for features, y in train:
        row = [1.0] + features
        for i in range(cols):
            b[i] += row[i] * y
            for j in range(cols):
                a[i][j] += row[i] * row[j]

    # Regularizacao minima para evitar singularidade em features quase constantes.
    for i in range(cols):
        a[i][i] += 1e-9

    # Eliminacao de Gauss-Jordan.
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


def categorical_model(
    train: list[tuple[str, float]], test: list[tuple[str, float]], fallback: float
) -> float:
    bins: dict[str, list[float]] = {}
    for key, y in train:
        bins.setdefault(key, []).append(y)
    means = {key: sum(vals) / len(vals) for key, vals in bins.items() if len(vals) >= 5}
    err = 0.0
    for key, y in test:
        pred = means.get(key, fallback)
        err += abs(y - pred)
    return err / len(test)


def build_signature(primes: list[int]) -> dict[str, object]:
    max_giro = LIMIT // W
    full_giro_max = (LIMIT - max(SPOKES)) // W
    intruders = [p for p in primes if p > 5 and p * p <= LIMIT]

    load_pairs = [0] * (max_giro + 1)
    dead_masks = [0] * (max_giro + 1)
    first_hit_prime = [[0] * len(SPOKES) for _ in range(max_giro + 1)]

    for q in intruders:
        inv_w = pow(W, -1, q)
        for idx, r in enumerate(SPOKES):
            h = (-r * inv_w) % q
            g_min = max(1, (q * q - r + W - 1) // W)
            g = h
            if g < g_min:
                g += ((g_min - g + q - 1) // q) * q
            while g <= max_giro:
                load_pairs[g] += 1
                dead_masks[g] |= 1 << idx
                if first_hit_prime[g][idx] == 0:
                    first_hit_prime[g][idx] = q
                g += q

    dead_spokes = [mask.bit_count() for mask in dead_masks]
    collision_excess = [load_pairs[g] - dead_spokes[g] for g in range(max_giro + 1)]
    return {
        "max_giro": max_giro,
        "full_giro_max": full_giro_max,
        "intruders": intruders,
        "load_pairs": load_pairs,
        "dead_spokes": dead_spokes,
        "collision_excess": collision_excess,
        "first_hit_prime": first_hit_prime,
    }


def prime_counts_by_giro(is_prime: bytearray, full_giro_max: int) -> list[int]:
    counts = [0] * (full_giro_max + 1)
    for g in range(1, full_giro_max + 1):
        counts[g] = sum(1 for r in SPOKES if is_prime[W * g + r])
    return counts


def validate_reconstruction(signature: dict[str, object], is_prime: bytearray) -> dict[str, object]:
    full_giro_max = int(signature["full_giro_max"])
    dead_spokes = signature["dead_spokes"]
    prime_counts = prime_counts_by_giro(is_prime, full_giro_max)
    mismatches = []
    for g in range(1, full_giro_max + 1):
        reconstructed = len(SPOKES) - dead_spokes[g]
        if reconstructed != prime_counts[g]:
            mismatches.append(
                {
                    "giro": g,
                    "reconstructed_primes": reconstructed,
                    "actual_primes": prime_counts[g],
                }
            )
    return {
        "full_giros_checked": full_giro_max,
        "mismatch_count": len(mismatches),
        "mismatches": mismatches[:10],
        "prime_counts": prime_counts,
    }


def fertility_metrics(signature: dict[str, object], prime_counts: list[int]) -> dict[str, object]:
    full_giro_max = int(signature["full_giro_max"])
    load_pairs = signature["load_pairs"]
    dead_spokes = signature["dead_spokes"]
    collision_excess = signature["collision_excess"]
    gs = range(1, full_giro_max + 1)

    xs_load = [float(load_pairs[g]) for g in gs]
    xs_dead = [float(dead_spokes[g]) for g in gs]
    xs_collision = [float(collision_excess[g]) for g in gs]
    ys = [float(prime_counts[g]) for g in gs]

    deserts = [g for g in gs if prime_counts[g] == 0]
    fertile = [g for g in gs if prime_counts[g] >= 6]
    mean = lambda arr: sum(arr) / len(arr) if arr else 0.0

    return {
        "pearson_load_vs_primes": pearson(xs_load, ys),
        "pearson_dead_spokes_vs_primes": pearson(xs_dead, ys),
        "pearson_collision_vs_primes": pearson(xs_collision, ys),
        "desert_giros": len(deserts),
        "fertile_giros": len(fertile),
        "mean_load_desert": mean([load_pairs[g] for g in deserts]),
        "mean_load_fertile": mean([load_pairs[g] for g in fertile]),
        "mean_collision_desert": mean([collision_excess[g] for g in deserts]),
        "mean_collision_fertile": mean([collision_excess[g] for g in fertile]),
    }


def gap_dataset(
    primes: list[int], signature: dict[str, object]
) -> list[dict[str, float]]:
    load_pairs = signature["load_pairs"]
    dead_spokes = signature["dead_spokes"]
    collision_excess = signature["collision_excess"]
    data = []
    for i in range(len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > LIMIT:
            continue
        g = p // W
        if g >= len(load_pairs):
            continue
        prev_gap = p - primes[i - 1] if i > 0 else 0
        data.append(
            {
                "p": float(p),
                "gap": float(nxt - p),
                "spoke": float(p % W),
                "giro": float(g),
                "load": float(load_pairs[g]),
                "dead": float(dead_spokes[g]),
                "collision": float(collision_excess[g]),
                "prev_gap": float(prev_gap),
                "logp": log(p),
            }
        )
    return data


def gap_models(data: list[dict[str, float]]) -> dict[str, object]:
    split = int(len(data) * 0.7)
    train = data[:split]
    test = data[split:]
    mean_gap = sum(d["gap"] for d in train) / len(train)
    baseline = sum(abs(d["gap"] - mean_gap) for d in test) / len(test)

    def as_items(rows: list[dict[str, float]], keys: list[str]) -> list[tuple[list[float], float]]:
        return [([d[k] for k in keys], d["gap"]) for d in rows]

    models = {}
    for name, keys in [
        ("load", ["load"]),
        ("collision", ["collision"]),
        ("dead", ["dead"]),
        ("load_collision", ["load", "collision"]),
        ("load_collision_logp", ["load", "collision", "logp"]),
        ("load_collision_prev_gap", ["load", "collision", "prev_gap"]),
        ("all_simple", ["load", "collision", "dead", "prev_gap", "logp"]),
    ]:
        weights = linear_fit(as_items(train, keys))
        score = mae(as_items(test, keys), weights)
        models[name] = {
            "mae": score,
            "improvement_pct": (1 - score / baseline) * 100,
            "weights": weights,
        }

    train_mean = mean_gap
    categorical_train = []
    categorical_test = []
    for d in train:
        key = f"{int(d['spoke'])}:{int(d['load']//2)*2}:{int(d['collision']//2)*2}"
        categorical_train.append((key, d["gap"]))
    for d in test:
        key = f"{int(d['spoke'])}:{int(d['load']//2)*2}:{int(d['collision']//2)*2}"
        categorical_test.append((key, d["gap"]))
    hist_mae = categorical_model(categorical_train, categorical_test, train_mean)
    models["hist_spoke_load_collision"] = {
        "mae": hist_mae,
        "improvement_pct": (1 - hist_mae / baseline) * 100,
    }

    return {
        "dataset_size": len(data),
        "train_size": len(train),
        "test_size": len(test),
        "baseline_mae": baseline,
        "models": models,
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    signature = build_signature(primes)
    reconstruction = validate_reconstruction(signature, is_prime)
    assert reconstruction["mismatch_count"] == 0, reconstruction
    fertility = fertility_metrics(signature, reconstruction["prime_counts"])
    gaps = gap_dataset(primes, signature)
    models = gap_models(gaps)

    report = {
        "status": "C10_ASSINATURA_HIPERPLANOS_OK",
        "limit": LIMIT,
        "wheel": W,
        "spokes": SPOKES,
        "intruder_prime_count": len(signature["intruders"]),
        "reconstruction": {
            key: value
            for key, value in reconstruction.items()
            if key != "prime_counts"
        },
        "fertility": fertility,
        "gap_models": models,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
