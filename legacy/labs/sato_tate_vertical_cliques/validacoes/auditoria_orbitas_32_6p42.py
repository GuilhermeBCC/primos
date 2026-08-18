#!/usr/bin/env python3
"""Auditoria das orbitas 6p-42 da assinatura (3,2)."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O01": [199, 211, 333, 348, 433, 436],
    "O02": [203, 227, 334, 364, 434, 440],
    "O07": [217, 229, 342, 357, 406, 409],
    "O08": [218, 230, 346, 361, 422, 425],
    "O09": [220, 244, 339, 369, 391, 397],
    "O12": [236, 248, 355, 370, 395, 398],
}
REPS = [199, 203, 217, 218, 220, 236]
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
    parts = [0, 0, 0]
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            if rep == 199:
                outer = chi[(x * (x - 1) * y * (x - y)) % p]
                got = sum(chi[(x - z) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-chi[x], -chi[(x - 1) % p], -chi[(x - y) % p]]
            elif rep == 203:
                outer = chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[(x - z) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-chi[x], -chi[(x - 1) % p], -chi[(x - y) % p]]
            elif rep == 217:
                outer = chi[(x * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            elif rep == 218:
                outer = chi[((x - 1) * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            elif rep == 220:
                outer = chi[(y * (y - 1) * (x - y)) % p]
                got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            elif rep == 236:
                outer = chi[(y * (y - 1) * (x - y)) % p]
                got = sum(chi[((z - 1) * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x], -chi[((y - 1) * (x - y)) % p]]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_32_6P42]")
    print("hipotese: O01/O02/O07/O08/O09/O12 da assinatura (3,2) valem 6p-42")
    print("arquivo_teorico: teorias/prova_orbitas_32_6p42_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_32_6p42.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        rep_target = p - 7
        orbit_target = 6 * p - 42
        expected_parts = {
            199: [p - 3, -2, -2],
            203: [-2, p - 3, -2],
            217: [p - 3, -2, -2],
            218: [-2, p - 3, -2],
            220: [-2, -2, p - 3],
            236: [-2, -2, p - 3],
        }

        ok = True
        print(f"p={p}")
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
    print("observacoes: seis orbitas 6p-42 de (3,2) fechadas por somas internas elementares")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
