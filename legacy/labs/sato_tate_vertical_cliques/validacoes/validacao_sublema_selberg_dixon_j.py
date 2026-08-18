#!/usr/bin/env python3
"""Valida o sublema beta Selberg/Dixon para a ponte global de J.

Para p == 1 mod 4, chi quadratico e rho^2=chi, o alvo formal e:

  S(chi,chi,chi)
  = sum_{x,y} chi(x(1-x)y(1-y)(x-y))
  = J(rho,rho)^2 + J(rho^-1,rho^-1)^2.

Esta validacao nao prova o teorema de Selberg/Dixon finito; ela apenas
confirma, em aritmetica exata de inteiros gaussianos, que a forma candidata
do sublema e exatamente a ponte global observada.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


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


def quartic_exponents(p: int) -> list[int | None]:
    g = primitive_root(p)
    table: list[int | None] = [None] * p
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] + w[0], z[1] + w[1]


def mul(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def conj(z: tuple[int, int]) -> tuple[int, int]:
    return z[0], -z[1]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def jacobi_rho_rho(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(rho(table, x, p), rho(table, 1 - x, p)))
    return total


def j_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += legendre(x * (1 - x) * y * (1 - y) * (x - y), p)
    return total


def representation_odd_even(p: int) -> tuple[int, int]:
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a, b
        if b % 2 == 1 and a % 2 == 0:
            return b, a
    raise ValueError(f"sem representacao p=a^2+b^2 para p={p}")


def run() -> int:
    print("[VALIDACAO_SUBLEMA_SELBERG_DIXON_J]")
    print("hipotese: S(chi,chi,chi)=J(rho,rho)^2 + J(rho^-1,rho^-1)^2")
    print("arquivo_teorico: teorias/prova_beta_lema_global_selberg_dixon_j_v1.md")
    print("arquivo_teste: validacoes/validacao_sublema_selberg_dixon_j.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        a, b = representation_odd_even(p)
        u = a * a - b * b
        jr = jacobi_rho_rho(p, table)
        jr2 = mul(jr, jr)
        conjugate_square = mul(conj(jr), conj(jr))
        candidate = add(jr2, conjugate_square)
        direct = j_direct(p)
        ok = candidate[1] == 0 and candidate[0] == direct == 2 * u
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={direct:6d} Jrho={jr!s:>12s} "
            f"Jrho2={jr2!s:>12s} soma_conj={candidate!s:>12s} "
            f"2u={2*u:6d} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a forma do sublema; falta citar ou demonstrar a avaliacao Selberg/Dixon finita")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
