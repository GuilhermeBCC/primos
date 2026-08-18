#!/usr/bin/env python3
"""Expande sum_A V(A) por ortogonalidade multiplicativa.

Com:

  M(A)=gamma(A^-1)gamma(chi A)
  V(A)=M(A)^3/A(-1)

temos, usando A(-1)^-1=A(-1):

  V(A)=p^-3 G(A^-1)^3 G(chi A)^3 A(-1).

Ao somar em todos os caracteres A, a ortogonalidade impoe:

  - y1 y2 y3 / (x1 x2 x3) = 1,

isto e:

  x1 x2 x3 = - y1 y2 y3.

Assim:

  sum_A V(A)
  = (p-1)/p^3 * sum_{x_i,y_i != 0, prod x = -prod y}
      chi(y1 y2 y3) psi(sum x_i + sum y_i).

Esta validacao testa a expansao ortogonal e depois remove A=1,chi para
obter a parte generica.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73]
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


def legendre(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    return 1 if pow(x, (p - 1) // 2, p) == 1 else -1


def gauss_sum(logs: list[int | None], k: int, p: int) -> complex:
    zeta = cmath.exp(2j * math.pi / p)
    return sum(char_value(logs, k, x, p) * (zeta ** x) for x in range(p))


def gamma(logs: list[int | None], k: int, p: int) -> complex:
    return gauss_sum(logs, k, p) / math.sqrt(p)


def mixed_pair(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gamma(logs, -k, p) * gamma(logs, chi + k, p)


def v_phase(logs: list[int | None], k: int, p: int) -> complex:
    return (mixed_pair(logs, k, p) ** 3) / char_value(logs, k, -1, p)


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def cornacchia_u(p: int) -> int:
    for a in range(1, int(math.isqrt(p)) + 1, 2):
        b2 = p - a * a
        if b2 < 0:
            continue
        b = math.isqrt(b2)
        if b * b == b2 and b % 2 == 0:
            return a * a - b * b
    raise ValueError(f"sem representacao p=a^2+b^2 com a impar, b par para p={p}")


def triple_arrays(p: int) -> tuple[list[complex], list[complex]]:
    zeta = cmath.exp(2j * math.pi / p)
    additive = [zeta ** t for t in range(p)]
    left = [0j] * p
    right = [0j] * p

    nonzero = range(1, p)
    for a in nonzero:
        for b in nonzero:
            ab = (a * b) % p
            s_ab = a + b
            for c in nonzero:
                prod = (ab * c) % p
                phase = additive[(s_ab + c) % p]
                left[prod] += phase
                right[prod] += legendre(prod, p) * phase
    return left, right


def orthogonal_sum_all_v(p: int) -> complex:
    left, right = triple_arrays(p)
    total = 0j
    for prod_x in range(1, p):
        prod_y = (-prod_x) % p
        total += left[prod_x] * right[prod_y]
    return (p - 1) * total / (p ** 3)


def run() -> int:
    print("[VALIDACAO_EXPANSAO_ORTOGONAL_SUMVA]")
    print("hipotese: sum_A V(A) expande por ortogonalidade com restricao prod x = -prod y")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_expansao_ortogonal_sumVA.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        u = cornacchia_u(p)

        all_direct = sum(v_phase(logs, k, p) for k in range(n))
        all_orth = orthogonal_sum_all_v(p)
        generic_direct = sum(v_phase(logs, k, p) for k in generic_indices(p))
        generic_orth = all_orth - v_phase(logs, 0, p) - v_phase(logs, chi, p)

        scale = (p ** 1.5) / (p - 1) * gamma(logs, chi, p)
        generic_expected_scaled = 2 * u + 2 / (p - 1)

        err_all = abs(all_direct - all_orth)
        err_generic = abs(generic_direct - generic_orth)
        err_scaled = abs(scale * generic_orth - generic_expected_scaled)
        imag_all = abs(all_orth.imag)
        ok = err_all < TOL and err_generic < TOL and err_scaled < TOL and imag_all < TOL
        all_ok = all_ok and ok

        print(
            f"p={p:3d} sumV_all={all_orth.real: .6f} "
            f"sumV_gen={generic_orth.real: .6f} "
            f"scaled_gen={(scale * generic_orth).real: .6f} "
            f"esperado={generic_expected_scaled: .6f} "
            f"erro_all={err_all:.2e} erro_gen={err_generic:.2e} "
            f"erro_scaled={err_scaled:.2e} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: sum_A V(A) = (p-1)/p^3 * soma_{prod x=-prod y} chi(prod y) psi(sum x+sum y)")
    print("parte_generica: remover A=1,chi recupera a parte escalada 2u+2/(p-1)")
    print("limite: expansao ainda nao simplifica a soma restrita para uma forma fechada sem computacao")
    print("proximo_passo: reduzir a soma restrita por mudanca de variaveis para uma soma de Legendre/Jacobi menor")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
