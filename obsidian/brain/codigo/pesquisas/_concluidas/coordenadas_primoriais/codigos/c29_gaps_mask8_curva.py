#!/usr/bin/env python3
"""C29: curva de gaps com mask8.

Foco da frente apos C28:

    I_gap(alpha; spoke, dead_count)
    I_gap(alpha; spoke, mask8)

Tambem mede variantes sem spoke para Red Team:

    I_gap(alpha; dead_count)
    I_gap(alpha; mask8)

O objetivo e verificar se o ganho de mask8 para gaps persiste em curva completa
e em uma terceira escala.
"""

from __future__ import annotations

import json
import random
import sys
from collections import Counter, defaultdict
from math import exp, log1p, sqrt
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
CONTROL_GAP_SAMPLE = 50_000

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


def build_features(masks: list[int], include_spoke: bool, use_mask: bool) -> FeatureFn:
    if use_mask:
        if include_spoke:
            return lambda record: (record[1], masks[record[0]])
        return lambda record: (masks[record[0]],)

    if include_spoke:
        return lambda record: (record[1], masks[record[0]].bit_count())
    return lambda record: (masks[record[0]].bit_count(),)


def evaluate_controls(
    masks: list[int],
    gap_sample: list[Record],
    include_spoke: bool,
    use_mask: bool,
) -> dict[str, object]:
    targets = [record[2] for record in gap_sample]
    feature_fn = build_features(masks, include_spoke=include_spoke, use_mask=use_mask)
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
    specs = {
        "dead_count": {"include_spoke": False, "use_mask": False},
        "mask8": {"include_spoke": False, "use_mask": True},
        "spoke_dead_count": {"include_spoke": True, "use_mask": False},
        "spoke_mask8": {"include_spoke": True, "use_mask": True},
    }
    h_gap = entropy_from_counts(gap_target_counts)
    results = {}
    for name, spec in specs.items():
        feature_fn = build_features(masks, **spec)
        mi = mutual_information_from_records(gap_records, gap_target_counts, feature_fn)
        results[name] = {
            "gap_mi_bits": mi,
            "gap_relative_reduction_pct": mi / h_gap * 100.0,
            "distinct_feature_values_sample": len({feature_fn(record) for record in gap_sample}),
            "controls": evaluate_controls(masks, gap_sample, **spec),
        }
    return results


def run_limit(limit: int) -> dict[str, object]:
    print(f"[C29] preparando N={limit}", file=sys.stderr, flush=True)
    q_cuts = [c26.q_cut_for_alpha(limit, alpha) for alpha in ALPHAS]
    primes, _is_prime = c26.sieve_primes(limit)
    gap_records, gap_target_counts = c26.build_gap_records(primes, limit)
    gap_sample = sample_records(gap_records, CONTROL_GAP_SAMPLE)

    masks = [0] * (limit // c26.WHEEL + 1)
    q_index = 0
    active = [q for q in primes if q > 5 and q <= max(q_cuts)]
    results = []
    for alpha, q_cut in sorted(zip(ALPHAS, q_cuts), key=lambda item: item[1]):
        print(f"[C29] N={limit} alpha={alpha} Q={q_cut}", file=sys.stderr, flush=True)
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
                    gap_records,
                    gap_target_counts,
                    gap_sample,
                ),
            }
        )

    return {
        "limit": limit,
        "wheel": c26.WHEEL,
        "prime_count": len(primes),
        "pi_reference": PI_REFERENCES[limit],
        "sqrt_limit": sqrt(limit),
        "gap_sample_size": len(gap_records),
        "control_gap_sample_size": len(gap_sample),
        "results": results,
    }


