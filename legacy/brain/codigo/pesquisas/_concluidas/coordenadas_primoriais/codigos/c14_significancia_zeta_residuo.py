#!/usr/bin/env python3
"""C14: Significancia dos zeros no residuo controlado.

Compara as frequencias dos zeros da zeta contra frequencias aleatorias
pareadas nas mesmas janelas do C13.

Critério de leitura:
  - percentil empirico >= 95% em multiplas janelas seria sinal forte;
  - picos isolados ou abaixo do controle sao tratados como inconclusivos.
"""

from __future__ import annotations

import json
import random
from math import cos, isqrt, log, pi, sin, sqrt


LIMIT = 2_000_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
Q_CUTS = [223, 707]
WINDOWS = [(43, 187), (188, 815), (816, 3541), (3542, 15366), (15367, 66664)]
ZETA_ZEROS = [
    14.134725,
    21.022040,
    25.010858,
    30.424876,
    32.935062,
    37.586178,
    40.918719,
    43.327073,
    48.005151,
    49.773832,
]
CONTROL_COUNT = 96
RANDOM_SEED = 20260510
MAX_WINDOW_SAMPLES = 8192


def sieve_primes(limit: int) -> tuple[list[int], bytearray]:
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i in range(limit + 1) if sieve[i]], sieve


def prime_counts_by_giro(is_prime: bytearray, full_giro_max: int) -> list[int]:
    counts = [0] * (full_giro_max + 1)
    for g in range(1, full_giro_max + 1):
        counts[g] = sum(1 for r in SPOKES if is_prime[W * g + r])
    return counts


