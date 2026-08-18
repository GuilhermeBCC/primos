#!/usr/bin/env python3
"""Audita termo a termo a passagem da identidade transformada para U."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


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


def mul(a: tuple[int, int], b: tuple[int, int]) -> tuple[int, int]:
    return a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]


def scale(value: int, z: tuple[int, int]) -> tuple[int, int]:
    return value * z[0], value * z[1]


def chi(table: list[int | None], value: int, p: int) -> int:
    return character(table, 2, value, p)[0]


def jacobi_bb(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(character(table, 3, x, p), character(table, 3, 1 - x, p)))
    return total


def run() -> int:
    print("[AUDITORIA_IDENTIDADE_TRANSFORMADA_PARA_U]")
    print("hipotese: Se=-1+B(-1)U vale termo a termo em lambda")
    print("arquivo_teorico: teorias/auditoria_identidade_transformada_para_U_v1.md")
    print("arquivo_teste: validacoes/auditoria_identidade_transformada_para_U.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: zero falhas locais e bordas nulas")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_table(p)
        b_minus_one = character(table, 3, -1, p)
        se_direct = (-1, 0)
        u = (0, 0)
        local_failures = 0
        boundary_ok = True
        for lam in range(p):
            trace_original = sum(chi(table, x * (x - 1) * (x - lam), p) for x in range(p))
            trace_rewritten = sum(chi(table, x * (1 - x) * (lam - x), p) for x in range(p))
            a_lambda = -trace_original
            weight_direct = character(table, 3, lam * (lam - 1), p)
            local_direct = scale(-a_lambda, weight_direct)
            beta_weight = mul(character(table, 3, lam, p), character(table, 3, 1 - lam, p))
            local_u = scale(trace_rewritten, beta_weight)
            local_rewritten = mul(b_minus_one, local_u)
            if trace_original != trace_rewritten or local_direct != local_rewritten:
                local_failures += 1
            if lam in (0, 1) and (local_direct != (0, 0) or local_rewritten != (0, 0)):
                boundary_ok = False
            se_direct = add(se_direct, local_direct)
            u = add(u, local_u)

        se_from_u = add((-1, 0), mul(b_minus_one, u))
        j = jacobi_bb(p, table)
        j2 = mul(j, j)
        ok = local_failures == 0 and boundary_ok and se_direct == se_from_u == j2
        all_ok = all_ok and ok
        print(
            f"p={p:3d} falhas_lambda={local_failures:2d} bordas={boundary_ok} "
            f"Se_direta={se_direct!s:>12s} Se_U={se_from_u!s:>12s} J2={j2!s:>12s} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: fecha o elo identidade transformada -> U; nao audita a origem de Se em N_D")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
