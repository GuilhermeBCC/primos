#!/usr/bin/env python3
"""
Validacao R1: densidade Atkin/CRT por produto local.

Objetivo:
    verificar se as classes sobreviventes das formas de Atkin podem ser
    contadas por fatores locais, sem varrer W^2.

Isto ainda nao gera primos. E um teste de work model:
    tabela W^2 global       -> inviavel para W grande
    produto de restricoes   -> conta densidade sem abrir W^2

Para W pequenos, o script compara a contagem fatorada com brute force.
"""

from __future__ import annotations

import argparse
import math
import time
from dataclasses import dataclass


FORM_NAMES = ("4x2+y2", "3x2+y2", "3x2-y2")


@dataclass
class LocalCounts:
    modulus: int
    form1: int
    form2: int
    form3: int


@dataclass
class FactorizedResult:
    max_prime: int
    modulus: int
    factors: list[int]
    counts: tuple[int, int, int]
    total_survivors: int
    total_form_classes: int
    density: float
    relative_density_vs_12: float
    mertens_extra: float
    brute_counts: tuple[int, int, int] | None
    brute_seconds: float | None
    factor_seconds: float


def primes_up_to(limit: int) -> list[int]:
    primes: list[int] = []
    for n in range(2, limit + 1):
        is_prime = True
        for p in primes:
            if p * p > n:
                break
            if n % p == 0:
                is_prime = False
                break
        if is_prime:
            primes.append(n)
    return primes


def local_counts(modulus: int, base12: bool) -> LocalCounts:
    form1 = 0
    form2 = 0
    form3 = 0
    squares = [(a * a) % modulus for a in range(modulus)]

    for x in range(modulus):
        x2 = squares[x]
        for y in range(modulus):
            y2 = squares[y]

            n = (4 * x2 + y2) % modulus
            if base12:
                if n % 12 == 1 or n % 12 == 5:
                    form1 += 1
            elif n != 0:
                form1 += 1

            n = (3 * x2 + y2) % modulus
            if base12:
                if n % 12 == 7:
                    form2 += 1
            elif n != 0:
                form2 += 1

            n = (3 * x2 - y2) % modulus
            if base12:
                if n % 12 == 11:
                    form3 += 1
            elif n != 0:
                form3 += 1

    return LocalCounts(modulus=modulus, form1=form1, form2=form2, form3=form3)


def brute_counts(modulus: int) -> tuple[int, int, int]:
    form1 = 0
    form2 = 0
    form3 = 0
    squares = [(a * a) % modulus for a in range(modulus)]

    for x in range(modulus):
        x2 = squares[x]
        for y in range(modulus):
            y2 = squares[y]

            n = (4 * x2 + y2) % modulus
            if (n % 12 == 1 or n % 12 == 5) and math.gcd(n, modulus) == 1:
                form1 += 1

            n = (3 * x2 + y2) % modulus
            if n % 12 == 7 and math.gcd(n, modulus) == 1:
                form2 += 1

            n = (3 * x2 - y2) % modulus
            if n % 12 == 11 and math.gcd(n, modulus) == 1:
                form3 += 1

    return form1, form2, form3


def factorized_counts(max_prime: int) -> tuple[int, list[int], tuple[int, int, int], float]:
    start = time.perf_counter()
    primes = [p for p in primes_up_to(max_prime) if p >= 5]
    factors = [12] + primes
    modulus = 12
    counts = local_counts(12, base12=True)
    form_counts = [counts.form1, counts.form2, counts.form3]

    for p in primes:
        modulus *= p
        local = local_counts(p, base12=False)
        form_counts[0] *= local.form1
        form_counts[1] *= local.form2
        form_counts[2] *= local.form3

    return modulus, factors, (form_counts[0], form_counts[1], form_counts[2]), time.perf_counter() - start


def mertens_extra(factors: list[int]) -> float:
    value = 1.0
    for p in factors:
        if p != 12:
            value *= 1.0 - 1.0 / p
    return value


def run_case(max_prime: int, brute_limit: int, baseline_density: float) -> FactorizedResult:
    modulus, factors, counts, factor_seconds = factorized_counts(max_prime)
    total_survivors = sum(counts)
    total_form_classes = 3 * modulus * modulus
    density = total_survivors / total_form_classes
    brute = None
    brute_seconds = None
    if modulus <= brute_limit:
        start = time.perf_counter()
        brute = brute_counts(modulus)
        brute_seconds = time.perf_counter() - start

    return FactorizedResult(
        max_prime=max_prime,
        modulus=modulus,
        factors=factors,
        counts=counts,
        total_survivors=total_survivors,
        total_form_classes=total_form_classes,
        density=density,
        relative_density_vs_12=density / baseline_density,
        mertens_extra=mertens_extra(factors),
        brute_counts=brute,
        brute_seconds=brute_seconds,
        factor_seconds=factor_seconds,
    )


def print_result(r: FactorizedResult) -> None:
    brute_status = "NAO_EXECUTADO"
    if r.brute_counts is not None:
        brute_status = "PASSOU" if r.brute_counts == r.counts else "FALHOU"

    status = "PASSOU" if brute_status != "FALHOU" else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: classes Atkin/CRT podem ser contadas por produto local")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_fatorado_densidade_v1.py")
    print(f"entrada: max_prime={r.max_prime}, W={r.modulus}")
    print("resultado_esperado: contagem fatorada coincide com brute quando executado")
    print(f"resultado_obtido: brute_status={brute_status}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"factors: {'*'.join(str(p) for p in r.factors)}")
    print(f"factorized_counts_form1_form2_form3: {r.counts[0]} {r.counts[1]} {r.counts[2]}")
    if r.brute_counts is not None:
        print(f"brute_counts_form1_form2_form3: {r.brute_counts[0]} {r.brute_counts[1]} {r.brute_counts[2]}")
    print(f"total_survivors: {r.total_survivors}")
    print(f"density_over_3_forms: {r.density:.12f}")
    print(f"relative_density_vs_W12: {r.relative_density_vs_12:.12f}")
    print(f"mertens_extra_product: {r.mertens_extra:.12f}")
    print(f"density_over_mertens: {r.relative_density_vs_12 / max(r.mertens_extra, 1e-300):.12f}")
    print(f"factor_seconds: {r.factor_seconds:.6f}")
    if r.brute_seconds is not None:
        print(f"brute_seconds: {r.brute_seconds:.6f}")
    print("observacoes: densidade menor nao e algoritmo; falta gerador de toggles sem tabela W^2")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--max-primes",
        type=int,
        nargs="+",
        default=[3, 5, 7, 11, 13, 17, 19, 23, 29, 31],
        help="Cada valor B gera W=12*prod(5<=p<=B). Use B=3 para W=12.",
    )
    parser.add_argument(
        "--brute-limit",
        type=int,
        default=4620,
        help="Executa brute force apenas se W <= brute-limit.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    baseline_modulus, _, baseline_counts, _ = factorized_counts(3)
    if baseline_modulus != 12:
        raise SystemExit("Baseline W=12 invalido")
    baseline_density = sum(baseline_counts) / (3 * baseline_modulus * baseline_modulus)

    failed = False
    for max_prime in args.max_primes:
        result = run_case(max_prime, args.brute_limit, baseline_density)
        print_result(result)
        failed = failed or (
            result.brute_counts is not None and result.brute_counts != result.counts
        )
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
