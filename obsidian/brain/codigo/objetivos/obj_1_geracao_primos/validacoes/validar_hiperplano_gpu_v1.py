#!/usr/bin/env python3
"""
Validacao R1 do motor de hiperplanos para geracao de primos.

O teste confirma que a formula

    t == -r * W^-1 (mod q)

marca exatamente os mesmos compostos que um crivo segmentado com roda,
desde que o primeiro strike respeite n >= q*q.

Este arquivo valida a matematica do kernel GPU proposto. Ele nao mede
performance de GPU.
"""

from __future__ import annotations

import math
import sys
import time
from dataclasses import dataclass


GROUND_TRUTH_PI = {
    10**6: 78498,
    10**7: 664579,
}


@dataclass
class CaseResult:
    limit: int
    wheel: int
    expected: int
    obtained: int
    strikes: int
    seconds: float
    status: str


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


def factor_distinct(n: int) -> list[int]:
    factors: list[int] = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors


def egcd(a: int, b: int) -> tuple[int, int, int]:
    if b == 0:
        return a, 1, 0
    g, x1, y1 = egcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def mod_inv(a: int, m: int) -> int:
    g, x, _ = egcd(a % m, m)
    if g != 1:
        raise ValueError(f"{a} has no inverse modulo {m}")
    return x % m


def ceil_div(a: int, b: int) -> int:
    return -((-a) // b)


def hyperplane_prime_count(limit: int, wheel: int) -> tuple[int, int]:
    spokes = [r for r in range(1, wheel) if math.gcd(r, wheel) == 1]
    max_t = limit // wheel
    masks = [bytearray(max_t + 1) for _ in spokes]

    base_primes = [p for p in factor_distinct(wheel) if p <= limit]
    base_prime_set = set(base_primes)
    q_primes = primes_up_to(math.isqrt(limit))
    strikes = 0

    for q in q_primes:
        if q in base_prime_set:
            continue
        inv_w = mod_inv(wheel, q)
        q2 = q * q

        for idx, r in enumerate(spokes):
            # classe morta do odometro para o spoke r
            t = (-r * inv_w) % q

            # crivo correto comeca em q*q, nao no primo q
            min_t = max(0, ceil_div(q2 - r, wheel))
            if t < min_t:
                t += ceil_div(min_t - t, q) * q

            row = masks[idx]
            while t <= max_t:
                n = r + wheel * t
                if n > limit:
                    break
                row[t] = 1
                strikes += 1
                t += q

    count = len(base_primes)
    for idx, r in enumerate(spokes):
        row = masks[idx]
        for t, dead in enumerate(row):
            n = r + wheel * t
            if n > limit:
                break
            if n > 1 and not dead:
                count += 1

    return count, strikes


def run_case(limit: int, wheel: int) -> CaseResult:
    start = time.perf_counter()
    obtained, strikes = hyperplane_prime_count(limit, wheel)
    seconds = time.perf_counter() - start
    expected = GROUND_TRUTH_PI[limit]
    status = "PASSOU" if obtained == expected else "FALHOU"
    return CaseResult(limit, wheel, expected, obtained, strikes, seconds, status)


def main() -> int:
    if len(sys.argv) == 3:
        cases = [(int(sys.argv[1]), int(sys.argv[2]))]
    else:
        cases = [
            (10**6, 30),
            (10**6, 210),
            (10**7, 30),
            (10**7, 210),
        ]

    failed = False
    for limit, wheel in cases:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para limite {limit}")

        result = run_case(limit, wheel)
        failed = failed or result.status != "PASSOU"
        print("[VALIDACAO]")
        print("hipotese: hiperplano t=-r*W^-1 mod q reproduz crivo com roda")
        print("arquivo_teorico: pesquisas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md")
        print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_hiperplano_gpu_v1.py")
        print(f"entrada: limit={result.limit}, W={result.wheel}")
        print(f"resultado_esperado: pi({result.limit})={result.expected}")
        print(f"resultado_obtido: {result.obtained}")
        print(f"strikes_realizados: {result.strikes}")
        print(f"tempo_s: {result.seconds:.3f}")
        print(f"status: {result.status}")
        print("nivel_rigor: R1")
        print("observacoes: valida corretude da projecao; nao mede performance GPU")
        print()

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
