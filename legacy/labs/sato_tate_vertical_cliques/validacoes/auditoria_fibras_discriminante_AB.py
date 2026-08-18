#!/usr/bin/env python3
"""Audita exaustivamente a bijecao (A,B) <-> (D,u)."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]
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


def b_character(table: list[int | None], value: int, p: int) -> tuple[int, int]:
    value %= p
    if value == 0:
        return (0, 0)
    log = table[value]
    assert log is not None
    return I_POWERS[3 * log % 4]


def add(a: tuple[int, int], b: tuple[int, int]) -> tuple[int, int]:
    return a[0] + b[0], a[1] + b[1]


def scale(value: int, z: tuple[int, int]) -> tuple[int, int]:
    return value * z[0], value * z[1]


def run() -> int:
    print("[AUDITORIA_FIBRAS_DISCRIMINANTE_AB]")
    print("hipotese: (A,B) <-> (D,u) e bijecao e preserva chi(AB)")
    print("arquivo_teorico: teorias/auditoria_fibras_discriminante_AB_v1.md")
    print("arquivo_teste: validacoes/auditoria_fibras_discriminante_AB.py")
    print(f"entrada: p em {PRIMES}, todos os p^2 pares")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_table(p)
        inv4 = pow(4, -1, p)
        seen: set[tuple[int, int]] = set()
        inverse_failures = 0
        weight_failures = 0
        sum_ab = (0, 0)
        sum_du = (0, 0)

        for a in range(p):
            for b in range(p):
                u = (b - a - 1) % p
                d = (u * u - 4 * a) % p
                seen.add((d, u))
                a_back = (u * u - d) * inv4 % p
                b_back = ((u + 2) ** 2 - d) * inv4 % p
                if (a_back, b_back) != (a, b):
                    inverse_failures += 1
                weight_ab = legendre(a * b, p)
                weight_du = legendre((u * u - d) * ((u + 2) ** 2 - d), p)
                if weight_ab != weight_du:
                    weight_failures += 1
                sum_ab = add(sum_ab, scale(weight_ab, b_character(table, d, p)))

        for d in range(p):
            for u in range(p):
                weight = legendre((u * u - d) * ((u + 2) ** 2 - d), p)
                sum_du = add(sum_du, scale(weight, b_character(table, d, p)))

        bijective = len(seen) == p * p and inverse_failures == 0
        total_ok = sum_ab == sum_du
        ok = bijective and weight_failures == 0 and total_ok
        all_ok = all_ok and ok
        print(
            f"p={p:3d} imagens={len(seen):5d}/{p*p:5d} inversa={inverse_failures} "
            f"pesos={weight_failures} total={total_ok} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: fecha (A,B)->(D,u)->N_D; nao audita a origem da soma dupla em A,B")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
