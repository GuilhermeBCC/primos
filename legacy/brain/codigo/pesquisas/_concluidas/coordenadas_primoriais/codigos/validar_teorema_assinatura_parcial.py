#!/usr/bin/env python3
"""Validacao do Teorema 7: Assinatura Parcial (spoke, dead_Q).

O script valida propriedades finitas de dead_Q em mais de uma roda:
1. igualdade entre construcao por hiperplanos e divisibilidade direta;
2. limite 0 <= dead_Q(t) <= phi(W);
3. monotonicidade em Q;
4. particionamento por (spoke, dead_Q);
5. teste empirico minimo de reducao de MAE em gaps.
"""

from __future__ import annotations

import json
from math import gcd, isqrt


CONFIGS = [
    {"wheel": 30, "limit": 2_000_000, "q_cuts": [223, 887]},
    {"wheel": 210, "limit": 2_000_000, "q_cuts": [223, 887]},
]
MIN_COUNT = 12


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def spokes_for(wheel: int) -> list[int]:
    return [r for r in range(1, wheel) if gcd(r, wheel) == 1]


def base_prime_limit(wheel: int, primes: list[int]) -> int:
    factors = [p for p in primes if wheel % p == 0]
    return max(factors)


def active_qs(wheel: int, primes: list[int], q_cut: int) -> list[int]:
    return [q for q in primes if q <= q_cut and wheel % q != 0]


def build_dead_by_hyperplanes(wheel: int, spokes: list[int], primes: list[int], q_cut: int, max_t: int) -> list[int]:
    masks = [0] * (max_t + 1)
    for q in active_qs(wheel, primes, q_cut):
        inv_w = pow(wheel, -1, q)
        for idx, r in enumerate(spokes):
            h = (-r * inv_w) % q
            t_min = max(0, (q * q - r + wheel - 1) // wheel)
            t = h
            if t < t_min:
                t += ((t_min - t + q - 1) // q) * q
            while t <= max_t:
                masks[t] |= 1 << idx
                t += q
    return [mask.bit_count() for mask in masks]


def build_dead_by_direct_divisibility(
    wheel: int, spokes: list[int], primes: list[int], q_cut: int, max_t: int
) -> list[int]:
    qs = active_qs(wheel, primes, q_cut)
    dead = []
    for t in range(max_t + 1):
        count = 0
        for r in spokes:
            n = r + wheel * t
            killed = False
            for q in qs:
                if q * q > n:
                    break
                if n % q == 0:
                    killed = True
                    break
            if killed:
                count += 1
        dead.append(count)
    return dead


def gap_rows(primes: list[int], wheel: int, dead: list[int], limit: int) -> list[dict[str, int]]:
    rows = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p <= wheel or nxt > limit or gcd(p, wheel) != 1:
            continue
        rows.append({"gap": nxt - p, "spoke": p % wheel, "dead": dead[p // wheel]})
    return rows


def hist_mae(train: list[dict[str, int]], test: list[dict[str, int]], fields: tuple[str, ...]) -> dict[str, float]:
    fallback = sum(row["gap"] for row in train) / len(train)
    baseline = sum(abs(row["gap"] - fallback) for row in test) / len(test)
    buckets: dict[tuple[int, ...], list[int]] = {}
    for row in train:
        key = tuple(row[field] for field in fields)
        buckets.setdefault(key, []).append(row["gap"])
    means = {key: sum(values) / len(values) for key, values in buckets.items() if len(values) >= MIN_COUNT}
    used = 0
    err = 0.0
    for row in test:
        key = tuple(row[field] for field in fields)
        if key in means:
            pred = means[key]
            used += 1
        else:
            pred = fallback
        err += abs(row["gap"] - pred)
    mae = err / len(test)
    return {
        "baseline_mae": baseline,
        "hist_mae": mae,
        "improvement_pct": (1 - mae / baseline) * 100,
        "coverage_pct": used / len(test) * 100,
        "bin_count": len(means),
    }


def evaluate_config(config: dict[str, object]) -> dict[str, object]:
    wheel = int(config["wheel"])
    limit = int(config["limit"])
    q_cuts = [int(q) for q in config["q_cuts"]]
    primes, _ = sieve_primes(limit)
    spokes = spokes_for(wheel)
    max_t = limit // wheel
    q_results = []
    previous_dead = None
    monotonic_ok = True
    for q_cut in q_cuts:
        by_hyperplanes = build_dead_by_hyperplanes(wheel, spokes, primes, q_cut, max_t)
        by_direct = build_dead_by_direct_divisibility(wheel, spokes, primes, q_cut, max_t)
        exact_match = by_hyperplanes == by_direct
        bounds_ok = all(0 <= value <= len(spokes) for value in by_hyperplanes)
        if previous_dead is not None:
            monotonic_ok = monotonic_ok and all(a <= b for a, b in zip(previous_dead, by_hyperplanes))
        previous_dead = by_hyperplanes
        rows = gap_rows(primes, wheel, by_hyperplanes, limit)
        split = int(len(rows) * 0.7)
        train = rows[:split]
        test = rows[split:]
        q_results.append(
            {
                "q_cut": q_cut,
                "q_count": len(active_qs(wheel, primes, q_cut)),
                "exact_hyperplane_direct_match": exact_match,
                "bounds_ok": bounds_ok,
                "dead_min": min(by_hyperplanes),
                "dead_max": max(by_hyperplanes),
                "observed_dead_values": sorted(set(by_hyperplanes)),
                "partition_max_bins": len(spokes) * (len(spokes) + 1),
                "partition_observed_bins": len({(row["spoke"], row["dead"]) for row in rows}),
                "gap_dataset_size": len(rows),
                "gap_train_size": len(train),
                "gap_test_size": len(test),
                "dead_hist": hist_mae(train, test, ("dead",)),
                "spoke_dead_hist": hist_mae(train, test, ("spoke", "dead")),
            }
        )
    return {
        "wheel": wheel,
        "limit": limit,
        "phi_wheel": len(spokes),
        "base_prime_limit": base_prime_limit(wheel, primes),
        "monotonic_in_q_ok": monotonic_ok,
        "q_results": q_results,
    }


def main() -> None:
    results = [evaluate_config(config) for config in CONFIGS]
    all_ok = all(
        config_result["monotonic_in_q_ok"]
        and all(item["exact_hyperplane_direct_match"] and item["bounds_ok"] for item in config_result["q_results"])
        for config_result in results
    )
    print(
        json.dumps(
            {
                "status": "VALIDACAO_TEOREMA_ASSINATURA_PARCIAL_OK" if all_ok else "FALHA_T7",
                "min_count": MIN_COUNT,
                "results": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
