#!/usr/bin/env python3
"""
Validacao R1: paridade Atkin por recorrencia multiplicativa em roda Euler.

Hipotese: depois da falha da enumeracao local de divisores, ainda pode existir
um caminho intermediario: calcular as somas de caracteres

    F_chi(n) = sum_{d|n} chi(d)

apenas para candidatos coprimos ao primorial W, usando um crivo linear tipo
Euler restrito ao dominio da roda. Isso evita listar divisores e evita calcular
funcoes para inteiros fora da roda.

Este teste nao reivindica originalidade: SPF/Euler linear e tecnica conhecida.
Ele mede se a granularidade "um candidato reduzido uma vez" pode bater o
baseline de eventos Atkin/CRT nesta frente.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import (  # noqa: E402
    WordBitmap,
    chi12a_prime,
    chi12b_prime,
    chi4_prime,
    count_baseline_toggle_events,
    prime_power_sum,
)
from validar_atkin_paridade_sieve_residual_v1 import (  # noqa: E402
    filter_modulus_for,
    reduced_residues,
    reduced_values_from_residues,
)


@dataclass
class EulerWheelResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    reduced_value_count: int
    reduced_prime_count: int
    baseline_toggle_events: int
    euler_product_marks: int
    multiplicative_recurrence_items: int
    character_term_ops: int
    candidate_n_checks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    total_model_ops: int
    total_model_ratio_over_events: float
    reduced_candidate_ratio_over_events: float
    seconds: float
    status: str


def atkin_target_parity_from_values(n: int, f4: int, f12a: int, f12b: int) -> int:
    residue = n % 12
    if residue == 1 or residue == 5:
        square_adjust = 1 if math.isqrt(n) ** 2 == n else 0
        return ((f4 - square_adjust) // 2) & 1
    if residue == 7:
        return (f12a // 2) & 1
    if residue == 11:
        return ((-f12b) // 2) & 1
    return 0


def build_euler_wheel_lpf(limit: int, values: list[int]) -> tuple[list[int], list[int], dict[int, int], int]:
    index = {value: idx for idx, value in enumerate(values)}
    lpf = [0] * len(values)
    primes: list[int] = []
    product_marks = 0

    for idx, n in enumerate(values):
        if n == 1:
            lpf[idx] = 1
        elif lpf[idx] == 0:
            lpf[idx] = n
            primes.append(n)

        for p in primes:
            if p > lpf[idx]:
                break
            prod = n * p
            if prod > limit:
                break
            prod_idx = index[prod]
            if lpf[prod_idx] == 0:
                lpf[prod_idx] = p
                product_marks += 1

    return lpf, primes, index, product_marks


def build_character_sums_on_wheel(
    values: list[int],
    lpf: list[int],
    index: dict[int, int],
) -> tuple[list[int], list[int], list[int], int, int]:
    size = len(values)
    f4 = [0] * size
    f12a = [0] * size
    f12b = [0] * size
    exp = [0] * size
    core_idx = [0] * size
    f4[0] = f12a[0] = f12b[0] = 1
    core_idx[0] = 0
    recurrence_items = 0
    term_ops = 0

    for idx, n in enumerate(values):
        if n == 1:
            continue
        p = lpf[idx]
        if p == n:
            exp[idx] = 1
            core_idx[idx] = 0
        else:
            m = n // p
            m_idx = index[m]
            if m % p == 0:
                exp[idx] = exp[m_idx] + 1
                core_idx[idx] = core_idx[m_idx]
            else:
                exp[idx] = 1
                core_idx[idx] = m_idx

        c_idx = core_idx[idx]
        e = exp[idx]
        f4[idx] = f4[c_idx] * prime_power_sum(chi4_prime(p), e)
        f12a[idx] = f12a[c_idx] * prime_power_sum(chi12a_prime(p), e)
        f12b[idx] = f12b[c_idx] * prime_power_sum(chi12b_prime(p), e)
        recurrence_items += 1
        term_ops += 3

    return f4, f12a, f12b, recurrence_items, term_ops


def run_case(limit: int, max_prime: int, block_words: int) -> EulerWheelResult:
    start = time.perf_counter()
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    lpf, reduced_primes, index, product_marks = build_euler_wheel_lpf(limit, values)
    f4, f12a, f12b, recurrence_items, term_ops = build_character_sums_on_wheel(values, lpf, index)

    bitmap = WordBitmap(limit)
    candidate_checks = 0
    for idx, n in enumerate(values):
        if n < max(5, max_prime + 1):
            continue
        candidate_checks += 1
        if atkin_target_parity_from_values(n, f4[idx], f12a[idx], f12b[idx]):
            bitmap.toggle(n)

    odd_before_clear = bitmap.count()
    square_visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p <= max_prime:
            continue
        square = p * p
        for n in range(square, limit + 1, square):
            square_visits += 1
            if bitmap.clear(n):
                cleared += 1

    final_popcount = bitmap.count()
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_model_ops = product_marks + recurrence_items + term_ops + candidate_checks
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return EulerWheelResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        reduced_value_count=len(values),
        reduced_prime_count=len(reduced_primes),
        baseline_toggle_events=baseline_events,
        euler_product_marks=product_marks,
        multiplicative_recurrence_items=recurrence_items,
        character_term_ops=term_ops,
        candidate_n_checks=candidate_checks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        total_model_ops=total_model_ops,
        total_model_ratio_over_events=total_model_ops / max(1, baseline_events),
        reduced_candidate_ratio_over_events=len(values) / max(1, baseline_events),
        seconds=seconds,
        status=status,
    )


def print_result(r: EulerWheelResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: recorrencia multiplicativa em roda Euler calcula paridade Atkin abaixo do baseline")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_euler_wheel_recurrence_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"reduced_prime_count: {r.reduced_prime_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"euler_product_marks: {r.euler_product_marks}")
    print(f"multiplicative_recurrence_items: {r.multiplicative_recurrence_items}")
    print(f"character_term_ops: {r.character_term_ops}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"total_model_ops: {r.total_model_ops}")
    print(f"total_model_ratio_over_events: {r.total_model_ratio_over_events:.6f}")
    print(f"reduced_candidate_ratio_over_events: {r.reduced_candidate_ratio_over_events:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: SPF/Euler linear e conhecido; teste mede custo da granularidade por candidato reduzido")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000, 1_000_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, default=4096)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime, args.block_words)
            print_result(result)
            failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
