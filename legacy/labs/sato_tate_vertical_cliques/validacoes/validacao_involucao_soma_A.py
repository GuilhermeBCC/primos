#!/usr/bin/env python3
"""Valida a involucao natural da soma unidimensional em A.

Na reducao multiplicativa, para cada caractere A definimos B=chi*A^-1.
O termo normalizado T(A) contem simetricamente A e B:

  T(A)=G(A^-1)G(B^-1)J(chi A,chi)J(chi B,chi)B(-1)/((p-1)G(chi)).

Este teste verifica numericamente:

  T(A) = T(B),  B=chi*A^-1.

Tambem registra um red team: os pares nao sao geralmente conjugados reais.
Logo a involucao reduz a contagem de termos, mas nao explica sozinha o
cancelamento global de fases.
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


def orbit_sums(values: list[complex], p: int) -> list[complex]:
    n = p - 1
    chi = n // 2
    seen: set[int] = set()
    out = []
    for k in range(n):
        if k in seen:
            continue
        ell = (chi - k) % n
        seen.add(k)
        seen.add(ell)
        out.append(values[k] if ell == k else values[k] + values[ell])
    return out


def run() -> int:
    print("[VALIDACAO_INVOLUCAO_SOMA_A]")
    print("hipotese: T(A)=T(chi*A^-1), mas os pares nao explicam sozinhos o cancelamento real")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_involucao_soma_A.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        values = terms(logs, p)
        max_pair_error = max(abs(values[k] - values[(chi - k) % n]) for k in range(n))
        max_pair_conj_error = max(abs(values[k] - values[(chi - k) % n].conjugate()) for k in range(n))
        orbits = orbit_sums(values, p)
        max_orbit_imag = max(abs(z.imag) for z in orbits)
        sum_error = abs(sum(values).real - j_direct(p)) + abs(sum(values).imag)
        ok = max_pair_error < TOL and max_pair_conj_error > 1 and max_orbit_imag > 1 and sum_error < TOL
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):6d} orbitas={len(orbits):3d} "
            f"erro_TA_TB={max_pair_error:.2e} "
            f"erro_conjugado_max={max_pair_conj_error:.2e} "
            f"max_imag_orbita={max_orbit_imag:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: a involucao A -> chi*A^-1 reduz a soma, mas nao transforma os pares em termos reais")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
