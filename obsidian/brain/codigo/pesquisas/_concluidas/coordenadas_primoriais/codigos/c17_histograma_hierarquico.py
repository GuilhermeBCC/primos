#!/usr/bin/env python3
"""C17: Histograma hierarquico e ablation da assinatura parcial.

Continua C16. Regulariza o histograma por backoff de bins especificos para
bins gerais e mede a contribuicao de spoke, dead_Q, load_Q e collision_Q.
"""

from __future__ import annotations

import json
from math import isqrt


LIMITS = [500_000, 1_000_000, 2_000_000]
Q_CUTS = [223, 331]
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
MIN_COUNT_FLAT = 8
MIN_COUNT_HIER = 16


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


def make_rows(primes: list[int], signature: dict[str, list[int]], limit: int) -> list[dict[str, int]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p < 31 or nxt > limit:
            continue
        g = p // W
        load = signature["load"][g]
        collision = signature["collision"][g]
        rows.append(
            {
                "gap": nxt - p,
                "spoke": p % W,
                "dead": signature["dead"][g],
                "load2": min(20, (load // 2) * 2),
                "collision2": min(20, (collision // 2) * 2),
            }
        )
    return rows


def key_for(row: dict[str, int], fields: tuple[str, ...]) -> tuple[int, ...]:
    return tuple(row[field] for field in fields)


def build_level_means(
    train: list[dict[str, int]], levels: list[tuple[str, ...]], min_count: int
) -> list[dict[tuple[int, ...], float]]:
    means_by_level = []
    for fields in levels:
        buckets: dict[tuple[int, ...], list[int]] = {}
        for row in train:
            buckets.setdefault(key_for(row, fields), []).append(row["gap"])
        means_by_level.append(
            {key: sum(values) / len(values) for key, values in buckets.items() if len(values) >= min_count}
        )
    return means_by_level


def eval_backoff(
    train: list[dict[str, int]],
    test: list[dict[str, int]],
    fallback: float,
    levels: list[tuple[str, ...]],
    min_count: int,
) -> dict[str, object]:
    means_by_level = build_level_means(train, levels, min_count)
    err = 0.0
    used = 0
    level_hits = {"+".join(fields): 0 for fields in levels}
    fallback_hits = 0
    for row in test:
        pred = fallback
        hit_name = ""
        for fields, means in zip(levels, means_by_level):
            key = key_for(row, fields)
            if key in means:
                pred = means[key]
                hit_name = "+".join(fields)
                break
        if hit_name:
            used += 1
            level_hits[hit_name] += 1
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


def eval_models(train: list[dict[str, int]], test: list[dict[str, int]], fallback: float) -> dict[str, object]:
    model_levels = {
        "flat_full": [("spoke", "dead", "load2", "collision2")],
        "hier_full": [
            ("spoke", "dead", "load2", "collision2"),
            ("spoke", "dead", "load2"),
            ("spoke", "dead", "collision2"),
            ("spoke", "dead"),
            ("dead", "load2", "collision2"),
            ("dead", "load2"),
            ("dead", "collision2"),
            ("dead",),
        ],
        "hier_no_spoke": [
            ("dead", "load2", "collision2"),
            ("dead", "load2"),
            ("dead", "collision2"),
            ("dead",),
        ],
        "hier_no_dead": [
            ("spoke", "load2", "collision2"),
            ("spoke", "load2"),
            ("spoke", "collision2"),
            ("spoke",),
        ],
        "hier_no_load": [
            ("spoke", "dead", "collision2"),
            ("spoke", "dead"),
            ("dead", "collision2"),
            ("dead",),
        ],
        "hier_no_collision": [
            ("spoke", "dead", "load2"),
            ("spoke", "dead"),
            ("dead", "load2"),
            ("dead",),
        ],
        "dead_only": [("dead",)],
        "spoke_only": [("spoke",)],
        "load_collision": [
            ("load2", "collision2"),
            ("load2",),
            ("collision2",),
        ],
    }
    models: dict[str, object] = {}
    for name, levels in model_levels.items():
        min_count = MIN_COUNT_FLAT if name == "flat_full" else MIN_COUNT_HIER
        models[name] = eval_backoff(train, test, fallback, levels, min_count)
    return models


def evaluate_limit_q(primes: list[int], limit: int, q_cut: int) -> dict[str, object]:
    signature = build_signature(primes, q_cut, limit // W)
    rows = make_rows(primes, signature, limit)
    split = int(len(rows) * 0.7)
    train = rows[:split]
    test = rows[split:]
    mean_gap = sum(row["gap"] for row in train) / len(train)
    baseline = sum(abs(row["gap"] - mean_gap) for row in test) / len(test)
    models = eval_models(train, test, mean_gap)
    for model in models.values():
        model["improvement_pct"] = (1 - model["mae"] / baseline) * 100
    full_mae = models["hier_full"]["mae"]
    ablation_loss = {}
    for name in ("hier_no_spoke", "hier_no_dead", "hier_no_load", "hier_no_collision"):
        ablation_loss[name] = (models[name]["mae"] / full_mae - 1) * 100
    return {
        "q_cut": q_cut,
        "q_count": len([q for q in primes if 5 < q <= q_cut]),
        "dataset_size": len(rows),
        "train_size": len(train),
        "test_size": len(test),
        "baseline_mae": baseline,
        "models": models,
        "ablation_loss_vs_hier_full_pct": ablation_loss,
    }


def evaluate_limit(limit: int) -> dict[str, object]:
    primes, _ = sieve_primes(limit)
    return {
        "limit": limit,
        "prime_count": len(primes),
        "q_results": [evaluate_limit_q(primes, limit, q_cut) for q_cut in Q_CUTS],
    }


def main() -> None:
    results = [evaluate_limit(limit) for limit in LIMITS]
    print(
        json.dumps(
            {
                "status": "C17_HISTOGRAMA_HIERARQUICO_OK",
                "wheel": W,
                "min_count_flat": MIN_COUNT_FLAT,
                "min_count_hier": MIN_COUNT_HIER,
                "limits": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
