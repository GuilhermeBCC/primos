#!/usr/bin/env python3
"""
Red team R1: segmentacao ingenua com dono unico.

Teste da armadilha:

    visitar todos os multiplos como Eratostenes
    escrever somente se o composto ainda nao tem dono

Isso produz uma escrita unica por composto, mas nao reduz as visitas. Se as
visitas continuam seguindo o total de strikes, a abordagem nao vence
assintoticamente o primesieve; ela apenas troca writes duplicados por testes
duplicados.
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
class NaiveSegmentResult:
    limit: int
    segment_size: int
    pi_expected: int
    pi_obtained: int
    visits: int
    unique_writes: int
    expected_composites: int
    duplicate_visits: int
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


def run_case(limit: int, segment_size: int) -> NaiveSegmentResult:
    start_time = time.perf_counter()
    expected = GROUND_TRUTH_PI[limit]
    base_primes = primes_up_to(math.isqrt(limit))
    raw = raw_strike_count(limit, base_primes)

    visits = 0
    unique_writes = 0
    pi_count = 0

    for low in range(0, limit + 1, segment_size):
        high = min(limit, low + segment_size - 1)
        segment = bytearray(high - low + 1)

        for p in base_primes:
            p2 = p * p
            if p2 > high:
                break
            first = max(p2, ((low + p - 1) // p) * p)
            for n in range(first, high + 1, p):
                visits += 1
                idx = n - low
                if not segment[idx]:
                    segment[idx] = 1
                    unique_writes += 1

        if low == 0:
            if len(segment) > 0:
                segment[0] = 1
            if len(segment) > 1:
                segment[1] = 1

        for idx, marked in enumerate(segment):
            n = low + idx
            if n <= limit and n >= 2 and not marked:
                pi_count += 1

    seconds = time.perf_counter() - start_time
    expected_composites = limit - pi_count - 1
    return NaiveSegmentResult(
        limit=limit,
        segment_size=segment_size,
        pi_expected=expected,
        pi_obtained=pi_count,
        visits=visits,
        unique_writes=unique_writes,
        expected_composites=expected_composites,
        duplicate_visits=visits - unique_writes,
        raw_eratosthenes_strikes=raw,
        seconds=seconds,
    )


def print_result(r: NaiveSegmentResult) -> None:
    n_loglog = r.limit * math.log(math.log(r.limit))
    pass_ground = r.pi_obtained == r.pi_expected
    pass_unique = r.unique_writes == r.expected_composites
    pass_visits = r.visits == r.raw_eratosthenes_strikes
    status = "PASSOU" if pass_ground and pass_unique and pass_visits else "FALHOU"
    death = "SIM" if pass_visits and r.duplicate_visits > 0 else "NAO"

    print("[VALIDACAO]")
    print("hipotese: segmentacao ingenua com if-unset nao reduz visitas")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/hipotese_menor_hiperplano_linear_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_segmentado_owner_naive_v1.py")
    print(f"entrada: N={r.limit}, segment_size={r.segment_size}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"visits: {r.visits}")
    print(f"raw_eratosthenes_strikes: {r.raw_eratosthenes_strikes}")
    print(f"unique_writes: {r.unique_writes}")
    print(f"expected_composites_N_minus_pi_minus_1: {r.expected_composites}")
    print(f"duplicate_visits: {r.duplicate_visits}")
    print(f"ratio_visits_over_NloglogN: {r.visits / n_loglog:.6f}")
    print(f"criterio_morte_naive_owner: {death}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: if-unset economiza writes, mas ainda visita todos os strikes")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--segment-size", type=int, default=1_000_000)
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
        result = run_case(limit, args.segment_size)
        print_result(result)
        failed = failed or (
            result.pi_obtained != result.pi_expected
            or result.unique_writes != result.expected_composites
            or result.visits != result.raw_eratosthenes_strikes
        )
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
