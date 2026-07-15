#!/usr/bin/env python3
"""Validacao exata de K3/K4 em grafos de Paley P_p.

Escopo:
- p primo, p == 1 mod 4.
- Contagem direta de cliques em P_p.
- Comparacao com as formulas fechadas de Dawsey-McCarthy 2020,
  Corolarios 2.3 e 2.10 para k=2.

Este script nao valida a ponte Legendre-Frobenius. Ele valida a base
combinatoria pequena que sera usada antes de subir para c5+.
"""

from __future__ import annotations

from itertools import combinations
from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73]


def is_prime_trial(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def quadratic_residues(p: int) -> set[int]:
    return {(x * x) % p for x in range(1, p)}


def is_paley_edge(a: int, b: int, residues: set[int], p: int) -> bool:
    return ((a - b) % p) in residues


def count_k_cliques_direct(p: int, k: int) -> int:
    residues = quadratic_residues(p)
    total = 0
    for vertices in combinations(range(p), k):
        if all(is_paley_edge(a, b, residues, p) for a, b in combinations(vertices, 2)):
            total += 1
    return total


def representation_sum_two_squares_with_even_y(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y == y2 and y % 2 == 0:
            return x, y
    raise ValueError(f"nao encontrou p=x^2+y^2 com y par para p={p}")


def k3_formula_paley(p: int) -> int:
    numerator = p * (p - 1) * (p - 5)
    assert numerator % 48 == 0
    return numerator // 48


def k4_formula_paley(p: int) -> tuple[int, int, int]:
    x, y = representation_sum_two_squares_with_even_y(p)
    numerator = p * (p - 1) * (((p - 9) ** 2) - 4 * y * y)
    denominator = (2**9) * 3
    assert numerator % denominator == 0
    return numerator // denominator, x, y


def validate() -> int:
    print("[VALIDACAO]")
    print("hipotese: formulas fechadas de K3/K4(P_p) batem com contagem direta de cliques")
    print("arquivo_teorico: referencias/FICHAMENTO_ESTADO_DA_ARTE.md")
    print("arquivo_teste: validacoes/validacao_c3_c4_character_sums.py")
    print("fonte_formula: Dawsey-McCarthy 2020, Corolarios 2.3 e 2.10")
    print("entrada: p em", PRIMES)
    print("nivel_rigor: R1")
    print()

    all_ok = True

    for p in PRIMES:
        prime_ok = is_prime_trial(p)
        congruence_ok = p % 4 == 1
        print(f"[p={p}]")
        print(f"ground_truth_local: is_prime={prime_ok}; p_mod_4={p % 4}")
        if not (prime_ok and congruence_ok):
            print("status: FALHOU")
            print("observacoes: p precisa ser primo e congruente a 1 mod 4")
            print()
            all_ok = False
            continue

        direct_k3 = count_k_cliques_direct(p, 3)
        formula_k3 = k3_formula_paley(p)
        direct_k4 = count_k_cliques_direct(p, 4)
        formula_k4, x, y = k4_formula_paley(p)

        diff_k3 = direct_k3 - formula_k3
        diff_k4 = direct_k4 - formula_k4
        status = "PASSOU" if diff_k3 == 0 and diff_k4 == 0 else "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print("representacao: p = x^2 + y^2 com y par")
        print(f"x: {x}")
        print(f"y: {y}")
        print("resultado_esperado_K3: p(p-1)(p-5)/48")
        print(f"resultado_obtido_K3_formula: {formula_k3}")
        print(f"resultado_obtido_K3_direto: {direct_k3}")
        print(f"diferenca_K3: {diff_k3}")
        print("resultado_esperado_K4: p(p-1)((p-9)^2-4y^2)/(2^9*3)")
        print(f"resultado_obtido_K4_formula: {formula_k4}")
        print(f"resultado_obtido_K4_direto: {direct_k4}")
        print(f"diferenca_K4: {diff_k4}")
        print(f"status: {status}")
        if p == 5 and direct_k3 == 0:
            print("observacoes: sanity check K3(P_5)=0 confirmado")
        if p == 17 and direct_k4 == 0:
            print("observacoes: sanity check K4(P_17)=0 confirmado")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite_da_validacao: apenas Paley primo p == 1 mod 4; nao valida c5, c6, c7 nem ponte Legendre")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(validate())
