#!/usr/bin/env python3
"""Decompoe U(A)=T(A)/|T(A)| em fases normalizadas de Gauss/Jacobi.

Para A generico e B=chi*A^-1:

  T(A)=G(A^-1)G(B^-1)J(chi A,chi)J(chi B,chi)B(-1)/((p-1)G(chi)).

Com |T(A)|=p^(3/2)/(p-1), a unidade de fase deve ser:

  U(A)= gamma(A^-1) gamma(B^-1) j(chi A,chi) j(chi B,chi) B(-1) / gamma(chi),

onde gamma(C)=G(C)/sqrt(p) para C nao trivial e
j(C,D)=J(C,D)/sqrt(p) quando C,D,CD sao nao triviais.

Esta validacao explicita o produto de fases cujo traco real ainda precisa ser
avaliado formalmente.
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


def term_T(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    ell = (chi - k) % n
    return (
        gauss_sum(logs, -k, p)
        * gauss_sum(logs, -ell, p)
        * jacobi_sum(logs, chi + k, chi, p)
        * jacobi_sum(logs, chi + ell, chi, p)
        * char_value(logs, ell, -1, p)
    ) / (n * gauss_sum(logs, chi, p))


def phase_U_formula(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    ell = (chi - k) % n
    sqrt_p = math.sqrt(p)
    return (
        (gauss_sum(logs, -k, p) / sqrt_p)
        * (gauss_sum(logs, -ell, p) / sqrt_p)
        * (jacobi_sum(logs, chi + k, chi, p) / sqrt_p)
        * (jacobi_sum(logs, chi + ell, chi, p) / sqrt_p)
        * char_value(logs, ell, -1, p)
        / (gauss_sum(logs, chi, p) / sqrt_p)
    )


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def run() -> int:
    print("[VALIDACAO_DECOMPOSICAO_FASE_UA]")
    print("hipotese: U(A) e produto de fases normalizadas de Gauss/Jacobi")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_decomposicao_fase_UA.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        generic_modulus = (p ** 1.5) / n
        max_phase_error = 0.0
        max_unit_error = 0.0
        sample_real_parts = []
        for k in generic_indices(p):
            u_direct = term_T(logs, k, p) / generic_modulus
            u_formula = phase_U_formula(logs, k, p)
            max_phase_error = max(max_phase_error, abs(u_direct - u_formula))
            max_unit_error = max(max_unit_error, abs(abs(u_formula) - 1))
            if len(sample_real_parts) < 4:
                sample_real_parts.append(round(u_formula.real, 6))
        ok = max_phase_error < TOL and max_unit_error < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} genericos={len(generic_indices(p)):3d} "
            f"erro_fase={max_phase_error:.2e} erro_mod={max_unit_error:.2e} "
            f"amostra_ReU={sample_real_parts} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: Re(U(A)) deve ser tratado como traco real de produto normalizado de fases Gauss/Jacobi")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
