#!/usr/bin/env python3
"""Auditoria das orbitas polinomiais restantes do triangulo com bordas."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O02": [449, 452, 464],
    "O03": [450, 456, 480],
    "O04": [451, 460, 496],
    "O06": [454, 457, 466, 472, 481, 484],
    "O07": [455, 461, 467, 476, 497, 500],
    "O09": [459, 462, 483, 492, 498, 504],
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


def inner_terms(x: int, y: int, p: int, chi: list[int]) -> tuple[int, list[int]]:
    got = sum(
        chi[((x - z) * (y - z)) % p]
        for z in range(p)
        if z not in (0, 1, x, y)
    )
    terms = [-1, -chi[(x * y) % p], -chi[((x - 1) * (y - 1)) % p]]
    return got, terms


def outer(rep: int, x: int, y: int, p: int, chi: list[int]) -> int:
    if rep == 449:
        return chi[(x * (x - y)) % p]
    if rep == 450:
        return chi[((x - 1) * (x - y)) % p]
    if rep == 451:
        return chi[(x * (x - 1) * (x - y)) % p]
    if rep == 454:
        return chi[((x - 1) * y * (x - y)) % p]
    if rep == 455:
        return chi[(x * (x - 1) * y * (x - y)) % p]
    if rep == 459:
        return chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
    raise ValueError(rep)


def component_sums(rep: int, p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    inner_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            got, terms = inner_terms(x, y, p, chi)
            if got != sum(terms):
                inner_failures += 1
            weight = outer(rep, x, y, p, chi)
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_POLINOMIAIS_TRIANGULO_BORDAS]")
    print("hipotese: O02/O03/O04 valem 6p-24 e O06/O07/O09 valem 6p-42")
    print("arquivo_teorico: teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    expected_parts = {
        449: lambda p: [p - 3, p - 3, -2],
        450: lambda p: [p - 3, -2, p - 3],
        451: lambda p: [-2, p - 3, p - 3],
        454: lambda p: [p - 3, -2, -2],
        455: lambda p: [-2, p - 3, -2],
        459: lambda p: [-2, -2, p - 3],
    }
    expected_rep = {
        449: lambda p: 2 * p - 8,
        450: lambda p: 2 * p - 8,
        451: lambda p: 2 * p - 8,
        454: lambda p: p - 7,
        455: lambda p: p - 7,
        459: lambda p: p - 7,
    }

    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in [449, 450, 451, 454, 455, 459]:
            parts, total, inner_failures = component_sums(rep, p, chi)
            parts_target = expected_parts[rep](p)
            rep_target = expected_rep[rep](p)
            rep_ok = (
                parts == parts_target
                and total == rep_target
                and inner_failures == 0
                and restricted_sums[rep] == rep_target
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={parts_target} "
                f"total={total} D={restricted_sums[rep]} esperado={rep_target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            if name in ("O02", "O03", "O04"):
                target = 6 * p - 24
            else:
                target = 6 * p - 42
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: seis orbitas polinomiais restantes do triangulo/bordas fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
