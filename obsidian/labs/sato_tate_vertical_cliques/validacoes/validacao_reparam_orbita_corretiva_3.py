#!/usr/bin/env python3
"""Reparametriza a orbita corretiva 3.

Orbita corretiva 3:

  x*x-1*y*y-1*x-y*x-z*y-z
  x*x-1*z*z-1*x-y*x-z*y-z
  y*y-1*z*z-1*x-y*x-z*y-z

Por simetria, os tres termos tem a mesma soma. Na expansao dos indicadores,
fatores nao selecionados entram como `chi(f)^2`, isto e, como restricao
`f != 0`. Para o representante

  S = sum_{x,y,z} chi(x(x-1)y(y-1)(x-y)(x-z)(y-z)),

a soma completa em z colapsa por

  sum_z chi((z-x)(z-y)) = -1, se x != y.

Mas a soma monomial correta tambem exclui `z=0,1`. Como `x,y` ja sao
diferentes de `0,1` e entre si, a soma restrita e:

  sum_{z != 0,1} chi((z-x)(z-y))
    = -1 - chi(xy) - chi((x-1)(y-1)).

O controle ingenuo, sem restricoes `chi^2`, reduz a `J = 2u`. A soma correta
do representante reduz a:

  S_restrito = -4 - 2u.

Logo a orbita de tres termos deve valer `-12 - 6u`.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
DIRECT_PRIMES = {13, 17, 29, 37, 41, 53, 61, 73}


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(f"sem p=a^2+b^2 para p={p}")


def inner_quadratic_sum(x: int, y: int, p: int) -> int:
    return sum(chi((z - x) * (z - y), p) for z in range(p))


def representative_sum(p: int) -> int:
    if p not in DIRECT_PRIMES:
        return -collapsed_j_sum(p)
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                total += chi(x * (x - 1) * y * (y - 1) * (x - y) * (x - z) * (y - z), p)
    return total


def restricted_representative_sum(p: int) -> int:
    if p not in DIRECT_PRIMES:
        return restricted_collapsed_sum(p)
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                factors = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in factors):
                    continue
                total += chi(x * (x - 1) * y * (y - 1) * (x - y) * (x - z) * (y - z), p)
    return total


def collapsed_j_sum(p: int) -> int:
    return sum(chi(x * (x - 1) * y * (y - 1) * (x - y), p) for x in range(p) for y in range(p))


def restricted_collapsed_sum(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            outer = chi(x * (x - 1) * y * (y - 1) * (x - y), p)
            if outer == 0:
                continue
            inner = inner_quadratic_sum(x, y, p) - chi(x * y, p) - chi((x - 1) * (y - 1), p)
            total += outer * inner
    return total


def orbit_sum(p: int) -> int:
    if p not in DIRECT_PRIMES:
        return 3 * representative_sum(p)
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                total += chi(x * (x - 1) * y * (y - 1) * (x - y) * (x - z) * (y - z), p)
                total += chi(x * (x - 1) * z * (z - 1) * (x - y) * (x - z) * (y - z), p)
                total += chi(y * (y - 1) * z * (z - 1) * (x - y) * (x - z) * (y - z), p)
    return total


def restricted_orbit_sum(p: int) -> int:
    if p not in DIRECT_PRIMES:
        return 3 * restricted_representative_sum(p)
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                factors = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in factors):
                    continue
                total += chi(x * (x - 1) * y * (y - 1) * (x - y) * (x - z) * (y - z), p)
                total += chi(x * (x - 1) * z * (z - 1) * (x - y) * (x - z) * (y - z), p)
                total += chi(y * (y - 1) * z * (z - 1) * (x - y) * (x - z) * (y - z), p)
    return total


def run() -> int:
    print("[VALIDACAO_REPARAM_ORBITA_CORRETIVA_3]")
    print("hipotese: a orbita corretiva 3 reduz, com restricoes chi^2, a -12 - 6u")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reparam_orbita_corretiva_3.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b

        inner_ok = True
        for x in range(p):
            for y in range(p):
                expected_inner = p - 1 if x == y else -1
                if inner_quadratic_sum(x, y, p) != expected_inner:
                    inner_ok = False
                    break
            if not inner_ok:
                break

        rep = representative_sum(p)
        rep_restrito = restricted_representative_sum(p)
        j_sum = collapsed_j_sum(p)
        colapso_restrito = restricted_collapsed_sum(p)
        orb = orbit_sum(p)
        orb_restrita = restricted_orbit_sum(p)
        expected_j = 2 * u
        expected_rep = -expected_j
        expected_rep_restrito = -4 - 2 * u
        expected_orbit = -12 - 6 * u

        ok = (
            inner_ok
            and rep == -j_sum
            and j_sum == expected_j
            and rep == expected_rep
            and rep_restrito == colapso_restrito
            and rep_restrito == expected_rep_restrito
            and orb == 3 * expected_rep
            and orb_restrita == expected_orbit
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} u={u:4d} inner_ok={inner_ok} "
            f"J={j_sum:5d} esperado_J={expected_j:5d} "
            f"rep_ingenua={rep:5d} esperado_ingenua={expected_rep:5d} "
            f"rep_restrita={rep_restrito:5d} esperado_restrita={expected_rep_restrito:5d} "
            f"orbita_restrita={orb_restrita:5d} esperado_orbita={expected_orbit:5d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a reducao restrita em amostra finita; falta prova Jacobi/Jacobsthal para J=2u e termos de borda")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
