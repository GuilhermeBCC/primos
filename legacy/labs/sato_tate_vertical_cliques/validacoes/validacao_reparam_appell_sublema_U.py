#!/usr/bin/env python3
"""Valida a reparametrizacao Appell do sublema U.

Sublema anterior:

  U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x)).

Com lambda = x*y, e usando chi(x^2)=1 para x != 0, obtemos:

  U = sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy).

Os termos com x=0 sao nulos dos dois lados pela convencao B(0)=chi(0)=0.
Esta forma e uma soma tipo Appell/Selberg e isola o alvo para prova ou
referencia primaria.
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


def u_original(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for lam in range(p):
        weight_lam = mul(char_b(table, lam, p), char_b(table, 1 - lam, p))
        for x in range(p):
            kernel = legendre(x * (1 - x) * (lam - x), p)
            total = add(total, mul_int(kernel, weight_lam))
    return total


def u_appell(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        wx = mul_int(legendre(1 - x, p), char_b(table, x, p))
        for y in range(p):
            wy = mul_int(legendre(1 - y, p), char_b(table, y, p))
            total = add(total, mul(mul(wx, wy), char_b(table, 1 - x * y, p)))
    return total


def run() -> int:
    print("[VALIDACAO_REPARAM_APPELL_SUBLEMA_U]")
    print("hipotese: U(lambda,x) = U_appell(x,y) por lambda=x*y")
    print("arquivo_teorico: teorias/prova_beta_reparam_appell_sublema_U_v1.md")
    print("arquivo_teste: validacoes/validacao_reparam_appell_sublema_U.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        u1 = u_original(p, table)
        u2 = u_appell(p, table)
        b_minus_1 = char_b(table, -1, p)
        j = jacobi_b_b(p, table)
        target = mul(b_minus_1, add(mul(j, j), (1, 0)))
        ok = u1 == u2 == target
        all_ok = all_ok and ok
        print(
            f"p={p:3d} U_original={u1!s:>12s} U_appell={u2!s:>12s} "
            f"B(-1)(J^2+1)={target!s:>12s} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a reparametrizacao Appell; ainda falta avaliacao fechada da soma Appell")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
