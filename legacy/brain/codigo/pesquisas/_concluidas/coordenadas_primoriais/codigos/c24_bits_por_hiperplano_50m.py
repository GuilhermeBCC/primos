#!/usr/bin/env python3
"""C24: bits por hiperplano em N=50M.

Repete C23/T9 em escala maior para os cortes canonicos Q=223, 887, 1601.
"""

from __future__ import annotations

import json
from collections import Counter, defaultdict
from math import gcd, isqrt, log2


LIMIT = 50_000_000
WHEEL = 30
Q_CUTS = [223, 887, 1601]
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def entropy_from_counts(counts: Counter[int]) -> float:
    total = sum(counts.values())
    h = 0.0
    for count in counts.values():
        if count:
            p = count / total
            h -= p * log2(p)
    return h


def conditional_entropy(pairs: list[tuple[tuple[int, ...], int]]) -> float:
    total = len(pairs)
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for feature, target in pairs:
        grouped[feature][target] += 1
    h = 0.0
    for counts in grouped.values():
        h += (sum(counts.values()) / total) * entropy_from_counts(counts)
    return h


def mutual_information(targets: list[int], pairs: list[tuple[tuple[int, ...], int]]) -> dict[str, float]:
    h = entropy_from_counts(Counter(targets))
    h_cond = conditional_entropy(pairs)
    info = h - h_cond
    return {
        "entropy_bits": h,
        "conditional_entropy_bits": h_cond,
        "mutual_information_bits": info,
        "relative_reduction_pct": (info / h * 100) if h else 0.0,
    }


def active_qs(primes: list[int], q_cut: int) -> list[int]:
    return [q for q in primes if q <= q_cut and WHEEL % q != 0]


def build_dead_signature(primes: list[int], q_cut: int, max_t: int) -> list[int]:
    masks = [0] * (max_t + 1)
    for q in active_qs(primes, q_cut):
        inv_w = pow(WHEEL, -1, q)
        for idx, r in enumerate(SPOKES):
            h = (-r * inv_w) % q
            t_min = max(0, (q * q - r + WHEEL - 1) // WHEEL)
            t = h
            if t < t_min:
                t += ((t_min - t + q - 1) // q) * q
            while t <= max_t:
                masks[t] |= 1 << idx
                t += q
    return [mask.bit_count() for mask in masks]


def primality_pairs(dead: list[int], is_prime: bytearray) -> tuple[list[int], list[tuple[tuple[int, ...], int]]]:
    targets = []
    pairs = []
    for t, dead_value in enumerate(dead):
        base = WHEEL * t
        for r in SPOKES:
            n = base + r
            if n <= WHEEL or n > LIMIT:
                continue
            target = 1 if is_prime[n] else 0
            targets.append(target)
            pairs.append(((dead_value,), target))
    return targets, pairs


def gap_pairs(primes: list[int], dead: list[int]) -> tuple[list[int], list[tuple[tuple[int, ...], int]]]:
    targets = []
    pairs = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p <= WHEEL or nxt > LIMIT or gcd(p, WHEEL) != 1:
            continue
        target = nxt - p
        targets.append(target)
        pairs.append(((p % WHEEL, dead[p // WHEEL]), target))
    return targets, pairs


def evaluate_q(primes: list[int], is_prime: bytearray, q_cut: int) -> dict[str, object]:
    dead = build_dead_signature(primes, q_cut, LIMIT // WHEEL)
    q_count = len(active_qs(primes, q_cut))
    prime_targets, prime_feature_pairs = primality_pairs(dead, is_prime)
    gap_targets, gap_feature_pairs = gap_pairs(primes, dead)
    prime_info = mutual_information(prime_targets, prime_feature_pairs)
    gap_info = mutual_information(gap_targets, gap_feature_pairs)
    return {
        "q_cut": q_cut,
        "q_count": q_count,
        "q_over_sqrt_pct": q_cut / isqrt(LIMIT) * 100,
        "dead_values": sorted(set(dead)),
        "primality_sample_size": len(prime_targets),
        "gap_sample_size": len(gap_targets),
        "prime_info": prime_info,
        "gap_info": gap_info,
        "prime_bits_per_hyperplane": prime_info["mutual_information_bits"] / q_count,
        "gap_bits_per_hyperplane": gap_info["mutual_information_bits"] / q_count,
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    q_results = [evaluate_q(primes, is_prime, q_cut) for q_cut in Q_CUTS]
    marginal = {}
    for prev, current in zip(q_results, q_results[1:]):
        extra = current["q_count"] - prev["q_count"]
        prime_delta = (
            current["prime_info"]["mutual_information_bits"] - prev["prime_info"]["mutual_information_bits"]
        )
        gap_delta = current["gap_info"]["mutual_information_bits"] - prev["gap_info"]["mutual_information_bits"]
        marginal[f"{prev['q_cut']}_to_{current['q_cut']}"] = {
            "extra_hyperplanes": extra,
            "prime_delta_bits": prime_delta,
            "prime_delta_bits_per_extra_hyperplane": prime_delta / extra if extra else 0.0,
            "gap_delta_bits": gap_delta,
            "gap_delta_bits_per_extra_hyperplane": gap_delta / extra if extra else 0.0,
        }
    checks = {
        "prime_total_non_decreasing": all(
            a["prime_info"]["mutual_information_bits"] <= b["prime_info"]["mutual_information_bits"] + 1e-12
            for a, b in zip(q_results, q_results[1:])
        ),
        "gap_total_non_decreasing": all(
            a["gap_info"]["mutual_information_bits"] <= b["gap_info"]["mutual_information_bits"] + 1e-12
            for a, b in zip(q_results, q_results[1:])
        ),
        "pi_50m_reference_ok": len(primes) == 3_001_134,
    }
    print(
        json.dumps(
            {
                "status": "C24_BITS_POR_HIPERPLANO_50M_OK" if all(checks.values()) else "FALHA_C24",
                "limit": LIMIT,
                "wheel": WHEEL,
                "prime_count": len(primes),
                "pi_50m_reference": 3_001_134,
                "sqrt_limit": isqrt(LIMIT),
                "q_results": q_results,
                "marginal": marginal,
                "best_prime_efficiency_q": max(q_results, key=lambda item: item["prime_bits_per_hyperplane"])[
                    "q_cut"
                ],
                "best_gap_efficiency_q": max(q_results, key=lambda item: item["gap_bits_per_hyperplane"])[
                    "q_cut"
                ],
                "best_prime_total_q": max(q_results, key=lambda item: item["prime_info"]["mutual_information_bits"])[
                    "q_cut"
                ],
                "best_gap_total_q": max(q_results, key=lambda item: item["gap_info"]["mutual_information_bits"])[
                    "q_cut"
                ],
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
