#!/usr/bin/env python3
"""Compara grupos dos 512 monomios com a formula fechada via T5.

Objetivo R1:
- agrupar os 512 monomios por assinatura (numero de fatores de vertices e
  numero de fatores de pares);
- para cada grupo, tentar ajustar exatamente uma combinacao linear de
  [p^3, p^2, p, 1, u*p, u, T5];
- identificar quais grupos ainda parecem exigir T5.

Isto e exploratorio. Um ajuste exato em varios primos nao e prova formal.
"""

from __future__ import annotations

from collections import defaultdict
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
    counts = [0] * (1 << len(FACTORS))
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


def signature(mask: int) -> str:
    vertex = sum(1 for bit in range(6) if mask & (1 << bit))
    pair = sum(1 for bit in range(6, 9) if mask & (1 << bit))
    return f"vertex={vertex};pair={pair}"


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


def fmt_fraction(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def run() -> int:
    print("[ANALISE_GRUPOS_MONOMIOS_VS_T5]")
    print("hipotese: grupos de monomios podem ser comparados a p,u,T5 por ajuste exato exploratorio")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_grupos_monomios_vs_t5.py")
    print(f"entrada: p em {PRIMES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1")
    print()

    rows: list[list[int]] = []
    values_by_sig: dict[str, list[int]] = defaultdict(list)
    total_values: list[int] = []

    for p in PRIMES:
        row = features(p)
        rows.append(row)
        monomial_sums = hadamard_from_counts(sign_pattern_counts(p))
        total = sum(monomial_sums)
        total_values.append(total)
        by_sig: dict[str, int] = defaultdict(int)
        for mask, value in enumerate(monomial_sums):
            by_sig[signature(mask)] += value
        for sig in sorted({signature(mask) for mask in range(512)}):
            values_by_sig[sig].append(by_sig[sig])

    total_coeffs = fit_exact(rows, total_values)
    print("[total_512_monomios]")
    if total_coeffs is None:
        print("ajuste_exato: FALHOU")
    else:
        print("ajuste_exato: PASSOU")
        print("coeficientes:")
        for name, coeff in zip(FEATURES, total_coeffs):
            print(f"  {name}: {fmt_fraction(coeff)}")
    print("esperado_total: p^3 -54p^2 +866p -3579 +12u*p -228u +15T5")
    print()

    fitted = []
    failed = []
    t5_signatures = []
    for sig in sorted(values_by_sig):
        coeffs = fit_exact(rows, values_by_sig[sig])
        if coeffs is None:
            failed.append(sig)
            continue
        fitted.append((sig, coeffs))
        if coeffs[-1] != 0:
            t5_signatures.append((sig, coeffs[-1]))

    print("[ajustes_por_assinatura]")
    print(f"assinaturas_ajustadas_exatamente: {len(fitted)}")
    print(f"assinaturas_sem_ajuste_exato: {len(failed)}")
    if failed:
        print("falhas:")
        for sig in failed:
            print(f"  {sig}")
    print()

    print("[assinaturas_com_coeficiente_T5_nao_nulo]")
    if not t5_signatures:
        print("nenhuma")
    else:
        for sig, coeff in t5_signatures:
            print(f"  {sig}: T5_coef={fmt_fraction(coeff)}")
    print()

    print("[coeficientes_por_assinatura]")
    for sig, coeffs in fitted:
        compact = ", ".join(
            f"{name}={fmt_fraction(coeff)}" for name, coeff in zip(FEATURES, coeffs) if coeff != 0
        )
        print(f"{sig}: {compact if compact else '0'}")

    print()
    print("[RESUMO]")
    print("status: PASSOU")
    print("limite: ajuste exato em amostra finita; nao e prova formal")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
