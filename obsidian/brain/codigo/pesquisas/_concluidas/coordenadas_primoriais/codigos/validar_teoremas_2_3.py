#!/usr/bin/env python3
"""Validacao dos Teoremas 2 e 3 dos contadores primoriais.

T2: a condicao q | N coincide com uma equacao linear modular nos
coeficientes primoriais.

T3: para W = P_k#, todo N possui decomposicao unica N = r + Wt; se
gcd(N,W)=1, entao r e um spoke vivo.
"""

from __future__ import annotations

import json
from itertools import product
from math import gcd


PRIMES = [2, 3, 5, 7, 11, 13, 17, 19]


def primorial(k: int) -> int:
    value = 1
    for p in PRIMES[:k]:
        value *= p
    return value


def coords(n: int, m: int) -> list[int]:
    out = [0] * (m + 1)
    r = n
    for i in range(m, -1, -1):
        weight = primorial(i)
        out[i] = r // weight
        r -= out[i] * weight
    return out


def value_from_coords(cs: list[int]) -> int:
    return sum(c * primorial(i) for i, c in enumerate(cs))


def validate_hyperplane_on_digit_domain(m: int, q: int) -> dict[str, object]:
    period = primorial(m + 1)
    mismatches = []
    hits = 0

    for n in range(period):
        cs = coords(n, m)
        lhs = sum(c * primorial(i) for i, c in enumerate(cs)) % q
        equation_hit = lhs == 0
        divisibility_hit = n % q == 0
        if equation_hit:
            hits += 1
        if equation_hit != divisibility_hit:
            mismatches.append({"n": n, "coords": cs, "lhs": lhs})

    return {
        "m": m,
        "period": period,
        "q": q,
        "p_m": PRIMES[m - 1] if m > 0 else None,
        "q_gt_p_m": (q > PRIMES[m - 1]) if m > 0 else True,
        "hits": hits,
        "expected_multiples": ((period - 1) // q) + 1,
        "mismatches": mismatches[:5],
        "mismatch_count": len(mismatches),
    }


def validate_ambient_hyperplane_count(m: int, q: int) -> dict[str, object]:
    coefficients = [primorial(i) % q for i in range(m + 1)]
    count = 0
    for point in product(range(q), repeat=m + 1):
        if sum(a * c for a, c in zip(coefficients, point)) % q == 0:
            count += 1

    return {
        "m": m,
        "q": q,
        "coefficients": coefficients,
        "all_coefficients_nonzero": all(a != 0 for a in coefficients),
        "ambient_count": count,
        "expected_hyperplane_size": q**m,
    }


def validate_address_odometer(k: int, max_n: int, coord_level: int) -> dict[str, object]:
    w = primorial(k)
    live_spokes = {r for r in range(w) if gcd(r, w) == 1}
    mismatches = []
    coprime_mismatches = []
    coordinate_mismatches = []

    period = primorial(coord_level + 1)
    limit = min(max_n, period - 1)

    for n in range(limit + 1):
        r = n % w
        t = n // w
        if r + w * t != n:
            mismatches.append(n)
        if (gcd(n, w) == 1) != (r in live_spokes):
            coprime_mismatches.append({"n": n, "r": r})

        cs = coords(n, coord_level)
        address = sum(cs[i] * primorial(i) for i in range(k))
        odometer = sum(cs[i] * (primorial(i) // w) for i in range(k, coord_level + 1))
        if address != r or odometer != t:
            coordinate_mismatches.append(
                {
                    "n": n,
                    "coords": cs,
                    "r": r,
                    "address": address,
                    "t": t,
                    "odometer": odometer,
                }
            )

    return {
        "k": k,
        "W": w,
        "checked_N": limit + 1,
        "phi_W": len(live_spokes),
        "reconstruction_mismatches": mismatches[:5],
        "reconstruction_mismatch_count": len(mismatches),
        "coprime_mismatches": coprime_mismatches[:5],
        "coprime_mismatch_count": len(coprime_mismatches),
        "coordinate_mismatches": coordinate_mismatches[:5],
        "coordinate_mismatch_count": len(coordinate_mismatches),
    }


def main() -> None:
    digit_domain_cases = [
        validate_hyperplane_on_digit_domain(2, 2),
        validate_hyperplane_on_digit_domain(2, 3),
        validate_hyperplane_on_digit_domain(3, 7),
        validate_hyperplane_on_digit_domain(3, 11),
        validate_hyperplane_on_digit_domain(4, 11),
        validate_hyperplane_on_digit_domain(4, 13),
    ]
    ambient_cases = [
        validate_ambient_hyperplane_count(3, 7),
        validate_ambient_hyperplane_count(3, 11),
        validate_ambient_hyperplane_count(4, 11),
        validate_ambient_hyperplane_count(4, 13),
    ]
    odometer_cases = [
        validate_address_odometer(1, 100000, 5),
        validate_address_odometer(2, 100000, 5),
        validate_address_odometer(3, 100000, 5),
        validate_address_odometer(4, 100000, 5),
        validate_address_odometer(5, 100000, 5),
    ]

    for case in digit_domain_cases:
        assert case["mismatch_count"] == 0, case
        assert case["hits"] == case["expected_multiples"], case
    for case in ambient_cases:
        assert case["all_coefficients_nonzero"], case
        assert case["ambient_count"] == case["expected_hyperplane_size"], case
    for case in odometer_cases:
        assert case["reconstruction_mismatch_count"] == 0, case
        assert case["coprime_mismatch_count"] == 0, case
        assert case["coordinate_mismatch_count"] == 0, case

    report = {
        "status": "VALIDACAO_TEOREMAS_2_3_OK",
        "digit_domain_cases": digit_domain_cases,
        "ambient_hyperplane_cases": ambient_cases,
        "address_odometer_cases": odometer_cases,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
