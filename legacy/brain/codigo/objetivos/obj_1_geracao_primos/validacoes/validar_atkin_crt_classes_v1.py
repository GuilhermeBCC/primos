#!/usr/bin/env python3
"""
Validacao R1: Atkin por enumeracao direta de classes CRT sobreviventes.

Este teste troca:

    para todo x, para todo y, testar as tres formas

por:

    para cada forma, iterar somente (x mod W, y mod W) que podem gerar
    candidato coprimo a W e com residuo de Atkin admissivel.

A validacao mede se a enumeracao por classes preserva pi(N) e quanto reduz
instancias de forma avaliadas. Se a reducao for constante moderada, a rota
continua sendo otimizacao de constante, nao evidencia de O(N/loglogN).
"""

from __future__ import annotations

import argparse
import math
import time
from dataclasses import dataclass


GROUND_TRUTH_PI = {
    10**5: 9592,
    10**6: 78498,
    10**7: 664579,
    10**8: 5761455,
}


@dataclass
class ClassTable:
    modulus: int
    form1: list[tuple[int, int]]
    form2: list[tuple[int, int]]
    form3: list[tuple[int, int]]
    build_seconds: float


@dataclass
class CrtAtkinResult:
    limit: int
    modulus: int
    pi_expected: int
    pi_obtained: int
    class_count_total: int
    generated_form_instances: int
    toggles: int
    square_clear_visits: int
    work_generated_plus_square: int
    baseline_xy_pairs: int
    baseline_form_tests: int
    raw_eratosthenes_strikes: int
    table_build_seconds: float
    seconds: float


def factor_distinct(n: int) -> list[int]:
    factors: list[int] = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors


def primes_up_to(limit: int) -> list[int]:
    if limit < 2:
        return []
    sieve = bytearray(limit + 1)
    sieve[0:2] = b"\x01\x01"
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if not sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x01" * (((limit - start) // p) + 1)
    return [i for i in range(2, limit + 1) if not sieve[i]]


