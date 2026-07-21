#!/usr/bin/env python3
"""Auditoria agregada das 12 orbitas de maior risco."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]

ORBITS = [
    ("O01", (4, 2), 207, [207, 243, 335, 380, 435, 444], lambda p, u: 6 * p - 42),
    ("O02", (4, 2), 215, [215, 349, 437], lambda p, u: 3 * p - 21),
    ("O03", (4, 2), 219, [219, 231, 350, 365, 438, 441], lambda p, u: 12 * p - 48),
    ("O04", (4, 2), 221, [221, 245, 343, 373, 407, 413], lambda p, u: -24 - 12 * u),
    ("O05", (4, 2), 222, [222, 246, 347, 377, 423, 429], lambda p, u: 6 * p - 42),
    ("O06", (4, 2), 235, [235, 366, 442], lambda p, u: 3 * p - 21),
    ("O07", (4, 2), 237, [237, 249, 359, 374, 411, 414], lambda p, u: 6 * p - 42),
    ("O08", (4, 2), 238, [238, 250, 363, 378, 427, 430], lambda p, u: -24 - 12 * u),
    ("O09", (4, 2), 252, [252, 371, 399], lambda p, u: 9 * p - 27),
    ("O10", (5, 3), 479, [479, 503, 509], lambda p, u: -12 - 6 * u),
    ("O11", (5, 3), 495, [495, 507, 510], lambda p, u: -12 - 6 * u),
    ("O12", (6, 3), 511, [511], lambda p, u: 2 * u * p - 8 * u),
]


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


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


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


def aggregate_formula(p: int, u: int) -> int:
    return 45 * p - 315 + 2 * u * p - 44 * u


def run() -> int:
    print("[AUDITORIA_AGREGADA_12_ORBITAS_RISCO]")
    print("hipotese: as 12 orbitas de maior risco somam 45p-315+2up-44u")
    print("arquivo_teorico: teorias/prova_agregada_12_orbitas_risco_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_12_orbitas_risco.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    all_masks = [mask for _, _, _, masks, _ in ORBITS for mask in masks]
    coverage_ok = len(all_masks) == 52 and len(set(all_masks)) == 52
    signatures_ok = all(signature(mask) in {(4, 2), (5, 3), (6, 3)} for mask in all_masks)
    print("[cobertura]")
    print(f"masks_total={len(all_masks)}")
    print(f"masks_unicas={len(set(all_masks))}")
    print(f"coverage_ok={coverage_ok}")
    print(f"signatures_ok={signatures_ok}")
    print()

    failures = 0 if coverage_ok and signatures_ok else 1
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))

        direct_total = 0
        formula_total = 0
        orbit_failures = []
        for name, expected_sig, rep, masks, formula in ORBITS:
            got = sum(restricted_sums[mask] for mask in masks)
            expected = formula(p, u)
            direct_total += got
            formula_total += expected
            if got != expected or signature(rep) != expected_sig:
                orbit_failures.append((name, got, expected, signature(rep), expected_sig))

        aggregate = aggregate_formula(p, u)
        ok = (
            not orbit_failures
            and direct_total == formula_total
            and formula_total == aggregate
        )
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  orbitas_falhas={orbit_failures}")
        print(f"  direto_52={direct_total}")
        print(f"  soma_formulas={formula_total}")
        print(f"  agregado={aggregate}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: auditoria de cobertura, formulas por orbita e soma agregada")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
