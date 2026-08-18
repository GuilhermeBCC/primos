#!/usr/bin/env python3
"""C31: estabilidade por janelas locais.

Divide N=100M em 10 janelas de 10M e compara, para gaps:

    spoke + dead_count
    spoke + pair_mask4
    spoke + mask8

O objetivo e testar se as assinaturas mais informativas vencem localmente, nao
apenas no agregado global.
"""

from __future__ import annotations

import json
import random
import sys
from collections import Counter, defaultdict
from math import sqrt
from typing import Callable

import c26_alpha_fixo_10m_50m as c26


LIMIT = 100_000_000
PI_REFERENCE = 5_761_455
WINDOW_SIZE = 10_000_000
ALPHAS = [0.07, 0.28, 0.50]
REPRESENTATIONS = ["dead_count", "pair_mask4", "mask8"]
SHUFFLE_SEEDS = list(range(1, 21))
JITTER_SEEDS = list(range(101, 121))
CONTROL_WINDOW_SAMPLE = 5_000

Record = tuple[int, int, int]
FeatureFn = Callable[[Record], tuple[int, ...]]


def entropy_from_counts(counts: Counter[int]) -> float:
    return c26.entropy_from_counts(counts)


def conditional_entropy(grouped: dict[tuple[int, ...], Counter[int]], total: int) -> float:
    return c26.conditional_entropy(grouped, total)


def mutual_information_from_records(records: list[Record], feature_fn: FeatureFn) -> tuple[float, int]:
    target_counts: Counter[int] = Counter()
    grouped: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for record in records:
        feature = feature_fn(record)
        target = record[2]
        target_counts[target] += 1
        grouped[feature][target] += 1
    mi = entropy_from_counts(target_counts) - conditional_entropy(grouped, len(records))
    return mi, len(grouped)


def mutual_information_from_features(features: list[tuple[int, ...]], targets: list[int]) -> float:
    return c26.mutual_information_from_features(features, targets)


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def pair_mask4(mask: int) -> int:
    value = 0
    for pair_index in range(4):
        if (mask >> (2 * pair_index)) & 0b11:
            value |= 1 << pair_index
    return value


def build_feature(masks: list[int], representation: str) -> FeatureFn:
    if representation == "dead_count":
        return lambda record: (record[1], masks[record[0]].bit_count())
    if representation == "pair_mask4":
        return lambda record: (record[1], pair_mask4(masks[record[0]]))
    if representation == "mask8":
        return lambda record: (record[1], masks[record[0]])
    raise ValueError(f"representacao desconhecida: {representation}")


