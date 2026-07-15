#!/usr/bin/env python3
"""C28: normalizacao dead_Q/#q versus assinatura binaria compacta.

Compara tres representacoes do estado do odometro:

1. dead_count: popcount(mask8), igual a C27.
2. dead_ratio_bin256: floor(256 * dead_count / #q).
3. mask8: assinatura binaria compacta dos 8 spokes mortos.

O objetivo e medir se alguma representacao reduz a diferenca entre N=10M e
N=50M sem apagar informacao demais.
"""

from __future__ import annotations

import json
import random
import sys
from collections import Counter, defaultdict
from math import sqrt
from typing import Callable

import c26_alpha_fixo_10m_50m as c26


LIMITS = [10_000_000, 50_000_000]
ALPHAS = [0.07, 0.28, 0.50]
RATIO_BINS = 256
RATIO_SENSITIVITY_BINS = [32, 64, 128, 256]
SHUFFLE_SEEDS = list(range(1, 21))
JITTER_SEEDS = list(range(101, 121))
CONTROL_PRIME_SAMPLE = 60_000
CONTROL_GAP_SAMPLE = 40_000

Record = tuple[int, int, int]
FeatureFn = Callable[[Record], tuple[int, ...]]


def entropy_from_counts(counts: Counter[int]) -> float:
    return c26.entropy_from_counts(counts)


def conditional_entropy(grouped: dict[tuple[int, ...], Counter[int]], total: int) -> float:
    return c26.conditional_entropy(grouped, total)


def mutual_information_from_records(
    records: list[Record],
    target_counts: Counter[int],
    feature_fn: FeatureFn,
) -> float:
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for record in records:
        grouped[feature_fn(record)][record[2]] += 1
    return entropy_from_counts(target_counts) - conditional_entropy(grouped, len(records))


def mutual_information_from_features(features: list[tuple[int, ...]], targets: list[int]) -> float:
    return c26.mutual_information_from_features(features, targets)


def summarize(values: list[float]) -> dict[str, float]:
    return c26.summarize(values)


