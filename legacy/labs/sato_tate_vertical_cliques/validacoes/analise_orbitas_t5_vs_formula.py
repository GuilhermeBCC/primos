#!/usr/bin/env python3
"""Ajusta as 4 orbitas S3 do suporte T5 contra a formula fechada.

A etapa anterior mostrou que os 15 monomios candidatos a T5 formam 4 orbitas
sob permutacao de x,y,z. Este script mede a contribuicao de cada orbita na base
[p^3, p^2, p, 1, u*p, u, T5].

O teste separa duas camadas:

1. suporte T5 puro: os 15 monomios com coeficiente T5 nao nulo;
2. correcao ciclotomica: os demais monomios das tres assinaturas agregadas
   que, na validacao anterior, completam `15T5 - 42u - 84`.

Isto ainda nao e prova simbolica; e um mapa exato em amostra finita.
"""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
ORBITS = [
    [253, 375, 415],
    [254, 379, 431],
    [255, 383, 447],
    [475, 478, 487, 493, 502, 505],
]
T5_SIGNATURES = {(4, 3), (5, 2), (6, 2)}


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


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i))


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask & (1 << bit))
    pair = sum(1 for bit in range(6, 9) if mask & (1 << bit))
    return vertex, pair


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


def run() -> int:
    print("[ANALISE_ORBITAS_T5_VS_FORMULA]")
    print("hipotese: as 4 orbitas S3 explicam o suporte T5 puro; correcoes sem T5 ficam fora dos 15 monomios")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_orbitas_t5_vs_formula.py")
    print(f"entrada: p em {PRIMES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1")
    print()

    rows = [features(p) for p in PRIMES]
    t5_masks = {mask for orbit in ORBITS for mask in orbit}
    candidate_signature_masks = [mask for mask in range(512) if signature(mask) in T5_SIGNATURES]
    correction_masks = [mask for mask in candidate_signature_masks if mask not in t5_masks]

    orbit_values = [[] for _ in ORBITS]
    correction_values: list[int] = []
    aggregate_values: list[int] = []
    for p in PRIMES:
        monomial_sums = hadamard_from_counts(sign_pattern_counts(p))
        for i, orbit in enumerate(ORBITS):
            orbit_values[i].append(sum(monomial_sums[mask] for mask in orbit))
        correction_values.append(sum(monomial_sums[mask] for mask in correction_masks))
        aggregate_values.append(sum(monomial_sums[mask] for mask in candidate_signature_masks))

    all_ok = True
    total_coeffs = [Fraction(0) for _ in FEATURES]
    for idx, values in enumerate(orbit_values, start=1):
        coeffs = fit_exact(rows, values)
        print(f"[orbita_{idx}]")
        print(f"tamanho: {len(ORBITS[idx - 1])}")
        print(f"representante: mask={ORBITS[idx - 1][0]:03d} nome={mask_name(ORBITS[idx - 1][0])}")
        print("monomios:")
        for mask in ORBITS[idx - 1]:
            print(f"  mask={mask:03d} nome={mask_name(mask)}")
        if coeffs is None:
            all_ok = False
            print("ajuste: FALHOU")
        else:
            total_coeffs = [a + b for a, b in zip(total_coeffs, coeffs)]
            print("ajuste: PASSOU")
            print(f"formula: {compact_formula(coeffs)}")
        print()

    expected_support = [Fraction(0), Fraction(0), Fraction(0), Fraction(0), Fraction(0), Fraction(0), Fraction(15)]
    expected_correction = [Fraction(0), Fraction(0), Fraction(0), Fraction(-84), Fraction(0), Fraction(-42), Fraction(0)]
    expected_aggregate = [Fraction(0), Fraction(0), Fraction(0), Fraction(-84), Fraction(0), Fraction(-42), Fraction(15)]

    print("[soma_orbitas_suporte_T5]")
    print(f"formula_obtida: {compact_formula(total_coeffs)}")
    print("formula_esperada: T5=15")
    print(f"confere_suporte_T5: {total_coeffs == expected_support}")
    print()

    correction_coeffs = fit_exact(rows, correction_values)
    aggregate_coeffs = fit_exact(rows, aggregate_values)

    print("[correcao_sem_T5_nas_tres_assinaturas]")
    print(f"monomios_correcao: {len(correction_masks)}")
    if correction_coeffs is None:
        print("ajuste: FALHOU")
        all_ok = False
    else:
        print("ajuste: PASSOU")
        print(f"formula_obtida: {compact_formula(correction_coeffs)}")
        print("formula_esperada: 1=-84, u=-42")
        print(f"confere_correcao: {correction_coeffs == expected_correction}")
    print()

    print("[agregado_tres_assinaturas]")
    print(f"monomios_agregados: {len(candidate_signature_masks)}")
    if aggregate_coeffs is None:
        print("ajuste: FALHOU")
        all_ok = False
    else:
        print("ajuste: PASSOU")
        print(f"formula_obtida: {compact_formula(aggregate_coeffs)}")
        print("formula_esperada: 1=-84, u=-42, T5=15")
        print(f"confere_agregado: {aggregate_coeffs == expected_aggregate}")
    print()

    print("[RESUMO]")
    status = (
        all_ok
        and total_coeffs == expected_support
        and correction_coeffs == expected_correction
        and aggregate_coeffs == expected_aggregate
    )
    print("status: PASSOU" if status else "status: FALHOU")
    print("limite: ajuste por orbitas e assinaturas em amostra finita; nao substitui prova simbolica")
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(run())
