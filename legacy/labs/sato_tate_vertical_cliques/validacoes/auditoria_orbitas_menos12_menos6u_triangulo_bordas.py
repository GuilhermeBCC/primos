#!/usr/bin/env python3
"""Auditoria das orbitas -12-6u do triangulo com bordas."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O05": [453, 465, 468],
    "O08": [458, 482, 488],
    "O11": [470, 473, 485],
    "O12": [474, 486, 489],
}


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


def a_values(p: int, chi: list[int]) -> list[int]:
    return [
        -sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p))
        for v in range(p)
    ]


def components(rep: int, p: int, chi: list[int], av: list[int]) -> tuple[list[int], int, int]:
    parts = []
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue

            if rep == 453:
                outer = chi[(x * y * (x - y)) % p]
                got = sum(chi[((x - z) * (y - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * y) % p], -chi[((x - 1) * (y - 1)) % p]]
            elif rep == 458:
                outer = chi[((x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[((x - z) * (y - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * y) % p], -chi[((x - 1) * (y - 1)) % p]]
            elif rep == 470:
                outer = chi[((x - 1) * y * (x - y)) % p]
                got = sum(chi[(z * (x - z) * (y - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                v = (y * pow(x, p - 2, p)) % p
                terms = [-chi[x % p] * av[v], -chi[((x - 1) * (y - 1)) % p]]
            elif rep == 474:
                outer = chi[((x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (x - z) * (y - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                v = (y * pow(x, p - 2, p)) % p
                terms = [-chi[x % p] * av[v], -chi[((x - 1) * (y - 1)) % p]]
            else:
                raise ValueError(rep)

            if not parts:
                parts = [0] * len(terms)
            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_MENOS12_MENOS6U_TRIANGULO_BORDAS]")
    print("hipotese: O05/O08/O11/O12 valem -12-6u no dominio D")
    print("arquivo_teorico: teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        av = a_values(p, chi)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        rep_target = -4 - 2 * u
        orbit_target = -12 - 6 * u

        expected_parts = {
            453: [-2, -2, -2 * u],
            458: [-2, -2 * u, -2],
            470: [-2 - 2 * u, -2],
            474: [-2 - 2 * u, -2],
        }
        ok = True
        print(f"p={p} u={u}")
        for rep in [453, 458, 470, 474]:
            parts, total, inner_failures = components(rep, p, chi, av)
            rep_ok = (
                parts == expected_parts[rep]
                and total == rep_target
                and inner_failures == 0
                and restricted_sums[rep] == rep_target
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={expected_parts[rep]} "
                f"total={total} D={restricted_sums[rep]} esperado={rep_target} "
                f"inner_falhas={inner_failures}"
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
    print("observacoes: quatro orbitas -12-6u do triangulo/bordas fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