def ratio_bin(dead_count: int, q_count: int, bins: int = RATIO_BINS) -> int:
    return int((dead_count * bins) // q_count)


def sample_records(records: list[Record], max_size: int) -> list[Record]:
    return c26.sample_records(records, max_size)


def shuffle_control(features: list[tuple[int, ...]], targets: list[int]) -> dict[str, object]:
    observed = mutual_information_from_features(features, targets)
    shuffled_values = []
    for seed in SHUFFLE_SEEDS:
        shuffled = list(targets)
        random.Random(seed).shuffle(shuffled)
        shuffled_values.append(mutual_information_from_features(features, shuffled))
    stats = summarize(shuffled_values)
    return {
        "seeds": len(SHUFFLE_SEEDS),
        "observed_sample_mi_bits": observed,
        "shuffled_mean_bits": stats["mean"],
        "shuffled_std_bits": stats["std"],
        "shuffled_min_bits": stats["min"],
        "shuffled_max_bits": stats["max"],
        "status": "PASSOU" if observed > stats["mean"] + 3.0 * stats["std"] else "INCONCLUSIVO",
    }


def jitter_features(features: list[tuple[int, ...]], seed: int) -> list[tuple[int, ...]]:
    rng = random.Random(seed)
    jittered = []
    for feature in features:
        jittered.append(tuple(max(0, round(value + rng.gauss(0.0, 0.1))) for value in feature))
    return jittered


def jitter_control(features: list[tuple[int, ...]], targets: list[int]) -> dict[str, object]:
    observed = mutual_information_from_features(features, targets)
    values = [
        mutual_information_from_features(jitter_features(features, seed), targets)
        for seed in JITTER_SEEDS
    ]
    stats = summarize(values)
    ratio = stats["mean"] / observed if observed else 1.0
    return {
        "seeds": len(JITTER_SEEDS),
        "observed_sample_mi_bits": observed,
        "jitter_mean_bits": stats["mean"],
        "jitter_std_bits": stats["std"],
        "jitter_min_bits": stats["min"],
        "jitter_max_bits": stats["max"],
        "jitter_over_observed": ratio,
        "status": "PASSOU" if ratio >= 0.5 else "COLAPSO",
    }


def ratio_bin_sensitivity(
    sample: list[Record],
    targets: list[int],
    dead: list[int],
    q_count: int,
    include_spoke: bool,
) -> dict[str, object]:
    values = {}
    for bins in RATIO_SENSITIVITY_BINS:
        if include_spoke:
            features = [(record[1], ratio_bin(dead[record[0]], q_count, bins)) for record in sample]
        else:
            features = [(ratio_bin(dead[record[0]], q_count, bins),) for record in sample]
        values[str(bins)] = mutual_information_from_features(features, targets)
    finest = values[str(RATIO_SENSITIVITY_BINS[-1])]
    coarsest = values[str(RATIO_SENSITIVITY_BINS[0])]
    return {
        "ratio_bins": RATIO_SENSITIVITY_BINS,
        "mi_by_ratio_bins_bits": values,
        "coarsest_over_finest": coarsest / finest if finest else None,
        "status": "INFORMATIVO",
    }


def build_feature_functions(
    masks: list[int],
    q_count: int,
    include_spoke: bool,
) -> dict[str, FeatureFn]:
    dead = [mask.bit_count() for mask in masks]

    def wrap(record: Record, value: int) -> tuple[int, ...]:
        return (record[1], value) if include_spoke else (value,)

    return {
        "dead_count": lambda record: wrap(record, dead[record[0]]),
        "dead_ratio_bin256": lambda record: wrap(record, ratio_bin(dead[record[0]], q_count)),
        "mask8": lambda record: wrap(record, masks[record[0]]),
    }


def evaluate_controls(
    representation: str,
    masks: list[int],
    q_count: int,
    prime_sample: list[Record],
    gap_sample: list[Record],
) -> dict[str, object]:
    controls = {}
    for target_name, sample, include_spoke in (
        ("prime", prime_sample, False),
        ("gap", gap_sample, True),
    ):
        targets = [record[2] for record in sample]
        feature_fn = build_feature_functions(masks, q_count, include_spoke)[representation]
        features = [feature_fn(record) for record in sample]
        item = {
            "shuffle": shuffle_control(features, targets),
            "jitter": jitter_control(features, targets),
        }
        if representation == "dead_ratio_bin256":
            dead = [mask.bit_count() for mask in masks]
            item["ratio_bin_sensitivity"] = ratio_bin_sensitivity(
                sample,
                targets,
                dead,
                q_count,
                include_spoke,
            )
        controls[target_name] = item
    return controls


def evaluate_representations(
    masks: list[int],
    q_count: int,
    prime_records: list[Record],
    prime_target_counts: Counter[int],
    gap_records: list[Record],
    gap_target_counts: Counter[int],
    prime_sample: list[Record],
    gap_sample: list[Record],
) -> dict[str, object]:
    prime_features = build_feature_functions(masks, q_count, include_spoke=False)
    gap_features = build_feature_functions(masks, q_count, include_spoke=True)
    results = {}
    for representation in ("dead_count", "dead_ratio_bin256", "mask8"):
        i_prime = mutual_information_from_records(
            prime_records,
            prime_target_counts,
            prime_features[representation],
        )
        i_gap = mutual_information_from_records(
            gap_records,
            gap_target_counts,
            gap_features[representation],
        )
        results[representation] = {
            "prime_mi_bits": i_prime,
            "gap_mi_bits": i_gap,
            "prime_relative_reduction_pct": i_prime / entropy_from_counts(prime_target_counts) * 100.0,
            "gap_relative_reduction_pct": i_gap / entropy_from_counts(gap_target_counts) * 100.0,
            "controls": evaluate_controls(
                representation,
                masks,
                q_count,
                prime_sample,
                gap_sample,
            ),
        }
    return results


def run_limit(limit: int) -> dict[str, object]:
    print(f"[C28] preparando N={limit}", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(limit, alpha) for alpha in ALPHAS]
    primes, is_prime = c26.sieve_primes(limit)
    prime_records, prime_target_counts = c26.build_prime_records(is_prime, limit)
    gap_records, gap_target_counts = c26.build_gap_records(primes, limit)
    prime_sample = sample_records(prime_records, CONTROL_PRIME_SAMPLE)
    gap_sample = sample_records(gap_records, CONTROL_GAP_SAMPLE)

    masks = [0] * (limit // c26.WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C28] N={limit} alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        q_count = len(c26.active_qs(primes, q_cut))
        results.append(
            {
                "limit": limit,
                "alpha": alpha,
                "q_cut": q_cut,
                "q_count": q_count,
                "actual_alpha_pct": q_cut / sqrt(limit) * 100.0,
                "representations": evaluate_representations(
                    masks,
                    q_count,
                    prime_records,
                    prime_target_counts,
                    gap_records,
                    gap_target_counts,
                    prime_sample,
                    gap_sample,
                ),
            }
        )

    return {
        "limit": limit,
        "wheel": c26.WHEEL,
        "prime_count": len(primes),
        "pi_reference": c26.PI_REFERENCES[limit],
        "sqrt_limit": sqrt(limit),
        "primality_sample_size": len(prime_records),
        "gap_sample_size": len(gap_records),
        "control_prime_sample_size": len(prime_sample),
        "control_gap_sample_size": len(gap_sample),
        "results": results,
    }


def scale_comparisons(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    by_limit = {item["limit"]: item for item in limit_results}
    low = {item["alpha"]: item for item in by_limit[10_000_000]["results"]}
    high = {item["alpha"]: item for item in by_limit[50_000_000]["results"]}
    rows = []
    for alpha in ALPHAS:
        for representation in ("dead_count", "dead_ratio_bin256", "mask8"):
            a = low[alpha]["representations"][representation]
            b = high[alpha]["representations"][representation]
            rows.append(
                {
                    "alpha": alpha,
                    "representation": representation,
                    "prime_mi_10m": a["prime_mi_bits"],
                    "prime_mi_50m": b["prime_mi_bits"],
                    "prime_abs_delta": b["prime_mi_bits"] - a["prime_mi_bits"],
                    "prime_relative_delta_pct": (b["prime_mi_bits"] - a["prime_mi_bits"])
                    / a["prime_mi_bits"]
                    * 100.0,
                    "gap_mi_10m": a["gap_mi_bits"],
                    "gap_mi_50m": b["gap_mi_bits"],
                    "gap_abs_delta": b["gap_mi_bits"] - a["gap_mi_bits"],
                    "gap_relative_delta_pct": (b["gap_mi_bits"] - a["gap_mi_bits"])
                    / a["gap_mi_bits"]
                    * 100.0,
                }
            )
    return rows


def aggregate_comparisons(comparisons: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for representation in ("dead_count", "dead_ratio_bin256", "mask8"):
        items = [item for item in comparisons if item["representation"] == representation]
        rows.append(
            {
                "representation": representation,
                "mean_abs_prime_delta": sum(abs(item["prime_abs_delta"]) for item in items) / len(items),
                "mean_abs_gap_delta": sum(abs(item["gap_abs_delta"]) for item in items) / len(items),
                "mean_abs_prime_relative_delta_pct": sum(
                    abs(item["prime_relative_delta_pct"]) for item in items
                )
                / len(items),
                "mean_abs_gap_relative_delta_pct": sum(
                    abs(item["gap_relative_delta_pct"]) for item in items
                )
                / len(items),
            }
        )
    return rows


def retention_summary(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for representation in ("dead_ratio_bin256", "mask8"):
        prime_ratios = []
        gap_ratios = []
        for limit_result in limit_results:
            for result in limit_result["results"]:
                baseline = result["representations"]["dead_count"]
                current = result["representations"][representation]
                prime_ratios.append(current["prime_mi_bits"] / baseline["prime_mi_bits"])
                gap_ratios.append(current["gap_mi_bits"] / baseline["gap_mi_bits"])
        rows.append(
            {
                "representation": representation,
                "mean_prime_retention_vs_dead_count": sum(prime_ratios) / len(prime_ratios),
                "min_prime_retention_vs_dead_count": min(prime_ratios),
                "mean_gap_retention_vs_dead_count": sum(gap_ratios) / len(gap_ratios),
                "min_gap_retention_vs_dead_count": min(gap_ratios),
            }
        )
    return rows


def main() -> None:
    limit_results = [run_limit(limit) for limit in LIMITS]
    comparisons = scale_comparisons(limit_results)
    aggregate = aggregate_comparisons(comparisons)
    retention = retention_summary(limit_results)
    checks = {
        "pi_references_ok": all(
            result["prime_count"] == result["pi_reference"] for result in limit_results
        ),
        "all_mi_nonnegative": all(
            rep["prime_mi_bits"] >= -1e-12 and rep["gap_mi_bits"] >= -1e-12
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
        ),
        "shuffle_controls_pass": all(
            target_controls["shuffle"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
            for target_controls in rep["controls"].values()
        ),
        "jitter_controls_pass": all(
            target_controls["jitter"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
            for target_controls in rep["controls"].values()
        ),
    }
    print(
        json.dumps(
            {
                "status": "C28_NORMALIZACAO_ASSINATURA_OK" if all(checks.values()) else "FALHA_C28",
                "limits": LIMITS,
                "alphas": ALPHAS,
                "wheel": c26.WHEEL,
                "representations": {
                    "dead_count": "popcount(mask8), baseline C27",
                    "dead_ratio_bin256": "floor(256 * dead_count / #q)",
                    "mask8": "8-bit mask of dead spokes at odometer t",
                },
                "control_policy": {
                    "shuffle_seeds": len(SHUFFLE_SEEDS),
                    "jitter_seeds": len(JITTER_SEEDS),
                    "jitter_sigma": 0.1,
                    "prime_sample": CONTROL_PRIME_SAMPLE,
                    "gap_sample": CONTROL_GAP_SAMPLE,
                    "ratio_sensitivity_bins": RATIO_SENSITIVITY_BINS,
                },
                "limit_results": limit_results,
                "scale_comparisons": comparisons,
                "aggregate_scale_comparisons": aggregate,
                "retention_summary": retention,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
