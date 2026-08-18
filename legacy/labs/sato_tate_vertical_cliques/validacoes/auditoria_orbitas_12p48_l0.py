#!/usr/bin/env python3
"""Auditoria das orbitas 12p-48 do bloco L0."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O01": [67, 76, 131, 176, 268, 304],
    "O04": [71, 77, 147, 177, 284, 308],
    "O06": [75, 78, 163, 178, 300, 312],
    "O08": [82, 88, 134, 164, 265, 289],
    "O11": [86, 89, 150, 165, 281, 293],
    "O13": [97, 100, 137, 152, 262, 274],
    "O17": [102, 105, 154, 169, 282, 294],
    "O20": [113, 116, 141, 156, 263, 275],
    "O21": [114, 120, 142, 172, 267, 291],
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

            if rep in (67, 71, 75):
                got = sum(1 for z in range(p) if z not in (0, 1, x, y))
                terms = [p - 4]
                if rep == 67:
                    weight = chi[(x * (x - 1) * (x - y)) % p]
                elif rep == 71:
                    weight = chi[(x * (x - 1) * y * (x - y)) % p]
                else:
                    weight = chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
            elif rep in (82, 86):
                got = sum(chi[z % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x % p], -chi[y % p]]
                if rep == 82:
                    weight = chi[((x - 1) * (x - y)) % p]
                else:
                    weight = chi[((x - 1) * y * (x - y)) % p]
            elif rep in (97, 102):
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
                if rep == 97:
                    weight = chi[(x * (x - y)) % p]
                else:
                    weight = chi[((x - 1) * y * (x - y)) % p]
            elif rep in (113, 114):
                got = sum(chi[(z * (z - 1)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * (x - 1)) % p], -chi[(y * (y - 1)) % p]]
                if rep == 113:
                    weight = chi[(x * (x - y)) % p]
                else:
                    weight = chi[((x - 1) * (x - y)) % p]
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


def expected_parts(rep: int, p: int) -> list[int]:
    if rep in (67, 71, 75):
        return [2 * p - 8]
    if rep in (82, 86, 97):
        return [p - 3, -2, p - 3]
    return [p - 3, p - 3, -2]


def run() -> int:
    print("[AUDITORIA_ORBITAS_12P48_L0]")
    print("hipotese: O01/O04/O06/O08/O11/O13/O17/O20/O21 do refino L0 valem 12p-48")
    print("arquivo_teorico: teorias/prova_orbitas_12p48_l0_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_12p48_l0.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [67, 71, 75, 82, 86, 97, 102, 113, 114]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in reps:
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts(rep, p)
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
            target = 12 * p - 48
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: nove orbitas 12p-48 do bloco L0 fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
