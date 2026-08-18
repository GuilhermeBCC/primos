#!/usr/bin/env python3
"""Valida o sublema dos termos excepcionais T(1)+T(chi).

Na soma unidimensional em caracteres:

  T(A)=G(A^-1)G(B^-1)J(chi A,chi)J(chi B,chi)B(-1)/((p-1)G(chi)),
  B=chi A^-1.

Para p == 1 mod 4 e caracteres multiplicativos estendidos por zero:

  G(1) = -1
  chi(-1) = 1
  J(chi,chi) = -1
  J(1,chi) = -1

Logo:

  T(1) = -1/(p-1)
  T(chi) = -1/(p-1)
  T(1)+T(chi) = -2/(p-1).

Esta validacao audita os fatores separadamente para evitar que a igualdade
seja apenas um efeito de cancelamento numerico no teste global.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
TOL = 1e-8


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


def term_t(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    b = (chi - k) % n
    return (
        gauss_sum(logs, -k, p)
        * gauss_sum(logs, -b, p)
        * jacobi_sum(logs, chi + k, chi, p)
        * jacobi_sum(logs, chi + b, chi, p)
        * char_value(logs, b, -1, p)
        / ((p - 1) * gauss_sum(logs, chi, p))
    )


def run() -> int:
    print("[VALIDACAO_SUBLEMA_EXCEPCIONAIS_T1_TCHI]")
    print("hipotese: T(1)=T(chi)=-1/(p-1) por G(1), J(chi,chi) e J(1,chi)")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_sublema_excepcionais_T1_Tchi.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        expected = -1 / (p - 1)

        g1 = gauss_sum(logs, 0, p)
        j_chi_chi = jacobi_sum(logs, chi, chi, p)
        j_1_chi = jacobi_sum(logs, 0, chi, p)
        chi_minus_one = char_value(logs, chi, -1, p)
        t1 = term_t(logs, 0, p)
        tchi = term_t(logs, chi, p)

        errors = [
            abs(g1 + 1),
            abs(j_chi_chi + 1),
            abs(j_1_chi + 1),
            abs(chi_minus_one - 1),
            abs(t1 - expected),
            abs(tchi - expected),
            abs(t1 + tchi - 2 * expected),
        ]
        ok = max(errors) < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} "
            f"G1={g1.real: .6f} Jcc={j_chi_chi.real: .6f} J1c={j_1_chi.real: .6f} "
            f"T1={t1.real: .10f} Tchi={tchi.real: .10f} "
            f"erro_max={max(errors):.2e} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: T(1)=T(chi)=-1/(p-1), portanto T(1)+T(chi)=-2/(p-1)")
    print("limite: validacao computacional do sublema; a prova formal deve citar as identidades padrao de Gauss/Jacobi")
    print("proximo_passo: atacar a avaliacao global de sum_{A!=1,chi} V(A)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
