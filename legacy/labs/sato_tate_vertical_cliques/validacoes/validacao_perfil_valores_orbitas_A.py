#!/usr/bin/env python3
"""Perfil dos valores reais das orbitas da soma em A.

Depois de agrupar pelos geradores:
  k -> -k
  k -> chi-k

as orbitas da soma unidimensional em A sao reais. Este teste mede os valores
reais por orbita e executa red teams simples:

  1. o valor orbital depende apenas do tamanho da orbita? (esperado: nao)
  2. o valor orbital e quase todo concentrado nas orbitas excepcionais? (nao)

O objetivo e orientar a proxima prova: ainda e preciso uma identidade de fase
mais rica, nao apenas contagem de orbitas.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [13, 17, 29, 37, 41, 53]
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
    print("[VALIDACAO_PERFIL_VALORES_ORBITAS_A]")
    print("hipotese: orbitas reais existem, mas seus valores nao dependem apenas do tamanho")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_perfil_valores_orbitas_A.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        values = terms(logs, p)
        orbits = group_orbits(p - 1)
        orbit_values = [(orbit, sum(values[k] for k in orbit).real) for orbit in orbits]
        total = sum(value for _, value in orbit_values)
        total_ok = abs(total - j_direct(p)) < TOL
        by_size: dict[int, list[float]] = {}
        for orbit, value in orbit_values:
            by_size.setdefault(len(orbit), []).append(value)
        size4_range = 0.0
        if 4 in by_size:
            size4_range = max(by_size[4]) - min(by_size[4])
        exceptional = sum(value for orbit, value in orbit_values if len(orbit) == 2)
        generic = total - exceptional
        not_by_size = size4_range > 1.0
        generic_relevant = abs(generic) > abs(exceptional) + 1.0
        ok = total_ok and not_by_size and generic_relevant
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):7.3f} orbitas={len(orbits):3d} "
            f"excepcional={exceptional:10.6f} generico={generic:10.6f} "
            f"range_tam4={size4_range:10.6f} status={'PASSOU' if ok else 'FALHOU'}"
        )
        preview = "; ".join(
            f"{orbit}:{value:.6f}" for orbit, value in orbit_values[: min(6, len(orbit_values))]
        )
        print(f"  primeiras_orbitas: {preview}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: valores orbitais reais sao variados; falta uma identidade de fase/traço, nao apenas classificacao por tamanho")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