def sample_window(records: list[Record], max_size: int) -> list[Record]:
    if len(records) <= max_size:
        return list(records)
    n = len(records)
    return [records[(i * n) // max_size] for i in range(max_size)]


def shuffle_control(features: list[tuple[int, ...]], targets: list[int]) -> dict[str, object]:
    observed = mutual_information_from_features(features, targets)
    shuffled_values = []
    for seed in SHUFFLE_SEEDS:
        shuffled = list(targets)
        random.Random(seed).shuffle(shuffled)
        shuffled_values.append(mutual_information_from_features(features, shuffled))
    stats = summarize(shuffled_values)
    return {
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
        "observed_sample_mi_bits": observed,
        "jitter_mean_bits": stats["mean"],
        "jitter_std_bits": stats["std"],
        "jitter_min_bits": stats["min"],
        "jitter_max_bits": stats["max"],
        "jitter_over_observed": ratio,
        "status": "PASSOU" if ratio >= 0.5 else "COLAPSO",
    }


def evaluate_controls(masks: list[int], records: list[Record], representation: str) -> dict[str, object]:
    sample = sample_window(records, CONTROL_WINDOW_SAMPLE)
    feature_fn = build_feature(masks, representation)
    features = [feature_fn(record) for record in sample]
    targets = [record[2] for record in sample]
    return {
        "sample_size": len(sample),
        "shuffle": shuffle_control(features, targets),
        "jitter": jitter_control(features, targets),
    }


def window_index(record: Record) -> int:
    n = record[0] * c26.WHEEL + record[1]
    idx = n // WINDOW_SIZE
    return min(idx, (LIMIT // WINDOW_SIZE) - 1)


def build_windows(records: list[Record]) -> list[list[Record]]:
    windows = [[] for _ in range(LIMIT // WINDOW_SIZE)]
    for record in records:
        windows[window_index(record)].append(record)
    return windows


def evaluate_alpha(masks: list[int], windows: list[list[Record]], alpha: float, q_cut: int, q_count: int) -> dict[str, object]:
    window_results = []
    for idx, records in enumerate(windows):
        reps = {}
        for representation in REPRESENTATIONS:
            feature_fn = build_feature(masks, representation)
            mi, states = mutual_information_from_records(records, feature_fn)
            reps[representation] = {
                "gap_mi_bits": mi,
                "distinct_states": states,
                "controls": evaluate_controls(masks, records, representation),
            }
        dead = reps["dead_count"]["gap_mi_bits"]
        for representation in ("pair_mask4", "mask8"):
            reps[representation]["delta_vs_dead_count"] = reps[representation]["gap_mi_bits"] - dead
            reps[representation]["ratio_vs_dead_count"] = reps[representation]["gap_mi_bits"] / dead
            reps[representation]["wins_vs_dead_count"] = reps[representation]["gap_mi_bits"] > dead
        window_results.append(
            {
                "window_index": idx,
                "start": idx * WINDOW_SIZE,
                "end": (idx + 1) * WINDOW_SIZE,
                "gap_records": len(records),
                "representations": reps,
            }
        )
    return {
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": q_count,
        "window_results": window_results,
    }


def aggregate(alpha_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for alpha_result in alpha_results:
        for representation in ("pair_mask4", "mask8"):
            deltas = [
                item["representations"][representation]["delta_vs_dead_count"]
                for item in alpha_result["window_results"]
            ]
            ratios = [
                item["representations"][representation]["ratio_vs_dead_count"]
                for item in alpha_result["window_results"]
            ]
            states = [
                item["representations"][representation]["distinct_states"]
                for item in alpha_result["window_results"]
            ]
            rows.append(
                {
                    "alpha": alpha_result["alpha"],
                    "representation": representation,
                    "wins": sum(delta > 0 for delta in deltas),
                    "windows": len(deltas),
                    "delta_stats": summarize(deltas),
                    "ratio_stats": summarize(ratios),
                    "distinct_state_stats": summarize(states),
                }
            )
    return rows


def main() -> None:
    print("[C31] preparando sieve e gaps N=100M", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(LIMIT, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(LIMIT)
    gap_records, _gap_target_counts = c26.build_gap_records(primes, LIMIT)
    windows = build_windows(gap_records)

    masks = [0] * (LIMIT // c26.WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    alpha_results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C31] alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
        while q_index < len(active) and active[q_index] <= q_cut:
            c26.mark_q(masks, active[q_index])
            q_index += 1
        alpha_results.append(
            evaluate_alpha(
                masks,
                windows,
                alpha,
                q_cut,
                len(c26.active_qs(primes, q_cut)),
            )
        )

    aggregate_rows = aggregate(alpha_results)
    checks = {
        "pi_100m_reference_ok": len(primes) == PI_REFERENCE,
        "all_shuffle_controls_pass": all(
            rep["controls"]["shuffle"]["status"] == "PASSOU"
            for alpha_result in alpha_results
            for window in alpha_result["window_results"]
            for rep in window["representations"].values()
        ),
        "all_jitter_controls_pass": all(
            rep["controls"]["jitter"]["status"] == "PASSOU"
            for alpha_result in alpha_results
            for window in alpha_result["window_results"]
            for rep in window["representations"].values()
        ),
        "mask8_wins_all_windows": all(
            row["wins"] == row["windows"]
            for row in aggregate_rows
            if row["representation"] == "mask8"
        ),
        "pair_mask4_wins_all_windows": all(
            row["wins"] == row["windows"]
            for row in aggregate_rows
            if row["representation"] == "pair_mask4"
        ),
    }
    print(
        json.dumps(
            {
                "status": "C31_ESTABILIDADE_JANELAS_OK" if all(checks.values()) else "FALHA_C31",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "window_size": WINDOW_SIZE,
                "window_count": len(windows),
                "alphas": ALPHAS,
                "representations": REPRESENTATIONS,
                "control_policy": {
                    "shuffle_seeds": len(SHUFFLE_SEEDS),
                    "jitter_seeds": len(JITTER_SEEDS),
                    "jitter_sigma": 0.1,
                    "window_control_sample": CONTROL_WINDOW_SAMPLE,
                },
                "alpha_results": alpha_results,
                "aggregate": aggregate_rows,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
