#!/usr/bin/env python3
"""Auditoria das orbitas 6p-24 do bloco L0."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O02": [69, 145, 276],
    "O05": [74, 162, 296],
    "O10": [85, 149, 277],
    "O18": [106, 170, 298],
}


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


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


def components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts: list[int] = []
    total = 0
    inner_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue

            if rep == 69:
                got = sum(1 for z in range(p) if z not in (0, 1, x, y))
                terms = [p - 4]
                weight = chi[(x * y * (x - y)) % p]
            elif rep == 74:
                got = sum(1 for z in range(p) if z not in (0, 1, x, y))
                terms = [p - 4]
                weight = chi[((x - 1) * (y - 1) * (x - y)) % p]
            elif rep == 85:
                got = sum(chi[z % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x % p], -chi[y % p]]
                weight = chi[(x * y * (x - y)) % p]
            elif rep == 106:
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
                weight = chi[((x - 1) * (y - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            if not parts:
                parts = [0] * len(terms)
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_6P24_L0]")
    print("hipotese: O02/O05/O10/O18 do refino L0 valem 6p-24")
    print("arquivo_teorico: teorias/prova_orbitas_6p24_l0_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_6p24_l0.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    expected_parts = {
        69: lambda p: [2 * p - 8],
        74: lambda p: [2 * p - 8],
        85: lambda p: [-2, p - 3, p - 3],
        106: lambda p: [-2, p - 3, p - 3],
    }

    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in [69, 74, 85, 106]:
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts[rep](p)
            target = 2 * p - 8
            rep_ok = (
                parts == target_parts
                and total == target
                and inner_failures == 0
                and restricted_sums[rep] == target
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={target_parts} "
                f"total={total} D={restricted_sums[rep]} esperado={target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = 6 * p - 24
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: quatro orbitas 6p-24 do bloco L0 fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
