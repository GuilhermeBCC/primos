#!/usr/bin/env python3
"""
Verificador Python da Teoria Forte da Elevação Fraccional.

Uso rápido:
  python3 nova_pesquisa/obj_6_riemann_hypothesis/fractional_elevation_variance_verifier.py 3000

Mede:
  V_{q,s}(X) / X^s
  max_a |E_{q,s}(X,a)| / X^(s/2)

Autoria intelectual da pesquisa:
  Guilherme Farias Lima, cientista da computação formado na UFPA.
"""

from __future__ import annotations

import math
import sys
import time
from array import array
from typing import Dict, Iterable, List, Tuple


Q_LIST = [30, 210, 2310, 30030]
S_LIST = [1.05, 1.10, 1.25, 1.50, 1.75, 1.90, 2.00]
X_BASE = [1000, 3000, 10000]


def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a


def primes_upto(n: int) -> array:
    sieve = bytearray(b"\x01") * (n + 1)
    if n >= 0:
        sieve[0] = 0
    if n >= 1:
        sieve[1] = 0
    root = int(math.isqrt(n))
    for p in range(2, root + 1):
        if sieve[p]:
            start = p * p
            sieve[start : n + 1 : p] = b"\x00" * (((n - start) // p) + 1)
    return array("I", (i for i in range(2, n + 1) if sieve[i]))


def build_spokes(q: int) -> Tuple[List[int], Dict[int, int]]:
    spokes: List[int] = []
    index: Dict[int, int] = {}
    for a in range(1, q):
        if gcd(a, q) == 1:
            index[a] = len(spokes)
            spokes.append(a)
    return spokes, index


def measure(q: int, spokes: List[int], index: Dict[int, int], primes: array, x: int, s: float) -> Tuple[int, float, float, float]:
    upper = int(math.floor(math.exp(s * math.log(x)) + 1e-9))
    phi = len(spokes)
    psi = [0.0] * phi

    for p in primes:
        if p > upper:
            break
        logp = math.log(p)
        pk = int(p)
        while pk <= upper:
            if pk > x:
                idx = index.get(pk % q)
                if idx is not None:
                    psi[idx] += logp
            if pk > upper // p:
                break
            pk *= p

    expected = (upper - x) / phi
    variance = 0.0
    max_abs = 0.0
    for val in psi:
        err = val - expected
        variance += err * err
        if abs(err) > max_abs:
            max_abs = abs(err)

    domain = x**s
    return upper, variance, variance / domain, max_abs / (x ** (s / 2.0))


def x_values(max_x: int) -> List[int]:
    xs = [x for x in X_BASE if x <= max_x]
    if not xs or xs[-1] < max_x:
        xs.append(max_x)
    return xs


def main(argv: List[str]) -> int:
    max_x = int(argv[1]) if len(argv) > 1 else 3000
    if max_x < 1000:
        max_x = 1000

    xs = x_values(max_x)
    max_upper = max_x * max_x

    print("=" * 98)
    print("FRACTIONAL ELEVATION VARIANCE VERIFIER (Python)")
    print(f"max_X={max_x:,} max_upper=max_X^2={max_upper:,}")
    print("=" * 98)

    t0 = time.time()
    primes = primes_upto(max_upper)
    print(f"[setup] primes up to {max_upper:,}: {len(primes):,} generated in {time.time() - t0:.2f}s")
    print()

    print(" q      | s       | X        | floor(X^s)   | phi   | V_qs          | V_qs/X^s     | maxE/X^(s/2)")
    print("--------+---------+----------+--------------+-------+---------------+---------------+---------------")

    rows = []
    for q in Q_LIST:
        spokes, index = build_spokes(q)
        for x in xs:
            for s in S_LIST:
                upper, variance, vnorm, maxnorm = measure(q, spokes, index, primes, x, s)
                rows.append((q, s, x, upper, len(spokes), variance, vnorm, maxnorm))
                print(
                    f" {q:<6d} | {s:<7.2f} | {x:<8d} | {upper:<12d} | {len(spokes):<5d} | "
                    f"{variance:<13.6e} | {vnorm:<13.6e} | {maxnorm:<13.6e}"
                )

    print()
    print("Resumo por q,s: V_qs/X^s nos X medidos")
    print(" q      | s       | min           | max           | max/min")
    print("--------+---------+---------------+---------------+----------")
    for q in Q_LIST:
        for s in S_LIST:
            vals = [r[6] for r in rows if r[0] == q and abs(r[1] - s) < 1e-12]
            mn = min(vals)
            mx = max(vals)
            print(f" {q:<6d} | {s:<7.2f} | {mn:<13.6e} | {mx:<13.6e} | {mx/mn:<8.3f}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
