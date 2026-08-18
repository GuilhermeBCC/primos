#!/usr/bin/env python3
"""Reparametriza a orbita corretiva 2 e compara com a orbita 1.

Orbita corretiva 2:

  x*x-1*y*y-1*z-1*x-y*x-z
  x*x-1*y-1*z*z-1*x-y*x-z
  x*x-1*y*y-1*z-1*x-y*y-z
  x-1*y*y-1*z*z-1*x-y*y-z
  x*x-1*y-1*z*z-1*x-z*y-z
  x-1*y*y-1*z*z-1*x-z*y-z

O representante troca o fator `z` da orbita corretiva 1 por `z-1`.
Usamos a mesma mudanca `y=xv`, `z=xt`.

Para o representante

  S = sum chi(x(x-1)y(y-1)(z-1)(x-y)(x-z)),

a soma interna em x envolve o cubico

  (x-1)(xv-1)(xt-1),

com bordas removidas por fatores `chi(f)^2`. A validacao calcula a forma
colapsada por soma interna em x e compara com soma direta em primos pequenos.

Predicao:

  representante = -4 - 2u
  orbita = -24 - 12u.

Se a decomposicao bater com a orbita 1, a orbita 2 e uma companheira
transladada/complementar no nivel das reparametrizacoes, embora nao uma copia
literal do mesmo monomio.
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


def inner_complete(v: int, t: int, p: int) -> int:
    return sum(chi((x - 1) * (x * v - 1) * (x * t - 1), p) for x in range(p))


def representative_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                factors = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in factors):
                    continue
                total += chi(x * (x - 1) * y * (y - 1) * (z - 1) * (x - y) * (x - z), p)
    return total


def representative_vt_formula(p: int) -> tuple[int, int, int]:
    complete_part = 0
    boundary = 0
    for v in range(p):
        if v in (0, 1):
            continue
        for t in range(p):
            if t in (0, 1, v):
                continue
            outer = chi(v * (1 - v) * (1 - t), p)
            complete_part += outer * inner_complete(v, t, p)

            # Removed by z != 1, i.e. x != 1/t after z=xt.
            boundary -= outer * chi((1 - t) * (v - t), p)
    return complete_part + boundary, complete_part, boundary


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
    print("[VALIDACAO_REPARAM_ORBITA_CORRETIVA_2]")
    print("hipotese: a orbita corretiva 2 e companheira transladada/complementar da orbita 1")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reparam_orbita_corretiva_2.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    rows: list[list[int]] = []
    complete_values: list[int] = []
    boundary_values: list[int] = []
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b
        expected_rep = -4 - 2 * u
        expected_orbit = -24 - 12 * u

        formula_rep, complete_part, boundary = representative_vt_formula(p)
        formula_orbit = orbit_vt_formula(p)
        direct_rep = representative_direct(p) if p in DIRECT_PRIMES else formula_rep

        ok = direct_rep == formula_rep and formula_rep == expected_rep and formula_orbit == expected_orbit
        all_ok = all_ok and ok
        rows.append([1, u])
        complete_values.append(complete_part)
        boundary_values.append(boundary)
        print(
            f"p={p:3d} u={u:4d} "
            f"parte_cubica={complete_part:6d} borda={boundary:6d} "
            f"rep={formula_rep:5d} esperado_rep={expected_rep:5d} "
            f"orbita={formula_orbit:6d} esperado_orbita={expected_orbit:6d} "
            f"direto={'sim' if p in DIRECT_PRIMES else 'colapsado'} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    complete_fit = solve_2x2(rows, complete_values)
    boundary_fit = solve_2x2(rows, boundary_values)
    print()
    print("[decomposicao_1_u]")
    if complete_fit is None:
        print("parte_cubica: ajuste FALHOU")
        all_ok = False
    else:
        print(f"parte_cubica: 1={fmt(complete_fit[0])}, u={fmt(complete_fit[1])}")
    if boundary_fit is None:
        print("borda: ajuste FALHOU")
        all_ok = False
    else:
        print(f"borda: 1={fmt(boundary_fit[0])}, u={fmt(boundary_fit[1])}")

    same_as_orbit_1 = complete_fit == (Fraction(-2), Fraction(-2)) and boundary_fit == (Fraction(-2), Fraction(0))
    print(f"mesma_decomposicao_da_orbita_1: {same_as_orbit_1}")
    all_ok = all_ok and same_as_orbit_1

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida reparametrizacao em amostra finita; falta prova da soma cubica em v,t")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
