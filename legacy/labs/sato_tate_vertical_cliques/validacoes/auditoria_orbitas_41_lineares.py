#!/usr/bin/env python3
"""Auditoria das orbitas lineares da assinatura (4,1)."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O02": [87, 93, 151, 181, 285, 309],
    "O05": [107, 110, 171, 186, 302, 314],
    "O07": [117, 157, 279],
    "O08": [118, 121, 158, 173, 283, 295],
    "O09": [122, 174, 299],
}
REPS_6P42 = [87, 107, 118]
REPS_6P24 = [117, 122]
REPS = REPS_6P42 + REPS_6P24
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]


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


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(9) if (mask >> i) & 1)


def components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts: list[int] = []
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            if rep == 87:
                outer = chi[(x * (x - 1) * y * (x - y)) % p]
                got = sum(chi[z] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x], -chi[y]]
            elif rep == 107:
                outer = chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
            elif rep == 117:
                outer = chi[(x * y * (x - y)) % p]
                got = sum(chi[(z * (z - 1)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * (x - 1)) % p], -chi[(y * (y - 1)) % p]]
            elif rep == 118:
                outer = chi[((x - 1) * y * (x - y)) % p]
                got = sum(chi[(z * (z - 1)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * (x - 1)) % p], -chi[(y * (y - 1)) % p]]
            elif rep == 122:
                outer = chi[((x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (z - 1)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x * (x - 1)) % p], -chi[(y * (y - 1)) % p]]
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
    print("[AUDITORIA_ORBITAS_41_LINEARES]")
    print("hipotese: orbitas lineares restantes de (4,1) valem 6p-42 ou 6p-24")
    print("arquivo_teorico: teorias/prova_orbitas_41_lineares_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_41_lineares.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        expected_parts = {
            87: [-2, p - 3, -2],
            107: [-2, p - 3, -2],
            117: [-2, p - 3, p - 3],
            118: [p - 3, -2, -2],
            122: [-2, p - 3, p - 3],
        }
        rep_targets = {87: p - 7, 107: p - 7, 118: p - 7, 117: 2 * p - 8, 122: 2 * p - 8}
        orbit_targets = {"O02": 6 * p - 42, "O05": 6 * p - 42, "O08": 6 * p - 42, "O07": 6 * p - 24, "O09": 6 * p - 24}

        ok = True
        print(f"p={p}")
        for rep in REPS:
            parts, total, inner_failures = components(rep, p, chi)
            rep_ok = (
                parts == expected_parts[rep]
                and total == rep_targets[rep]
                and restricted_sums[rep] == rep_targets[rep]
                and inner_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} nome={mask_name(rep)} partes={parts} "
                f"esperado={expected_parts[rep]} total={total} D={restricted_sums[rep]} "
                f"esperado_rep={rep_targets[rep]} inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            orbit_ok = orbit_sum == orbit_targets[name]
            ok = ok and orbit_ok
            print(f"  {name}: obtido={orbit_sum} esperado={orbit_targets[name]}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: cinco orbitas lineares de (4,1) fechadas por somas internas elementares")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
