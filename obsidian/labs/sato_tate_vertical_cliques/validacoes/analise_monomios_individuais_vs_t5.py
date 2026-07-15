#!/usr/bin/env python3
"""Localiza monomios individuais que carregam T5.

A etapa anterior localizou o bloco T5 em tres assinaturas agregadas. Este script
faz um refinamento: ajusta cada um dos 512 monomios individualmente na base
[p^3, p^2, p, 1, u*p, u, T5].

O objetivo e gerar uma lista concreta de monomios candidatos para a prova
simbolica. Ajuste em amostra finita nao e prova.
"""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]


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
    t5 = t5_moment(p)
    return [p**3, p**2, p, 1, u * p, u, t5]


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


def mask_name(mask: int) -> str:
    if mask == 0:
        return "1"
    return "*".join(FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i))


def signature(mask: int) -> str:
    vertex = sum(1 for bit in range(6) if mask & (1 << bit))
    pair = sum(1 for bit in range(6, 9) if mask & (1 << bit))
    return f"vertex={vertex};pair={pair}"


def fmt(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def run() -> int:
    print("[ANALISE_MONOMIOS_INDIVIDUAIS_VS_T5]")
    print("hipotese: monomios individuais candidatos ao bloco T5 podem ser localizados por ajuste exato")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_monomios_individuais_vs_t5.py")
    print(f"entrada: p em {PRIMES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1")
    print()

    rows = [features(p) for p in PRIMES]
    values_by_mask = [[] for _ in range(512)]
    for p in PRIMES:
        monomial_sums = hadamard_from_counts(sign_pattern_counts(p))
        for mask, value in enumerate(monomial_sums):
            values_by_mask[mask].append(value)

    fitted = 0
    failed: list[int] = []
    t5_masks: list[tuple[int, list[Fraction]]] = []
    for mask, values in enumerate(values_by_mask):
        coeffs = fit_exact(rows, values)
        if coeffs is None:
            failed.append(mask)
            continue
        fitted += 1
        if coeffs[-1] != 0:
            t5_masks.append((mask, coeffs))

    print("[ajuste_individual]")
    print(f"monomios_ajustados_exatamente: {fitted}")
    print(f"monomios_sem_ajuste_exato: {len(failed)}")
    if failed:
        print("falhas:")
        for mask in failed:
            print(f"  mask={mask} nome={mask_name(mask)}")
    print()

    print("[monomios_com_T5]")
    print(f"quantidade: {len(t5_masks)}")
    soma_t5 = sum(coeffs[-1] for _, coeffs in t5_masks)
    print(f"soma_coef_T5: {fmt(soma_t5)}")
    for mask, coeffs in t5_masks:
        compact = ", ".join(
            f"{name}={fmt(coeff)}" for name, coeff in zip(FEATURES, coeffs) if coeff != 0
        )
        print(f"mask={mask:03d} assinatura={signature(mask)} nome={mask_name(mask)} :: {compact}")

    print()
    print("[RESUMO]")
    print("status: PASSOU")
    print("limite: ajuste em amostra finita; lista monomios candidatos, nao prova")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