def scale_comparisons(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    by_limit = {item["limit"]: item for item in limit_results}
    base_limit = 10_000_000
    base = {item["alpha"]: item for item in by_limit[base_limit]["results"]}
    for limit in (50_000_000, 100_000_000):
        current = {item["alpha"]: item for item in by_limit[limit]["results"]}
        for alpha in ALPHAS:
            for representation in ("spoke_dead_count", "spoke_mask8", "dead_count", "mask8"):
                a = base[alpha]["representations"][representation]["gap_mi_bits"]
                b = current[alpha]["representations"][representation]["gap_mi_bits"]
                rows.append(
                    {
                        "base_limit": base_limit,
                        "compare_limit": limit,
                        "alpha": alpha,
                        "representation": representation,
                        "gap_mi_base": a,
                        "gap_mi_compare": b,
                        "gap_abs_delta": b - a,
                        "gap_relative_delta_pct": (b - a) / a * 100.0,
                    }
                )
    return rows


def aggregate_scale_stability(comparisons: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for limit in (50_000_000, 100_000_000):
        for representation in ("spoke_dead_count", "spoke_mask8", "dead_count", "mask8"):
            items = [
                item
                for item in comparisons
                if item["compare_limit"] == limit and item["representation"] == representation
            ]
            rows.append(
                {
                    "base_limit": 10_000_000,
                    "compare_limit": limit,
                    "representation": representation,
                    "mean_abs_delta_bits": sum(abs(item["gap_abs_delta"]) for item in items) / len(items),
                    "mean_abs_relative_delta_pct": sum(
                        abs(item["gap_relative_delta_pct"]) for item in items
                    )
                    / len(items),
                }
            )
    return rows


def retention_summary(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for numerator, denominator in (
        ("spoke_mask8", "spoke_dead_count"),
        ("mask8", "dead_count"),
        ("spoke_dead_count", "dead_count"),
        ("spoke_mask8", "mask8"),
    ):
        ratios = []
        for limit_result in limit_results:
            for result in limit_result["results"]:
                a = result["representations"][numerator]["gap_mi_bits"]
                b = result["representations"][denominator]["gap_mi_bits"]
                ratios.append(a / b)
        rows.append(
            {
                "numerator": numerator,
                "denominator": denominator,
                "mean_ratio": sum(ratios) / len(ratios),
                "min_ratio": min(ratios),
                "max_ratio": max(ratios),
            }
        )
    return rows


def mean(values: list[float]) -> float:
    return sum(values) / len(values)


def ols_fit(xs: list[float], ys: list[float], name: str, transform: Callable[[float], float]) -> dict[str, object]:
    zs = [transform(x) for x in xs]
    z_bar = mean(zs)
    y_bar = mean(ys)
    den = sum((z - z_bar) ** 2 for z in zs)
    slope = sum((z - z_bar) * (y - y_bar) for z, y in zip(zs, ys)) / den if den else 0.0
    intercept = y_bar - slope * z_bar
    predicted = [intercept + slope * z for z in zs]
    residuals = [y - yhat for y, yhat in zip(ys, predicted)]
    sse = sum(err * err for err in residuals)
    sst = sum((y - y_bar) ** 2 for y in ys)
    return {
        "model": name,
        "intercept": intercept,
        "slope": slope,
        "rmse": sqrt(sse / len(ys)),
        "max_abs_error": max(abs(err) for err in residuals),
        "r2": 1.0 - (sse / sst) if sst else 1.0,
    }


def saturation_fit(xs: list[float], ys: list[float]) -> dict[str, object]:
    best = None
    for i in range(1, 161):
        k = i / 10.0
        fit = ols_fit(xs, ys, f"a + b*(1-exp(-{k:.1f}*alpha))", lambda x, k=k: 1.0 - exp(-k * x))
        fit["k"] = k
        if best is None or fit["rmse"] < best["rmse"]:
            best = fit
    assert best is not None
    return best


def curve_fits(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for limit_result in limit_results:
        xs = [item["alpha"] for item in limit_result["results"]]
        for representation in ("spoke_dead_count", "spoke_mask8", "dead_count", "mask8"):
            ys = [item["representations"][representation]["gap_mi_bits"] for item in limit_result["results"]]
            fits = [
                ols_fit(xs, ys, "a + b*alpha", lambda x: x),
                ols_fit(xs, ys, "a + b*log1p(alpha)", log1p),
                ols_fit(xs, ys, "a + b*sqrt(alpha)", sqrt),
                saturation_fit(xs, ys),
            ]
            rows.append(
                {
                    "limit": limit_result["limit"],
                    "representation": representation,
                    "best_by_rmse": min(fits, key=lambda item: item["rmse"]),
                    "fits": fits,
                }
            )
    return rows


def main() -> None:
    limit_results = [run_limit(limit) for limit in LIMITS]
    comparisons = scale_comparisons(limit_results)
    aggregate = aggregate_scale_stability(comparisons)
    retention = retention_summary(limit_results)
    fits = curve_fits(limit_results)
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
        "spoke_mask8_ge_spoke_dead_count": all(
            item["representations"]["spoke_mask8"]["gap_mi_bits"]
            >= item["representations"]["spoke_dead_count"]["gap_mi_bits"] - 1e-12
            for result in limit_results
            for item in result["results"]
        ),
    }
    print(
        json.dumps(
            {
                "status": "C29_GAPS_MASK8_CURVA_OK" if all(checks.values()) else "FALHA_C29",
                "limits": LIMITS,
                "alphas": ALPHAS,
                "wheel": c26.WHEEL,
                "representations": {
                    "dead_count": "gap target conditioned on popcount(mask8)",
                    "mask8": "gap target conditioned on 8-bit mask",
                    "spoke_dead_count": "gap target conditioned on spoke and popcount(mask8)",
                    "spoke_mask8": "gap target conditioned on spoke and 8-bit mask",
                },
                "control_policy": {
                    "shuffle_seeds": len(SHUFFLE_SEEDS),
                    "jitter_seeds": len(JITTER_SEEDS),
                    "jitter_sigma": 0.1,
                    "gap_sample": CONTROL_GAP_SAMPLE,
                },
                "limit_results": limit_results,
                "scale_comparisons": comparisons,
                "aggregate_scale_stability": aggregate,
                "retention_summary": retention,
                "curve_fits": fits,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
