#!/usr/bin/env python3
"""
Validacao R1: gerador incremental de toggles Atkin/CRT.

Este prototipo tenta passar da contagem fatorada para geracao real:

1. Comeca nas classes modulo 12 de cada forma de Atkin.
2. Adiciona primos locais p>=5 um por um.
3. Refina classes por CRT e poda classes sem representantes <= sqrt(N).
4. Quando o modulo ja excede sqrt(N), cada classe ativa representa no maximo
   um par real (x,y), entao novos primos apenas filtram pares existentes.

O teste ainda nao e uma implementacao competitiva. Ele mede se a quantidade
de instancias geradas acompanha a densidade fatorada sem materializar W^2.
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
    final_modulus: int
    active_classes: list[tuple[int, int]]
    expansions_checked: int
    classes_peak: int


@dataclass
class IncrementalResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    active_modulus: int
    filter_modulus: int
    active_classes_total: int
    classes_peak: int
    expansions_checked: int
    generated_form_instances: int
    toggles: int
    square_clear_visits: int
    work_generated_plus_square: int
    baseline_form_tests: int
    predicted_relative_density: float
    actual_generated_ratio: float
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
            n = form_value(form_id, x, y)
            if base12_accepts(form_id, n):
                classes.append((x, y))
    return classes


def generate_form_classes(form_id: int, root: int, filter_primes: list[int]) -> FormGeneration:
    modulus = 12
    classes = base_classes(form_id, root)
    expansions_checked = len(classes)
    classes_peak = len(classes)

    for prime in filter_primes:
        if modulus > root:
            filtered = []
            for x, y in classes:
                expansions_checked += 1
                if form_id == 3 and x <= y:
                    continue
                if form_value(form_id, x, y) % prime != 0:
                    filtered.append((x, y))
            classes = filtered
            classes_peak = max(classes_peak, len(classes))
            continue

        inv_modulus = mod_inv(modulus, prime)
        allowed = local_allowed_pairs(form_id, prime)
        new_modulus = modulus * prime
        refined: list[tuple[int, int]] = []
        for old_x, old_y in classes:
            for local_x, local_y in allowed:
                expansions_checked += 1
                x = combine_residue(old_x, modulus, local_x, prime, inv_modulus)
                y = combine_residue(old_y, modulus, local_y, prime, inv_modulus)
                if not valid_residue_has_value(x, new_modulus, root):
                    continue
                if not valid_residue_has_value(y, new_modulus, root):
                    continue
                if new_modulus > root and form_id == 3 and x <= y:
                    continue
                refined.append((x, y))
        classes = refined
        modulus = new_modulus
        classes_peak = max(classes_peak, len(classes))

    return FormGeneration(
        form_id=form_id,
        final_modulus=modulus,
        active_classes=classes,
        expansions_checked=expansions_checked,
        classes_peak=classes_peak,
    )


def enumerate_form_instances(
    form: FormGeneration,
    root: int,
    limit: int,
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0
    modulus = form.final_modulus
    for x_residue, y_residue in form.active_classes:
        for x in values_for_residue(x_residue, modulus, root):
            x2 = x * x
            for y in values_for_residue(y_residue, modulus, root):
                if form.form_id == 3 and x <= y:
                    continue
                generated += 1
                if form.form_id == 1:
                    n = 4 * x2 + y * y
                elif form.form_id == 2:
                    n = 3 * x2 + y * y
                else:
                    n = 3 * x2 - y * y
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


def predicted_relative_density(max_prime: int) -> float:
    # Usa o proprio contador local fatorado para manter comparacao exata.
    def local_counts(modulus: int, base12: bool) -> tuple[int, int, int]:
        counts = [0, 0, 0]
        for x in range(modulus):
            for y in range(modulus):
                for form_id in (1, 2, 3):
                    n = form_value(form_id, x, y)
                    if base12:
                        accepted = base12_accepts(form_id, n)
                    else:
                        accepted = n % modulus != 0
                    if accepted:
                        counts[form_id - 1] += 1
        return counts[0], counts[1], counts[2]

    base = local_counts(12, base12=True)
    counts = list(base)
    modulus = 12
    for prime in [p for p in primes_up_to(max_prime) if p >= 5]:
        local = local_counts(prime, base12=False)
        counts[0] *= local[0]
        counts[1] *= local[1]
        counts[2] *= local[2]
        modulus *= prime
    density = sum(counts) / (3 * modulus * modulus)
    base_density = sum(base) / (3 * 12 * 12)
    return density / base_density


def run_case(limit: int, max_prime: int) -> IncrementalResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    expected = GROUND_TRUTH_PI[limit]
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p
    forms = [generate_form_classes(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = forms[0].final_modulus
    if any(f.final_modulus != active_modulus for f in forms):
        raise RuntimeError("modulos finais divergentes")

    sieve = bytearray(limit + 1)
    generated = 0
    toggles = 0
    for form in forms:
        gen, tog = enumerate_form_instances(form, root, limit, sieve)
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
        if n in (2, 3):
            continue
        if n <= max_prime and n in base_primes:
            continue
        if sieve[n]:
            pi_count += 1

    baseline_tests = baseline_form_tests(limit)
    seconds = time.perf_counter() - start
    return IncrementalResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=expected,
        pi_obtained=pi_count,
        active_modulus=active_modulus,
        filter_modulus=filter_modulus,
        active_classes_total=sum(len(f.active_classes) for f in forms),
        classes_peak=max(f.classes_peak for f in forms),
        expansions_checked=sum(f.expansions_checked for f in forms),
        generated_form_instances=generated,
        toggles=toggles,
        square_clear_visits=square_clear_visits,
        work_generated_plus_square=generated + square_clear_visits,
        baseline_form_tests=baseline_tests,
        predicted_relative_density=predicted_relative_density(max_prime),
        actual_generated_ratio=generated / max(1, baseline_tests),
        seconds=seconds,
    )


def print_result(r: IncrementalResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: gerador incremental Atkin/CRT acompanha densidade fatorada")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_incremental_gerador_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"active_classes_total: {r.active_classes_total}")
    print(f"classes_peak_por_forma: {r.classes_peak}")
    print(f"expansions_checked: {r.expansions_checked}")
    print(f"generated_form_instances: {r.generated_form_instances}")
    print(f"baseline_form_tests: {r.baseline_form_tests}")
    print(f"actual_generated_ratio: {r.actual_generated_ratio:.6f}")
    print(f"predicted_relative_density: {r.predicted_relative_density:.6f}")
    print(f"toggles: {r.toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"work_generated_plus_square: {r.work_generated_plus_square}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: prototipo armazena classes ativas; ainda nao e implementacao competitiva")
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
