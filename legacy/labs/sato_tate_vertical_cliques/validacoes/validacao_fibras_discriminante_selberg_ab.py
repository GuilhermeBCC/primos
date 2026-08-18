#!/usr/bin/env python3
"""Valida a reducao por fibras de discriminante da soma A,B.

Para a soma reduzida:

  Se = sum_{A,B} chi(AB) rho^-1((B-A-1)^2-4A),

fixe D=(B-A-1)^2-4A. Com u=B-A-1, temos:

  A=(u^2-D)/4,
  B=((u+2)^2-D)/4.

Como 16 e quadrado, a fibra ponderada e:

  N_D = sum_u chi((u^2-D)((u+2)^2-D)).

Esta validacao confirma:

  Se = sum_D N_D rho^-1(D)

e red-teama a hipotese de que N_D depende apenas de chi(D).
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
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


def fiber_direct(p: int, d: int) -> int:
    total = 0
    for a in range(p):
        for b in range(p):
            if ((b - a - 1) * (b - a - 1) - 4 * a - d) % p == 0:
                total += legendre(a * b, p)
    return total


def fiber_quartic(p: int, d: int) -> int:
    total = 0
    for u in range(p):
        total += legendre((u * u - d) * ((u + 2) * (u + 2) - d), p)
    return total


def total_from_ab(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for a in range(p):
        for b in range(p):
            d = ((b - a - 1) * (b - a - 1) - 4 * a) % p
            total = add(total, mul_int(legendre(a * b, p), rho_inv(table, d, p)))
    return total


def total_from_fibers(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for d in range(p):
        total = add(total, mul_int(fiber_quartic(p, d), rho_inv(table, d, p)))
    return total


def run() -> int:
    print("[VALIDACAO_FIBRAS_DISCRIMINANTE_SELBERG_AB]")
    print("hipotese: N_D=sum_u chi((u^2-D)((u+2)^2-D)) e Se=sum_D N_D rho^-1(D)")
    print("arquivo_teorico: teorias/prova_beta_fibras_discriminante_selberg_j_v1.md")
    print("arquivo_teste: validacoes/validacao_fibras_discriminante_selberg_ab.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        fiber_ok = all(fiber_direct(p, d) == fiber_quartic(p, d) for d in range(p))
        total_ab = total_from_ab(p, table)
        total_fib = total_from_fibers(p, table)
        by_chi: dict[int, set[int]] = {-1: set(), 0: set(), 1: set()}
        for d in range(p):
            by_chi[legendre(d, p)].add(fiber_quartic(p, d))
        simple_by_chi = all(len(values) <= 1 for values in by_chi.values())
        ok = fiber_ok and total_ab == total_fib and not simple_by_chi
        all_ok = all_ok and ok
        print(
            f"p={p:3d} total_ab={total_ab!s:>12s} total_fib={total_fib!s:>12s} "
            f"fiber_ok={fiber_ok} simple_by_chi={simple_by_chi} "
            f"N_D_chi-1={sorted(by_chi[-1])} N_D_chi1={sorted(by_chi[1])} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: a fibra por D vira soma quartica; nao depende apenas de chi(D)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
