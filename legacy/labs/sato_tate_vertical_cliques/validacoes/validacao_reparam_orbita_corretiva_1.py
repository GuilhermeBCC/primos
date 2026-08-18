#!/usr/bin/env python3
"""Reparametriza a orbita corretiva 1.

Orbita corretiva 1:

  x*x-1*y*y-1*z*x-y*x-z
  x*x-1*y*z*z-1*x-y*x-z
  x*x-1*y*y-1*z*x-y*y-z
  x*y*y-1*z*z-1*x-y*y-z
  x*x-1*y*z*z-1*x-z*y-z
  x*y*y-1*z*z-1*x-z*y-z

Para o representante

  S = sum chi(x(x-1)y(y-1)z(x-y)(x-z)),

com todas as restricoes `chi(f)^2` dos fatores nao selecionados, use
`y=xv`, `z=xt`. Para v,t fora de {0,1} e v != t, a soma interna em x e:

  sum_x chi(x(x-1)(xv-1))
    - chi((1/t)(1/t-1)(v/t-1)).

A soma completa e `-chi(v)a_{1/v}`; a segunda parcela e a borda removida por
`z-1 != 0`, isto e, `x != 1/t`.

Predicao:

  representante = -4 - 2u
  orbita = -24 - 12u.

Esta validacao e R1: checa a reparametrizacao por soma direta em primos
pequenos e por forma colapsada em escala maior; nao prova a identidade final.
"""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
DIRECT_PRIMES = {13, 17, 29, 37, 41}


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def inv(x: int, p: int) -> int:
    return pow(x % p, p - 2, p)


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


def legendre_trace(v: int, p: int) -> int:
    return -sum(chi(r * (r - 1) * (r - v), p) for r in range(p))


def representative_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                factors = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in factors):
                    continue
                total += chi(x * (x - 1) * y * (y - 1) * z * (x - y) * (x - z), p)
    return total


def representative_vt_formula(p: int) -> tuple[int, int, int]:
    legendre_linear = 0
    boundary = 0
    for v in range(p):
        if v in (0, 1):
            continue
        av_inv = legendre_trace(inv(v, p), p)
        for t in range(p):
            if t in (0, 1, v):
                continue
            outer = chi(v * t * (1 - v) * (1 - t), p)
            complete_inner = -chi(v, p) * av_inv
            removed_boundary = chi(t * (1 - t) * (v - t), p)
            legendre_linear += outer * complete_inner
            boundary -= outer * removed_boundary
    return legendre_linear + boundary, legendre_linear, boundary


def orbit_vt_formula(p: int) -> int:
    representative, _, _ = representative_vt_formula(p)
    return 6 * representative


def solve_2x2(rows: list[list[int]], values: list[int]) -> tuple[Fraction, Fraction] | None:
    (a, b), (c, d) = rows[:2]
    e, f = values[:2]
    det = a * d - b * c
    if det == 0:
        return None
    alpha = Fraction(e * d - b * f, det)
    beta = Fraction(a * f - e * c, det)
    for row, value in zip(rows, values):
        if alpha * row[0] + beta * row[1] != value:
            return None
    return alpha, beta


def fmt(frac: Fraction) -> str:
    if frac.denominator == 1:
        return str(frac.numerator)
    return f"{frac.numerator}/{frac.denominator}"


def run() -> int:
    print("[VALIDACAO_REPARAM_ORBITA_CORRETIVA_1]")
    print("hipotese: a orbita corretiva 1 reduz por y=xv,z=xt a -24 - 12u")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reparam_orbita_corretiva_1.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    rows: list[list[int]] = []
    legendre_values: list[int] = []
    boundary_values: list[int] = []
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b
        expected_rep = -4 - 2 * u
        expected_orbit = -24 - 12 * u

        formula_rep, legendre_linear, boundary = representative_vt_formula(p)
        formula_orbit = orbit_vt_formula(p)
        direct_rep = representative_direct(p) if p in DIRECT_PRIMES else formula_rep

        ok = direct_rep == formula_rep and formula_rep == expected_rep and formula_orbit == expected_orbit
        all_ok = all_ok and ok
        rows.append([1, u])
        legendre_values.append(legendre_linear)
        boundary_values.append(boundary)
        print(
            f"p={p:3d} u={u:4d} "
            f"linear_a_1/v={legendre_linear:6d} borda={boundary:6d} "
            f"rep={formula_rep:5d} esperado_rep={expected_rep:5d} "
            f"orbita={formula_orbit:6d} esperado_orbita={expected_orbit:6d} "
            f"direto={'sim' if p in DIRECT_PRIMES else 'colapsado'} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    legendre_fit = solve_2x2(rows, legendre_values)
    boundary_fit = solve_2x2(rows, boundary_values)
    print()
    print("[decomposicao_1_u]")
    if legendre_fit is None:
        print("linear_a_1/v: ajuste FALHOU")
        all_ok = False
    else:
        print(f"linear_a_1/v: 1={fmt(legendre_fit[0])}, u={fmt(legendre_fit[1])}")
    if boundary_fit is None:
        print("borda: ajuste FALHOU")
        all_ok = False
    else:
        print(f"borda: 1={fmt(boundary_fit[0])}, u={fmt(boundary_fit[1])}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida reparametrizacao em amostra finita; falta prova das somas em v,t")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
