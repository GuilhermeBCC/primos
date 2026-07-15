#!/usr/bin/env python3
"""Reduz a rota Fourier de J por transformada multiplicativa.

A validacao anterior escreveu:

  J = G(chi)^(-1) * sum_{t != 0} chi(t) H(t) H(-t),
  H(t)=sum_x chi(x(1-x)) psi(tx).

Neste teste expandimos, para t != 0:

  H(t) = 1/(p-1) * sum_A G(A^-1) A(t) J(chi*A, chi),

onde A percorre os caracteres multiplicativos de F_p^*.
Depois aplicamos ortogonalidade na soma em t, obtendo uma soma unidimensional
em A. Isto nao prova a avaliacao final, mas reduz o alvo formal a uma
identidade de Gauss/Jacobi sem variaveis x,y,t livres.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61]
TOL = 1e-7


def legendre(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def primitive_root(p: int) -> int:
    factors = []
    n = p - 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in factors):
            return g
    raise ValueError(f"sem raiz primitiva para p={p}")


def discrete_logs(p: int) -> list[int | None]:
    g = primitive_root(p)
    logs: list[int | None] = [None] * p
    x = 1
    for m in range(p - 1):
        logs[x] = m
        x = (x * g) % p
    return logs


def char_value(logs: list[int | None], k: int, x: int, p: int) -> complex:
    x %= p
    if x == 0:
        return 0j
    n = p - 1
    exponent = logs[x]
    assert exponent is not None
    return cmath.exp(2j * math.pi * (k % n) * exponent / n)


def gauss_sum(logs: list[int | None], k: int, p: int) -> complex:
    zeta = cmath.exp(2j * math.pi / p)
    return sum(char_value(logs, k, x, p) * (zeta ** x) for x in range(p))


def jacobi_sum(logs: list[int | None], a: int, b: int, p: int) -> complex:
    return sum(char_value(logs, a, x, p) * char_value(logs, b, 1 - x, p) for x in range(p))


def direct_h_values(p: int) -> list[complex]:
    zeta = cmath.exp(2j * math.pi / p)
    out = []
    for t in range(p):
        out.append(sum(legendre(x * (1 - x), p) * (zeta ** (t * x)) for x in range(p)))
    return out


def h_multiplicative(logs: list[int | None], t: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    total = 0j
    for k in range(n):
        total += (
            gauss_sum(logs, -k, p)
            * char_value(logs, k, t, p)
            * jacobi_sum(logs, chi + k, chi, p)
        )
    return total / n


def j_fourier_from_h(p: int, h_values: list[complex]) -> complex:
    logs = discrete_logs(p)
    n = p - 1
    chi = n // 2
    g_chi = gauss_sum(logs, chi, p)
    numerator = sum(legendre(t, p) * h_values[t] * h_values[(-t) % p] for t in range(1, p))
    return numerator / g_chi


def j_reduced_character_sum(logs: list[int | None], p: int) -> complex:
    n = p - 1
    chi = n // 2
    g_chi = gauss_sum(logs, chi, p)
    total = 0j
    for k in range(n):
        ell = (chi - k) % n
        total += (
            gauss_sum(logs, -k, p)
            * gauss_sum(logs, -ell, p)
            * jacobi_sum(logs, chi + k, chi, p)
            * jacobi_sum(logs, chi + ell, chi, p)
            * char_value(logs, ell, -1, p)
        )
    return total / (n * g_chi)


def j_direct(p: int) -> int:
    return sum(
        legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
        for x in range(p)
        for y in range(p)
    )


def run() -> int:
    print("[VALIDACAO_REDUCAO_MULTIPLICATIVA_HT]")
    print("hipotese: H(t) expande por Gauss/Jacobi e a soma em t reduz por ortogonalidade multiplicativa")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_reducao_multiplicativa_Ht.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        h_direct = direct_h_values(p)
        max_h_error = max(abs(h_direct[t] - h_multiplicative(logs, t, p)) for t in range(1, p))
        j_direct_value = j_direct(p)
        j_fourier = j_fourier_from_h(p, h_direct)
        j_reduced = j_reduced_character_sum(logs, p)
        err_fourier = abs(j_fourier.real - j_direct_value) + abs(j_fourier.imag)
        err_reduced = abs(j_reduced.real - j_direct_value) + abs(j_reduced.imag)
        ok = max_h_error < TOL and err_fourier < TOL and err_reduced < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct_value:6d} "
            f"max_erro_H={max_h_error:.2e} "
            f"erro_fourier={err_fourier:.2e} "
            f"erro_reduzido={err_reduced:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: usa complexos aproximados; a prova formal ainda precisa avaliar a soma unidimensional de Gauss/Jacobi")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
