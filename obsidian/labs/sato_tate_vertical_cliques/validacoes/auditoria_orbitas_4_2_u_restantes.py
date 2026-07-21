#!/usr/bin/env python3
"""Auditoria das orbitas (4,2) restantes com termo u: O04/O08."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
O04 = [221, 245, 343, 373, 407, 413]
O08 = [238, 250, 363, 378, 427, 430]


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
                if any(v % p == 0 for v in vals):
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

            if rep == 221:
                outer = chi[(x * y * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            elif rep == 238:
                outer = chi[((x - 1) * y * (y - 1) * (x - y)) % p]
                got = sum(chi[((z - 1) * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(-x) % p], -chi[((y - 1) * (x - y)) % p]]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got

    return parts, total, failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_4_2_U_RESTANTES]")
    print("hipotese: O04/O08 valem -24-12u no dominio restrito D")
    print("arquivo_teorico: teorias/prova_orbitas_4_2_u_restantes_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_4_2_u_restantes.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))

        parts221, total221, fail221 = components(221, p, chi)
        parts238, total238, fail238 = components(238, p, chi)
        expected_parts = [-2, -2 * u, -2]
        rep_target = -4 - 2 * u
        orbit_target = -24 - 12 * u
        o04 = sum(restricted_sums[m] for m in O04)
        o08 = sum(restricted_sums[m] for m in O08)

        ok = (
            parts221 == expected_parts
            and total221 == rep_target
            and fail221 == 0
            and restricted_sums[221] == rep_target
            and parts238 == expected_parts
            and total238 == rep_target
            and fail238 == 0
            and restricted_sums[238] == rep_target
            and o04 == orbit_target
            and o08 == orbit_target
        )
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  rep221 partes={parts221} esperado={expected_parts} total={total221} esperado={rep_target} inner_falhas={fail221}")
        print(f"  rep238 partes={parts238} esperado={expected_parts} total={total238} esperado={rep_target} inner_falhas={fail238}")
        print(f"  O04 obtido={o04} esperado={orbit_target}")
        print(f"  O08 obtido={o08} esperado={orbit_target}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: O04/O08 fechadas por componentes [-2,-2u,-2]")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
