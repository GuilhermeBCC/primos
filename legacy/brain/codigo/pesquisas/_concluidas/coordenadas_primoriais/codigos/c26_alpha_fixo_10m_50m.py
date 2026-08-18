#!/usr/bin/env python3
"""C26: alpha = Q/sqrt(N) fixo em N=10M e N=50M.

Compara tres fracoes fixas de sqrt(N):

    alpha = 0.07, 0.28, 0.50

O objetivo e medir se a informacao removida por dead_Q fica mais comparavel
entre escalas quando Q acompanha sqrt(N).
"""

from __future__ import annotations

import json
import random
from collections import Counter, defaultdict
from math import gcd, isqrt, log2, sqrt
from typing import Callable


LIMITS = [10_000_000, 50_000_000]
PI_REFERENCES = {
    10_000_000: 664_579,
    50_000_000: 3_001_134,
}
WHEEL = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
ALPHAS = [0.07, 0.28, 0.50]
SHUFFLE_SEEDS = list(range(1, 21))
PRIME_CONTROL_SAMPLE = 200_000
GAP_CONTROL_SAMPLE = 120_000
BIN_WIDTHS = [1, 2, 4, 8]

Record = tuple[int, int, int]
FeatureFn = Callable[[Record], tuple[int, ...]]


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


def mutual_information(records: list[Record], target_counts: Counter[int], feature_fn: FeatureFn) -> float:
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for record in records:
        grouped[feature_fn(record)][record[2]] += 1
    return entropy_from_counts(target_counts) - conditional_entropy(grouped, len(records))


def mutual_information_from_features(features: list[tuple[int, ...]], targets: list[int]) -> float:
    target_counts = Counter(targets)
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for feature, target in zip(features, targets):
        grouped[feature][target] += 1
    return entropy_from_counts(target_counts) - conditional_entropy(grouped, len(targets))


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


def build_prime_records(is_prime: bytearray, limit: int) -> tuple[list[Record], Counter[int]]:
    records = []
    target_counts: Counter[int] = Counter()
    max_t = limit // WHEEL
    for t in range(max_t + 1):
        base = WHEEL * t
        for r in SPOKES:
            n = base + r
            if n <= WHEEL or n > limit:
                continue
            target = 1 if is_prime[n] else 0
            records.append((t, r, target))
            target_counts[target] += 1
    return records, target_counts


