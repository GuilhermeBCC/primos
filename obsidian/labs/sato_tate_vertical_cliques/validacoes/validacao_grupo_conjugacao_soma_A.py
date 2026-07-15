#!/usr/bin/env python3
"""Testa o grupo de simetrias gerado por A -> A^-1 e A -> chi*A^-1.

A validacao anterior mostrou T(A)=T(chi*A^-1), mas as orbitas dessa involucao
nao sao reais. Este teste adiciona conjugacao de caracteres A -> A^-1.

No indice k modulo n=p-1:
  inv:      k -> -k
  twistinv: k -> chi-k

O grupo gerado por essas duas involucoes tambem contem k -> k+chi. A pergunta:
as somas nas orbitas desse grupo sao reais e explicam a realidade global?
"""

from __future__ import annotations

import cmath
import math


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
TOL = 1e-7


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


def discrete_logs(p: int) -> list[int | None]:
    logs: list[int | None] = [None] * p
    g = primitive_root(p)
    x = 1
    for m in range(p - 1):
        logs[x] = m
        x = (x * g) % p
    return logs


def char_value(logs: list[int | None], k: int, x: int, p: int) -> complex:
    x %= p
    if x == 0:
        return 0j
    n = p - 1
    exponent = logs[x]
    assert exponent is not None
    return cmath.exp(2j * math.pi * (k % n) * exponent / n)


def gauss_sum(logs: list[int | None], k: int, p: int) -> complex:
    zeta = cmath.exp(2j * math.pi / p)
    return sum(char_value(logs, k, x, p) * (zeta ** x) for x in range(p))


def jacobi_sum(logs: list[int | None], a: int, b: int, p: int) -> complex:
    return sum(char_value(logs, a, x, p) * char_value(logs, b, 1 - x, p) for x in range(p))


def legendre(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def j_direct(p: int) -> int:
    return sum(
        legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
        for x in range(p)
        for y in range(p)
    )


def terms(logs: list[int | None], p: int) -> list[complex]:
    n = p - 1
    chi = n // 2
    g_chi = gauss_sum(logs, chi, p)
    out = []
    for k in range(n):
        ell = (chi - k) % n
        out.append(
            (
                gauss_sum(logs, -k, p)
                * gauss_sum(logs, -ell, p)
                * jacobi_sum(logs, chi + k, chi, p)
                * jacobi_sum(logs, chi + ell, chi, p)
                * char_value(logs, ell, -1, p)
            )
            / (n * g_chi)
        )
    return out


def group_orbits(n: int) -> list[list[int]]:
    chi = n // 2
    seen: set[int] = set()
    orbits: list[list[int]] = []
    for start in range(n):
        if start in seen:
            continue
        stack = [start]
        orbit: set[int] = set()
        while stack:
            k = stack.pop() % n
            if k in orbit:
                continue
            orbit.add(k)
            stack.append((-k) % n)
            stack.append((chi - k) % n)
        seen.update(orbit)
        orbits.append(sorted(orbit))
    return orbits


def run() -> int:
    print("[VALIDACAO_GRUPO_CONJUGACAO_SOMA_A]")
    print("hipotese: orbitas geradas por A->A^-1 e A->chi*A^-1 tem soma real")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_grupo_conjugacao_soma_A.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        values = terms(logs, p)
        orbits = group_orbits(n)
        orbit_sums = [sum(values[k] for k in orbit) for orbit in orbits]
        max_imag = max(abs(z.imag) for z in orbit_sums)
        total_error = abs(sum(orbit_sums).real - j_direct(p)) + abs(sum(orbit_sums).imag)
        sizes = sorted(set(len(o) for o in orbits))
        ok = max_imag < TOL and total_error < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):6d} orbitas={len(orbits):3d} "
            f"tamanhos={sizes} max_imag_orbita={max_imag:.2e} "
            f"erro_total={total_error:.2e} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: conjugacao + involucao explica a realidade por orbitas, mas ainda nao avalia o valor real final")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
