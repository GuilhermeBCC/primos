#!/usr/bin/env python3
"""Valida a ponte A_ij <-> Jacobi sums em Parnami-Agrawal-Rajwade 1982.

O artigo define, para l | p-1:

    A_ij = #{v in F_p : chi(v)=zeta^i, chi(v+1)=zeta^j}
    J(i,j) = sum_v chi^i(v) chi^j(v+1)

Esta validacao checa:

    l^2 A_ab = sum_i sum_j zeta^(-ai-bj) J(i,j)

e as simetrias de A_ij listadas na introducao, em primos pequenos.
"""

from __future__ import annotations

import cmath
from math import pi


CASES = [
    (3, [7, 13, 19, 31, 37, 43]),
    (5, [11, 31, 41, 61, 71, 101]),
    (7, [29, 43, 71, 113, 127, 197]),
]


def prime_factors(n: int) -> list[int]:
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors


def primitive_root(p: int) -> int:
    factors = prime_factors(p - 1)
    for g in range(2, p):
        if all(pow(g, (p - 1) // factor, p) != 1 for factor in factors):
            return g
    raise ValueError(f"sem gerador para p={p}")


def discrete_logs(p: int, generator: int) -> dict[int, int]:
    logs = {}
    x = 1
    for exponent in range(p - 1):
        logs[x] = exponent
        x = x * generator % p
    return logs


def character_exponent(value: int, p: int, ell: int, logs: dict[int, int]) -> int | None:
    value %= p
    if value == 0:
        return None
    return logs[value] % ell


def aij_counts(p: int, ell: int, logs: dict[int, int]) -> list[list[int]]:
    counts = [[0 for _ in range(ell)] for _ in range(ell)]
    for v in range(p):
        i = character_exponent(v, p, ell, logs)
        j = character_exponent(v + 1, p, ell, logs)
        if i is not None and j is not None:
            counts[i][j] += 1
    return counts


def jacobi_sums(p: int, ell: int, logs: dict[int, int]) -> list[list[complex]]:
    zeta = cmath.exp(2j * pi / ell)
    values = [[0j for _ in range(ell)] for _ in range(ell)]
    for i in range(ell):
        for j in range(ell):
            total = 0j
            for v in range(p):
                ev = character_exponent(v, p, ell, logs)
                ew = character_exponent(v + 1, p, ell, logs)
                if ev is not None and ew is not None:
                    total += zeta ** ((i * ev + j * ew) % ell)
            values[i][j] = total
    return values


def recovered_aij(a: int, b: int, ell: int, jacobi: list[list[complex]]) -> int:
    zeta = cmath.exp(2j * pi / ell)
    total = 0j
    for i in range(ell):
        for j in range(ell):
            total += (zeta ** (-(a * i + b * j) % ell)) * jacobi[i][j]
    recovered = total / (ell * ell)
    if abs(recovered.imag) > 1e-8:
        raise AssertionError(f"parte imaginaria residual: {recovered}")
    return round(recovered.real)


def symmetry_orbit(i: int, j: int, ell: int) -> set[tuple[int, int]]:
    return {
        (i % ell, j % ell),
        (j % ell, i % ell),
        ((i - j) % ell, (-j) % ell),
        ((j - i) % ell, (-i) % ell),
        ((-i) % ell, (j - i) % ell),
        ((-j) % ell, (i - j) % ell),
    }


def validate_case(ell: int, p: int) -> tuple[bool, int, int]:
    generator = primitive_root(p)
    logs = discrete_logs(p, generator)
    counts = aij_counts(p, ell, logs)
    jacobi = jacobi_sums(p, ell, logs)

    transform_failures = 0
    for a in range(ell):
        for b in range(ell):
            if recovered_aij(a, b, ell, jacobi) != counts[a][b]:
                transform_failures += 1

    symmetry_failures = 0
    for i in range(ell):
        for j in range(ell):
            values = {counts[a][b] for a, b in symmetry_orbit(i, j, ell)}
            if len(values) != 1:
                symmetry_failures += 1

    return transform_failures == 0 and symmetry_failures == 0, transform_failures, symmetry_failures


def run() -> int:
    print("[VALIDACAO_PARNAMI_AIJ_JACOBI]")
    print("hipotese: A_ij de Parnami-Agrawal-Rajwade e recuperado por transformada finita dos Jacobi sums J(i,j)")
    print("arquivo_teorico: referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md")
    print("arquivo_teste: validacoes/validacao_parnami_aij_jacobi.py")
    print(f"entrada: {CASES}")
    print("nivel_rigor: R1 bibliografico/computacional")
    print()

    failures = 0
    for ell, primes in CASES:
        for p in primes:
            ok, transform_failures, symmetry_failures = validate_case(ell, p)
            print(f"[l={ell} p={p}]")
            print(f"transform_failures: {transform_failures}")
            print(f"symmetry_failures: {symmetry_failures}")
            print(f"status: {'PASSOU' if ok else 'FALHOU'}")
            print()
            if not ok:
                failures += 1

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("limite: valida a ponte A_ij/J(i,j); nao encontra formula direta para K5, c3(Gamma) ou T5")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