def build_gap_records(primes: list[int], limit: int) -> tuple[list[Record], Counter[int]]:
    records = []
    target_counts: Counter[int] = Counter()
    for i in range(1, len(primes) - 1):
        p = primes[i]
        nxt = primes[i + 1]
        if p <= WHEEL or nxt > limit or gcd(p, WHEEL) != 1:
            continue
        target = nxt - p
        records.append((p // WHEEL, p % WHEEL, target))
        target_counts[target] += 1
    return records, target_counts


def q_cut_for_alpha(limit: int, alpha: float) -> int:
    return max(7, round(alpha * sqrt(limit)))


def sample_records(records: list[Record], max_size: int) -> list[Record]:
    if len(records) <= max_size:
        return list(records)
    n = len(records)
    return [records[(i * n) // max_size] for i in range(max_size)]


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def shuffle_control(features: list[tuple[int, ...]], targets: list[int]) -> dict[str, object]:
    observed = mutual_information_from_features(features, targets)
    shuffled_values = []
    for seed in SHUFFLE_SEEDS:
        shuffled = list(targets)
        random.Random(seed).shuffle(shuffled)
        shuffled_values.append(mutual_information_from_features(features, shuffled))
    stats = summarize(shuffled_values)
    threshold = stats["mean"] + 3.0 * stats["std"]
    return {
        "seeds": len(SHUFFLE_SEEDS),
        "observed_sample_mi_bits": observed,
        "shuffled_mean_bits": stats["mean"],
        "shuffled_std_bits": stats["std"],
        "shuffled_min_bits": stats["min"],
        "shuffled_max_bits": stats["max"],
        "observed_minus_shuffle_mean_bits": observed - stats["mean"],
        "status": "PASSOU" if observed > threshold else "INCONCLUSIVO",
    }


def bin_sensitivity(
    sample: list[Record],
    targets: list[int],
    dead: list[int],
    include_spoke: bool,
) -> dict[str, object]:
    values = {}
    for width in BIN_WIDTHS:
        if include_spoke:
            features = [(record[1], dead[record[0]] // width) for record in sample]
        else:
            features = [(dead[record[0]] // width,) for record in sample]
        values[str(width)] = mutual_information_from_features(features, targets)
    finest = values[str(BIN_WIDTHS[0])]
    coarsest = values[str(BIN_WIDTHS[-1])]
    return {
        "dead_bucket_widths": BIN_WIDTHS,
        "mi_by_bucket_width_bits": values,
        "coarsest_over_finest": coarsest / finest if finest else None,
        "status": "INFORMATIVO",
    }


def evaluate_controls(
    dead: list[int],
    prime_sample: list[Record],
    gap_sample: list[Record],
) -> dict[str, object]:
    prime_targets = [record[2] for record in prime_sample]
    prime_features = [(dead[record[0]],) for record in prime_sample]
    gap_targets = [record[2] for record in gap_sample]
    gap_features = [(record[1], dead[record[0]]) for record in gap_sample]
    return {
        "prime_shuffle_control": shuffle_control(prime_features, prime_targets),
        "gap_shuffle_control": shuffle_control(gap_features, gap_targets),
        "prime_bin_sensitivity": bin_sensitivity(prime_sample, prime_targets, dead, include_spoke=False),
        "gap_bin_sensitivity": bin_sensitivity(gap_sample, gap_targets, dead, include_spoke=True),
    }


def evaluate_dead(
    limit: int,
    alpha: float,
    q_cut: int,
    q_count: int,
    dead: list[int],
    prime_records: list[Record],
    prime_target_counts: Counter[int],
    gap_records: list[Record],
    gap_target_counts: Counter[int],
    prime_sample: list[Record],
    gap_sample: list[Record],
) -> dict[str, object]:
    h_prime = entropy_from_counts(prime_target_counts)
    h_gap = entropy_from_counts(gap_target_counts)

    i_prime = mutual_information(prime_records, prime_target_counts, lambda record: (dead[record[0]],))
    i_gap = mutual_information(gap_records, gap_target_counts, lambda record: (record[1], dead[record[0]]))

    return {
        "limit": limit,
        "alpha_target": alpha,
        "q_cut": q_cut,
        "q_count": q_count,
        "actual_alpha": q_cut / sqrt(limit),
        "actual_alpha_pct": q_cut / sqrt(limit) * 100.0,
        "dead_values": sorted(set(dead)),
        "prime_info": {
            "entropy_bits": h_prime,
            "conditional_entropy_bits": h_prime - i_prime,
            "mutual_information_bits": i_prime,
            "relative_reduction_pct": i_prime / h_prime * 100.0,
        },
        "gap_info": {
            "entropy_bits": h_gap,
            "conditional_entropy_bits": h_gap - i_gap,
            "mutual_information_bits": i_gap,
            "relative_reduction_pct": i_gap / h_gap * 100.0,
        },
        "prime_bits_per_hyperplane": i_prime / q_count,
        "gap_bits_per_hyperplane": i_gap / q_count,
        "controls": evaluate_controls(dead, prime_sample, gap_sample),
    }


def run_limit(limit: int) -> dict[str, object]:
    q_cuts = [q_cut_for_alpha(limit, alpha) for alpha in ALPHAS]
    primes, is_prime = sieve_primes(limit)
    prime_records, prime_target_counts = build_prime_records(is_prime, limit)
    gap_records, gap_target_counts = build_gap_records(primes, limit)
    prime_sample = sample_records(prime_records, PRIME_CONTROL_SAMPLE)
    gap_sample = sample_records(gap_records, GAP_CONTROL_SAMPLE)

    masks = [0] * (limit // WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        while q_index < len(active) and active[q_index] <= q_cut:
            mark_q(masks, active[q_index])
            q_index += 1
        dead = [mask.bit_count() for mask in masks]
        results.append(
            evaluate_dead(
                limit,
                alpha,
                q_cut,
                len(active_qs(primes, q_cut)),
                dead,
                prime_records,
                prime_target_counts,
                gap_records,
                gap_target_counts,
                prime_sample,
                gap_sample,
            )
        )

    return {
        "limit": limit,
        "wheel": WHEEL,
        "prime_count": len(primes),
        "pi_reference": PI_REFERENCES[limit],
        "sqrt_limit": sqrt(limit),
        "isqrt_limit": isqrt(limit),
        "primality_sample_size": len(prime_records),
        "gap_sample_size": len(gap_records),
        "control_prime_sample_size": len(prime_sample),
        "control_gap_sample_size": len(gap_sample),
        "q_cuts": q_cuts,
        "results": results,
    }


def build_scale_comparisons(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    by_limit = {item["limit"]: item for item in limit_results}
    low = by_limit[10_000_000]
    high = by_limit[50_000_000]
    low_by_alpha = {item["alpha_target"]: item for item in low["results"]}
    high_by_alpha = {item["alpha_target"]: item for item in high["results"]}
    comparisons = []
    for alpha in ALPHAS:
        a = low_by_alpha[alpha]
        b = high_by_alpha[alpha]
        comparisons.append(
            {
                "alpha": alpha,
                "q_10m": a["q_cut"],
                "q_50m": b["q_cut"],
                "q_count_10m": a["q_count"],
                "q_count_50m": b["q_count"],
                "prime_info_10m": a["prime_info"]["mutual_information_bits"],
                "prime_info_50m": b["prime_info"]["mutual_information_bits"],
                "prime_info_delta_50m_minus_10m": b["prime_info"]["mutual_information_bits"]
                - a["prime_info"]["mutual_information_bits"],
                "gap_info_10m": a["gap_info"]["mutual_information_bits"],
                "gap_info_50m": b["gap_info"]["mutual_information_bits"],
                "gap_info_delta_50m_minus_10m": b["gap_info"]["mutual_information_bits"]
                - a["gap_info"]["mutual_information_bits"],
                "prime_bits_per_hyperplane_10m": a["prime_bits_per_hyperplane"],
                "prime_bits_per_hyperplane_50m": b["prime_bits_per_hyperplane"],
                "gap_bits_per_hyperplane_10m": a["gap_bits_per_hyperplane"],
                "gap_bits_per_hyperplane_50m": b["gap_bits_per_hyperplane"],
            }
        )
    return comparisons


def main() -> None:
    limit_results = [run_limit(limit) for limit in LIMITS]
    comparisons = build_scale_comparisons(limit_results)
    checks = {
        "pi_references_ok": all(
            result["prime_count"] == result["pi_reference"] for result in limit_results
        ),
        "all_prime_info_nonnegative": all(
            item["prime_info"]["mutual_information_bits"] >= -1e-12
            for result in limit_results
            for item in result["results"]
        ),
        "all_gap_info_nonnegative": all(
            item["gap_info"]["mutual_information_bits"] >= -1e-12
            for result in limit_results
            for item in result["results"]
        ),
        "shuffle_controls_pass_or_informative": all(
            item["controls"]["prime_shuffle_control"]["status"] == "PASSOU"
            and item["controls"]["gap_shuffle_control"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
        ),
    }
    print(
        json.dumps(
            {
                "status": "C26_ALPHA_FIXO_10M_50M_OK" if all(checks.values()) else "FALHA_C26",
                "limits": LIMITS,
                "wheel": WHEEL,
                "alphas": ALPHAS,
                "control_policy": {
                    "shuffle_control_seeds": len(SHUFFLE_SEEDS),
                    "prime_control_sample": PRIME_CONTROL_SAMPLE,
                    "gap_control_sample": GAP_CONTROL_SAMPLE,
                    "bin_widths": BIN_WIDTHS,
                    "note": "Controles sao amostrais; metricas principais sao calculadas no conjunto completo.",
                },
                "limit_results": limit_results,
                "scale_comparisons": comparisons,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
