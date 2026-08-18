#!/usr/bin/env python3
"""Testa a ponte global entre J e uma soma quartica separavel.

Para p == 1 mod 4 e rho^2=chi, a validacao anterior mostrou:

  J = 2 Re(J(rho,rho)^2).

Este teste separa o mecanismo em duas afirmacoes:

  S4 = sum_{x,y} rho(x(1-x)y(1-y)) = J(rho,rho)^2
  J  = S4 + conjugado(S4)

Tambem executa um red team: a igualdade nao deve ser usada como identidade
linha a linha em x, pois isso falha para varios p.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]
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


def s4_separable(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        for y in range(p):
            total = add(total, rho(table, x * (1 - x) * y * (1 - y), p))
    return total


def j_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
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


def row_counterexample(p: int, table: list[int | None], jr: tuple[int, int]) -> tuple[int, int, int] | None:
    for x in range(p):
        lhs = legendre(x * (1 - x), p) * sum(legendre(y * (1 - y) * (x - y), p) for y in range(p))
        rhs_pair = mul(rho(table, x * (1 - x), p), jr)
        rhs = 2 * rhs_pair[0]
        if lhs != rhs:
            return x, lhs, rhs
    return None


def run() -> int:
    print("[VALIDACAO_PONTE_QUARTICA_GLOBAL_J]")
    print("hipotese: J = S4 + conjugado(S4), com S4 = sum rho(x(1-x)y(1-y)) = J(rho,rho)^2")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_ponte_quartica_global_j.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        a, b = representation_odd_even(p)
        u = a * a - b * b
        jr = jacobi_rho_rho(p, table)
        jr_square = mul(jr, jr)
        s4 = s4_separable(p, table)
        j = j_direct(p)
        bridge = 2 * s4[0]
        row_fail = row_counterexample(p, table, jr)
        ok = s4 == jr_square and j == bridge == 2 * u and row_fail is not None
        all_ok = all_ok and ok
        print(
            f"p={p:3d} u={u:5d} J={j:6d} S4={s4!s:>12s} "
            f"Jrho2={jr_square!s:>12s} 2ReS4={bridge:6d} "
            f"row_red_team={row_fail} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: a ponte e global; o red team mostra que uma prova linha-a-linha em x seria falsa")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
