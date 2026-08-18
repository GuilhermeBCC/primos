#!/usr/bin/env python3
"""
Validacao R1: baseline do crivo de Atkin classico.

Este arquivo nao implementa Atkin-Bernstein otimizado. Ele cria um baseline
correto para comparar uma futura versao primorial/CRT.

Metrica principal: pares (x,y) avaliados. Contar apenas toggles esconderia o
custo real da enumeracao.
"""

from __future__ import annotations

import argparse
import math
import time
from dataclasses import dataclass


GROUND_TRUTH_PI = {
    10**5: 9592,
    10**6: 78498,
    10**7: 664579,
    10**8: 5761455,
}


@dataclass
class AtkinResult:
    limit: int
    pi_expected: int
    pi_obtained: int
    xy_pairs: int
    form_tests: int
    toggles: int
    square_clear_visits: int
    raw_eratosthenes_strikes: int
    seconds: float


def primes_up_to(limit: int) -> list[int]:
    if limit < 2:
        return []
    sieve = bytearray(limit + 1)
    sieve[0:2] = b"\x01\x01"
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if not sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x01" * (((limit - start) // p) + 1)
    return [i for i in range(2, limit + 1) if not sieve[i]]


def raw_strike_count(limit: int, base_primes: list[int]) -> int:
    total = 0
    for p in base_primes:
        p2 = p * p
        if p2 > limit:
            break
        total += ((limit - p2) // p) + 1
    return total


def run_atkin(limit: int) -> AtkinResult:
    start_time = time.perf_counter()
    expected = GROUND_TRUTH_PI[limit]
    root = math.isqrt(limit)
    sieve = bytearray(limit + 1)
    xy_pairs = 0
    form_tests = 0
    toggles = 0

    for x in range(1, root + 1):
        x2 = x * x
        for y in range(1, root + 1):
            xy_pairs += 1
            y2 = y * y

            n = 4 * x2 + y2
            if n <= limit:
                form_tests += 1
                if n % 12 == 1 or n % 12 == 5:
                    sieve[n] ^= 1
                    toggles += 1

            n = 3 * x2 + y2
            if n <= limit:
                form_tests += 1
                if n % 12 == 7:
                    sieve[n] ^= 1
                    toggles += 1

            if x > y:
                n = 3 * x2 - y2
                if n <= limit:
                    form_tests += 1
                    if n % 12 == 11:
                        sieve[n] ^= 1
                        toggles += 1

    square_clear_visits = 0
    for n in range(5, root + 1):
        if sieve[n]:
            square = n * n
            for k in range(square, limit + 1, square):
                square_clear_visits += 1
                sieve[k] = 0

    pi_count = 0
    if limit >= 2:
        pi_count += 1
    if limit >= 3:
        pi_count += 1
    for n in range(5, limit + 1):
        if sieve[n]:
            pi_count += 1

    base_primes = primes_up_to(root)
    raw = raw_strike_count(limit, base_primes)
    seconds = time.perf_counter() - start_time

    return AtkinResult(
        limit=limit,
        pi_expected=expected,
        pi_obtained=pi_count,
        xy_pairs=xy_pairs,
        form_tests=form_tests,
        toggles=toggles,
        square_clear_visits=square_clear_visits,
        raw_eratosthenes_strikes=raw,
        seconds=seconds,
    )


def print_result(r: AtkinResult) -> None:
    n_loglog = r.limit * math.log(math.log(r.limit))
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    work = r.xy_pairs + r.square_clear_visits

    print("[VALIDACAO]")
    print("hipotese: Atkin classico serve como baseline para versao primorial")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/plano_atkin_bernstein_primorial_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_baseline_v1.py")
    print(f"entrada: N={r.limit}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"xy_pairs: {r.xy_pairs}")
    print(f"form_tests: {r.form_tests}")
    print(f"toggles: {r.toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"work_xy_plus_square: {work}")
    print(f"raw_eratosthenes_strikes: {r.raw_eratosthenes_strikes}")
    print(f"ratio_work_over_NloglogN: {work / n_loglog:.6f}")
    print(f"ratio_work_over_raw_strikes: {work / max(1, r.raw_eratosthenes_strikes):.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: baseline O(N); ainda nao e Atkin-Bernstein O(N/loglogN)")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6, 10**7],
        help="Valores suportados com ground truth: 1e5, 1e6, 1e7, 1e8",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        result = run_atkin(limit)
        print_result(result)
        failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
