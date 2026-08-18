#!/usr/bin/env python3
"""Reduz a expansao ortogonal de sum_A V(A) para uma soma torica dupla.

Da etapa anterior:

  sum_A V(A) = (p-1)/p^3 * sum_{prod x=-prod y}
      chi(prod y) psi(sum x_i + sum y_i).

Fazendo y_i = -x_i t_i, a restricao vira:

  t1 t2 t3 = 1.

Como p == 1 mod 4, chi(-1)=1 e:

  chi(prod y)=chi(prod x).

Para t_i fixos:

  sum_{x_i != 0} chi(x_i) psi(x_i(1-t_i))
  = 0, se t_i = 1
  = chi(1-t_i) G(chi), se t_i != 1.

Logo:

  sum_A V(A)
  = (p-1)/p^3 * G(chi)^3 *
    sum_{t1,t2 != 0; t3=(t1t2)^-1; t_i != 1}
      chi((1-t1)(1-t2)(1-t3)).

Esta validacao testa o colapso de seis variaveis para uma soma dupla torica.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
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


def toric_legendre_sum(p: int) -> int:
    total = 0
    for t1 in range(1, p):
        if t1 == 1:
            continue
        inv_t1 = pow(t1, p - 2, p)
        for t2 in range(1, p):
            if t2 == 1:
                continue
            t3 = (inv_t1 * pow(t2, p - 2, p)) % p
            if t3 == 1:
                continue
            total += legendre((1 - t1) * (1 - t2) * (1 - t3), p)
    return total


def run() -> int:
    print("[VALIDACAO_REDUCAO_TORICA_SUMVA]")
    print("hipotese: a soma restrita de seis variaveis reduz a soma torica dupla em t1,t2")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_reducao_torica_sumVA.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        u = cornacchia_u(p)
        gchi = gauss_sum(logs, chi, p)

        sum_v_all_direct = sum(v_phase(logs, k, p) for k in range(n))
        sum_v_gen_direct = sum(v_phase(logs, k, p) for k in generic_indices(p))
        toric = toric_legendre_sum(p)
        sum_v_all_toric = (p - 1) * (gchi ** 3) * toric / (p ** 3)

        scale = (p ** 1.5) / (p - 1) * gamma(logs, chi, p)
        generic_from_toric = sum_v_all_toric - v_phase(logs, 0, p) - v_phase(logs, chi, p)
        expected_scaled = 2 * u + 2 / (p - 1)

        err_all = abs(sum_v_all_direct - sum_v_all_toric)
        err_gen = abs(sum_v_gen_direct - generic_from_toric)
        err_scaled = abs(scale * generic_from_toric - expected_scaled)
        ok = err_all < TOL and err_gen < TOL and err_scaled < TOL
        all_ok = all_ok and ok

        print(
            f"p={p:3d} toric={toric:6d} "
            f"sumV_all={sum_v_all_toric.real: .6f} "
            f"sumV_gen={generic_from_toric.real: .6f} "
            f"scaled_gen={(scale * generic_from_toric).real: .6f} "
            f"esperado={expected_scaled: .6f} "
            f"erro_all={err_all:.2e} erro_scaled={err_scaled:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: sum_A V(A)=(p-1)G(chi)^3/p^3 * sum_{t1t2t3=1, ti!=1} chi(prod(1-ti))")
    print("limite: a soma torica dupla ainda precisa ser avaliada em forma fechada")
    print("proximo_passo: relacionar a soma torica a uma soma de Legendre de curva eliptica/Legendre")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
