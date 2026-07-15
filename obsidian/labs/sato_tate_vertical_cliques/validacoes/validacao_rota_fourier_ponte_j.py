#!/usr/bin/env python3
"""Valida a rota Fourier/Gauss para a ponte global de J.

Para uma caracteristica aditiva psi e G(chi)=sum_t chi(t)psi(t):

  chi(z) = 1/G(chi) * sum_{t != 0} chi(t) psi(tz).

Com H(t)=sum_x chi(x(1-x)) psi(tx), isto da:

  J = 1/G(chi) * sum_{t != 0} chi(t) H(t) H(-t).

O teste compara essa reconstrucao numerica com a soma direta e com
2 Re(J(rho,rho)^2). O ponto pendente de prova passa a ser a avaliacao
da soma em t por Hasse-Davenport/Jacobi.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]
TOL = 1e-7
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
    table: list[int | None] = [None] * p
    g = primitive_root(p)
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add_gauss(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] + w[0], z[1] + w[1]


def mul_gauss(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def jacobi_rho_rho(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add_gauss(total, mul_gauss(rho(table, x, p), rho(table, 1 - x, p)))
    return total


def j_direct(p: int) -> int:
    return sum(
        legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
        for x in range(p)
        for y in range(p)
    )


def fourier_reconstruction(p: int) -> complex:
    zeta = cmath.exp(2j * math.pi / p)
    gauss = sum(legendre(t, p) * (zeta ** t) for t in range(p))
    h_values = []
    for t in range(p):
        h_values.append(sum(legendre(x * (1 - x), p) * (zeta ** (t * x)) for x in range(p)))
    numerator = sum(legendre(t, p) * h_values[t] * h_values[(-t) % p] for t in range(1, p))
    return numerator / gauss


def run() -> int:
    print("[VALIDACAO_ROTA_FOURIER_PONTE_J]")
    print("hipotese: J = G(chi)^-1 sum_{t != 0} chi(t) H(t)H(-t) = 2 Re(J(rho,rho)^2)")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_rota_fourier_ponte_j.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        j = j_direct(p)
        jf = fourier_reconstruction(p)
        jr = jacobi_rho_rho(p, table)
        target = 2 * mul_gauss(jr, jr)[0]
        err_fourier = abs(jf.real - j) + abs(jf.imag)
        ok = err_fourier < TOL and j == target
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j:6d} J_fourier={jf.real:12.8f}{jf.imag:+.2e}i "
            f"target_2ReJrho2={target:6d} erro={err_fourier:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: usa numeros complexos aproximados; a prova formal exige avaliar a soma em t por Hasse-Davenport/Jacobi")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
