#!/usr/bin/env python3
"""Simplifica U(A) usando J(C,D)=G(C)G(D)/G(CD).

Para A generico e B=chi*A^-1:

  U(A)=gamma(A^-1)gamma(B^-1)j(chi A,chi)j(chi B,chi)B(-1)/gamma(chi).

Como:
  B^-1 = chi*A
  chi*B = A^-1

e J(C,D)=G(C)G(D)/G(CD), esperamos:

  U(A) =
    G(A^-1)^2 G(chi A)^2 G(chi) B(-1)
    / (G(A) G(B) p^(3/2)).

Esta validacao reduz o alvo de traco para uma expressao apenas em Gauss sums.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
TOL = 1e-7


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
    logs: list[int | None] = [None] * p
    g = primitive_root(p)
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


def u_phase_jacobi(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    b = (chi - k) % n
    sqrt_p = math.sqrt(p)
    return (
        (gauss_sum(logs, -k, p) / sqrt_p)
        * (gauss_sum(logs, -b, p) / sqrt_p)
        * (jacobi_sum(logs, chi + k, chi, p) / sqrt_p)
        * (jacobi_sum(logs, chi + b, chi, p) / sqrt_p)
        * char_value(logs, b, -1, p)
        / (gauss_sum(logs, chi, p) / sqrt_p)
    )


def u_phase_gauss_only(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    b = (chi - k) % n
    return (
        gauss_sum(logs, -k, p)
        * gauss_sum(logs, -k, p)
        * gauss_sum(logs, chi + k, p)
        * gauss_sum(logs, chi + k, p)
        * gauss_sum(logs, chi, p)
        * char_value(logs, b, -1, p)
        / (gauss_sum(logs, k, p) * gauss_sum(logs, b, p) * (p ** 1.5))
    )


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def run() -> int:
    print("[VALIDACAO_SIMPLIFICACAO_UA_POR_GAUSS]")
    print("hipotese: U(A) reduz a expressao apenas em Gauss sums via J(C,D)=G(C)G(D)/G(CD)")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_simplificacao_UA_por_gauss.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        max_error = 0.0
        max_mod_error = 0.0
        for k in generic_indices(p):
            u_j = u_phase_jacobi(logs, k, p)
            u_g = u_phase_gauss_only(logs, k, p)
            max_error = max(max_error, abs(u_j - u_g))
            max_mod_error = max(max_mod_error, abs(abs(u_g) - 1))
        ok = max_error < TOL and max_mod_error < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} genericos={len(generic_indices(p)):3d} "
            f"erro_gauss={max_error:.2e} erro_mod={max_mod_error:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: U(A) pode ser estudado como produto/razao de Gauss sums; proximo passo e Hasse-Davenport")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
