#!/usr/bin/env python3
"""Auditoria do bloco p-7 das orbitas (4,2)."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
ORBITS = {
    "O01": [207, 243, 335, 380, 435, 444],
    "O02": [215, 349, 437],
    "O05": [222, 246, 347, 377, 423, 429],
    "O06": [235, 366, 442],
    "O07": [237, 249, 359, 374, 411, 414],
}
BASE_REPS = [207, 215, 222]
P7_REPS = [207, 215, 222, 235, 237]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def mask_value(mask: int, vals: tuple[int, ...], p: int, chi: list[int]) -> int:
    prod = 1
    for i, value in enumerate(vals):
        if mask >> i & 1:
            prod = (prod * value) % p
    return chi[prod]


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


def inner_formula(rep: int, x: int, y: int, p: int, chi: list[int]) -> tuple[int, int]:
    if rep == 207:
        got = sum(chi[(x - z) % p] for z in range(p) if z not in (0, 1, x, y))
        expected = -chi[x % p] - chi[(x - 1) % p] - chi[(x - y) % p]
        return got, expected

    if rep in (215, 222):
        got = sum(chi[(z * (x - z)) % p] for z in range(p) if z not in (0, 1, x, y))
        expected = -1 - chi[(x - 1) % p] - chi[(y * (x - y)) % p]
        return got, expected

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

            got, expected = inner_formula(rep, x, y, p, chi)
            if got != expected:
                inner_failures += 1

            if rep == 207:
                outer = chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
                terms = [-chi[x % p], -chi[(x - 1) % p], -chi[(x - y) % p]]
            elif rep == 215:
                outer = chi[(x * (x - 1) * y * (x - y)) % p]
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]
            else:
                outer = chi[((x - 1) * y * (y - 1) * (x - y)) % p]
                terms = [-1, -chi[(x - 1) % p], -chi[(y * (x - y)) % p]]

            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got

    return parts, total, inner_failures


def involution_failures(p: int, chi: list[int], src: int, dst: int) -> int:
    failures = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(v % p == 0 for v in vals):
                    continue
                lhs = mask_value(src, vals, p, chi)
                rhs_vals = values9((1 - x) % p, (1 - y) % p, (1 - z) % p)
                rhs = mask_value(dst, rhs_vals, p, chi)
                if lhs != rhs:
                    failures += 1
    return failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_4_2_BLOCO_P7]")
    print("hipotese: cinco orbitas (4,2) tem representantes p-7")
    print("arquivo_teorico: teorias/prova_orbitas_4_2_bloco_p7_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_4_2_bloco_p7.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in BASE_REPS:
            parts, total, inner_failures = component_sums(rep, p, chi)
            expected_parts = [-2, -2, p - 3]
            rep_ok = parts == expected_parts and total == p - 7 and inner_failures == 0
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={expected_parts} "
                f"total={total} esperado_total={p-7} inner_falhas={inner_failures}"
            )

        rep_values = {rep: restricted_sums[rep] for rep in P7_REPS}
        rep_ok = all(value == p - 7 for value in rep_values.values())
        ok = ok and rep_ok
        print(f"  reps_D={rep_values} esperado={p-7}")

        inv_215 = involution_failures(p, chi, 215, 235)
        inv_222 = involution_failures(p, chi, 222, 237)
        ok = ok and inv_215 == 0 and inv_222 == 0
        print(f"  involucao: 215->235 falhas={inv_215}; 222->237 falhas={inv_222}")

        for name, masks in ORBITS.items():
            total_orbit = sum(restricted_sums[mask] for mask in masks)
            expected = len(masks) * (p - 7)
            ok = ok and total_orbit == expected
            print(f"  {name}: obtido={total_orbit} esperado={expected}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: audita formulas internas em z, componentes e orbitas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
