#!/usr/bin/env python3
"""C25: Q fixo versus Q proporcional a sqrt(N).

Compara, em N=50M, os cortes canonicos fixos de C24 contra cortes que
preservam a fracao Q/sqrt(N) observada em N=10M.
"""

from __future__ import annotations

import json
from collections import Counter, defaultdict
from math import gcd, isqrt, log2


REF_LIMIT = 10_000_000
LIMIT = 50_000_000
WHEEL = 30
FIXED_Q_CUTS = [223, 887, 1601]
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


def conditional_entropy(grouped: dict[tuple[int, ...], Counter[int]], total: int) -> float:
    h = 0.0
    for counts in grouped.values():
        h += (sum(counts.values()) / total) * entropy_from_counts(counts)
    return h


def active_qs(primes: list[int], q_cut: int) -> list[int]:
    return [q for q in primes if q <= q_cut and WHEEL % q != 0]


def mark_q(masks: list[int], q: int) -> None:
    inv_w = pow(WHEEL, -1, q)
    max_t = len(masks) - 1
    for idx, r in enumerate(SPOKES):
        h = (-r * inv_w) % q
        t_min = max(0, (q * q - r + WHEEL - 1) // WHEEL)
        t = h
        if t < t_min:
            t += ((t_min - t + q - 1) // q) * q
        while t <= max_t:
            masks[t] |= 1 << idx
            t += q


def build_prime_records(is_prime: bytearray) -> tuple[list[tuple[int, int, int]], Counter[int]]:
    records = []
    target_counts: Counter[int] = Counter()
    max_t = LIMIT // WHEEL
    for t in range(max_t + 1):
        base = WHEEL * t
        for r in SPOKES:
            n = base + r
            if n <= WHEEL or n > LIMIT:
                continue
            target = 1 if is_prime[n] else 0
            records.append((t, r, target))
            target_counts[target] += 1
    return records, target_counts


def build_gap_records(primes: list[int]) -> tuple[list[tuple[int, int, int]], Counter[int]]:
    records = []
    target_counts: Counter[int] = Counter()
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p <= WHEEL or nxt > LIMIT or gcd(p, WHEEL) != 1:
            continue
        target = nxt - p
        records.append((p // WHEEL, p % WHEEL, target))
        target_counts[target] += 1
    return records, target_counts


def evaluate_dead(
    q_cut: int,
    q_count: int,
    dead: list[int],
    prime_records: list[tuple[int, int, int]],
    prime_target_counts: Counter[int],
    gap_records: list[tuple[int, int, int]],
    gap_target_counts: Counter[int],
) -> dict[str, object]:
    prime_total = len(prime_records)
    gap_total = len(gap_records)
    h_prime = entropy_from_counts(prime_target_counts)
    h_gap = entropy_from_counts(gap_target_counts)

    grouped_prime: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for t, _r, target in prime_records:
        grouped_prime[(dead[t],)][target] += 1
    h_prime_cond = conditional_entropy(grouped_prime, prime_total)
    i_prime = h_prime - h_prime_cond

    grouped_gap: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for t, r, target in gap_records:
        grouped_gap[(r, dead[t])][target] += 1
    h_gap_cond = conditional_entropy(grouped_gap, gap_total)
    i_gap = h_gap - h_gap_cond

    return {
        "q_cut": q_cut,
        "q_count": q_count,
        "q_over_sqrt_pct": q_cut / isqrt(LIMIT) * 100,
        "dead_values": sorted(set(dead)),
        "prime_info": {
            "entropy_bits": h_prime,
            "conditional_entropy_bits": h_prime_cond,
            "mutual_information_bits": i_prime,
            "relative_reduction_pct": i_prime / h_prime * 100,
        },
        "gap_info": {
            "entropy_bits": h_gap,
            "conditional_entropy_bits": h_gap_cond,
            "mutual_information_bits": i_gap,
            "relative_reduction_pct": i_gap / h_gap * 100,
        },
        "prime_bits_per_hyperplane": i_prime / q_count,
        "gap_bits_per_hyperplane": i_gap / q_count,
    }


def main() -> None:
    sqrt_ref = isqrt(REF_LIMIT)
    sqrt_limit = isqrt(LIMIT)
    proportional_q_cuts = [round(q * sqrt_limit / sqrt_ref) for q in FIXED_Q_CUTS]
    q_specs = []
    for label, q_cut in zip(("conservador", "intermediario", "teto"), FIXED_Q_CUTS):
        q_specs.append({"tier": label, "mode": "fixed", "q_cut": q_cut})
    for label, q_cut in zip(("conservador", "intermediario", "teto"), proportional_q_cuts):
        q_specs.append({"tier": label, "mode": "sqrt_proportional", "q_cut": q_cut})

    all_q_cuts = sorted({item["q_cut"] for item in q_specs})
    primes, is_prime = sieve_primes(LIMIT)
    prime_records, prime_target_counts = build_prime_records(is_prime)
    gap_records, gap_target_counts = build_gap_records(primes)

    masks = [0] * (LIMIT // WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(all_q_cuts)]
    results_by_q = {}
    for q_cut in all_q_cuts:
        while q_index < len(active) and active[q_index] <= q_cut:
            mark_q(masks, active[q_index])
            q_index += 1
        dead = [mask.bit_count() for mask in masks]
        q_count = len(active_qs(primes, q_cut))
        results_by_q[q_cut] = evaluate_dead(
            q_cut,
            q_count,
            dead,
            prime_records,
            prime_target_counts,
            gap_records,
            gap_target_counts,
        )

    comparisons = []
    for fixed, prop, tier in zip(FIXED_Q_CUTS, proportional_q_cuts, ("conservador", "intermediario", "teto")):
        fixed_result = results_by_q[fixed]
        prop_result = results_by_q[prop]
        comparisons.append(
            {
                "tier": tier,
                "fixed_q": fixed,
                "proportional_q": prop,
                "fixed_q_over_sqrt_pct": fixed_result["q_over_sqrt_pct"],
                "proportional_q_over_sqrt_pct": prop_result["q_over_sqrt_pct"],
                "prime_info_gain_bits": prop_result["prime_info"]["mutual_information_bits"]
                - fixed_result["prime_info"]["mutual_information_bits"],
                "gap_info_gain_bits": prop_result["gap_info"]["mutual_information_bits"]
                - fixed_result["gap_info"]["mutual_information_bits"],
                "prime_bits_per_hyperplane_delta": prop_result["prime_bits_per_hyperplane"]
                - fixed_result["prime_bits_per_hyperplane"],
                "gap_bits_per_hyperplane_delta": prop_result["gap_bits_per_hyperplane"]
                - fixed_result["gap_bits_per_hyperplane"],
            }
        )

    checks = {
        "pi_50m_reference_ok": len(primes) == 3_001_134,
        "proportional_q_ge_fixed": all(p >= f for f, p in zip(FIXED_Q_CUTS, proportional_q_cuts)),
        "all_prime_info_nonnegative": all(
            result["prime_info"]["mutual_information_bits"] >= -1e-12 for result in results_by_q.values()
        ),
        "all_gap_info_nonnegative": all(
            result["gap_info"]["mutual_information_bits"] >= -1e-12 for result in results_by_q.values()
        ),
    }

    print(
        json.dumps(
            {
                "status": "C25_Q_FIXO_VS_PROPORCIONAL_OK" if all(checks.values()) else "FALHA_C25",
                "limit": LIMIT,
                "reference_limit": REF_LIMIT,
                "wheel": WHEEL,
                "prime_count": len(primes),
                "pi_50m_reference": 3_001_134,
                "sqrt_limit": sqrt_limit,
                "sqrt_reference": sqrt_ref,
                "fixed_q_cuts": FIXED_Q_CUTS,
                "proportional_q_cuts": proportional_q_cuts,
                "primality_sample_size": len(prime_records),
                "gap_sample_size": len(gap_records),
                "q_results": [
                    {**spec, **results_by_q[spec["q_cut"]]} for spec in q_specs
                ],
                "comparisons": comparisons,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
