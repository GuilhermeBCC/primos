#!/usr/bin/env python3
"""Valida a interpretacao de N_D como traco torcido de Legendre.

Para

  N_D = sum_u chi((u^2-D)((u+2)^2-D)),

a mudanca v=u+1 leva a quartica

  ((v-1)^2-D)((v+1)^2-D).

Para D != 0,1, esta quartica define uma curva de genero 1. A validacao
testa a formula experimental/formal candidata:

  N_D = -1 - chi(1-D) a_lambda,
  lambda = 1/(1-D),
  a_lambda = -sum_x chi(x(x-1)(x-lambda)).

Tambem testa os casos singulares N_0=p-2 e N_1=-2, e a transformacao
da soma Selberg por fibras:

  sum_D rho^-1(D) N_D
  = -1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1)) a_lambda.
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]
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


def rho_inv(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    return conj(rho(table, x, p))


def fiber_quartic(p: int, d: int) -> int:
    total = 0
    for u in range(p):
        total += legendre((u * u - d) * ((u + 2) * (u + 2) - d), p)
    return total


def legendre_trace(p: int, lam: int) -> int:
    total = 0
    for x in range(p):
        total += legendre(x * (x - 1) * (x - lam), p)
    return -total


def jacobi_square_inv(p: int, table: list[int | None]) -> tuple[int, int]:
    j = (0, 0)
    for x in range(p):
        j = add(j, mul(rho_inv(table, x, p), rho_inv(table, 1 - x, p)))
    return mul(j, j)


def total_from_fibers(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for d in range(p):
        total = add(total, mul_int(fiber_quartic(p, d), rho_inv(table, d, p)))
    return total


def total_from_legendre_transform(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (-1, 0)
    for lam in range(1, p):
        if lam == 1:
            continue
        a_lam = legendre_trace(p, lam)
        weight = rho_inv(table, lam * (lam - 1), p)
        total = add(total, mul_int(-a_lam, weight))
    return total


def expected_nd(p: int, d: int) -> int:
    if d % p == 0:
        return p - 2
    if d % p == 1:
        return -2
    lam = pow((1 - d) % p, -1, p)
    return -1 - legendre(1 - d, p) * legendre_trace(p, lam)


def run() -> int:
    print("[VALIDACAO_ND_LEGENDRE_TRANSFORM]")
    print("hipotese: N_D = -1 - chi(1-D)a_{1/(1-D)} para D != 0,1")
    print("casos_singulares: N_0=p-2, N_1=-2")
    print("arquivo_teorico: teorias/prova_beta_ND_legendre_v1.md")
    print("arquivo_teste: validacoes/validacao_ND_legendre_transform.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        nd_ok = True
        first_failure = None
        for d in range(p):
            got = fiber_quartic(p, d)
            want = expected_nd(p, d)
            if got != want:
                nd_ok = False
                first_failure = (d, got, want)
                break

        total_fib = total_from_fibers(p, table)
        total_leg = total_from_legendre_transform(p, table)
        target = jacobi_square_inv(p, table)
        total_ok = total_fib == total_leg == target
        ok = nd_ok and total_ok
        all_ok = all_ok and ok

        print(
            f"p={p:3d} N0={fiber_quartic(p, 0):4d} N1={fiber_quartic(p, 1):4d} "
            f"total_fib={total_fib!s:>12s} total_leg={total_leg!s:>12s} "
            f"Jrho_inv^2={target!s:>12s} nd_ok={nd_ok} total_ok={total_ok} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )
        if first_failure is not None:
            d, got, want = first_failure
            print(f"  primeira_falha: D={d} obtido={got} esperado={want}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print(
        "limite: valida a identidade de tracos e a transformada total; "
        "a isomorfia/twist ainda precisa ser escrita como prova simbolica completa"
    )
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
