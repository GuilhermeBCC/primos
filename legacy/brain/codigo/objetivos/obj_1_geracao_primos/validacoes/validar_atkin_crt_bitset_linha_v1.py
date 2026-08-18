#!/usr/bin/env python3
"""
Validacao R1: Atkin/CRT com bitsets por linha x.

Este script substitui a representacao:

    dict[x] -> set(y)

por:

    dict[x] -> bitset dos y vivos

e aplica filtros locais por:

    row_mask &= ~forbidden_mask[p][x mod p]

O objetivo e medir se a hipotese do filtro por linha vira uma operacao de
mascara, preservando corretude contra pi(N).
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
class FormBitRows:
    form_id: int
    active_modulus: int
    rows: dict[int, int]
    classes_peak: int
    crt_operations: int
    materialized_pairs_before_mask: int
    mask_row_ops: int
    mask_removals: int
    pairwise_filter_equivalent: int


@dataclass
class BitsetResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    materialized_pairs_before_mask: int
    mask_row_ops: int
    mask_removals: int
    pairwise_filter_equivalent: int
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


def bit_for_y(y: int) -> int:
    return 1 << (y - 1)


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


def residue_mask(residue: int, prime: int, root: int) -> int:
    mask = 0
    y = first_value_for_residue(residue, prime)
    while y <= root:
        mask |= bit_for_y(y)
        y += prime
    return mask


def forbidden_y_residues(form_id: int, prime: int, x_mod: int) -> list[int]:
    return [y for y in range(prime) if form_value(form_id, x_mod, y) % prime == 0]


def build_forbidden_masks(form_id: int, prime: int, root: int) -> list[int]:
    residue_masks = [residue_mask(r, prime, root) for r in range(prime)]
    masks: list[int] = []
    for x in range(prime):
        mask = 0
        for y_residue in forbidden_y_residues(form_id, prime, x):
            mask |= residue_masks[y_residue]
        masks.append(mask)
    return masks


def materialize_bit_rows(
    form_id: int,
    classes: list[tuple[int, int]],
    modulus: int,
    root: int,
) -> tuple[dict[int, int], int]:
    rows: dict[int, int] = {}
    count = 0
    for x_residue, y_residue in classes:
        y_mask = 0
        for y in values_for_residue(y_residue, modulus, root):
            y_mask |= bit_for_y(y)
        if not y_mask:
            continue

        for x in values_for_residue(x_residue, modulus, root):
            mask = y_mask
            if form_id == 3:
                # Remove y >= x for the third Atkin form.
                if x <= 1:
                    continue
                mask &= (1 << (x - 1)) - 1
                if not mask:
                    continue
            old = rows.get(x, 0)
            rows[x] = old | mask
            count += mask.bit_count()
    return rows, count


def count_pairs(rows: dict[int, int]) -> int:
    return sum(mask.bit_count() for mask in rows.values())


def apply_mask_filter(
    form_id: int,
    rows: dict[int, int],
    prime: int,
    root: int,
) -> tuple[int, int, int]:
    forbidden = build_forbidden_masks(form_id, prime, root)
    row_ops = 0
    removals = 0
    pairwise_equivalent = count_pairs(rows)
    empty_rows: list[int] = []

    for x, row_mask in rows.items():
        row_ops += 1
        forbidden_mask = forbidden[x % prime]
        new_mask = row_mask & ~forbidden_mask
        removals += row_mask.bit_count() - new_mask.bit_count()
        if new_mask:
            rows[x] = new_mask
        else:
            empty_rows.append(x)

    for x in empty_rows:
        del rows[x]

    return row_ops, removals, pairwise_equivalent


def generate_form_bit_rows(form_id: int, root: int, filter_primes: list[int]) -> FormBitRows:
    modulus = 12
    classes = base_classes(form_id, root)
    crt_operations = len(classes)
    classes_peak = len(classes)
    remaining: list[int] = []

    for prime in filter_primes:
        if modulus * prime > root:
            remaining.append(prime)
            continue

        inv_modulus = mod_inv(modulus, prime)
        allowed = local_allowed_pairs(form_id, prime)
        new_modulus = modulus * prime
        refined: list[tuple[int, int]] = []
        for old_x, old_y in classes:
            for local_x, local_y in allowed:
                crt_operations += 1
                x = combine_residue(old_x, modulus, local_x, prime, inv_modulus)
                y = combine_residue(old_y, modulus, local_y, prime, inv_modulus)
                if not valid_residue_has_value(x, new_modulus, root):
                    continue
                if not valid_residue_has_value(y, new_modulus, root):
                    continue
                refined.append((x, y))
        classes = refined
        modulus = new_modulus
        classes_peak = max(classes_peak, len(classes))

    rows, materialized = materialize_bit_rows(form_id, classes, modulus, root)
    mask_row_ops = 0
    mask_removals = 0
    pairwise_equivalent = 0
    for prime in remaining:
        row_ops, removals, equivalent = apply_mask_filter(form_id, rows, prime, root)
        mask_row_ops += row_ops
        mask_removals += removals
        pairwise_equivalent += equivalent

    return FormBitRows(
        form_id=form_id,
        active_modulus=modulus,
        rows=rows,
        classes_peak=classes_peak,
        crt_operations=crt_operations,
        materialized_pairs_before_mask=materialized,
        mask_row_ops=mask_row_ops,
        mask_removals=mask_removals,
        pairwise_filter_equivalent=pairwise_equivalent,
    )


def iter_bits(mask: int):
    while mask:
        low = mask & -mask
        yield low.bit_length()
        mask ^= low


def enumerate_form_bit_rows(
    form: FormBitRows,
    limit: int,
    sieve: bytearray,
) -> tuple[int, int]:
    generated = 0
    toggles = 0
    for x, y_mask in form.rows.items():
        x2 = x * x
        for y in iter_bits(y_mask):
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


def run_case(limit: int, max_prime: int) -> BitsetResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    expected = GROUND_TRUTH_PI[limit]
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    sieve = bytearray(limit + 1)

    generated = 0
    toggles = 0
    for form in forms:
        gen, tog = enumerate_form_bit_rows(form, limit, sieve)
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
    return BitsetResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=expected,
        pi_obtained=pi_count,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        materialized_pairs_before_mask=sum(f.materialized_pairs_before_mask for f in forms),
        mask_row_ops=sum(f.mask_row_ops for f in forms),
        mask_removals=sum(f.mask_removals for f in forms),
        pairwise_filter_equivalent=sum(f.pairwise_filter_equivalent for f in forms),
        generated_form_instances=generated,
        baseline_form_tests=baseline,
        actual_generated_ratio=generated / max(1, baseline),
        toggles=toggles,
        square_clear_visits=square_clear_visits,
        work_generated_plus_square=generated + square_clear_visits,
        seconds=seconds,
    )


def print_result(r: BitsetResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    mask_vs_pairwise = (
        r.mask_row_ops / r.pairwise_filter_equivalent
        if r.pairwise_filter_equivalent
        else 0.0
    )
    print("[VALIDACAO]")
    print("hipotese: bitsets por linha x reduzem filtros locais Atkin/CRT a mascaras")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_bitset_linha_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"materialized_pairs_before_mask: {r.materialized_pairs_before_mask}")
    print(f"mask_row_ops: {r.mask_row_ops}")
    print(f"mask_removals: {r.mask_removals}")
    print(f"pairwise_filter_equivalent: {r.pairwise_filter_equivalent}")
    print(f"ratio_mask_ops_over_pairwise_filter: {mask_vs_pairwise:.6f}")
    print(f"generated_form_instances: {r.generated_form_instances}")
    print(f"baseline_form_tests: {r.baseline_form_tests}")
    print(f"actual_generated_ratio: {r.actual_generated_ratio:.6f}")
    print(f"toggles: {r.toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"work_generated_plus_square: {r.work_generated_plus_square}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: bitset usa inteiros Python; em C/C++ vira AND por palavras")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[7, 11, 13])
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
