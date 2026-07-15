#!/usr/bin/env python3
"""C30: custo-beneficio por numero de estados distintos.

Compara representacoes de assinatura para gaps:

    spoke + dead_count
    spoke + half_mask2
    spoke + pair_mask4
    spoke + mask8

O objetivo e medir quanta informacao cada representacao entrega por estado
distinto observado e por estado adicional em relacao ao baseline dead_count.
"""

from __future__ import annotations

import json
import random
import sys
from collections import Counter, defaultdict
from math import sqrt
from typing import Callable

import c26_alpha_fixo_10m_50m as c26


LIMITS = [10_000_000, 50_000_000, 100_000_000]
PI_REFERENCES = {
    10_000_000: 664_579,
    50_000_000: 3_001_134,
    100_000_000: 5_761_455,
}
ALPHAS = [0.03, 0.07, 0.14, 0.28, 0.50, 0.70]
SHUFFLE_SEEDS = list(range(1, 21))
JITTER_SEEDS = list(range(101, 121))
CONTROL_GAP_SAMPLE = 40_000

Record = tuple[int, int, int]
FeatureFn = Callable[[Record], tuple[int, ...]]


def entropy_from_counts(counts: Counter[int]) -> float:
    return c26.entropy_from_counts(counts)


def conditional_entropy(grouped: dict[tuple[int, ...], Counter[int]], total: int) -> float:
    return c26.conditional_entropy(grouped, total)


def mutual_information_and_states(
    records: list[Record],
    target_counts: Counter[int],
    feature_fn: FeatureFn,
) -> tuple[float, int]:
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for record in records:
        grouped[feature_fn(record)][record[2]] += 1
    mi = entropy_from_counts(target_counts) - conditional_entropy(grouped, len(records))
    return mi, len(grouped)


def mutual_information_from_features(features: list[tuple[int, ...]], targets: list[int]) -> float:
    return c26.mutual_information_from_features(features, targets)


def sample_records(records: list[Record], max_size: int) -> list[Record]:
    return c26.sample_records(records, max_size)


def summarize(values: list[float]) -> dict[str, float]:
    return c26.summarize(values)


def half_mask2(mask: int) -> int:
    low = 1 if (mask & 0x0F) else 0
    high = 2 if (mask & 0xF0) else 0
    return low | high


def pair_mask4(mask: int) -> int:
    value = 0
    for pair_index in range(4):
        pair_bits = (mask >> (2 * pair_index)) & 0b11
        if pair_bits:
            value |= 1 << pair_index
    return value


def build_feature(masks: list[int], representation: str) -> FeatureFn:
    if representation == "dead_count":
        return lambda record: (record[1], masks[record[0]].bit_count())
    if representation == "half_mask2":
        return lambda record: (record[1], half_mask2(masks[record[0]]))
    if representation == "pair_mask4":
        return lambda record: (record[1], pair_mask4(masks[record[0]]))
    if representation == "mask8":
        return lambda record: (record[1], masks[record[0]])
    raise ValueError(f"representacao desconhecida: {representation}")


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
    return [
        tuple(max(0, round(value + rng.gauss(0.0, 0.1))) for value in feature)
        for feature in features
    ]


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


def evaluate_controls(masks: list[int], gap_sample: list[Record], representation: str) -> dict[str, object]:
    targets = [record[2] for record in gap_sample]
    feature_fn = build_feature(masks, representation)
    features = [feature_fn(record) for record in gap_sample]
    return {
        "shuffle": shuffle_control(features, targets),
        "jitter": jitter_control(features, targets),
    }


def evaluate_representations(
    masks: list[int],
    gap_records: list[Record],
    gap_target_counts: Counter[int],
    gap_sample: list[Record],
) -> dict[str, object]:
    results = {}
    for representation in ("dead_count", "half_mask2", "pair_mask4", "mask8"):
        feature_fn = build_feature(masks, representation)
        mi, states = mutual_information_and_states(gap_records, gap_target_counts, feature_fn)
        results[representation] = {
            "gap_mi_bits": mi,
            "distinct_states": states,
            "bits_per_state": mi / states,
            "controls": evaluate_controls(masks, gap_sample, representation),
        }

    baseline = results["dead_count"]
    full = results["mask8"]
    for representation, result in results.items():
        extra_states = result["distinct_states"] - baseline["distinct_states"]
        extra_mi = result["gap_mi_bits"] - baseline["gap_mi_bits"]
        result["mi_gain_vs_dead_count"] = extra_mi
        result["extra_states_vs_dead_count"] = extra_states
        result["gain_per_extra_state_vs_dead_count"] = (
            extra_mi / extra_states if extra_states else None
        )
        result["retention_vs_mask8"] = result["gap_mi_bits"] / full["gap_mi_bits"]
        result["state_ratio_vs_mask8"] = result["distinct_states"] / full["distinct_states"]
    return results


