#!/usr/bin/env python3
"""
Validacao R1: gerador Atkin/CRT incremental adaptativo.

Melhora sobre `validar_atkin_crt_incremental_gerador_v1.py`:

    se modulus * proximo_primo > sqrt(N),
    nao expandir CRT para o modulo novo;
    materializar os pares reais do modulo atual e filtrar diretamente.

Isso testa se a regra "base equilibrada + lupa local" evita a explosao de
classes quando a lupa primorial ficaria mais fina que o dominio real.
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
class FormGeneration:
    form_id: int
    active_modulus: int
    pairs: list[tuple[int, int]]
    exact_pairs: bool
    operations_checked: int
    classes_peak: int


@dataclass
class AdaptiveResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    exact_mode_forms: int
    active_pairs_total: int
    classes_peak: int
    operations_checked: int
    generated_form_instances: int
    baseline_form_tests: int
    actual_generated_ratio: float
    toggles: int
    square_clear_visits: int
    work_generated_plus_square: int
    seconds: float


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


def form_value(form_id: int, x: int, y: int) -> int:
    if form_id == 1:
        return 4 * x * x + y * y
    if form_id == 2:
        return 3 * x * x + y * y
    if form_id == 3:
        return 3 * x * x - y * y
    raise ValueError(f"forma invalida: {form_id}")


def base12_accepts(form_id: int, n: int) -> bool:
    residue = n % 12
    if form_id == 1:
        return residue == 1 or residue == 5
    if form_id == 2:
        return residue == 7
    if form_id == 3:
        return residue == 11
    raise ValueError(f"forma invalida: {form_id}")


def valid_residue_has_value(residue: int, modulus: int, root: int) -> bool:
    if residue == 0:
        return modulus <= root
    return residue <= root


def first_value_for_residue(residue: int, modulus: int) -> int:
    return modulus if residue == 0 else residue


def values_for_residue(residue: int, modulus: int, root: int) -> range:
    first = first_value_for_residue(residue, modulus)
    if first > root:
        return range(1, 1)
    return range(first, root + 1, modulus)


def mod_inv(a: int, modulus: int) -> int:
    return pow(a % modulus, -1, modulus)


def combine_residue(old: int, old_modulus: int, local: int, prime: int, inv_old: int) -> int:
    step = ((local - old) % prime) * inv_old % prime
    return old + old_modulus * step


def local_allowed_pairs(form_id: int, prime: int) -> list[tuple[int, int]]:
    allowed: list[tuple[int, int]] = []
    for x in range(prime):
        for y in range(prime):
            if form_value(form_id, x, y) % prime != 0:
                allowed.append((x, y))
    return allowed


def base_classes(form_id: int, root: int) -> list[tuple[int, int]]:
    classes: list[tuple[int, int]] = []
    for x in range(12):
        for y in range(12):
            if not valid_residue_has_value(x, 12, root):
                continue
            if not valid_residue_has_value(y, 12, root):
                continue
            if base12_accepts(form_id, form_value(form_id, x, y)):
                classes.append((x, y))
    return classes


def materialize_pairs(
    form_id: int,
    classes: list[tuple[int, int]],
    modulus: int,
    root: int,
) -> tuple[list[tuple[int, int]], int]:
    pairs: list[tuple[int, int]] = []
    checked = 0
    for x_residue, y_residue in classes:
        for x in values_for_residue(x_residue, modulus, root):
            for y in values_for_residue(y_residue, modulus, root):
                if form_id == 3 and x <= y:
                    continue
                checked += 1
                pairs.append((x, y))
    return pairs, checked


def generate_form(form_id: int, root: int, filter_primes: list[int]) -> FormGeneration:
    modulus = 12
    pairs = base_classes(form_id, root)
    exact = False
    operations = len(pairs)
    peak = len(pairs)

    for prime in filter_primes:
        if exact:
            filtered = []
            for x, y in pairs:
                operations += 1
                if form_value(form_id, x, y) % prime != 0:
                    filtered.append((x, y))
            pairs = filtered
            peak = max(peak, len(pairs))
            continue

        if modulus * prime > root:
            pairs, checked = materialize_pairs(form_id, pairs, modulus, root)
            operations += checked
            exact = True
            filtered = []
            for x, y in pairs:
                operations += 1
                if form_value(form_id, x, y) % prime != 0:
                    filtered.append((x, y))
            pairs = filtered
            peak = max(peak, len(pairs))
            continue

        inv_modulus = mod_inv(modulus, prime)
        allowed = local_allowed_pairs(form_id, prime)
        new_modulus = modulus * prime
        refined: list[tuple[int, int]] = []
        for old_x, old_y in pairs:
            for local_x, local_y in allowed:
                operations += 1
                x = combine_residue(old_x, modulus, local_x, prime, inv_modulus)
                y = combine_residue(old_y, modulus, local_y, prime, inv_modulus)
                if not valid_residue_has_value(x, new_modulus, root):
                    continue
                if not valid_residue_has_value(y, new_modulus, root):
                    continue
                refined.append((x, y))
        pairs = refined
        modulus = new_modulus
        peak = max(peak, len(pairs))

    return FormGeneration(
        form_id=form_id,
        active_modulus=modulus,
        pairs=pairs,
        exact_pairs=exact,
        operations_checked=operations,
        classes_peak=peak,
    )


def enumerate_form(
    form: FormGeneration,
    root: int,
    limit: int,
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0

    if form.exact_pairs:
        iterable = form.pairs
        for x, y in iterable:
            generated += 1
            n = form_value(form.form_id, x, y)
            if 0 < n <= limit:
                sieve[n] ^= 1
                toggles += 1
        return generated, toggles

    for x_residue, y_residue in form.pairs:
        for x in values_for_residue(x_residue, form.active_modulus, root):
            for y in values_for_residue(y_residue, form.active_modulus, root):
                if form.form_id == 3 and x <= y:
                    continue
                generated += 1
                n = form_value(form.form_id, x, y)
                if 0 < n <= limit:
                    sieve[n] ^= 1
                    toggles += 1
    return generated, toggles


def baseline_form_tests(limit: int) -> int:
    root = math.isqrt(limit)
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
    return tests


def run_case(limit: int, max_prime: int) -> AdaptiveResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    expected = GROUND_TRUTH_PI[limit]
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    sieve = bytearray(limit + 1)

    generated = 0
    toggles = 0
    for form in forms:
        gen, tog = enumerate_form(form, root, limit, sieve)
        generated += gen
        toggles += tog

    square_clear_visits = 0
    for n in range(5, root + 1):
        if sieve[n]:
            square = n * n
            for k in range(square, limit + 1, square):
                square_clear_visits += 1
                sieve[k] = 0

    base_primes = [p for p in primes_up_to(max_prime) if p <= limit]
    pi_count = len(base_primes)
    for n in range(5, limit + 1):
        if n <= max_prime and n in base_primes:
            continue
        if sieve[n]:
            pi_count += 1

    baseline = baseline_form_tests(limit)
    seconds = time.perf_counter() - start
    return AdaptiveResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=expected,
        pi_obtained=pi_count,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        exact_mode_forms=sum(1 for form in forms if form.exact_pairs),
        active_pairs_total=sum(len(form.pairs) for form in forms),
        classes_peak=max(form.classes_peak for form in forms),
        operations_checked=sum(form.operations_checked for form in forms),
        generated_form_instances=generated,
        baseline_form_tests=baseline,
        actual_generated_ratio=generated / max(1, baseline),
        toggles=toggles,
        square_clear_visits=square_clear_visits,
        work_generated_plus_square=generated + square_clear_visits,
        seconds=seconds,
    )


def print_result(r: AdaptiveResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: gerador Atkin/CRT adaptativo evita explosao de classes")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_incremental_adaptativo_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"exact_mode_forms: {r.exact_mode_forms}/3")
    print(f"active_pairs_total: {r.active_pairs_total}")
    print(f"classes_peak_por_forma: {r.classes_peak}")
    print(f"operations_checked: {r.operations_checked}")
    print(f"generated_form_instances: {r.generated_form_instances}")
    print(f"baseline_form_tests: {r.baseline_form_tests}")
    print(f"actual_generated_ratio: {r.actual_generated_ratio:.6f}")
    print(f"toggles: {r.toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"work_generated_plus_square: {r.work_generated_plus_square}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: troca refinamento W^2 por materializacao local quando W excede sqrt(N)")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[5, 7, 11, 13])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6],
        help="Valores suportados com ground truth: 1e5, 1e6, 1e7, 1e8",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime)
            print_result(result)
            failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
