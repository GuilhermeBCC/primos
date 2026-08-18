#!/usr/bin/env python3
"""Validacao computacional do preprint_v0.2.md."""

from __future__ import annotations

import json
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
    for k in range(m, -1, -1):
        weight = primorial(k)
        out[k] = r // weight
        r -= out[k] * weight
    return out


def value_from_coords(cs: list[int]) -> int:
    return sum(c * primorial(k) for k, c in enumerate(cs))


def count_hyperplane(m: int, q: int) -> dict[str, object]:
    period = primorial(m + 1)
    hyperplane_count = 0
    multiple_count = 0
    bad_round_trip = 0

    for n in range(period):
        cs = coords(n, m)
        if value_from_coords(cs) != n:
            bad_round_trip += 1

        lhs = sum(c * (primorial(k) % q) for k, c in enumerate(cs)) % q
        if lhs == 0:
            hyperplane_count += 1
        if n % q == 0:
            multiple_count += 1

    expected_exact = period // q if period % q == 0 else None
    return {
        "m": m,
        "period": period,
        "q": q,
        "period_divisible_by_q": period % q == 0,
        "hyperplane_count": hyperplane_count,
        "multiple_count": multiple_count,
        "expected_exact": expected_exact,
        "ideal_fraction": period / q,
        "deviation_from_ideal": hyperplane_count - period / q,
        "bad_round_trip": bad_round_trip,
    }


def inclusion_exclusion(modulus: int, filters: list[int]) -> dict[str, object]:
    by_degree: dict[int, int] = {}
    total = 0
    for mask in range(1 << len(filters)):
        divisor = 1
        degree = 0
        for i, p in enumerate(filters):
            if mask & (1 << i):
                divisor *= p
                degree += 1
        term = ((-1) ** degree) * (modulus // divisor)
        by_degree[degree] = by_degree.get(degree, 0) + term
        total += term
    return {
        "modulus": modulus,
        "filters": filters,
        "by_degree": sorted(by_degree.items()),
        "sum": total,
    }


def phi(n: int) -> int:
    return sum(1 for r in range(n) if gcd(r, n) == 1)


def main() -> None:
    hyperplane_cases = [
        count_hyperplane(3, 7),
        count_hyperplane(3, 11),
        count_hyperplane(4, 11),
        count_hyperplane(4, 13),
    ]

    for result in hyperplane_cases:
        assert result["bad_round_trip"] == 0
        assert result["hyperplane_count"] == result["multiple_count"]
        if result["period_divisible_by_q"]:
            assert result["hyperplane_count"] == result["expected_exact"]
        else:
            assert abs(result["deviation_from_ideal"]) < 1

    full_210 = inclusion_exclusion(210, [2, 3, 5, 7])
    conditioned_105 = inclusion_exclusion(105, [3, 5, 7])
    assert full_210["sum"] == phi(210)
    assert conditioned_105["sum"] == phi(210)

    print("VALIDACAO preprint_v0.2 OK")
    print(
        json.dumps(
            {
                "hyperplane_cases": hyperplane_cases,
                "full_210": full_210,
                "conditioned_105": conditioned_105,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
