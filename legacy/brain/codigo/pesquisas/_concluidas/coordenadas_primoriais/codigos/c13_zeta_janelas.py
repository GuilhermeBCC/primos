#!/usr/bin/env python3
"""C13: Estabilidade em janelas do residuo controlado.

Continua C12. O objetivo e testar se o sinal em rho1 persiste em janelas
logaritmicas do odometro ou se aparece apenas no agregado global.
"""

from __future__ import annotations

import json
from math import cos, exp, isqrt, log, pi, sin, sqrt


LIMIT = 2_000_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
Q_CUTS = [223, 707]
WINDOWS = 6
PRIMARY_PROBES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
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


def dft_linear(seq: list[float], g0: int, freq: float) -> float:
    re = 0.0
    im = 0.0
    for i, x in enumerate(seq):
        g = g0 + i
        angle = -2 * pi * freq * g
        re += x * cos(angle)
        im += x * sin(angle)
    return (re * re + im * im) / len(seq)


def dft_log(seq: list[float], g0: int, gamma: float) -> float:
    re = 0.0
    im = 0.0
    count = 0
    for i, x in enumerate(seq):
        g = g0 + i
        if g <= 1:
            continue
        angle = -gamma * log(g)
        re += x * cos(angle)
        im += x * sin(angle)
        count += 1
    return (re * re + im * im) / max(1, count)


def noise_linear(seq: list[float], g0: int) -> float:
    total = 0.0
    count = 0
    for i in range(1, 81):
        f = (0.137 + i * 0.005917) % 0.49
        if f < 0.01:
            f += 0.019
        total += dft_linear(seq, g0, f)
        count += 1
    return total / count


def noise_log(seq: list[float], g0: int) -> float:
    total = 0.0
    count = 0
    for i in range(1, 81):
        gamma = 9.0 + i * 0.827
        total += dft_log(seq, g0, gamma)
        count += 1
    return total / count


def log_windows(full_giro_max: int) -> list[tuple[int, int]]:
    g_min = 10
    ln_min = log(g_min)
    ln_max = log(full_giro_max)
    windows = []
    for i in range(WINDOWS):
        a = int(round(exp(ln_min + (ln_max - ln_min) * i / WINDOWS)))
        b = int(round(exp(ln_min + (ln_max - ln_min) * (i + 1) / WINDOWS))) - 1
        a = max(g_min, a)
        b = min(full_giro_max, b)
        if b - a + 1 >= 128:
            windows.append((a, b))
    return windows


def evaluate_window(residual: list[float], g_start: int, g_end: int) -> dict[str, object]:
    values = residual[g_start : g_end + 1]
    seq = centered(values)
    sigma = std(seq)
    lin_noise = max(noise_linear(seq, g_start), 1e-12)
    log_noise = max(noise_log(seq, g_start), 1e-12)

    primary = []
    for p in PRIMARY_PROBES:
        power = dft_linear(seq, g_start, 1 / p)
        primary.append({"p": p, "ratio": power / lin_noise, "power": power})

    zeta = []
    for idx, gamma in enumerate(ZETA_ZEROS, start=1):
        power = dft_log(seq, g_start, gamma)
        zeta.append({"zero": idx, "gamma": gamma, "ratio": power / log_noise, "power": power})

    max_primary = max(primary, key=lambda item: item["ratio"])
    max_zeta = max(zeta, key=lambda item: item["ratio"])
    rho1 = zeta[0]
    return {
        "g_start": g_start,
        "g_end": g_end,
        "samples": g_end - g_start + 1,
        "residual_std": sigma,
        "max_primary": max_primary,
        "rho1_ratio": rho1["ratio"],
        "rho1_power": rho1["power"],
        "max_zeta": max_zeta,
        "zeta_top3": sorted(zeta, key=lambda item: item["ratio"], reverse=True)[:3],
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

    windows = [evaluate_window(residual, a, b) for a, b in log_windows(full_giro_max)]
    rho1_ratios = [w["rho1_ratio"] for w in windows]
    rho1_wins = sum(1 for w in windows if w["max_zeta"]["zero"] == 1)
    primary_dominates = sum(1 for w in windows if w["max_primary"]["ratio"] > w["rho1_ratio"])
    return {
        "q_cut": q_cut,
        "q_count": len([q for q in primes if 5 < q <= q_cut]),
        "mean_abs_error": sum(abs_errors) / len(abs_errors),
        "exact_pct": sum(1 for e in abs_errors if e == 0) / len(abs_errors) * 100,
        "rho1_ratio_min": min(rho1_ratios),
        "rho1_ratio_max": max(rho1_ratios),
        "rho1_ratio_mean": sum(rho1_ratios) / len(rho1_ratios),
        "rho1_is_top_zeta_windows": rho1_wins,
        "primary_dominates_rho1_windows": primary_dominates,
        "windows": windows,
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    full_giro_max = (LIMIT - max(SPOKES)) // W
    prime_counts = prime_counts_by_giro(is_prime, full_giro_max)
    results = [evaluate_cut(q, primes, prime_counts, full_giro_max) for q in Q_CUTS]
    report = {
        "status": "C13_ZETA_JANELAS_OK",
        "limit": LIMIT,
        "wheel": W,
        "full_giro_max": full_giro_max,
        "windows": log_windows(full_giro_max),
        "q_cuts": results,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
