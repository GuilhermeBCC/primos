#!/usr/bin/env python3
"""Audita por fibra a reducao N_D -> traco de Legendre -> Se."""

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


def nd_direct(p: int, d: int) -> int:
    return sum(legendre((u * u - d) * ((u + 2) ** 2 - d), p) for u in range(p))


def q_polynomial(t: int, d: int, p: int) -> int:
    return (t * t - 2 * (1 + d) * t + (1 - d) ** 2) % p


def legendre_sum(p: int, lam: int) -> int:
    return sum(legendre(x * (x - 1) * (x - lam), p) for x in range(p))


def run() -> int:
    print("[AUDITORIA_ND_PARA_IDENTIDADE_TRANSFORMADA]")
    print("hipotese: N_D reduz por 2-isogenia a Legendre com lambda=1/(1-D)")
    print("arquivo_teorico: teorias/auditoria_ND_para_identidade_transformada_v1.md")
    print("arquivo_teste: validacoes/auditoria_ND_para_identidade_transformada.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: zero falhas por D em todas as etapas")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_table(p)
        failures = {"quadratica": 0, "isogenia": 0, "escala": 0, "s3": 0, "final": 0}
        weighted_nd = (0, 0)
        transformed = (-1, 0)
        n0 = nd_direct(p, 0)
        n1 = nd_direct(p, 1)
        singular_ok = n0 == p - 2 and n1 == -2

        for d in range(p):
            nd = nd_direct(p, d)
            weighted_nd = add(weighted_nd, scale(nd, b_character(table, d, p)))
            if d in (0, 1):
                continue

            quadratic_sum = sum(legendre(q_polynomial(t, d, p), p) for t in range(p))
            td = sum(legendre(t * q_polynomial(t, d, p), p) for t in range(p))
            if quadratic_sum != -1 or nd != -1 + td:
                failures["quadratica"] += 1

            eprime = sum(legendre(x * (x + 1) * (x + d), p) for x in range(p))
            if td != eprime:
                failures["isogenia"] += 1

            lam0 = pow(d, -1, p)
            s0 = legendre_sum(p, lam0)
            if eprime != legendre(d, p) * s0:
                failures["escala"] += 1

            c = (1 - d) % p
            lam = pow(c, -1, p)
            slam = legendre_sum(p, lam)
            s3_factor = legendre(1 - lam0, p)
            if slam != s3_factor * s0:
                failures["s3"] += 1

            expected = -1 + legendre(c, p) * slam
            if nd != expected:
                failures["final"] += 1

            a_lam = -slam
            transformed = add(
                transformed,
                scale(-a_lam, b_character(table, lam * (lam - 1), p)),
            )

        total_failures = sum(failures.values())
        transform_ok = weighted_nd == transformed
        ok = singular_ok and total_failures == 0 and transform_ok
        all_ok = all_ok and ok
        print(
            f"p={p:3d} N0={n0:4d} N1={n1:3d} singulares={singular_ok} "
            f"falhas={failures} transformada={transform_ok} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: fecha N_D -> Se; nao audita a reparametrizacao anterior (A,B) -> (D,u)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
