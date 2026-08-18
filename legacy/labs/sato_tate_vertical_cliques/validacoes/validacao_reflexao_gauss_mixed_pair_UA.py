#!/usr/bin/env python3
"""Reduz U(A) por reflexao de Gauss e audita o pareamento Hasse-Davenport.

Entrada anterior:

  U(A) = G(A^-1)^2 G(chi A)^2 G(chi) B(-1)
         / (G(A) G(B) p^(3/2)),  B = chi A^-1.

Usando reflexao de Gauss:

  G(C)G(C^-1) = C(-1)p

e B^-1 = chi A, obtemos:

  U(A) = gamma(chi) * M(A)^3 / A(-1),
  M(A) = gamma(A^-1) gamma(chi A).

Essa forma mostra o obstaculo para Hasse-Davenport direto: o par misto
G(A^-1)G(chi A) nao e, em geral, um par quadraticamente torcido
G(C)G(chi C). O script valida a reducao por reflexao, valida a identidade
quadratica de Hasse-Davenport como controle, e mede a falha da substituicao
ingenua que troca chi A por chi A^-1.
"""

from __future__ import annotations

import cmath
import math


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97]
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


def gamma(logs: list[int | None], k: int, p: int) -> complex:
    return gauss_sum(logs, k, p) / math.sqrt(p)


def u_gauss_only(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    b = (chi - k) % n
    return (
        gauss_sum(logs, -k, p)
        * gauss_sum(logs, -k, p)
        * gauss_sum(logs, chi + k, p)
        * gauss_sum(logs, chi + k, p)
        * gauss_sum(logs, chi, p)
        * char_value(logs, b, -1, p)
        / (gauss_sum(logs, k, p) * gauss_sum(logs, b, p) * (p ** 1.5))
    )


def mixed_pair(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gamma(logs, -k, p) * gamma(logs, chi + k, p)


def u_reflection(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gamma(logs, chi, p) * (mixed_pair(logs, k, p) ** 3) / char_value(logs, k, -1, p)


def hd_quadratic_rhs(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return char_value(logs, -k, 4, p) * gauss_sum(logs, 2 * k, p) * gauss_sum(logs, chi, p)


def hd_quadratic_lhs(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gauss_sum(logs, k, p) * gauss_sum(logs, chi + k, p)


def naive_wrong_mixed_hd(logs: list[int | None], k: int, p: int) -> complex:
    """Aplicacao indevida: trata G(A^-1)G(chi A) como se fosse G(A^-1)G(chi A^-1)."""
    n = p - 1
    chi = n // 2
    return char_value(logs, k, 4, p) * gauss_sum(logs, -2 * k, p) * gauss_sum(logs, chi, p) / p


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def run() -> int:
    print("[VALIDACAO_REFLEXAO_GAUSS_MIXED_PAIR_UA]")
    print("hipotese: reflexao de Gauss reduz U(A) a gamma(chi)*M(A)^3/A(-1)")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_reflexao_gauss_mixed_pair_UA.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: reducao por reflexao passa; Hasse-Davenport direto no par misto falha genericamente")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        max_reflection_error = 0.0
        max_mod_m_error = 0.0
        max_hd_control_error = 0.0
        max_wrong_hd_error = 0.0

        for k in generic_indices(p):
            u_direct = u_gauss_only(logs, k, p)
            u_reduced = u_reflection(logs, k, p)
            m = mixed_pair(logs, k, p)
            hd_lhs = hd_quadratic_lhs(logs, k, p)
            hd_rhs = hd_quadratic_rhs(logs, k, p)
            wrong = naive_wrong_mixed_hd(logs, k, p)

            max_reflection_error = max(max_reflection_error, abs(u_direct - u_reduced))
            max_mod_m_error = max(max_mod_m_error, abs(abs(m) - 1))
            max_hd_control_error = max(max_hd_control_error, abs(hd_lhs - hd_rhs))
            max_wrong_hd_error = max(max_wrong_hd_error, abs(m - wrong))

        red_team_detected = max_wrong_hd_error > 1e-3
        ok = (
            max_reflection_error < TOL
            and max_mod_m_error < TOL
            and max_hd_control_error < TOL
            and red_team_detected
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} genericos={len(generic_indices(p)):3d} "
            f"erro_reflexao={max_reflection_error:.2e} "
            f"erro_mod_M={max_mod_m_error:.2e} "
            f"erro_HD_controle={max_hd_control_error:.2e} "
            f"erro_HD_misto_ingenuo={max_wrong_hd_error:.2e} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: U(A)=gamma(chi)*(gamma(A^-1)*gamma(chi A))^3/A(-1)")
    print("red_team: Hasse-Davenport quadratico foi validado como controle, mas nao se aplica diretamente ao par misto")
    print("proximo_passo: estudar o par misto M(A)=gamma(A^-1)gamma(chi A) por orbitas ou por uma transformacao adicional")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
