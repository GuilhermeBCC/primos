#!/usr/bin/env python3
"""Reescreve a soma torica Q(p) como soma de Legendre em superficie afim.

Da etapa anterior:

  Q(p)=sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
         chi((1-t1)(1-t2)(1-t3)).

Como:

  1 - (t1 t2)^-1 = (t1 t2 - 1)/(t1 t2)

e chi(z^-1)=chi(z), obtemos, para a=t1, b=t2:

  chi((1-a)(1-b)(1-(ab)^-1))
  = chi(a(1-a)b(1-b)(ab-1)).

Os termos proibidos a=0, b=0, a=1, b=1, ab=1 viram zeros do polinomio.
Logo a soma com restricoes deve coincidir com a soma afim:

  Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1)).

Esta validacao tambem registra a decomposicao por fibras em a:

  Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1)).

Para a != 0, a fibra interna e uma curva de Legendre:

  sum_b chi(b(1-b)(ab-1))
  = -chi(a) a_{1/a},

onde:

  a_v = -sum_x chi(x(x-1)(x-v)).

Como p == 1 mod 4, a soma vira:

  Q(p) = -sum_v chi(v(v-1)) a_v.
"""

from __future__ import annotations

import math


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def legendre(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    return 1 if pow(x, (p - 1) // 2, p) == 1 else -1


def cornacchia_u(p: int) -> int:
    for a in range(1, int(math.isqrt(p)) + 1, 2):
        b2 = p - a * a
        if b2 < 0:
            continue
        b = math.isqrt(b2)
        if b * b == b2 and b % 2 == 0:
            return a * a - b * b
    raise ValueError(f"sem representacao p=a^2+b^2 com a impar, b par para p={p}")


def q_toric(p: int) -> int:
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


def q_affine_surface(p: int) -> int:
    total = 0
    for a in range(p):
        for b in range(p):
            total += legendre(a * (1 - a) * b * (1 - b) * (a * b - 1), p)
    return total


def q_fibered(p: int) -> int:
    total = 0
    nonzero_fibers = 0
    max_abs_fiber = 0
    for a in range(p):
        outer = legendre(a * (1 - a), p)
        inner = sum(legendre(b * (1 - b) * (a * b - 1), p) for b in range(p))
        contrib = outer * inner
        total += contrib
        if contrib:
            nonzero_fibers += 1
            max_abs_fiber = max(max_abs_fiber, abs(inner))
    return total, nonzero_fibers, max_abs_fiber


def legendre_trace(v: int, p: int) -> int:
    return -sum(legendre(x * (x - 1) * (x - v), p) for x in range(p))


def q_via_legendre_traces(p: int) -> int:
    return -sum(legendre(v * (v - 1), p) * legendre_trace(v, p) for v in range(p))


def run() -> int:
    print("[VALIDACAO_QP_SUPERFICIE_LEGENDRE]")
    print("hipotese: Q(p) e a soma afim sum_{a,b} chi(a(1-a)b(1-b)(ab-1))")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_Qp_superficie_legendre.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        u = cornacchia_u(p)
        toric = q_toric(p)
        affine = q_affine_surface(p)
        fibered, nonzero_fibers, max_abs_fiber = q_fibered(p)
        via_traces = q_via_legendre_traces(p)
        expected_relation = 2 * u
        ok = toric == affine == fibered == via_traces == expected_relation
        all_ok = all_ok and ok
        print(
            f"p={p:3d} Q_tor={toric:6d} Q_aff={affine:6d} Q_fib={fibered:6d} Q_trace={via_traces:6d} "
            f"2u={expected_relation:6d} nonzero_fibers={nonzero_fibers:3d} "
            f"max_abs_inner={max_abs_fiber:3d} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1))")
    print("decomposicao_fibras: Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1))")
    print("ponte_legendre: Q(p)=-sum_v chi(v(v-1))a_v=2u")
    print("limite: a validacao e exata em primos pequenos; falta redigir a prova formal em linguagem de somas de caracteres")
    print("proximo_passo: inserir a derivacao formal Q(p)->soma de Legendre->J=2u na nota beta")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
