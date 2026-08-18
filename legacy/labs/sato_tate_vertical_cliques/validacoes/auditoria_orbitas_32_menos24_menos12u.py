#!/usr/bin/env python3
"""Auditoria das orbitas -24-12u da assinatura (3,2)."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O03": [205, 241, 327, 372, 403, 412],
    "O04": [206, 242, 331, 376, 419, 428],
}
REPS = [205, 206]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def u_for_prime(p: int) -> int:
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(f"sem representacao p=A^2+B^2 para p={p}")


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def restricted_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(value % p == 0 for value in vals):
                    continue
                pattern = 0
                for i, value in enumerate(vals):
                    if chi[value % p] == -1:
                        pattern |= 1 << i
                counts[pattern] += 1
    return counts


def hadamard(values: list[int]) -> list[int]:
    out = values[:]
    step = 1
    while step < len(out):
        for start in range(0, len(out), 2 * step):
            for i in range(start, start + step):
                a = out[i]
                b = out[i + step]
                out[i] = a + b
                out[i + step] = a - b
        step *= 2
    return out


def j_sum(p: int, chi: list[int]) -> int:
    return sum(
        chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
        for x in range(p)
        for y in range(p)
    )


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(9) if (mask >> i) & 1)


def components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            if rep == 205:
                outer = chi[(x * y * (y - 1) * (x - y)) % p]
            elif rep == 206:
                outer = chi[((x - 1) * y * (y - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            got = sum(chi[(x - z) % p] for z in range(p) if z not in (0, 1, x, y))
            terms = [-chi[x], -chi[(x - 1) % p], -chi[(x - y) % p]]
            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_32_MENOS24_MENOS12U]")
    print("hipotese: O03/O04 da assinatura (3,2) valem -24-12u")
    print("arquivo_teorico: teorias/prova_orbitas_32_menos24_menos12u_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_32_menos24_menos12u.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        rep_target = -4 - 2 * u
        orbit_target = -24 - 12 * u
        expected_parts = {205: [-2, -2 * u, -2], 206: [-2 * u, -2, -2]}
        j = j_sum(p, chi)

        ok = j == 2 * u
        print(f"p={p} u={u} J={j} esperado_J={2*u}")
        for rep in REPS:
            parts, total, inner_failures = components(rep, p, chi)
            rep_ok = (
                parts == expected_parts[rep]
                and total == rep_target
                and restricted_sums[rep] == rep_target
                and inner_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} nome={mask_name(rep)} partes={parts} "
                f"esperado={expected_parts[rep]} total={total} D={restricted_sums[rep]} "
                f"esperado_rep={rep_target} inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            orbit_ok = orbit_sum == orbit_target
            ok = ok and orbit_ok
            print(f"  {name}: obtido={orbit_sum} esperado={orbit_target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: reps 205/206 decompostos em duas componentes -2 e uma componente -2u")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
