#!/usr/bin/env python3
"""Validacao do Teorema 4: rotacao dos hiperplanos no odometro."""

from __future__ import annotations

import json
from math import gcd


PRIMES = [2, 3, 5, 7, 11, 13, 17, 19]


def primorial(k: int) -> int:
    value = 1
    for p in PRIMES[:k]:
        value *= p
    return value


def inv_mod(a: int, mod: int) -> int:
    return pow(a % mod, -1, mod)


def live_spokes(w: int) -> list[int]:
    return [r for r in range(w) if gcd(r, w) == 1]


def validate_case(k: int, q: int, turns: int | None = None) -> dict[str, object]:
    w = primorial(k)
    assert gcd(w, q) == 1
    winv = inv_mod(w, q)
    spokes = live_spokes(w)
    turns = turns or (3 * q)
    mismatches = []
    rotation_mismatches = []

    dead_by_spoke = {r: (-r * winv) % q for r in spokes}

    for r in spokes:
        expected_dead = dead_by_spoke[r]
        for t in range(turns):
            n = r + w * t
            formula_hit = (t % q) == expected_dead
            divisibility_hit = (n % q) == 0
            if formula_hit != divisibility_hit:
                mismatches.append(
                    {
                        "r": r,
                        "t": t,
                        "n": n,
                        "expected_dead": expected_dead,
                        "n_mod_q": n % q,
                    }
                )

    for a, b in zip(spokes, spokes[1:]):
        lhs = (dead_by_spoke[b] - dead_by_spoke[a]) % q
        rhs = (-(b - a) * winv) % q
        if lhs != rhs:
            rotation_mismatches.append(
                {"r1": a, "r2": b, "delta_dead": lhs, "expected": rhs}
            )

    # Para cada t mod q, contar quantos spokes vivos sao mortos naquele giro.
    deaths_by_turn = {t: [] for t in range(q)}
    for r, dead_t in dead_by_spoke.items():
        deaths_by_turn[dead_t].append(r)

    return {
        "k": k,
        "W": w,
        "q": q,
        "W_inv_mod_q": winv,
        "phi_W": len(spokes),
        "turns_checked": turns,
        "dead_by_spoke_sample": list(dead_by_spoke.items())[:12],
        "deaths_by_turn_sample": {str(t): deaths_by_turn[t] for t in range(min(q, 12))},
        "mismatch_count": len(mismatches),
        "mismatches": mismatches[:5],
        "rotation_mismatch_count": len(rotation_mismatches),
        "rotation_mismatches": rotation_mismatches[:5],
    }


def main() -> None:
    cases = [
        validate_case(3, 7),
        validate_case(3, 11),
        validate_case(3, 13),
        validate_case(4, 11),
        validate_case(4, 13),
        validate_case(5, 13),
    ]
    for case in cases:
        assert case["mismatch_count"] == 0, case
        assert case["rotation_mismatch_count"] == 0, case

    print(json.dumps({"status": "VALIDACAO_ROTACAO_HIPERPLANOS_OK", "cases": cases}, indent=2))


if __name__ == "__main__":
    main()
