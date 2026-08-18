#!/usr/bin/env python3
"""Validacao de K3/K4(P_p) por expansao de caracteres.

Esta validacao e independente da contagem direta por listas de adjacencia:

K3(P_p) = p/6 * sum_{a,b in F_p^*, a != b}
          I(a) I(b) I(a-b)

K4(P_p) = p/24 * sum_{a,b,c in F_p^* distintos}
          I(a) I(b) I(c) I(a-b) I(a-c) I(b-c)

onde I(x) = (1 + chi(x))/2 para x != 0 e chi e o simbolo de Legendre.

A normalizacao usa translacao para fixar um vertice em 0. Cada clique nao
ordenado de tamanho k aparece k! / k = (k-1)! vezes apos fixar um vertice?
Mais diretamente: cada clique K3 tem 3 escolhas do vertice transladado para 0
e 2 ordenacoes dos vertices restantes, logo 6 representacoes ordenadas. A soma
com vertice fixo em 0, multiplicada por p, conta todas as translacoes. Dividir
por 6 recupera K3. Analogamente, K4 divide por 24.
"""

from __future__ import annotations

from itertools import combinations
from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73]


def legendre_symbol(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def edge_indicator_numerator(x: int, p: int) -> int:
    chi = legendre_symbol(x, p)
    if chi == 0:
        return 0
    return 1 + chi


def k3_character_expansion(p: int) -> int:
    numerator_sum = 0
    for a in range(1, p):
        for b in range(1, p):
            if a == b:
                continue
            numerator_sum += (
                edge_indicator_numerator(a, p)
                * edge_indicator_numerator(b, p)
                * edge_indicator_numerator(a - b, p)
            )
    denominator = 6 * (2**3)
    total = p * numerator_sum
    assert total % denominator == 0
    return total // denominator


def k4_character_expansion(p: int) -> int:
    numerator_sum = 0
    for a in range(1, p):
        for b in range(1, p):
            if b == a:
                continue
            for c in range(1, p):
                if c == a or c == b:
                    continue
                numerator_sum += (
                    edge_indicator_numerator(a, p)
                    * edge_indicator_numerator(b, p)
                    * edge_indicator_numerator(c, p)
                    * edge_indicator_numerator(a - b, p)
                    * edge_indicator_numerator(a - c, p)
                    * edge_indicator_numerator(b - c, p)
                )
    denominator = 24 * (2**6)
    total = p * numerator_sum
    assert total % denominator == 0
    return total // denominator


def count_k_cliques_direct(p: int, k: int) -> int:
    total = 0
    for vertices in combinations(range(p), k):
        ok = True
        for a, b in combinations(vertices, 2):
            if legendre_symbol(a - b, p) != 1:
                ok = False
                break
        if ok:
            total += 1
    return total


def representation_sum_two_squares_with_even_y(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y == y2 and y % 2 == 0:
            return x, y
    raise ValueError(f"nao encontrou p=x^2+y^2 com y par para p={p}")


def k3_closed_formula(p: int) -> int:
    return p * (p - 1) * (p - 5) // 48


def k4_closed_formula(p: int) -> tuple[int, int, int]:
    x, y = representation_sum_two_squares_with_even_y(p)
    return p * (p - 1) * (((p - 9) ** 2) - 4 * y * y) // ((2**9) * 3), x, y


def validate() -> int:
    print("[VALIDACAO]")
    print("hipotese: expansao por caracteres de K3/K4(P_p) bate com contagem direta e formulas fechadas")
    print("arquivo_teorico: referencias/FICHAMENTO_ESTADO_DA_ARTE.md")
    print("arquivo_teste: validacoes/validacao_c3_c4_character_expansion.py")
    print("entrada: p em", PRIMES)
    print("nivel_rigor: R1")
    print("metodo: soma de caracteres com vertice transladado para 0")
    print()

    all_ok = True
    for p in PRIMES:
        k3_chars = k3_character_expansion(p)
        k4_chars = k4_character_expansion(p)
        k3_direct = count_k_cliques_direct(p, 3)
        k4_direct = count_k_cliques_direct(p, 4)
        k3_closed = k3_closed_formula(p)
        k4_closed, x, y = k4_closed_formula(p)
        diffs = {
            "K3_chars_minus_direct": k3_chars - k3_direct,
            "K3_chars_minus_closed": k3_chars - k3_closed,
            "K4_chars_minus_direct": k4_chars - k4_direct,
            "K4_chars_minus_closed": k4_chars - k4_closed,
        }
        status = "PASSOU" if all(v == 0 for v in diffs.values()) else "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print(f"[p={p}]")
        print(f"p_mod_4: {p % 4}")
        print(f"sum_two_squares_even_y: x={x}; y={y}")
        print(f"K3_character_expansion: {k3_chars}")
        print(f"K3_direct: {k3_direct}")
        print(f"K3_closed: {k3_closed}")
        print(f"K4_character_expansion: {k4_chars}")
        print(f"K4_direct: {k4_direct}")
        print(f"K4_closed: {k4_closed}")
        for key, value in diffs.items():
            print(f"{key}: {value}")
        print(f"status: {status}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite_da_validacao: ainda nao avalia a formulacao 3F2 nem momentos de Frobenius")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(validate())
