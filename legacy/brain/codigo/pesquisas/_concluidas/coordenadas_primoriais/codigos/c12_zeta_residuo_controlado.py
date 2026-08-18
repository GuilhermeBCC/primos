#!/usr/bin/env python3
"""C12: Ponte zeta-odometro com controle por hiperplanos ate Q.

Para cada corte Q:
  residual_Q(g) = primos_reais_no_giro(g) - sobreviventes_preditos_por_H_{q<=Q}(g)

Se Q cresce, os sinais primarios do crivo devem diminuir. O objetivo e medir
se os sinais logaritmicos associados aos zeros da zeta ficam mais visiveis ou
se permanecem inconclusivos nesta escala.
"""

from __future__ import annotations

import json
from math import cos, sin, isqrt, log, sqrt, pi


LIMIT = 2_000_000
W = 30
SPOKES = [1, 7, 11, 13, 17, 19, 23, 29]
Q_CUTS = [0, 7, 31, 101, 223, 707, 1414]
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


def dft_power_linear(seq: list[float], freq: float) -> float:
    re = 0.0
    im = 0.0
    for n, x in enumerate(seq):
        angle = -2 * pi * freq * n
        re += x * cos(angle)
        im += x * sin(angle)
    return (re * re + im * im) / len(seq)


def dft_power_log(seq: list[float], gamma: float, g_start: int = 1) -> float:
    re = 0.0
    im = 0.0
    count = 0
    for i, x in enumerate(seq):
        g = i + g_start
        if g <= 1:
            continue
        angle = -gamma * log(g)
        re += x * cos(angle)
        im += x * sin(angle)
        count += 1
    return (re * re + im * im) / max(1, count)


def centered(values: list[float]) -> list[float]:
    mean = sum(values) / len(values)
    return [v - mean for v in values]


def std(values: list[float]) -> float:
    mean = sum(values) / len(values)
    return sqrt(sum((v - mean) ** 2 for v in values) / len(values))


def prime_counts_by_giro(is_prime: bytearray, full_giro_max: int) -> list[int]:
    counts = [0] * (full_giro_max + 1)
    for g in range(1, full_giro_max + 1):
        counts[g] = sum(1 for r in SPOKES if is_prime[W * g + r])
    return counts


def build_dead_counts(primes: list[int], q_cut: int, max_giro: int) -> list[int]:
    masks = [0] * (max_giro + 1)
    if q_cut <= 5:
        return [0] * (max_giro + 1)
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


def noise_linear(seq: list[float]) -> float:
    total = 0.0
    count = 0
    for i in range(1, 121):
        f = (0.173 + i * 0.003791) % 0.49
        if f < 0.01:
            f += 0.011
        total += dft_power_linear(seq, f)
        count += 1
    return total / count


def noise_log(seq: list[float]) -> float:
    total = 0.0
    count = 0
    for i in range(1, 121):
        gamma = 8.0 + i * 0.713
        total += dft_power_log(seq, gamma)
        count += 1
    return total / count


def evaluate_cut(q_cut: int, primes: list[int], prime_counts: list[int], full_giro_max: int) -> dict[str, object]:
    dead = build_dead_counts(primes, q_cut, full_giro_max)
    residual = []
    reconstructed_errors = []
    for g in range(1, full_giro_max + 1):
        predicted_survivors = len(SPOKES) - dead[g]
        err = prime_counts[g] - predicted_survivors
        residual.append(float(err))
        reconstructed_errors.append(abs(err))

    seq = centered(residual)
    sigma = std(seq)
    lin_noise = max(noise_linear(seq), 1e-12)
    log_noise = max(noise_log(seq), 1e-12)

    primary = []
    for p in PRIMARY_PROBES:
        power = dft_power_linear(seq, 1 / p)
        primary.append({"p": p, "power": power, "ratio": power / lin_noise})

    zeta = []
    for idx, gamma in enumerate(ZETA_ZEROS, start=1):
        power = dft_power_log(seq, gamma)
        zeta.append({"zero": idx, "gamma": gamma, "power": power, "ratio": power / log_noise})

    q_count = len([q for q in primes if 5 < q <= q_cut])
    return {
        "q_cut": q_cut,
        "q_count": q_count,
        "residual_std": sigma,
        "mean_abs_reconstruction_error": sum(reconstructed_errors) / len(reconstructed_errors),
        "exact_reconstruction_pct": sum(1 for e in reconstructed_errors if e == 0) / len(reconstructed_errors) * 100,
        "linear_noise": lin_noise,
        "log_noise": log_noise,
        "max_primary_ratio": max(item["ratio"] for item in primary),
        "max_primary": max(primary, key=lambda x: x["ratio"]),
        "zeta_ratios_first_5": zeta[:5],
        "max_zeta_ratio": max(item["ratio"] for item in zeta),
        "max_zeta": max(zeta, key=lambda x: x["ratio"]),
    }


def main() -> None:
    primes, is_prime = sieve_primes(LIMIT)
    full_giro_max = (LIMIT - max(SPOKES)) // W
    prime_counts = prime_counts_by_giro(is_prime, full_giro_max)
    q_cuts = [q for q in Q_CUTS if q <= isqrt(LIMIT)]
    results = [evaluate_cut(q, primes, prime_counts, full_giro_max) for q in q_cuts]
    report = {
        "status": "C12_ZETA_RESIDUO_CONTROLADO_OK",
        "limit": LIMIT,
        "wheel": W,
        "full_giro_max": full_giro_max,
        "q_cuts": results,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
