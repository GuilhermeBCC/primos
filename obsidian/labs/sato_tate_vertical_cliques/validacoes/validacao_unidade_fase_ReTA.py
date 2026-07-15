#!/usr/bin/env python3
"""Valida a reducao de Re(T(A)) a traco de unidade de fase.

Para termos genericos da soma unidimensional em A, validacoes anteriores
mostraram modulo constante:

  |T(A)| = p^(3/2)/(p-1).

Junto com T(A^-1)=conjugado(T(A)), uma orbita generica contribui:

  4 Re(T(A)) = 4 p^(3/2)/(p-1) Re(U(A)),

onde U(A)=T(A)/|T(A)| e uma unidade de fase.

Este teste valida essa decomposicao e executa red team contra a explicacao
"U(A) e apenas uma raiz da unidade multiplicativa simples".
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
    out: list[list[int]] = []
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
        out.append(sorted(orbit))
    return out


def nearest_root_distance(z: complex, order: int) -> float:
    return min(abs(z - cmath.exp(2j * math.pi * m / order)) for m in range(order))


def run() -> int:
    print("[VALIDACAO_UNIDADE_FASE_RETA]")
    print("hipotese: orbitas genericas contribuem 4*p^(3/2)/(p-1)*Re(U(A)), com U(A) unidade de fase")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_unidade_fase_ReTA.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        values = terms(logs, p)
        generic_modulus = (p ** 1.5) / n
        max_unit_mod_error = 0.0
        max_orbit_trace_error = 0.0
        non_root_count = 0
        generic_count = 0
        for orbit in group_orbits(n):
            if len(orbit) != 4:
                continue
            k = orbit[0]
            generic_count += 1
            unit = values[k] / generic_modulus
            max_unit_mod_error = max(max_unit_mod_error, abs(abs(unit) - 1))
            orbit_sum = sum(values[j] for j in orbit)
            predicted = 4 * generic_modulus * unit.real
            max_orbit_trace_error = max(max_orbit_trace_error, abs(orbit_sum.real - predicted) + abs(orbit_sum.imag))
            if nearest_root_distance(unit, n) > 1e-3:
                non_root_count += 1
        total_error = abs(sum(values).real - j_direct(p)) + abs(sum(values).imag)
        ok = (
            max_unit_mod_error < TOL
            and max_orbit_trace_error < TOL
            and total_error < TOL
            and non_root_count > 0
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):6d} genericas={generic_count:3d} "
            f"erro_mod_U={max_unit_mod_error:.2e} "
            f"erro_trace={max_orbit_trace_error:.2e} "
            f"U_nao_raiz_simples={non_root_count:3d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: Re(T(A)) e traco real de uma unidade de fase de Jacobi; nao e explicado por raiz da unidade simples")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
