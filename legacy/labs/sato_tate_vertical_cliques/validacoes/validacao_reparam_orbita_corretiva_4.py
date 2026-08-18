#!/usr/bin/env python3
"""Reparametriza a orbita corretiva 4.

Orbita corretiva 4:

  x*x-1*y*z*x-y*x-z*y-z
  x*y*y-1*z*x-y*x-z*y-z
  x*y*z*z-1*x-y*x-z*y-z

Por simetria, os tres termos tem a mesma soma. Para o representante

  S = sum chi(x(x-1)y z (x-y)(x-z)(y-z)),

com as restricoes `chi(f)^2` dos fatores nao selecionados, usamos `y=xv`.
A soma cubica em z se transforma no traco da familia de Legendre:

  sum_z chi(z(z-x)(z-xv)) = -chi(x) a_v.

Depois de remover a borda `z=1` e as restricoes `x != 1`, `xv != 1`, a soma
do representante vira uma soma em v com uma parte linear em `a_v` e uma parte
de borda. A predicao experimental e:

  representante = -4 - 2u
  orbita = -12 - 6u.

Esta validacao mostra a reparametrizacao e mede separadamente as partes
Legendre-linear e de borda. Ainda nao e prova simbolica.
"""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
DIRECT_PRIMES = {13, 17, 29, 37, 41, 53}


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


def legendre_trace(v: int, p: int) -> int:
    return -sum(chi(t * (t - 1) * (t - v), p) for t in range(p))


def representative_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                factors = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in factors):
                    continue
                total += chi(x * (x - 1) * y * z * (x - y) * (x - z) * (y - z), p)
    return total


def representative_v_formula(p: int) -> tuple[int, int, int]:
    legendre_linear = 0
    boundary = 0
    for v in range(p):
        if v in (0, 1):
            continue
        c = chi(v * (1 - v), p)
        a_v = legendre_trace(v, p)

        # Sum over x != 0,1,1/v of chi(x-1) gives -1-c.
        legendre_linear += c * a_v * (1 + c)

        # Boundary z=1 after the same restrictions in x.
        boundary += c * (1 + chi(v - 1, p))
    return legendre_linear + boundary, legendre_linear, boundary


def orbit_v_formula(p: int) -> int:
    representative, _, _ = representative_v_formula(p)
    return 3 * representative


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
    print("[VALIDACAO_REPARAM_ORBITA_CORRETIVA_4]")
    print("hipotese: a orbita corretiva 4 reduz por y=xv a uma soma linear em a_v mais bordas, total -12-6u")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reparam_orbita_corretiva_4.py")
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
        expected_orbit = -12 - 6 * u

        formula_rep, legendre_linear, boundary = representative_v_formula(p)
        formula_orbit = orbit_v_formula(p)
        direct_rep = representative_direct(p) if p in DIRECT_PRIMES else formula_rep

        ok = direct_rep == formula_rep and formula_rep == expected_rep and formula_orbit == expected_orbit
        all_ok = all_ok and ok
        rows.append([1, u])
        legendre_values.append(legendre_linear)
        boundary_values.append(boundary)
        print(
            f"p={p:3d} u={u:4d} "
            f"linear_a_v={legendre_linear:5d} borda={boundary:5d} "
            f"rep={formula_rep:5d} esperado_rep={expected_rep:5d} "
            f"orbita={formula_orbit:5d} esperado_orbita={expected_orbit:5d} "
            f"direto={'sim' if p in DIRECT_PRIMES else 'colapsado'} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    legendre_fit = solve_2x2(rows, legendre_values)
    boundary_fit = solve_2x2(rows, boundary_values)
    print()
    print("[decomposicao_1_u]")
    if legendre_fit is None:
        print("linear_a_v: ajuste FALHOU")
        all_ok = False
    else:
        print(f"linear_a_v: 1={fmt(legendre_fit[0])}, u={fmt(legendre_fit[1])}")
    if boundary_fit is None:
        print("borda: ajuste FALHOU")
        all_ok = False
    else:
        print(f"borda: 1={fmt(boundary_fit[0])}, u={fmt(boundary_fit[1])}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida reparametrizacao e decomposicao em amostra finita; falta prova da soma linear em a_v")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
