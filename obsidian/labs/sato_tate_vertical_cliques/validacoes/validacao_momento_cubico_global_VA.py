#!/usr/bin/env python3
"""Valida a forma global como momento cubico das fases mistas.

Ja foi validado que, para A generico,

  T(A) = p^(3/2)/(p-1) * U(A)
  U(A) = gamma(chi) * V(A)
  V(A) = M(A)^3/A(-1)
  M(A) = gamma(A^-1)gamma(chi A).

Esta validacao testa a identidade global:

  J = T(1) + T(chi) + p^(3/2)/(p-1) gamma(chi) * sum_{A != 1,chi} V(A),

compara J com 2u, e testa a simplificacao observada:

  T(1)+T(chi) = -2/(p-1).

Logo:

  p^(3/2)/(p-1) gamma(chi) * sum_{A != 1,chi} V(A)
  = 2u + 2/(p-1).

A saida separa a contribuicao excepcional e o momento cubico generico.
Isso nao avalia arg M(A) individualmente; reduz o alvo formal a um
momento global de fases mistas.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]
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


def jacobi_sum(logs: list[int | None], a: int, b: int, p: int) -> complex:
    return sum(char_value(logs, a, x, p) * char_value(logs, b, 1 - x, p) for x in range(p))


def mixed_pair(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gamma(logs, -k, p) * gamma(logs, chi + k, p)


def v_phase(logs: list[int | None], k: int, p: int) -> complex:
    return (mixed_pair(logs, k, p) ** 3) / char_value(logs, k, -1, p)


def term_t(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    b = (chi - k) % n
    return (
        gauss_sum(logs, -k, p)
        * gauss_sum(logs, -b, p)
        * jacobi_sum(logs, chi + k, chi, p)
        * jacobi_sum(logs, chi + b, chi, p)
        * char_value(logs, b, -1, p)
        / ((p - 1) * gauss_sum(logs, chi, p))
    )


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def direct_j(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
    return total


def cornacchia_u(p: int) -> int:
    for a in range(1, int(math.isqrt(p)) + 1, 2):
        b2 = p - a * a
        if b2 < 0:
            continue
        b = math.isqrt(b2)
        if b * b == b2 and b % 2 == 0:
            return a * a - b * b
    raise ValueError(f"sem representacao p=a^2+b^2 com a impar, b par para p={p}")


def run() -> int:
    print("[VALIDACAO_MOMENTO_CUBICO_GLOBAL_VA]")
    print("hipotese: J e a soma dos termos excepcionais mais o momento cubico global de V(A)")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_momento_cubico_global_VA.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: J = T(1)+T(chi)+p^(3/2)/(p-1)gamma(chi)sum_generico V(A) = 2u")
    print("predicao_extra: T(1)+T(chi)=-2/(p-1), logo parte_generica=2u+2/(p-1)")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        j = direct_j(p)
        u = cornacchia_u(p)
        exc = term_t(logs, 0, p) + term_t(logs, chi, p)
        generic_terms = sum(term_t(logs, k, p) for k in generic_indices(p))
        moment_v = sum(v_phase(logs, k, p) for k in generic_indices(p))
        scale = (p ** 1.5) / (p - 1) * gamma(logs, chi, p)
        generic_from_moment = scale * moment_v
        reconstructed = exc + generic_from_moment
        total_by_terms = exc + generic_terms
        exc_expected = -2 / (p - 1)
        generic_expected = 2 * u - exc_expected

        err_terms = abs(total_by_terms - j)
        err_moment = abs(generic_terms - generic_from_moment)
        err_reconstructed = abs(reconstructed - j)
        err_2u = abs(j - 2 * u)
        err_exc = abs(exc - exc_expected)
        err_generic_closed = abs(generic_from_moment - generic_expected)
        imag_moment = abs(moment_v.imag)
        ok = (
            err_terms < TOL
            and err_moment < TOL
            and err_reconstructed < TOL
            and err_2u < TOL
            and err_exc < TOL
            and err_generic_closed < TOL
            and imag_moment < TOL
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j:5d} 2u={2*u:5d} "
            f"exc={exc.real: .6f} generico={generic_from_moment.real: .6f} "
            f"sumV={moment_v.real: .6f} "
            f"erro_termos={err_terms:.2e} erro_momento={err_moment:.2e} "
            f"erro_exc={err_exc:.2e} erro_generico_fechado={err_generic_closed:.2e} "
            f"erro_2u={err_2u:.2e} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: J=T(1)+T(chi)+p^(3/2)/(p-1)gamma(chi)sum_{A!=1,chi}V(A)")
    print("excepcionais: T(1)+T(chi)=-2/(p-1)")
    print("parte_generica: p^(3/2)/(p-1)gamma(chi)sum V(A)=2u+2/(p-1)")
    print("interpretacao: a prova restante pode mirar o momento cubico global sum V(A), nao as fases individuais")
    print("limite: ainda e uma validacao numerica por somas complexas; nao substitui prova formal")
    print("proximo_passo: procurar avaliacao fechada para sum_{A!=1,chi}V(A) ou para a parte generica")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
