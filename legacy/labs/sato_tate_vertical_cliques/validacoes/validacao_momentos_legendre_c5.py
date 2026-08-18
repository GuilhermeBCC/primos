#!/usr/bin/env python3
"""Validacao beta da ponte c5 - Legendre.

Valida:
1. c3(Gamma) direto na vizinhanca comum da aresta {0,1}.
2. Formula de c3(Gamma) via T5(p) = sum chi(v) a_v^2 + p - 3.
3. Incidencia K5(P_p) = p(p-1)c3(Gamma)/40.
4. Contagem direta de K5 em primos pequenos selecionados.

Nao valida c6/c7/W3 nem modularidade.
"""

from __future__ import annotations

from itertools import combinations
from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
DIRECT_K5_PRIMES = {29, 37, 41, 53}


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def is_edge(a: int, b: int, p: int) -> bool:
    return chi(a - b, p) == 1


def count_cliques(vertices: list[int] | range, k: int, p: int) -> int:
    total = 0
    for vs in combinations(vertices, k):
        if all(is_edge(a, b, p) for a, b in combinations(vs, 2)):
            total += 1
    return total


def common_neighborhood_01(p: int) -> list[int]:
    return [v for v in range(p) if v not in (0, 1) and is_edge(v, 0, p) and is_edge(v, 1, p)]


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


def c3_gamma_formula_from_t5(p: int) -> tuple[int, int, int, int]:
    a, b = representation_odd_even(p)
    u = a * a - b * b
    t5 = t5_moment(p)
    rhs = p**3 - 54 * p * p + 866 * p - 3579 + 12 * u * (p - 19) + 15 * t5
    assert rhs % 3072 == 0
    return rhs // 3072, u, t5, rhs


def k5_from_c3_gamma(p: int, c3_gamma: int) -> int:
    numerator = p * (p - 1) * c3_gamma
    assert numerator % 40 == 0
    return numerator // 40


def validate() -> int:
    print("[VALIDACAO]")
    print("hipotese: c3(Gamma) e K5(P_p) sao recuperados pelo momento vertical torcido T5")
    print("arquivo_teorico: teorias/ponte_legendre_cliques_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_momentos_legendre_c5.py")
    print("entrada: p em", PRIMES)
    print("nivel_rigor: R1")
    print("resultado_esperado: diferenca exata zero")
    print()

    all_ok = True
    for p in PRIMES:
        gamma = common_neighborhood_01(p)
        c3_direct = count_cliques(gamma, 3, p)
        c3_formula, u, t5, rhs = c3_gamma_formula_from_t5(p)
        k5_edge = k5_from_c3_gamma(p, c3_direct)
        k5_direct = count_cliques(range(p), 5, p) if p in DIRECT_K5_PRIMES else None

        diff_c3 = c3_direct - c3_formula
        diff_k5 = None if k5_direct is None else k5_edge - k5_direct
        status = "PASSOU" if diff_c3 == 0 and (diff_k5 in (None, 0)) else "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print(f"[p={p}]")
        print(f"p_mod_4: {p % 4}")
        print(f"|Gamma|: {len(gamma)}")
        print(f"u: {u}")
        print(f"T5: {t5}")
        print(f"rhs_formula_c3Gamma: {rhs}")
        print(f"c3Gamma_direto: {c3_direct}")
        print(f"c3Gamma_formula_T5: {c3_formula}")
        print(f"diferenca_c3Gamma: {diff_c3}")
        print("K5_formula_incidencia: p(p-1)c3Gamma/40")
        print(f"K5_por_incidencia: {k5_edge}")
        if k5_direct is not None:
            print(f"K5_direto: {k5_direct}")
            print(f"diferenca_K5: {diff_k5}")
        else:
            print("K5_direto: NAO_EXECUTADO")
            print("observacoes_K5: contagem direta omitida por custo; incidencia usa transitividade por arestas")
        print(f"status: {status}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite_da_validacao: primos pequenos; nao valida c6/c7/W3 nem precedencia literaria")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(validate())
