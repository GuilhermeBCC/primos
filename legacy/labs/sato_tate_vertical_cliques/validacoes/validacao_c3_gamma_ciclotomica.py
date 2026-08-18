#!/usr/bin/env python3
"""Valida a forma ciclotomica/indicadora de c3(Gamma).

Esta validacao testa a identidade:

6 c3(Gamma) = sum_{x,y,z} G(x)G(y)G(z)R(x-y)R(x-z)R(y-z),

onde R(t) e o indicador de quadrado nao nulo e
G(v)=R(v)R(v-1).

Tambem compara com a formula beta via T5 para garantir compatibilidade com a
validacao anterior. Nao prova originalidade nem executa expansao simbolica.
"""

from __future__ import annotations

from itertools import combinations
from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def residue_indicator(x: int, p: int) -> int:
    value = chi(x, p)
    return (value + value * value) // 2


def gamma_indicator(v: int, p: int) -> int:
    return residue_indicator(v, p) * residue_indicator(v - 1, p)


def common_neighborhood_01(p: int) -> list[int]:
    return [v for v in range(p) if gamma_indicator(v, p) == 1]


def is_edge(a: int, b: int, p: int) -> bool:
    return residue_indicator(a - b, p) == 1


def c3_gamma_direct(p: int) -> int:
    gamma = common_neighborhood_01(p)
    return sum(1 for triple in combinations(gamma, 3) if all(is_edge(a, b, p) for a, b in combinations(triple, 2)))


def c3_gamma_indicator_ordered(p: int) -> int:
    total = 0
    gamma_values = [gamma_indicator(v, p) for v in range(p)]
    for x in range(p):
        gx = gamma_values[x]
        if gx == 0:
            continue
        for y in range(p):
            gy = gamma_values[y]
            if gy == 0:
                continue
            rxy = residue_indicator(x - y, p)
            if rxy == 0:
                continue
            for z in range(p):
                total += (
                    gx
                    * gy
                    * gamma_values[z]
                    * rxy
                    * residue_indicator(x - z, p)
                    * residue_indicator(y - z, p)
                )
    return total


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
    raise ValueError(f"nao encontrou p=a^2+b^2 com a impar e b par para p={p}")


def legendre_trace(v: int, p: int) -> int:
    return -sum(chi(x * (x - 1) * (x - v), p) for x in range(p))


def t5_moment(p: int) -> int:
    return sum(chi(v, p) * (legendre_trace(v, p) ** 2) for v in range(p) if v not in (0, 1)) + p - 3


def c3_gamma_formula_from_t5(p: int) -> tuple[int, int, int]:
    a, b = representation_odd_even(p)
    u = a * a - b * b
    t5 = t5_moment(p)
    rhs = p**3 - 54 * p * p + 866 * p - 3579 + 12 * u * (p - 19) + 15 * t5
    if rhs % 3072 != 0:
        raise AssertionError(f"rhs nao divisivel por 3072 para p={p}: {rhs}")
    return rhs // 3072, u, t5


def run() -> int:
    print("[VALIDACAO_C3_GAMMA_CICLOTOMICA]")
    print("hipotese: c3(Gamma) e uma soma ordenada de indicadores de residuos quadraticos")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_c3_gamma_ciclotomica.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print("resultado_esperado: diferenca exata zero")
    print()

    all_ok = True
    for p in PRIMES:
        gamma = common_neighborhood_01(p)
        direct = c3_gamma_direct(p)
        ordered = c3_gamma_indicator_ordered(p)
        if ordered % 6 != 0:
            raise AssertionError(f"soma ordenada nao divisivel por 6 para p={p}: {ordered}")
        indicator = ordered // 6
        formula_t5, u, t5 = c3_gamma_formula_from_t5(p)

        diff_indicator = indicator - direct
        diff_t5 = formula_t5 - direct
        status = "PASSOU" if diff_indicator == 0 and diff_t5 == 0 else "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print(f"[p={p}]")
        print(f"|Gamma|: {len(gamma)}")
        print(f"u: {u}")
        print(f"T5: {t5}")
        print(f"soma_ordenada_indicadores: {ordered}")
        print(f"c3Gamma_indicadores: {indicator}")
        print(f"c3Gamma_direto: {direct}")
        print(f"c3Gamma_formula_T5: {formula_t5}")
        print(f"diferenca_indicadores: {diff_indicator}")
        print(f"diferenca_T5: {diff_t5}")
        print(f"status: {status}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: valida identidade de indicadores; nao prova precedencia nem expansao simbolica completa")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
