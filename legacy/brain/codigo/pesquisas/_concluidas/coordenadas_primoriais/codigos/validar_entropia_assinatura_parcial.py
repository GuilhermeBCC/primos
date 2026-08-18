#!/usr/bin/env python3
"""Validacao do T8: Entropia da Assinatura Parcial.

Mede quanta incerteza e removida por dead_Q e por (spoke, dead_Q) sobre:
1. primalidade binaria em candidatos coprimos a W;
2. gaps exatos entre primos consecutivos.
"""

from __future__ import annotations

import json
from collections import Counter, defaultdict
from math import gcd, isqrt, log2


CONFIGS = [
    {"wheel": 30, "limit": 10_000_000, "q_cuts": [223, 887, 1601]},
    {"wheel": 210, "limit": 2_000_000, "q_cuts": [223, 887]},
]


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def entropy_from_counts(counts: Counter[int] | Counter[tuple[int, ...]]) -> float:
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
        weight = sum(counts.values()) / total
        h += weight * entropy_from_counts(counts)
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


def spokes_for(wheel: int) -> list[int]:
    return [r for r in range(1, wheel) if gcd(r, wheel) == 1]


def active_qs(wheel: int, primes: list[int], q_cut: int) -> list[int]:
    return [q for q in primes if q <= q_cut and wheel % q != 0]


def build_dead_signature(wheel: int, spokes: list[int], primes: list[int], q_cut: int, max_t: int) -> list[int]:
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


def primality_records(
    wheel: int, spokes: list[int], dead: list[int], is_prime: bytearray, limit: int
) -> tuple[list[int], list[tuple[tuple[int, ...], int]], list[tuple[tuple[int, ...], int]]]:
    targets = []
    by_dead = []
    by_spoke_dead = []
    for t, dead_value in enumerate(dead):
        base = wheel * t
        for r in spokes:
            n = base + r
            if n <= wheel or n > limit:
                continue
            target = 1 if is_prime[n] else 0
            targets.append(target)
            by_dead.append(((dead_value,), target))
            by_spoke_dead.append(((r, dead_value), target))
    return targets, by_dead, by_spoke_dead


def gap_records(
    wheel: int, primes: list[int], dead: list[int], limit: int
) -> tuple[list[int], list[tuple[tuple[int, ...], int]], list[tuple[tuple[int, ...], int]]]:
    targets = []
    by_dead = []
    by_spoke_dead = []
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p <= wheel or nxt > limit or gcd(p, wheel) != 1:
            continue
        target = nxt - p
        dead_value = dead[p // wheel]
        r = p % wheel
        targets.append(target)
        by_dead.append(((dead_value,), target))
        by_spoke_dead.append(((r, dead_value), target))
    return targets, by_dead, by_spoke_dead


def evaluate_q(wheel: int, spokes: list[int], primes: list[int], is_prime: bytearray, limit: int, q_cut: int) -> dict:
    dead = build_dead_signature(wheel, spokes, primes, q_cut, limit // wheel)
    prime_targets, prime_dead, prime_spoke_dead = primality_records(wheel, spokes, dead, is_prime, limit)
    gap_targets, gap_dead, gap_spoke_dead = gap_records(wheel, primes, dead, limit)

    prime_dead_info = mutual_information(prime_targets, prime_dead)
    prime_spoke_dead_info = mutual_information(prime_targets, prime_spoke_dead)
    gap_dead_info = mutual_information(gap_targets, gap_dead)
    gap_spoke_dead_info = mutual_information(gap_targets, gap_spoke_dead)

    checks = {
        "prime_dead_nonnegative": prime_dead_info["mutual_information_bits"] >= -1e-12,
        "prime_spoke_dead_nonnegative": prime_spoke_dead_info["mutual_information_bits"] >= -1e-12,
        "gap_dead_nonnegative": gap_dead_info["mutual_information_bits"] >= -1e-12,
        "gap_spoke_dead_nonnegative": gap_spoke_dead_info["mutual_information_bits"] >= -1e-12,
        "spoke_dead_prime_ge_dead": prime_spoke_dead_info["mutual_information_bits"]
        + 1e-12
        >= prime_dead_info["mutual_information_bits"],
        "spoke_dead_gap_ge_dead": gap_spoke_dead_info["mutual_information_bits"]
        + 1e-12
        >= gap_dead_info["mutual_information_bits"],
    }

    return {
        "q_cut": q_cut,
        "q_count": len(active_qs(wheel, primes, q_cut)),
        "dead_values": sorted(set(dead)),
        "dead_min": min(dead),
        "dead_max": max(dead),
        "primality_sample_size": len(prime_targets),
        "gap_sample_size": len(gap_targets),
        "primality": {
            "dead": prime_dead_info,
            "spoke_dead": prime_spoke_dead_info,
        },
        "gaps": {
            "dead": gap_dead_info,
            "spoke_dead": gap_spoke_dead_info,
        },
        "checks": checks,
    }


def evaluate_config(config: dict[str, object]) -> dict:
    wheel = int(config["wheel"])
    limit = int(config["limit"])
    q_cuts = [int(q) for q in config["q_cuts"]]
    primes, is_prime = sieve_primes(limit)
    spokes = spokes_for(wheel)
    return {
        "wheel": wheel,
        "limit": limit,
        "phi_wheel": len(spokes),
        "prime_count": len(primes),
        "q_results": [evaluate_q(wheel, spokes, primes, is_prime, limit, q_cut) for q_cut in q_cuts],
    }


def main() -> None:
    results = [evaluate_config(config) for config in CONFIGS]
    all_ok = all(
        all(all(item["checks"].values()) for item in config_result["q_results"]) for config_result in results
    )
    print(
        json.dumps(
            {
                "status": "VALIDACAO_T8_ENTROPIA_ASSINATURA_PARCIAL_OK" if all_ok else "FALHA_T8",
                "results": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
