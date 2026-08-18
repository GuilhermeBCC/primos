#!/usr/bin/env python3
"""Analisa os 512 monomios da expansao de c3(Gamma).

Cada indicador R(f) = (chi(f) + chi(f)^2)/2. Quando todos os 9 fatores
envolvidos sao nao nulos, chi(f)^2 = 1 e cada monomio e determinado por quais
fatores aparecem com expoente impar. Assim, os 512 monomios sao a transformada
Walsh-Hadamard da distribuicao dos sinais dos 9 fatores.

Esta analise nao prova uma formula fechada; ela cria um mapa reproduzivel para
separar termos constantes, termos de baixa complexidade e blocos residuais.
"""

from __future__ import annotations

from collections import defaultdict


PRIMES = [41, 53, 61, 73]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def sign_pattern_counts(p: int) -> tuple[list[int], int]:
    counts = [0] * (1 << len(FACTORS))
    valid = 0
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
                    valid += 1
    return counts, valid


def hadamard_from_counts(counts: list[int]) -> list[int]:
    values = counts[:]
    n = len(values)
    step = 1
    while step < n:
        for start in range(0, n, step * 2):
            for i in range(start, start + step):
                a = values[i]
                b = values[i + step]
                values[i] = a + b
                values[i + step] = a - b
        step *= 2
    return values


def mask_name(mask: int) -> str:
    if mask == 0:
        return "1"
    return "*".join(FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i))


def degree(mask: int) -> int:
    return mask.bit_count()


def support_signature(mask: int) -> str:
    pair_bits = [6, 7, 8]
    vertex_bits = [0, 1, 2, 3, 4, 5]
    pair_degree = sum(1 for bit in pair_bits if mask & (1 << bit))
    vertex_degree = sum(1 for bit in vertex_bits if mask & (1 << bit))
    return f"vertex={vertex_degree};pair={pair_degree}"


def run() -> int:
    print("[ANALISE_EXPANSAO_C3_GAMMA_MONOMIOS]")
    print("hipotese: os 512 monomios da expansao podem ser auditados por padroes de sinais")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_expansao_c3_gamma_monomios.py")
    print(f"fatores: {FACTORS}")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    aggregate_by_degree: dict[int, list[int]] = defaultdict(list)
    aggregate_by_signature: dict[str, list[int]] = defaultdict(list)

    for p in PRIMES:
        counts, valid = sign_pattern_counts(p)
        monomial_sums = hadamard_from_counts(counts)
        total_expansion = sum(monomial_sums)
        if total_expansion % 512 != 0:
            raise AssertionError(f"expansao nao divisivel por 512 para p={p}")
        ordered_indicator_sum = total_expansion // 512

        nonzero = [(mask, value) for mask, value in enumerate(monomial_sums) if value != 0]
        top = sorted(nonzero, key=lambda item: abs(item[1]), reverse=True)[:12]

        print(f"[p={p}]")
        print(f"triplas_sem_zeros: {valid}")
        print(f"monomios_nao_nulos: {len(nonzero)} de 512")
        print(f"soma_monomios: {total_expansion}")
        print(f"soma_indicadores_ordenada: {ordered_indicator_sum}")
        print("top_monomios_por_abs:")
        for mask, value in top:
            print(
                f"  mask={mask:03d} grau={degree(mask)} assinatura={support_signature(mask)} "
                f"valor={value} nome={mask_name(mask)}"
            )

        by_degree: dict[int, int] = defaultdict(int)
        by_signature: dict[str, int] = defaultdict(int)
        for mask, value in enumerate(monomial_sums):
            by_degree[degree(mask)] += value
            by_signature[support_signature(mask)] += value
        print("soma_por_grau:")
        for deg in sorted(by_degree):
            aggregate_by_degree[deg].append(by_degree[deg])
            print(f"  grau_{deg}: {by_degree[deg]}")
        print("soma_por_assinatura:")
        for sig in sorted(by_signature):
            aggregate_by_signature[sig].append(by_signature[sig])
            print(f"  {sig}: {by_signature[sig]}")
        print()

    print("[RESUMO]")
    print("status: PASSOU")
    print("limite: mapa numerico dos monomios; ainda nao identifica prova fechada nem bloco T5 isolado")
    print("proximo_passo: comparar grupos de monomios com parte polinomial/Gaussiana/Jacobi e T5")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
