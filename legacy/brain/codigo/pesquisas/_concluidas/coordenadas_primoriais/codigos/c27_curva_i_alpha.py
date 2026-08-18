#!/usr/bin/env python3
"""C27: estima a curva I(alpha) em mais pontos.

Reusa os medidores validados em C26 e amplia a malha:

    alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70

O objetivo e descrever a forma experimental de I_prime(alpha) e I_gap(alpha)
em N=10M e N=50M, com controles estatisticos amostrais.
"""

from __future__ import annotations

import json
from math import exp, log1p, sqrt
from typing import Callable

import c26_alpha_fixo_10m_50m as c26


LIMITS = [10_000_000, 50_000_000]
ALPHAS = [0.03, 0.07, 0.14, 0.28, 0.50, 0.70]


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
        "predicted": predicted,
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


def fit_curve(results: list[dict[str, object]], key: str) -> dict[str, object]:
    xs = [item["alpha_target"] for item in results]
    ys = [item[key]["mutual_information_bits"] for item in results]
    fits = [
        ols_fit(xs, ys, "a + b*alpha", lambda x: x),
        ols_fit(xs, ys, "a + b*log1p(alpha)", log1p),
        ols_fit(xs, ys, "a + b*sqrt(alpha)", sqrt),
        saturation_fit(xs, ys),
    ]
    return {
        "target": key,
        "fits": fits,
        "best_by_rmse": min(fits, key=lambda item: item["rmse"]),
    }


def marginal_table(results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    ordered = sorted(results, key=lambda item: item["alpha_target"])
    for prev, curr in zip(ordered, ordered[1:]):
        da = curr["alpha_target"] - prev["alpha_target"]
        dq = curr["q_count"] - prev["q_count"]
        dpi = curr["prime_info"]["mutual_information_bits"] - prev["prime_info"]["mutual_information_bits"]
        dgi = curr["gap_info"]["mutual_information_bits"] - prev["gap_info"]["mutual_information_bits"]
        rows.append(
            {
                "from_alpha": prev["alpha_target"],
                "to_alpha": curr["alpha_target"],
                "delta_alpha": da,
                "extra_hyperplanes": dq,
                "prime_delta_bits": dpi,
                "gap_delta_bits": dgi,
                "prime_slope_bits_per_alpha": dpi / da,
                "gap_slope_bits_per_alpha": dgi / da,
                "prime_extra_bits_per_extra_hyperplane": dpi / dq if dq else None,
                "gap_extra_bits_per_extra_hyperplane": dgi / dq if dq else None,
            }
        )
    return rows


def scale_comparisons(limit_results: list[dict[str, object]]) -> list[dict[str, object]]:
    by_limit = {item["limit"]: item for item in limit_results}
    low = by_limit[10_000_000]
    high = by_limit[50_000_000]
    low_by_alpha = {item["alpha_target"]: item for item in low["results"]}
    high_by_alpha = {item["alpha_target"]: item for item in high["results"]}
    rows = []
    for alpha in ALPHAS:
        a = low_by_alpha[alpha]
        b = high_by_alpha[alpha]
        prime_10m = a["prime_info"]["mutual_information_bits"]
        prime_50m = b["prime_info"]["mutual_information_bits"]
        gap_10m = a["gap_info"]["mutual_information_bits"]
        gap_50m = b["gap_info"]["mutual_information_bits"]
        rows.append(
            {
                "alpha": alpha,
                "q_10m": a["q_cut"],
                "q_50m": b["q_cut"],
                "q_count_10m": a["q_count"],
                "q_count_50m": b["q_count"],
                "prime_info_10m": prime_10m,
                "prime_info_50m": prime_50m,
                "prime_delta_50m_minus_10m": prime_50m - prime_10m,
                "prime_relative_delta_pct": (prime_50m - prime_10m) / prime_10m * 100.0,
                "gap_info_10m": gap_10m,
                "gap_info_50m": gap_50m,
                "gap_delta_50m_minus_10m": gap_50m - gap_10m,
                "gap_relative_delta_pct": (gap_50m - gap_10m) / gap_10m * 100.0,
            }
        )
    return rows


def curve_diagnostics(limit_result: dict[str, object]) -> dict[str, object]:
    results = limit_result["results"]
    return {
        "limit": limit_result["limit"],
        "prime_curve_fit": fit_curve(results, "prime_info"),
        "gap_curve_fit": fit_curve(results, "gap_info"),
        "marginal": marginal_table(results),
    }


def main() -> None:
    c26.ALPHAS = ALPHAS
    limit_results = [c26.run_limit(limit) for limit in LIMITS]
    diagnostics = [curve_diagnostics(result) for result in limit_results]
    comparisons = scale_comparisons(limit_results)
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
        "shuffle_controls_pass": all(
            item["controls"]["prime_shuffle_control"]["status"] == "PASSOU"
            and item["controls"]["gap_shuffle_control"]["status"] == "PASSOU"
            for result in limit_results
            for item in result["results"]
        ),
        "prime_curve_monotone": all(
            curr["prime_info"]["mutual_information_bits"] >= prev["prime_info"]["mutual_information_bits"]
            for result in limit_results
            for prev, curr in zip(result["results"], result["results"][1:])
        ),
        "gap_curve_monotone": all(
            curr["gap_info"]["mutual_information_bits"] >= prev["gap_info"]["mutual_information_bits"]
            for result in limit_results
            for prev, curr in zip(result["results"], result["results"][1:])
        ),
    }
    print(
        json.dumps(
            {
                "status": "C27_CURVA_I_ALPHA_OK" if all(checks.values()) else "FALHA_C27",
                "limits": LIMITS,
                "wheel": c26.WHEEL,
                "alphas": ALPHAS,
                "method": {
                    "base_script": "c26_alpha_fixo_10m_50m.py",
                    "main_metrics": "full sample",
                    "controls": "shuffle control with 20 seeds plus dead_Q bin sensitivity",
                    "fit_note": "Ajustes sao descritivos para 6 pontos; nao sao prova assintotica.",
                },
                "limit_results": limit_results,
                "scale_comparisons": comparisons,
                "curve_diagnostics": diagnostics,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
