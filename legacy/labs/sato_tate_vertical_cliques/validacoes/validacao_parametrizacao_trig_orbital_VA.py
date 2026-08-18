#!/usr/bin/env python3
"""Parametriza a soma orbital de V(A) pela fase mista.

Da etapa anterior:

  M(A) = gamma(A^-1) gamma(chi A)
  V(A) = M(A)^3 / A(-1)

Como as orbitas por conjugacao e involucao satisfazem:

  V(chi A^-1) = V(A)
  V(A^-1) = conjugado(V(A)),

a soma orbital deve ser:

  S_orb(A) = |Orb(A)| Re(V(A))
           = |Orb(A)| cos(3 arg M(A) - arg A(-1)).

Esta validacao separa uma identidade estrutural util de uma formula fechada:
ela ainda depende da fase mista arg M(A). Tambem testa controles negativos
com fases isoladas de gamma(A^-1) e gamma(chi A).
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


def orbit_of(k: int, p: int) -> tuple[int, ...]:
    n = p - 1
    chi = n // 2
    members = {
        k % n,
        (-k) % n,
        (chi - k) % n,
        (chi + k) % n,
    }
    return tuple(sorted(m for m in members if m not in (0, chi)))


def angle(z: complex) -> float:
    return math.atan2(z.imag, z.real)


def run() -> int:
    print("[VALIDACAO_PARAMETRIZACAO_TRIG_ORBITAL_VA]")
    print("hipotese: a soma orbital de V(A) e |Orb(A)| cos(3 arg M(A)-arg A(-1))")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_parametrizacao_trig_orbital_VA.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: identidade trigonometrica passa; controles com fases isoladas falham")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2
        seen = set()
        max_error = 0.0
        max_single_left_error = 0.0
        max_single_right_error = 0.0
        orbit_count = 0
        size2_count = 0
        size4_count = 0

        for k in generic_indices(p):
            if k in seen:
                continue
            orb = orbit_of(k, p)
            seen.update(orb)
            orbit_count += 1
            size2_count += int(len(orb) == 2)
            size4_count += int(len(orb) == 4)

            actual = sum(v_phase(logs, j, p) for j in orb).real
            m = mixed_pair(logs, k, p)
            eps = char_value(logs, k, -1, p)
            predicted = len(orb) * math.cos(3 * angle(m) - angle(eps))

            left_phase = angle(gamma(logs, -k, p))
            right_phase = angle(gamma(logs, chi + k, p))
            wrong_left = len(orb) * math.cos(3 * left_phase - angle(eps))
            wrong_right = len(orb) * math.cos(3 * right_phase - angle(eps))

            max_error = max(max_error, abs(actual - predicted))
            max_single_left_error = max(max_single_left_error, abs(actual - wrong_left))
            max_single_right_error = max(max_single_right_error, abs(actual - wrong_right))

        controls_fail = max_single_left_error > 0.5 and max_single_right_error > 0.5
        ok = max_error < TOL and controls_fail
        all_ok = all_ok and ok
        print(
            f"p={p:3d} orbitas={orbit_count:3d} size2={size2_count:2d} size4={size4_count:2d} "
            f"erro_trig={max_error:.2e} "
            f"erro_gamma_esq_so={max_single_left_error:.3f} "
            f"erro_gamma_dir_so={max_single_right_error:.3f} "
            f"status={'PASSOU' if ok else 'INCONCLUSIVO'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: INCONCLUSIVO")
    print("formula_validada: S_orb(A)=|Orb(A)| cos(3 arg M(A)-arg A(-1))")
    print("limite: a formula ainda depende da fase mista arg M(A), portanto nao e avaliacao fechada")
    print("red_team: fases isoladas de gamma(A^-1) ou gamma(chi A) nao explicam a soma orbital")
    print("proximo_passo: buscar avaliacao ou parametrizacao independente de arg M(A)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
