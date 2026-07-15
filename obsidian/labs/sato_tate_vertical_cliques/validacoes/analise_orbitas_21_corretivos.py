#!/usr/bin/env python3
"""Agrupa e ajusta os 21 monomios corretivos sem T5.

Os 15 monomios em 4 orbitas S3 explicam `15T5`. Este script isola os demais
monomios das assinaturas (4,3), (5,2) e (6,2), agrupa por S3 e ajusta cada
orbita na base [p^3, p^2, p, 1, u*p, u, T5].

Objetivo: produzir representantes e formulas-alvo para provar simbolicamente
a correcao ciclotomica `-42u - 84`.
"""

from __future__ import annotations

from fractions import Fraction
from itertools import permutations
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
T5_SIGNATURES = {(4, 3), (5, 2), (6, 2)}
T5_MASKS = {253, 254, 255, 375, 379, 383, 415, 431, 447, 475, 478, 487, 493, 502, 505}


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(f"sem p=a^2+b^2 para p={p}")


def legendre_trace(v: int, p: int) -> int:
    return -sum(chi(x * (x - 1) * (x - v), p) for x in range(p))


def t5_moment(p: int) -> int:
    return sum(chi(v, p) * (legendre_trace(v, p) ** 2) for v in range(p) if v not in (0, 1)) + p - 3


def features(p: int) -> list[int]:
    a, b = representation_odd_even(p)
    u = a * a - b * b
    return [p**3, p**2, p, 1, u * p, u, t5_moment(p)]


def sign_pattern_counts(p: int) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                values = (
                    x,
                    x - 1,
                    y,
                    y - 1,
                    z,
                    z - 1,
                    x - y,
                    x - z,
                    y - z,
                )
                pattern = 0
                ok = True
                for i, value in enumerate(values):
                    c = chi(value, p)
                    if c == 0:
                        ok = False
                        break
                    if c == -1:
                        pattern |= 1 << i
                if ok:
                    counts[pattern] += 1
    return counts


def hadamard_from_counts(counts: list[int]) -> list[int]:
    values = counts[:]
    step = 1
    while step < len(values):
        for start in range(0, len(values), step * 2):
            for i in range(start, start + step):
                a = values[i]
                b = values[i + step]
                values[i] = a + b
                values[i + step] = a - b
        step *= 2
    return values


def solve_square(matrix: list[list[int]], rhs: list[int]) -> list[Fraction] | None:
    n = len(rhs)
    aug = [[Fraction(v) for v in row] + [Fraction(rhs[i])] for i, row in enumerate(matrix)]
    pivot_row = 0
    for col in range(n):
        pivot = next((r for r in range(pivot_row, n) if aug[r][col] != 0), None)
        if pivot is None:
            return None
        aug[pivot_row], aug[pivot] = aug[pivot], aug[pivot_row]
        pv = aug[pivot_row][col]
        aug[pivot_row] = [v / pv for v in aug[pivot_row]]
        for r in range(n):
            if r == pivot_row:
                continue
            factor = aug[r][col]
            if factor:
                aug[r] = [aug[r][c] - factor * aug[pivot_row][c] for c in range(n + 1)]
        pivot_row += 1
    return [aug[i][-1] for i in range(n)]


def fit_exact(rows: list[list[int]], values: list[int]) -> list[Fraction] | None:
    n = len(FEATURES)
    coeffs = solve_square(rows[:n], values[:n])
    if coeffs is None:
        return None
    for row, value in zip(rows, values):
        predicted = sum(coeffs[i] * row[i] for i in range(n))
        if predicted != value:
            return None
    return coeffs


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask & (1 << bit))
    pair = sum(1 for bit in range(6, 9) if mask & (1 << bit))
    return vertex, pair


def factor_expr(name: str, perm: dict[str, str]) -> str:
    if name in ("x", "y", "z"):
        return perm[name]
    if name.endswith("-1") and name[0] in "xyz":
        return f"{perm[name[0]]}-1"
    a, b = name.split("-")
    aa = perm[a]
    bb = perm[b]
    order = {"x": 0, "y": 1, "z": 2}
    if order[aa] < order[bb]:
        return f"{aa}-{bb}"
    return f"{bb}-{aa}"