def build_dead_counts(primes: list[int], q_cut: int, max_giro: int) -> list[int]:
    masks = [0] * (max_giro + 1)
    for q in primes:
        if q <= 5:
            continue
        if q > q_cut:
            break
        inv_w = pow(W, -1, q)
        for idx, r in enumerate(SPOKES):
            h = (-r * inv_w) % q
            g_min = max(1, (q * q - r + W - 1) // W)
            g = h
            if g < g_min:
                g += ((g_min - g + q - 1) // q) * q
            while g <= max_giro:
                masks[g] |= 1 << idx
                g += q
    return [m.bit_count() for m in masks]


def centered(values: list[float]) -> list[float]:
    mean = sum(values) / len(values)
    return [v - mean for v in values]


def std(values: list[float]) -> float:
    mean = sum(values) / len(values)
    return sqrt(sum((v - mean) ** 2 for v in values) / len(values))


def dft_log_power_precomputed(seq: list[float], logs: list[float], gamma: float) -> float:
    re = 0.0
    im = 0.0
    for x, lg in zip(seq, logs):
        angle = -gamma * lg
        re += x * cos(angle)
        im += x * sin(angle)
    return (re * re + im * im) / len(seq)


def paired_controls(gamma: float, rng: random.Random) -> list[float]:
    """Controles pareados por banda local.

    Sorteia frequencias na vizinhanca larga do gamma, evitando ficar perto dos
    zeros conhecidos para nao comparar o zero com outro zero.
    """
    lo = max(5.0, gamma - 4.0)
    hi = gamma + 4.0
    controls = []
    attempts = 0
    while len(controls) < CONTROL_COUNT and attempts < CONTROL_COUNT * 50:
        attempts += 1
        x = rng.uniform(lo, hi)
        if min(abs(x - z) for z in ZETA_ZEROS) < 0.12:
            continue
        controls.append(x)
    return controls


def percentile(value: float, controls: list[float]) -> float:
    if not controls:
        return 0.0
    below_or_equal = sum(1 for x in controls if x <= value)
    return below_or_equal / len(controls) * 100


def evaluate_window(seq_raw: list[float], g_start: int, g_end: int, rng: random.Random) -> dict[str, object]:
    raw_values = seq_raw[g_start : g_end + 1]
    raw_logs = [log(g) for g in range(g_start, g_end + 1)]
    if len(raw_values) > MAX_WINDOW_SAMPLES:
        step = len(raw_values) / MAX_WINDOW_SAMPLES
        idxs = [int(i * step) for i in range(MAX_WINDOW_SAMPLES)]
        raw_values = [raw_values[i] for i in idxs]
        raw_logs = [raw_logs[i] for i in idxs]
    seq = centered(raw_values)
    logs = raw_logs
    sigma = std(seq)
    if sigma == 0:
        return {
            "g_start": g_start,
            "g_end": g_end,
            "samples": g_end - g_start + 1,
            "samples_used": len(seq),
            "residual_std": 0.0,
            "active": False,
            "zeros": [],
        }

    zeros = []
    for idx, gamma in enumerate(ZETA_ZEROS, start=1):
        power = dft_log_power_precomputed(seq, logs, gamma)
        controls_gamma = paired_controls(gamma, rng)
        control_powers = [dft_log_power_precomputed(seq, logs, x) for x in controls_gamma]
        sorted_controls = sorted(control_powers)
        pct = percentile(power, sorted_controls)
        control_mean = sum(control_powers) / len(control_powers)
        control_p95 = sorted_controls[int(0.95 * (len(sorted_controls) - 1))]
        zeros.append(
            {
                "zero": idx,
                "gamma": gamma,
                "power": power,
                "control_mean": control_mean,
                "control_p95": control_p95,
                "ratio_to_control_mean": power / max(control_mean, 1e-12),
                "percentile": pct,
                "passes_95": pct >= 95.0,
            }
        )

    return {
        "g_start": g_start,
        "g_end": g_end,
        "samples": g_end - g_start + 1,
        "samples_used": len(seq),
        "residual_std": sigma,
        "active": True,
        "zeros": zeros,
        "top_by_percentile": sorted(zeros, key=lambda z: z["percentile"], reverse=True)[:3],
    }


def evaluate_cut(q_cut: int, primes: list[int], prime_counts: list[int], full_giro_max: int) -> dict[str, object]:
    dead = build_dead_counts(primes, q_cut, full_giro_max)
    residual = [0.0] * (full_giro_max + 1)
    abs_errors = []
    for g in range(1, full_giro_max + 1):
        predicted = len(SPOKES) - dead[g]
        err = float(prime_counts[g] - predicted)
        residual[g] = err
        abs_errors.append(abs(err))

    rng = random.Random(RANDOM_SEED + q_cut)
    windows = [evaluate_window(residual, a, b, rng) for a, b in WINDOWS]
    active_windows = [w for w in windows if w["active"]]

    zero_summary = []
    for idx, gamma in enumerate(ZETA_ZEROS, start=1):
        vals = []
        passes = 0
        for w in active_windows:
            z = w["zeros"][idx - 1]
            vals.append(z["percentile"])
            passes += 1 if z["passes_95"] else 0
        zero_summary.append(
            {
                "zero": idx,
                "gamma": gamma,
                "active_windows": len(active_windows),
                "passes_95_windows": passes,
                "mean_percentile": sum(vals) / len(vals) if vals else 0.0,
                "max_percentile": max(vals) if vals else 0.0,
            }
        )

    return {
        "q_cut": q_cut,
        "q_count": len([q for q in primes if 5 < q <= q_cut]),
        "mean_abs_error": sum(abs_errors) / len(abs_errors),
        "exact_pct": sum(1 for e in abs_errors if e == 0) / len(abs_errors) * 100,
        "active_windows": len(active_windows),
        "zero_summary": zero_summary,
        "windows": windows,
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    full_giro_max = (LIMIT - max(SPOKES)) // W
    prime_counts = prime_counts_by_giro(is_prime, full_giro_max)
    results = [evaluate_cut(q, primes, prime_counts, full_giro_max) for q in Q_CUTS]
    print(
        json.dumps(
            {
                "status": "C14_SIGNIFICANCIA_ZETA_RESIDUO_OK",
                "limit": LIMIT,
                "wheel": W,
                "full_giro_max": full_giro_max,
                "control_count": CONTROL_COUNT,
                "max_window_samples": MAX_WINDOW_SAMPLES,
                "random_seed": RANDOM_SEED,
                "windows": WINDOWS,
                "q_cuts": results,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
