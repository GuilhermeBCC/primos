#!/usr/bin/env python3
"""Auditoria das orbitas (4,2) polinomiais restantes: O03 e O09."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
O03 = [219, 231, 350, 365, 438, 441]
O09 = [252, 371, 399]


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


def components_219(p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            outer = chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
            got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
            terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def components_252(p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    failures = 0
    for y in range(p):
        if y in (0, 1):
            continue
        for z in range(p):
            if z in (0, 1, y):
                continue
            outer = chi[(y * (y - 1) * z * (z - 1)) % p]
            got = sum(chi[((x - y) * (x - z)) % p] for x in range(p) if x not in (0, 1, y, z))
            terms = [-1, -chi[(y * z) % p], -chi[((1 - y) * (1 - z)) % p]]
            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_4_2_POLINOMIAIS_RESTANTES]")
    print("hipotese: O03=12p-48 e O09=9p-27 no dominio restrito D")
    print("arquivo_teorico: teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))

        parts219, total219, fail219 = components_219(p, chi)
        parts252, total252, fail252 = components_252(p, chi)

        o03 = sum(restricted_sums[m] for m in O03)
        o09 = sum(restricted_sums[m] for m in O09)

        ok = (
            parts219 == [-2, p - 3, p - 3]
            and total219 == 2 * p - 8
            and fail219 == 0
            and restricted_sums[219] == 2 * p - 8
            and o03 == 12 * p - 48
            and parts252 == [p - 3, p - 3, p - 3]
            and total252 == 3 * p - 9
            and fail252 == 0
            and restricted_sums[252] == 3 * p - 9
            and o09 == 9 * p - 27
        )
        if not ok:
            failures += 1

        print(f"p={p} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  rep219 partes={parts219} esperado={[-2, p-3, p-3]} total={total219} esperado={2*p-8} inner_falhas={fail219}")
        print(f"  rep252 partes={parts252} esperado={[p-3, p-3, p-3]} total={total252} esperado={3*p-9} inner_falhas={fail252}")
        print(f"  O03 obtido={o03} esperado={12*p-48}")
        print(f"  O09 obtido={o09} esperado={9*p-27}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: O03/O09 provadas por componentes bidimensionais polinomiais")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
