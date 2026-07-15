#!/usr/bin/env python3
"""Valida a decomposicao split/irredutivel da Selberg quadratica.

Red team anterior:

  Se_full != J_ordered, mas 2 Se_split = J_ordered.

Esta validacao testa a estrutura mais forte:

  Se_full  = conjugado(J(rho,rho)^2)
  Se_split = Re(J(rho,rho)^2)
  Se_irred = Se_full - Se_split e puramente imaginaria.

Se isso passa, a prova do lema global fica reduzida a uma etapa precisa:
obter/citar a avaliacao Selberg total e justificar que o locus irredutivel
nao contribui para a parte real.
"""

from __future__ import annotations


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


def sub(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] - w[0], z[1] - w[1]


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


def jacobi_rho_rho(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(rho(table, x, p), rho(table, 1 - x, p)))
    return total


def j_ordered_split(p: int) -> int:
    return sum(
        legendre(x * (1 - x) * y * (1 - y) * (x - y), p)
        for x in range(p)
        for y in range(p)
    )


def selberg_full_quadratic(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for s in range(p):
        for t in range(p):
            disc = (s * s - 4 * t) % p
            mu = legendre(disc, p)
            term = mul_int(mu * legendre(t * (1 + s + t), p), rho(table, disc, p))
            total = add(total, term)
    return total


def selberg_split_unordered(p: int, table: list[int | None]) -> tuple[int, int]:
    seen = set()
    total = (0, 0)
    for x in range(p):
        for y in range(p):
            if x == y:
                continue
            s = (-(x + y)) % p
            t = (x * y) % p
            key = (s, t)
            if key in seen:
                continue
            seen.add(key)
            disc = ((x - y) * (x - y)) % p
            term = mul_int(legendre(t * (1 + s + t), p), rho(table, disc, p))
            total = add(total, term)
    return total


def run() -> int:
    print("[VALIDACAO_DECOMPOSICAO_SPLIT_IRRED_SELBERG_J]")
    print("hipotese: Se_full=conj(Jrho^2), Se_split=Re(Jrho^2), Se_irred puramente imaginaria")
    print("arquivo_teorico: teorias/prova_beta_split_selberg_j_v1.md")
    print("arquivo_teste: validacoes/validacao_decomposicao_split_irred_selberg_j.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        jr = jacobi_rho_rho(p, table)
        jr2 = mul(jr, jr)
        full = selberg_full_quadratic(p, table)
        split = selberg_split_unordered(p, table)
        irred = sub(full, split)
        ordered = j_ordered_split(p)
        expected_split = (jr2[0], 0)
        ok = (
            full == conj(jr2)
            and split == expected_split
            and irred[0] == 0
            and mul_int(2, split) == (ordered, 0)
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} Jrho2={jr2!s:>12s} Se_full={full!s:>12s} "
            f"Se_split={split!s:>10s} Se_irred={irred!s:>10s} "
            f"J_ordered={ordered:6d} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a decomposicao; a prova final ainda precisa citar/provar a avaliacao Selberg total")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
