#!/usr/bin/env python3
"""Valida Teorema 5 e Cascata Exata.

Teorema 5: primos no dominio de uma roda sao o complemento da uniao dos
hiperplanos H_q para p_k < q <= sqrt(N).

Cascata Exata: o produto finito dos deltas do odometro coincide com
primalidade para candidatos coprimos a W, respeitando os casos-base.
"""

from __future__ import annotations

import json
from math import gcd, isqrt


PRIMES_SMALL = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]


def primorial(k: int) -> int:
    value = 1
    for p in PRIMES_SMALL[:k]:
        value *= p
    return value


def sieve_primes(limit: int) -> list[int]:
    if limit < 2:
        return []
    sieve = bytearray(b"\x01") * (limit + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i, is_p in enumerate(sieve) if is_p]


def is_prime_trial(n: int, primes: list[int]) -> bool:
    if n < 2:
        return False
    for p in primes:
        if p * p > n:
            return True
        if n % p == 0:
            return n == p
    return True


def inv_mod(a: int, mod: int) -> int:
    return pow(a % mod, -1, mod)


def cascade_value(n: int, k: int, primes: list[int]) -> dict[str, object]:
    w = primorial(k)
    base_primes = set(PRIMES_SMALL[:k])

    if n < 2:
        return {"survives": False, "reason": "n<2", "hit_prime": None}
    if n in base_primes:
        return {"survives": True, "reason": "base_prime", "hit_prime": None}
    if gcd(n, w) != 1:
        hit = next(p for p in PRIMES_SMALL[:k] if n % p == 0)
        return {"survives": False, "reason": "base_wheel_hit", "hit_prime": hit}

    r = n % w
    t = n // w
    for q in primes:
        if q <= PRIMES_SMALL[k - 1]:
            continue
        if q * q > n:
            break
        h = (-r * inv_mod(w, q)) % q
        factor = 1 - (1 if (t % q) == h else 0)
        if factor == 0:
            return {"survives": False, "reason": "hyperplane_hit", "hit_prime": q}

    return {"survives": True, "reason": "complement", "hit_prime": None}


def validate_case(k: int, limit: int) -> dict[str, object]:
    primes = sieve_primes(isqrt(limit) + 1)
    w = primorial(k)
    mismatches = []
    checked_coprime_candidates = 0
    composite_hits_by_q: dict[int, int] = {}
    primes_in_complement = 0

    for n in range(0, limit + 1):
        expected = is_prime_trial(n, primes)
        observed_info = cascade_value(n, k, primes)
        observed = bool(observed_info["survives"])
        if observed != expected:
            mismatches.append({"n": n, "expected_prime": expected, **observed_info})
        if n >= 2 and n not in PRIMES_SMALL[:k] and gcd(n, w) == 1:
            checked_coprime_candidates += 1
            if observed:
                primes_in_complement += 1
            elif observed_info["hit_prime"] is not None:
                q = int(observed_info["hit_prime"])
                composite_hits_by_q[q] = composite_hits_by_q.get(q, 0) + 1

    return {
        "k": k,
        "W": w,
        "limit": limit,
        "checked_coprime_candidates": checked_coprime_candidates,
        "primes_in_complement": primes_in_complement,
        "composite_hits_by_q_sample": sorted(composite_hits_by_q.items())[:12],
        "mismatch_count": len(mismatches),
        "mismatches": mismatches[:10],
    }


def main() -> None:
    cases = [
        validate_case(1, 5000),
        validate_case(2, 20000),
        validate_case(3, 100000),
        validate_case(4, 100000),
        validate_case(5, 100000),
    ]
    for case in cases:
        assert case["mismatch_count"] == 0, case

    print(json.dumps({"status": "VALIDACAO_COMPLEMENTO_CASCATA_OK", "cases": cases}, indent=2))


if __name__ == "__main__":
    main()