def mask_to_factors(mask: int) -> set[str]:
    return {FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i)}


def factors_to_mask(factors: set[str]) -> int:
    out = 0
    for factor in factors:
        out |= 1 << FACTORS.index(factor)
    return out


def apply_perm(mask: int, perm_tuple: tuple[str, str, str]) -> int:
    perm = {"x": perm_tuple[0], "y": perm_tuple[1], "z": perm_tuple[2]}
    return factors_to_mask({factor_expr(f, perm) for f in mask_to_factors(mask)})


def orbit(mask: int) -> set[int]:
    return {apply_perm(mask, perm) for perm in permutations(("x", "y", "z"))}


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i))


def fmt(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def compact_formula(coeffs: list[Fraction]) -> str:
    parts = []
    for name, coeff in zip(FEATURES, coeffs):
        if coeff:
            parts.append(f"{name}={fmt(coeff)}")
    return ", ".join(parts) if parts else "0"


def correction_masks() -> list[int]:
    return [mask for mask in range(512) if signature(mask) in T5_SIGNATURES and mask not in T5_MASKS]


def correction_orbits(masks: list[int]) -> list[list[int]]:
    mask_set = set(masks)
    remaining = set(masks)
    out: list[list[int]] = []
    while remaining:
        start = min(remaining)
        part = orbit(start)
        out.append(sorted(part & mask_set))
        remaining -= part
    return out


def run() -> int:
    print("[ANALISE_ORBITAS_21_CORRETIVOS]")
    print("hipotese: os 21 monomios corretivos sem T5 formam poucas orbitas S3 e somam -42u - 84")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_orbitas_21_corretivos.py")
    print(f"entrada: p em {PRIMES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1")
    print()

    masks = correction_masks()
    orbits = correction_orbits(masks)
    closed = all(set(orbit(mask)) <= set(masks) for mask in masks)
    print("[estrutura_combinatoria]")
    print(f"monomios_corretivos: {len(masks)}")
    print(f"orbitas_encontradas: {len(orbits)}")
    print(f"fechado_em_S3: {closed}")
    print()

    rows = [features(p) for p in PRIMES]
    values_by_orbit = [[] for _ in orbits]
    for p in PRIMES:
        monomial_sums = hadamard_from_counts(sign_pattern_counts(p))
        for i, part in enumerate(orbits):
            values_by_orbit[i].append(sum(monomial_sums[mask] for mask in part))

    all_ok = closed
    total_coeffs = [Fraction(0) for _ in FEATURES]
    for idx, (part, values) in enumerate(zip(orbits, values_by_orbit), start=1):
        coeffs = fit_exact(rows, values)
        print(f"[orbita_corretiva_{idx}]")
        print(f"tamanho: {len(part)}")
        print(f"representante: mask={part[0]:03d} assinatura={signature(part[0])} nome={mask_name(part[0])}")
        print("monomios:")
        for mask in part:
            print(f"  mask={mask:03d} assinatura={signature(mask)} nome={mask_name(mask)}")
        if coeffs is None:
            all_ok = False
            print("ajuste: FALHOU")
        else:
            total_coeffs = [a + b for a, b in zip(total_coeffs, coeffs)]
            print("ajuste: PASSOU")
            print(f"formula: {compact_formula(coeffs)}")
        print()

    expected = [Fraction(0), Fraction(0), Fraction(0), Fraction(-84), Fraction(0), Fraction(-42), Fraction(0)]
    print("[soma_corretivos]")
    print(f"formula_obtida: {compact_formula(total_coeffs)}")
    print("formula_esperada: 1=-84, u=-42")
    print(f"confere_correcao: {total_coeffs == expected}")
    print()

    print("[RESUMO]")
    status = all_ok and total_coeffs == expected
    print("status: PASSOU" if status else "status: FALHOU")
    print("limite: ajuste por orbitas em amostra finita; nao substitui prova simbolica")
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(run())
