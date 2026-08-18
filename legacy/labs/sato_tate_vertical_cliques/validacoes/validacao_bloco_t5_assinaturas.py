#!/usr/bin/env python3
"""Valida o bloco candidato que carrega T5 na expansao de c3(Gamma).

A analise por ajuste em amostra finita indicou que apenas tres assinaturas
carregam coeficiente de T5:

- vertex=4;pair=3, coeficiente 6
- vertex=5;pair=2, coeficiente 6
- vertex=6;pair=2, coeficiente 3

Este script testa diretamente, em mais primos, se a soma dessas assinaturas e:

    15*T5 - 42*u - 84

e se o complemento dos 512 monomios e:

    p^3 - 54p^2 + 866p - 3495 + 12u*p - 186u.

Isso continua sendo validacao experimental, nao prova simbolica.
"""

from __future__ import annotations

from collections import defaultdict
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
T5_SIGNATURES = {"vertex=4;pair=3", "vertex=5;pair=2", "vertex=6;pair=2"}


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
    return -sum(chi(x * (x - 1) * (x - v), p) for x in range(p))


def t5_moment(p: int) -> int:
    return sum(chi(v, p) * (legendre_trace(v, p) ** 2) for v in range(p) if v not in (0, 1)) + p - 3


def signature(mask: int) -> str:
    vertex = sum(1 for bit in range(6) if mask & (1 << bit))
    pair = sum(1 for bit in range(6, 9) if mask & (1 << bit))
    return f"vertex={vertex};pair={pair}"


def sign_pattern_counts(p: int) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                values = (
                    x,
                    x - 1,
                    y,
                    y - 1,
                    z,
                    z - 1,
                    x - y,
                    x - z,
                    y - z,
                )
                pattern = 0
                ok = True
                for i, value in enumerate(values):
                    c = chi(value, p)
                    if c == 0:
                        ok = False
                        break
                    if c == -1:
                        pattern |= 1 << i
                if ok:
                    counts[pattern] += 1
    return counts


def hadamard_from_counts(counts: list[int]) -> list[int]:
    values = counts[:]
    step = 1
    while step < len(values):
        for start in range(0, len(values), step * 2):
            for i in range(start, start + step):
                a = values[i]
                b = values[i + step]
                values[i] = a + b
                values[i + step] = a - b
        step *= 2
    return values


def grouped_sums(p: int) -> dict[str, int]:
    monomial_sums = hadamard_from_counts(sign_pattern_counts(p))
    grouped: dict[str, int] = defaultdict(int)
    for mask, value in enumerate(monomial_sums):
        grouped[signature(mask)] += value
    grouped["TOTAL"] = sum(monomial_sums)
    return grouped


def run() -> int:
    print("[VALIDACAO_BLOCO_T5_ASSINATURAS]")
    print("hipotese: o bloco T5 esta concentrado nas assinaturas vertex=4;pair=3, vertex=5;pair=2, vertex=6;pair=2")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_bloco_t5_assinaturas.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print("resultado_esperado: diferenca exata zero")
    print()

    all_ok = True
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b
        t5 = t5_moment(p)
        groups = grouped_sums(p)
        candidate = sum(groups[sig] for sig in T5_SIGNATURES)
        total = groups["TOTAL"]
        complement = total - candidate

        expected_candidate = 15 * t5 - 42 * u - 84
        expected_complement = p**3 - 54 * p * p + 866 * p - 3495 + 12 * u * p - 186 * u
        diff_candidate = candidate - expected_candidate
        diff_complement = complement - expected_complement
        status = "PASSOU" if diff_candidate == 0 and diff_complement == 0 else "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print(f"[p={p}]")
        print(f"u: {u}")
        print(f"T5: {t5}")
        print(f"bloco_candidato: {candidate}")
        print(f"bloco_esperado: {expected_candidate}")
        print(f"diferenca_bloco: {diff_candidate}")
        print(f"complemento: {complement}")
        print(f"complemento_esperado: {expected_complement}")
        print(f"diferenca_complemento: {diff_complement}")
        print(f"status: {status}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: validacao experimental em amostra finita; falta prova simbolica das assinaturas")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
