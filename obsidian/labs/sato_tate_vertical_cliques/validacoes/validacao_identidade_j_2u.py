#!/usr/bin/env python3
"""Valida a identidade auxiliar J=2u.

Identidade alvo:

  J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u,

onde p=a^2+b^2, a impar, b par, u=a^2-b^2.

A mesma soma tambem pode ser escrita como momento linear torcido da familia de
Legendre:

  J(p) = - sum_v chi(v(v-1)) a_v,
  a_v = - sum_x chi(x(x-1)(x-v)).

Esta validacao nao prova a identidade. Ela fixa normalizacao e fornece casos
exatos para a prova beta por Jacobi/Jacobsthal.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241]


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


def j_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += chi(x * (x - 1) * y * (y - 1) * (x - y), p)
    return total


def j_via_legendre(p: int) -> int:
    return -sum(chi(v * (v - 1), p) * legendre_trace(v, p) for v in range(p))


def run() -> int:
    print("[VALIDACAO_IDENTIDADE_J_2U]")
    print("hipotese: J=sum chi(x(x-1)y(y-1)(x-y)) coincide com 2u")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_identidade_j_2u.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b
        direct = j_direct(p)
        via_legendre = j_via_legendre(p)
        expected = 2 * u
        ok = direct == via_legendre == expected
        all_ok = all_ok and ok
        print(
            f"p={p:3d} a={a:3d} b={b:3d} u={u:5d} "
            f"J_direto={direct:6d} J_legendre={via_legendre:6d} "
            f"esperado={expected:6d} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: validacao exata em amostra finita; falta prova por Jacobi/Jacobsthal")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
