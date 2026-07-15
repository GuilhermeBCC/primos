#!/usr/bin/env python3
"""Red team da identificacao Selberg: locus split versus soma total.

Patterson/Evans formulam Selberg sums sobre polinomios monicos de grau i.
O lema do lab usa uma soma sobre pares x,y em F_p, isto e, apenas o locus
split de quadraticos c(T)=(T-x)(T-y), com ordenacao dupla.

Este teste compara:

  J_split = sum_{x,y} chi(x(1-x)y(1-y)(x-y))

com a soma Selberg total candidata em quadraticos monicos:

  Se_full = sum_{c monico deg 2} mu(c) chi(c(0)c(1)) rho(D(c)).

Se os valores diferem, a referencia Selberg e precedente estrutural, mas nao
prova direta do lema sem uma etapa que remova/controle os quadraticos
irredutiveis e a diferenca de normalizacao split/ordenado.
"""

from __future__ import annotations


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73]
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


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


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
            # c(T)=T^2+sT+t.  c(0)=t, c(1)=1+s+t.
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
    print("[RED_TEAM_SELBERG_SPLIT_VS_FULL]")
    print("hipotese: a soma Selberg total em quadraticos monicos coincide diretamente com J_split")
    print("arquivo_teste: validacoes/red_team_selberg_split_vs_full.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1 red team")
    print()

    direct_match_all = True
    for p in PRIMES:
        table = quartic_exponents(p)
        j = j_ordered_split(p)
        full = selberg_full_quadratic(p, table)
        split_unordered = selberg_split_unordered(p, table)
        doubled_split = mul_int(2, split_unordered)
        direct_match = full == (j, 0)
        split_match = doubled_split == (j, 0)
        direct_match_all = direct_match_all and direct_match
        print(
            f"p={p:3d} J_ordered={j:6d} Se_full={full!s:>12s} "
            f"2Se_split={doubled_split!s:>12s} "
            f"full_match={direct_match} split_match={split_match}"
        )

    print()
    print("[RESUMO]")
    if direct_match_all:
        print("status: PASSOU")
        print("conclusao: a Selberg total coincide diretamente com J_split na amostra")
    else:
        print("status: FALHOU_COMO_PROVA_DIRETA")
        print("conclusao: Selberg total nao e prova direta; usar apenas como precedencia estrutural ate controlar o locus split")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
