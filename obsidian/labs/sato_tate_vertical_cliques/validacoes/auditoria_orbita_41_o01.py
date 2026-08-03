#!/usr/bin/env python3
"""Auditoria da orbita O01 da assinatura (4,1)."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBIT = [79, 179, 316]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]


def chi_table(p: int) -> list[int]:
    chi = [0] * p
    for x in range(1, p):
        chi[(x * x) % p] = 1
    for x in range(1, p):
        if chi[x] == 0:
            chi[x] = -1
    return chi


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


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(9) if (mask >> i) & 1)


def mask_value(mask: int, vals: tuple[int, ...], p: int, chi: list[int]) -> int:
    prod = 1
    for bit in range(9):
        if (mask >> bit) & 1:
            prod = (prod * vals[bit]) % p
    return chi[prod]


def direct_restricted_mask(p: int, chi: list[int], mask: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(v % p == 0 for v in vals):
                    continue
                total += mask_value(mask, vals, p, chi)
    return total


def j_sum_xy(p: int, chi: list[int]) -> int:
    return sum(
        chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
        for x in range(p)
        for y in range(p)
    )


def base_sum_for_mask(p: int, chi: list[int], mask: int) -> int:
    if mask == 79:
        return sum(
            chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
            for x in range(p)
            for y in range(p)
        )
    if mask == 179:
        return sum(
            chi[(x * (x - 1) * z * (z - 1) * (x - z)) % p]
            for x in range(p)
            for z in range(p)
        )
    if mask == 316:
        return sum(
            chi[(y * (y - 1) * z * (z - 1) * (y - z)) % p]
            for y in range(p)
            for z in range(p)
        )
    raise ValueError(mask)


def fiber_count_failures(p: int, mask: int) -> tuple[int, int]:
    checked = 0
    failures = 0
    if mask == 79:
        for x in range(p):
            for y in range(p):
                if x in (0, 1) or y in (0, 1) or x == y:
                    continue
                count = sum(1 for z in range(p) if z not in (0, 1, x, y))
                checked += 1
                if count != p - 4:
                    failures += 1
    elif mask == 179:
        for x in range(p):
            for z in range(p):
                if x in (0, 1) or z in (0, 1) or x == z:
                    continue
                count = sum(1 for y in range(p) if y not in (0, 1, x, z))
                checked += 1
                if count != p - 4:
                    failures += 1
    elif mask == 316:
        for y in range(p):
            for z in range(p):
                if y in (0, 1) or z in (0, 1) or y == z:
                    continue
                count = sum(1 for x in range(p) if x not in (0, 1, y, z))
                checked += 1
                if count != p - 4:
                    failures += 1
    else:
        raise ValueError(mask)
    return checked, failures


def run() -> int:
    print("[AUDITORIA_ORBITA_41_O01]")
    print("hipotese: orbita O01 da assinatura (4,1) vale 6u(p-4)")
    print("arquivo_teorico: teorias/prova_orbita_41_o01_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbita_41_o01.py")
    print(f"primos: {PRIMES}")
    print(f"orbita: {ORBIT}")
    print("nivel_rigor: R3 para a orbita, herdando J(p)=2u R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        j = j_sum_xy(p, chi)
        expected_rep = 2 * u * (p - 4)
        expected_orbit = 6 * u * (p - 4)

        direct_values = []
        base_values = []
        fiber_failures = 0
        fiber_checked = 0
        for mask in ORBIT:
            direct = direct_restricted_mask(p, chi, mask)
            base = base_sum_for_mask(p, chi, mask)
            checked, failed = fiber_count_failures(p, mask)
            direct_values.append(direct)
            base_values.append(base)
            fiber_checked += checked
            fiber_failures += failed

        orbit_direct = sum(direct_values)
        ok = (
            j == 2 * u
            and all(base == 2 * u for base in base_values)
            and all(value == expected_rep for value in direct_values)
            and orbit_direct == expected_orbit
            and fiber_failures == 0
        )
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  J_xy: obtido={j} esperado={2*u}")
        for mask, base, direct in zip(ORBIT, base_values, direct_values):
            print(f"  mask={mask} nome={mask_name(mask)}")
            print(f"    base_2d={base} esperado={2*u}")
            print(f"    restrito_D={direct} esperado={expected_rep}")
        print(f"  orbita_total={orbit_direct} esperado={expected_orbit}")
        print(f"  fibras_livres: pares={fiber_checked} falhas={fiber_failures}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: cada representante e J(p) vezes a fibra livre p-4; J(p)=2u ja estava em R3")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
