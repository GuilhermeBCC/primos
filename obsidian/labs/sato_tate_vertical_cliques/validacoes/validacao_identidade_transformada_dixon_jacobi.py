#!/usr/bin/env python3
"""Valida a forma Dixon/Jacobi da identidade transformada.

A etapa anterior deu:

  Se = -1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1)) a_lambda.

Com B=rho^-1 e

  a_lambda = -sum_x chi(x(1-x)(lambda-x)),

e usando B(lambda(lambda-1)) = B(-1)B(lambda)B(1-lambda), obtemos:

  Se = -1 + B(-1) U,

onde

  U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x)).

Logo a identidade desejada Se=J(B,B)^2 equivale a:

  U = B(-1)(J(B,B)^2 + 1).

Esta validacao confirma a equivalencia, os sinais e o termo excepcional +1.
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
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


def mul_int(a: int, z: tuple[int, int]) -> tuple[int, int]:
    return a * z[0], a * z[1]


def conj(z: tuple[int, int]) -> tuple[int, int]:
    return z[0], -z[1]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def char_b(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    return conj(rho(table, x, p))


def jacobi_b_b(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(char_b(table, x, p), char_b(table, 1 - x, p)))
    return total


def dixon_u(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for lam in range(p):
        weight_lam = mul(char_b(table, lam, p), char_b(table, 1 - lam, p))
        for x in range(p):
            kernel = legendre(x * (1 - x) * (lam - x), p)
            total = add(total, mul_int(kernel, weight_lam))
    return total


def transformed_sum(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (-1, 0)
    for lam in range(p):
        if lam in (0, 1):
            continue
        trace_sum = 0
        for x in range(p):
            trace_sum += legendre(x * (1 - x) * (lam - x), p)
        # a_lambda = -trace_sum; Se = -1 - B(lambda(lambda-1))a_lambda
        weight = char_b(table, lam * (lam - 1), p)
        total = add(total, mul_int(trace_sum, weight))
    return total


def run() -> int:
    print("[VALIDACAO_IDENTIDADE_TRANSFORMADA_DIXON_JACOBI]")
    print("hipotese: U = B(-1)(J(B,B)^2 + 1), B=rho^-1")
    print("arquivo_teorico: teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md")
    print("arquivo_teste: validacoes/validacao_identidade_transformada_dixon_jacobi.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        b_minus_1 = char_b(table, -1, p)
        j = jacobi_b_b(p, table)
        j2 = mul(j, j)
        u = dixon_u(p, table)
        dixon_target = mul(b_minus_1, add(j2, (1, 0)))
        se_from_u = add((-1, 0), mul(b_minus_1, u))
        se_direct = transformed_sum(p, table)
        ok = u == dixon_target and se_from_u == j2 and se_direct == j2
        all_ok = all_ok and ok
        print(
            f"p={p:3d} B(-1)={b_minus_1!s:>8s} U={u!s:>12s} "
            f"B(-1)(J^2+1)={dixon_target!s:>12s} "
            f"Se_U={se_from_u!s:>12s} Se_direct={se_direct!s:>12s} "
            f"J^2={j2!s:>12s} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a forma Dixon/Jacobi; ainda falta prova textual do sublema U")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
