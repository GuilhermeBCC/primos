#!/usr/bin/env python3
"""Valida a conjugacao termo a termo na soma unidimensional em A.

Na soma reduzida:

  J = sum_A T(A)

ja foi validado que T(A)=T(chi*A^-1). Este teste verifica a simetria
complementar:

  T(A^-1) = conjugado(T(A)).

Consequencia: para uma orbita generica do grupo gerado por
A -> A^-1 e A -> chi*A^-1, a contribuicao real e:

  T(A)+T(A^-1)+T(chi*A^-1)+T(chi*A)
  = 4 Re(T(A)).

Isto ainda nao avalia Re(T(A)), mas localiza exatamente onde o problema
formal restante mora.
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


def run() -> int:
    print("[VALIDACAO_CONJUGACAO_TERMOS_A]")
    print("hipotese: T(A^-1)=conjugado(T(A)); orbitas genericas somam 4Re(T(A))")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_conjugacao_termos_A.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        values = terms(logs, p)
        n = p - 1
        max_conj_error = max(abs(values[(-k) % n] - values[k].conjugate()) for k in range(n))
        max_orbit_formula_error = 0.0
        generic_orbits = 0
        for orbit in group_orbits(n):
            if len(orbit) != 4:
                continue
            generic_orbits += 1
            k = orbit[0]
            orbit_sum = sum(values[j] for j in orbit)
            max_orbit_formula_error = max(max_orbit_formula_error, abs(orbit_sum.real - 4 * values[k].real) + abs(orbit_sum.imag))
        total_error = abs(sum(values).real - j_direct(p)) + abs(sum(values).imag)
        ok = max_conj_error < TOL and max_orbit_formula_error < TOL and total_error < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):6d} orbitas_genericas={generic_orbits:3d} "
            f"erro_conjugacao={max_conj_error:.2e} "
            f"erro_4Re={max_orbit_formula_error:.2e} "
            f"erro_total={total_error:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: a fase imaginaria e controlada por conjugacao; resta avaliar Re(T(A)) nas orbitas genericas")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
