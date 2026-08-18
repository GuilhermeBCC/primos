#!/usr/bin/env python3
"""Audita ponto a ponto Selberg total -> soma em coordenadas A,B."""

from __future__ import annotations


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


def legendre(value: int, p: int) -> int:
    value %= p
    if value == 0:
        return 0
    power = pow(value, (p - 1) // 2, p)
    return -1 if power == p - 1 else 1


def primitive_root(p: int) -> int:
    factors: list[int] = []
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


def quartic_table(p: int) -> list[int | None]:
    table: list[int | None] = [None] * p
    g = primitive_root(p)
    value = 1
    for exponent in range(p - 1):
        table[value] = exponent % 4
        value = value * g % p
    return table


def character(table: list[int | None], exponent: int, value: int, p: int) -> tuple[int, int]:
    value %= p
    if value == 0:
        return (0, 0)
    log = table[value]
    assert log is not None
    return I_POWERS[exponent * log % 4]


def add(a: tuple[int, int], b: tuple[int, int]) -> tuple[int, int]:
    return a[0] + b[0], a[1] + b[1]


def scale(value: int, z: tuple[int, int]) -> tuple[int, int]:
    return value * z[0], value * z[1]


def mobius_quadratic(discriminant: int, p: int) -> int:
    """Mobius de T^2+sT+t, classificada pelo discriminante."""
    return legendre(discriminant, p)


def run() -> int:
    print("[AUDITORIA_SELBERG_TOTAL_PARA_AB]")
    print("hipotese: a mudanca (s,t)->(A,B) preserva cada termo da Selberg total")
    print("arquivo_teorico: teorias/auditoria_selberg_total_para_AB_v1.md")
    print("arquivo_teste: validacoes/auditoria_selberg_total_para_AB.py")
    print(f"entrada: p em {PRIMES}, todos os p^2 pares")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_table(p)
        failures = 0
        d0_failures = 0
        seen: set[tuple[int, int]] = set()
        total_st = (0, 0)
        total_ab = (0, 0)
        for s in range(p):
            for t in range(p):
                d = (s * s - 4 * t) % p
                a = t
                b = (1 + s + t) % p
                seen.add((a, b))
                s_back = (b - a - 1) % p
                d_ab = ((b - a - 1) ** 2 - 4 * a) % p
                inverse_ok = s_back == s and d_ab == d

                mu = mobius_quadratic(d, p)
                term_st = scale(
                    mu * legendre(t * (1 + s + t), p),
                    character(table, 1, d, p),
                )
                term_ab = scale(
                    legendre(a * b, p),
                    character(table, 3, d_ab, p),
                )
                if not inverse_ok or term_st != term_ab:
                    failures += 1
                    if d == 0:
                        d0_failures += 1
                total_st = add(total_st, term_st)
                total_ab = add(total_ab, term_ab)

        bijective = len(seen) == p * p
        total_ok = total_st == total_ab
        ok = failures == 0 and d0_failures == 0 and bijective and total_ok
        all_ok = all_ok and ok
        print(
            f"p={p:3d} imagens={len(seen):5d}/{p*p:5d} falhas={failures} "
            f"falhas_D0={d0_failures} total={total_ok} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: fecha Selberg total -> soma A,B; nao audita ainda a passagem split -> J_ordered")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
