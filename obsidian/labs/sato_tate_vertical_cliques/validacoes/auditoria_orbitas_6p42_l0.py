#!/usr/bin/env python3
"""Auditoria das orbitas 6p-42 do bloco L0."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O07": [81, 84, 133, 148, 261, 273],
    "O09": [83, 92, 135, 180, 269, 305],
    "O14": [98, 104, 138, 168, 266, 290],
    "O15": [99, 108, 139, 184, 270, 306],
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
    parts = [0, 0, 0]
    total = 0
    inner_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue

            if rep in (81, 83):
                got = sum(chi[z % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x % p], -chi[y % p]]
                if rep == 81:
                    weight = chi[(x * (x - y)) % p]
                else:
                    weight = chi[(x * (x - 1) * (x - y)) % p]
            elif rep in (98, 99):
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
                if rep == 98:
                    weight = chi[((x - 1) * (x - y)) % p]
                else:
                    weight = chi[(x * (x - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_6P42_L0]")
    print("hipotese: O07/O09/O14/O15 do refino L0 valem 6p-42")
    print("arquivo_teorico: teorias/prova_orbitas_6p42_l0_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_6p42_l0.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    expected_parts = {
        81: lambda p: [p - 3, -2, -2],
        83: lambda p: [-2, p - 3, -2],
        98: lambda p: [p - 3, -2, -2],
        99: lambda p: [-2, p - 3, -2],
    }

    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in [81, 83, 98, 99]:
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts[rep](p)
            rep_ok = (
                parts == target_parts
                and total == p - 7
                and inner_failures == 0
                and restricted_sums[rep] == p - 7
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={target_parts} "
                f"total={total} D={restricted_sums[rep]} esperado={p-7} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = 6 * p - 42
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: quatro orbitas 6p-42 do bloco L0 fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
