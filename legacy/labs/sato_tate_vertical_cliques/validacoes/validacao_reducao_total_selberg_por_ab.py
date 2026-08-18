#!/usr/bin/env python3
"""Testa a forma reduzida da Selberg total em coordenadas A,B.

Para c(T)=T^2+sT+t:

  c(0)=t,
  c(1)=1+s+t,
  D=s^2-4t.

Pondo A=t e B=1+s+t, obtemos s=B-A-1 e

  D=(B-A-1)^2-4A.

Como mu(c)=chi(D) para quadraticos monicos e rho^2=chi:

  mu(c)rho(D)=rho^-1(D).

Logo a Selberg total deve ser

  Se_full = sum_{A,B} chi(AB) rho^-1((B-A-1)^2-4A).

Esta validacao confirma a reducao e testa se a forma reduzida coincide com
J(rho^-1,rho^-1)^2 = conjugado(J(rho,rho)^2).
"""

from __future__ import annotations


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


def mul_int(a: int, z: tuple[int, int]) -> tuple[int, int]:
    return a * z[0], a * z[1]


def jacobi_rho_inv_rho_inv(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(rho_inv(table, x, p), rho_inv(table, 1 - x, p)))
    return total


def selberg_st(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for s in range(p):
        for t in range(p):
            disc = (s * s - 4 * t) % p
            term = mul_int(legendre(disc, p) * legendre(t * (1 + s + t), p), rho(table, disc, p))
            total = add(total, term)
    return total


def selberg_ab_reduced(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for a in range(p):
        for b in range(p):
            disc = ((b - a - 1) * (b - a - 1) - 4 * a) % p
            term = mul_int(legendre(a * b, p), rho_inv(table, disc, p))
            total = add(total, term)
    return total


def run() -> int:
    print("[VALIDACAO_REDUCAO_TOTAL_SELBERG_POR_AB]")
    print("hipotese: Se_full=sum_AB chi(AB)rho^-1((B-A-1)^2-4A)=J(rho^-1,rho^-1)^2")
    print("arquivo_teorico: teorias/prova_beta_avaliacao_total_selberg_j_v1.md")
    print("arquivo_teste: validacoes/validacao_reducao_total_selberg_por_ab.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        se_st = selberg_st(p, table)
        se_ab = selberg_ab_reduced(p, table)
        ji = jacobi_rho_inv_rho_inv(p, table)
        target = mul(ji, ji)
        ok = se_st == se_ab == target
        all_ok = all_ok and ok
        print(
            f"p={p:3d} Se_st={se_st!s:>12s} Se_ab={se_ab!s:>12s} "
            f"Jrhoinv2={target!s:>12s} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a reducao A,B; ainda falta uma prova simbolica da soma reduzida")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