def pareto_frontier(results: dict[str, object]) -> list[str]:
    names = list(results.keys())
    frontier = []
    for name in names:
        item = results[name]
        dominated = False
        for other_name in names:
            if other_name == name:
                continue
            other = results[other_name]
            if (
                other["gap_mi_bits"] >= item["gap_mi_bits"]
                and other["distinct_states"] <= item["distinct_states"]
                and (
                    other["gap_mi_bits"] > item["gap_mi_bits"]
                    or other["distinct_states"] < item["distinct_states"]
                )
            ):
                dominated = True
                break
        if not dominated:
            frontier.append(name)
    return frontier


def run_limit(limit: int) -> dict[str, object]:
    print(f"[C30] preparando N={limit}", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(limit, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(limit)
    gap_records, gap_target_counts = c26.build_gap_records(primes, limit)
    gap_sample = sample_records(gap_records, CONTROL_GAP_SAMPLE)

    masks = [0] * (limit // c26.WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C30] N={limit} alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        q_count = len(c26.active_qs(primes, q_cut))
        representations = evaluate_representations(
            masks,
            gap_records,
            gap_target_counts,
            gap_sample,
        )
        results.append(
            {
                "limit": limit,
                "alpha": alpha,
                "q_cut": q_cut,
                "q_count": q_count,
                "representations": representations,
                "pareto_frontier": pareto_frontier(representations),
            }
        )

    return {
        "limit": limit,
        "wheel": c26.WHEEL,
        "prime_count": len(primes),
        "pi_reference": PI_REFERENCES[limit],
        "gap_sample_size": len(gap_records),
        "control_gap_sample_size": len(gap_sample),
        "results": results,
    }


def aggregate(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for representation in ("dead_count", "half_mask2", "pair_mask4", "mask8"):
        items = [
            item["representations"][representation]
            for limit_result in limit_results
            for item in limit_result["results"]
        ]
        gains = [
            item["gain_per_extra_state_vs_dead_count"]
            for item in items
            if item["gain_per_extra_state_vs_dead_count"] is not None
        ]
        rows.append(
            {
                "representation": representation,
                "mean_mi_bits": sum(item["gap_mi_bits"] for item in items) / len(items),
                "mean_distinct_states": sum(item["distinct_states"] for item in items) / len(items),
                "mean_bits_per_state": sum(item["bits_per_state"] for item in items) / len(items),
                "mean_retention_vs_mask8": sum(item["retention_vs_mask8"] for item in items) / len(items),
                "min_retention_vs_mask8": min(item["retention_vs_mask8"] for item in items),
                "mean_gain_per_extra_state_vs_dead_count": (
                    sum(gains) / len(gains) if gains else None
                ),
            }
        )
    return rows


def main() -> None:
    limit_results = [run_limit(limit) for limit in LIMITS]
    aggregate_rows = aggregate(limit_results)
    checks = {
        "pi_references_ok": all(
            result["prime_count"] == result["pi_reference"] for result in limit_results
        ),
        "all_gap_mi_nonnegative": all(
            rep["gap_mi_bits"] >= -1e-12
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
        ),
        "shuffle_controls_pass": all(
            rep["controls"]["shuffle"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
        ),
        "jitter_controls_pass": all(
            rep["controls"]["jitter"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
            for rep in item["representations"].values()
        ),
    }
    print(
        json.dumps(
            {
                "status": "C30_CUSTO_BENEFICIO_ESTADOS_OK" if all(checks.values()) else "FALHA_C30",
                "limits": LIMITS,
                "alphas": ALPHAS,
                "wheel": c26.WHEEL,
                "representations": {
                    "dead_count": "spoke + popcount(mask8)",
                    "half_mask2": "spoke + two half-wheel occupancy bits",
                    "pair_mask4": "spoke + four adjacent-pair occupancy bits",
                    "mask8": "spoke + full 8-bit dead-spoke mask",
                },
                "control_policy": {
                    "shuffle_seeds": len(SHUFFLE_SEEDS),
                    "jitter_seeds": len(JITTER_SEEDS),
                    "jitter_sigma": 0.1,
                    "gap_sample": CONTROL_GAP_SAMPLE,
                },
                "limit_results": limit_results,
                "aggregate": aggregate_rows,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
