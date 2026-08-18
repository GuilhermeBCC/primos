#!/usr/bin/env python3
"""Red team da soma unidimensional em caracteres A.

A reducao multiplicativa de H(t) deixou:

  J = 1/((p-1)G(chi)) sum_A T(A),

onde B=chi A^-1 e

  T(A)=G(A^-1)G(B^-1)J(chi A,chi)J(chi B,chi)B(-1).

Uma conjectura tentadora seria: "a soma colapsa porque apenas caracteres
quarticos contribuem". Este red team testa e refuta essa leitura.

Observacao validada:
  - os termos excepcionais A=1 e A=chi tem modulo 1/(p-1) apos normalizacao;
  - os demais termos tem modulo p^(3/2)/(p-1) apos normalizacao;
  - portanto a soma final vem de cancelamento de fases de muitos caracteres,
    nao de suporte esparso quartico.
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


def normalized_terms(logs: list[int | None], p: int) -> list[complex]:
    n = p - 1
    chi = n // 2
    g_chi = gauss_sum(logs, chi, p)
    out = []
    for k in range(n):
        ell = (chi - k) % n
        term = (
            gauss_sum(logs, -k, p)
            * gauss_sum(logs, -ell, p)
            * jacobi_sum(logs, chi + k, chi, p)
            * jacobi_sum(logs, chi + ell, chi, p)
            * char_value(logs, ell, -1, p)
        ) / (n * g_chi)
        out.append(term)
    return out


def run() -> int:
    print("[VALIDACAO_RED_TEAM_SOMA_A_NAO_ESPARSA]")
    print("hipotese_refutada: o colapso da soma em A vem apenas de caracteres quarticos")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_red_team_soma_A_nao_esparsa.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        terms = normalized_terms(logs, p)
        expected_exceptional = 1 / n
        expected_generic = (p ** 1.5) / n
        exceptional_ok = abs(abs(terms[0]) - expected_exceptional) < TOL and abs(abs(terms[chi]) - expected_exceptional) < TOL
        generic_errors = [
            abs(abs(terms[k]) - expected_generic)
            for k in range(n)
            if k not in (0, chi)
        ]
        generic_ok = max(generic_errors) < TOL
        nonquartic_large = [
            k
            for k in range(n)
            if k % 4 not in (0, chi % 4) and abs(terms[k]) > 1
        ]
        sum_ok = abs(sum(terms).real - j_direct(p)) + abs(sum(terms).imag) < TOL
        ok = exceptional_ok and generic_ok and len(nonquartic_large) > 0 and sum_ok
        all_ok = all_ok and ok
        print(
            f"p={p:3d} J={j_direct(p):6d} soma_A={sum(terms).real:12.8f}{sum(terms).imag:+.2e}i "
            f"|T_exc|~{expected_exceptional:.6f} |T_gen|~{expected_generic:.6f} "
            f"nonquartic_large={len(nonquartic_large):3d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("conclusao: a prova nao deve tentar suporte esparso quartico; precisa explicar cancelamento global de fases")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