def raw_strike_count(limit: int, base_primes: list[int]) -> int:
    total = 0
    for p in base_primes:
        p2 = p * p
        if p2 > limit:
            break
        total += ((limit - p2) // p) + 1
    return total


def baseline_form_tests(limit: int) -> tuple[int, int]:
    root = math.isqrt(limit)
    xy_pairs = root * root
    tests = 0
    for x in range(1, root + 1):
        x2 = x * x
        for y in range(1, root + 1):
            y2 = y * y
            if 4 * x2 + y2 <= limit:
                tests += 1
            if 3 * x2 + y2 <= limit:
                tests += 1
            if x > y and 3 * x2 - y2 <= limit:
                tests += 1
    return xy_pairs, tests


def build_class_table(modulus: int) -> ClassTable:
    if modulus % 12 != 0:
        raise ValueError("modulus precisa ser multiplo de 12")

    start = time.perf_counter()
    squares = [(a * a) % modulus for a in range(modulus)]
    form1: list[tuple[int, int]] = []
    form2: list[tuple[int, int]] = []
    form3: list[tuple[int, int]] = []

    for a in range(modulus):
        a2 = squares[a]
        for b in range(modulus):
            b2 = squares[b]

            n = (4 * a2 + b2) % modulus
            if (n % 12 == 1 or n % 12 == 5) and math.gcd(n, modulus) == 1:
                form1.append((a, b))

            n = (3 * a2 + b2) % modulus
            if n % 12 == 7 and math.gcd(n, modulus) == 1:
                form2.append((a, b))

            n = (3 * a2 - b2) % modulus
            if n % 12 == 11 and math.gcd(n, modulus) == 1:
                form3.append((a, b))

    return ClassTable(
        modulus=modulus,
        form1=form1,
        form2=form2,
        form3=form3,
        build_seconds=time.perf_counter() - start,
    )


def values_for_residue(residue: int, modulus: int, root: int) -> list[int]:
    first = modulus if residue == 0 else residue
    if first > root:
        return []
    return list(range(first, root + 1, modulus))


def toggle_form1(
    limit: int,
    root: int,
    modulus: int,
    classes: list[tuple[int, int]],
    values: list[list[int]],
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0
    for a, b in classes:
        xs = values[a]
        ys = values[b]
        if not xs or not ys:
            continue
        for x in xs:
            xpart = 4 * x * x
            for y in ys:
                generated += 1
                n = xpart + y * y
                if n <= limit:
                    sieve[n] ^= 1
                    toggles += 1
    return generated, toggles


def toggle_form2(
    limit: int,
    root: int,
    modulus: int,
    classes: list[tuple[int, int]],
    values: list[list[int]],
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0
    for a, b in classes:
        xs = values[a]
        ys = values[b]
        if not xs or not ys:
            continue
        for x in xs:
            xpart = 3 * x * x
            for y in ys:
                generated += 1
                n = xpart + y * y
                if n <= limit:
                    sieve[n] ^= 1
                    toggles += 1
    return generated, toggles


def toggle_form3(
    limit: int,
    root: int,
    modulus: int,
    classes: list[tuple[int, int]],
    values: list[list[int]],
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0
    for a, b in classes:
        xs = values[a]
        ys = values[b]
        if not xs or not ys:
            continue
        for x in xs:
            xpart = 3 * x * x
            for y in ys:
                if x <= y:
                    continue
                generated += 1
                n = xpart - y * y
                if n <= limit:
                    sieve[n] ^= 1
                    toggles += 1
    return generated, toggles


def run_case(limit: int, table: ClassTable) -> CrtAtkinResult:
    start = time.perf_counter()
    expected = GROUND_TRUTH_PI[limit]
    modulus = table.modulus
    root = math.isqrt(limit)
    sieve = bytearray(limit + 1)
    values = [values_for_residue(r, modulus, root) for r in range(modulus)]

    gen1, tog1 = toggle_form1(limit, root, modulus, table.form1, values, sieve)
    gen2, tog2 = toggle_form2(limit, root, modulus, table.form2, values, sieve)
    gen3, tog3 = toggle_form3(limit, root, modulus, table.form3, values, sieve)
    generated = gen1 + gen2 + gen3
    toggles = tog1 + tog2 + tog3

    square_clear_visits = 0
    base_factors = set(factor_distinct(modulus))
    for n in range(5, root + 1):
        if sieve[n]:
            square = n * n
            for k in range(square, limit + 1, square):
                square_clear_visits += 1
                sieve[k] = 0

    pi_count = sum(1 for p in base_factors if p <= limit)
    for n in range(5, limit + 1):
        if n in base_factors:
            continue
        if sieve[n]:
            pi_count += 1

    xy_pairs, form_tests = baseline_form_tests(limit)
    raw = raw_strike_count(limit, primes_up_to(root))
    seconds = time.perf_counter() - start

    return CrtAtkinResult(
        limit=limit,
        modulus=modulus,
        pi_expected=expected,
        pi_obtained=pi_count,
        class_count_total=len(table.form1) + len(table.form2) + len(table.form3),
        generated_form_instances=generated,
        toggles=toggles,
        square_clear_visits=square_clear_visits,
        work_generated_plus_square=generated + square_clear_visits,
        baseline_xy_pairs=xy_pairs,
        baseline_form_tests=form_tests,
        raw_eratosthenes_strikes=raw,
        table_build_seconds=table.build_seconds,
        seconds=seconds,
    )


def print_result(r: CrtAtkinResult) -> None:
    n_loglog = r.limit * math.log(math.log(r.limit))
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"

    print("[VALIDACAO]")
    print("hipotese: enumerar diretamente classes CRT sobreviventes de Atkin")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/plano_atkin_bernstein_primorial_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_classes_v1.py")
    print(f"entrada: N={r.limit}, W={r.modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"class_count_total: {r.class_count_total}")
    print(f"generated_form_instances: {r.generated_form_instances}")
    print(f"toggles: {r.toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"work_generated_plus_square: {r.work_generated_plus_square}")
    print(f"baseline_xy_pairs: {r.baseline_xy_pairs}")
    print(f"baseline_form_tests: {r.baseline_form_tests}")
    print(f"raw_eratosthenes_strikes: {r.raw_eratosthenes_strikes}")
    print(f"ratio_generated_over_form_tests: {r.generated_form_instances / max(1, r.baseline_form_tests):.6f}")
    print(f"ratio_work_over_baseline_xy_plus_square_approx: {r.work_generated_plus_square / max(1, r.limit):.6f}")
    print(f"ratio_work_over_NloglogN: {r.work_generated_plus_square / n_loglog:.6f}")
    print(f"table_build_seconds: {r.table_build_seconds:.3f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: se a razao for constante, ainda nao ha evidencia assintotica")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--moduli", type=int, nargs="+", default=[60, 420])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6, 10**7],
        help="Valores suportados com ground truth: 1e5, 1e6, 1e7, 1e8",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for modulus in args.moduli:
        table = build_class_table(modulus)
        for limit in args.limits:
            if limit not in GROUND_TRUTH_PI:
                raise SystemExit(f"Ground truth ausente para N={limit}")
            result = run_case(limit, table)
            print_result(result)
            failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
