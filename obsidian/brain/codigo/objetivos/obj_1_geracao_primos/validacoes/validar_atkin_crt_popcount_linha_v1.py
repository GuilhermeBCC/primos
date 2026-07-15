#!/usr/bin/env python3
"""
Validacao R1: contar por popcount de linha sem emitir lista de primos.

Separacao importante:

1. popcount das linhas Atkin/CRT conta eventos de toggle vivos;
2. eventos de toggle ainda precisam ser aplicados por paridade em n;
3. depois da remocao por quadrados, a contagem final pode ser popcount do
   bitmap de primalidade, sem enumerar/listar os primos.

Este teste valida essa separacao. Ele nao afirma que popcount das linhas e
igual a pi(N). Isso seria falso, porque Atkin depende da paridade por n.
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

from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    bit_for_y,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)


@dataclass
class PopcountResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    toggle_events_popcount: int
    toggle_events_applied: int
    events_outside_limit: int
    unique_targets_touched: int
    odd_after_toggles: int
    square_clear_visits: int
    cleared_square_multiples: int
    final_candidates_popcount: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def form_n(form_id: int, x: int, y: int) -> int:
    if form_id == 1:
        return 4 * x * x + y * y
    if form_id == 2:
        return 3 * x * x + y * y
    if form_id == 3:
        return 3 * x * x - y * y
    raise ValueError(f"forma invalida: {form_id}")


def count_line_popcount(forms) -> int:
    return sum(row_mask.bit_count() for form in forms for row_mask in form.rows.values())


def apply_toggles_to_bitmap(forms, limit: int) -> tuple[bytearray, int, int]:
    parity = bytearray(limit + 1)
    touched = bytearray(limit + 1)
    applied = 0
    unique = 0

    for form in forms:
        for x, y_mask in form.rows.items():
            x2 = x * x
            for y in iter_bits(y_mask):
                n = form_n(form.form_id, x, y)
                if 0 < n <= limit:
                    applied += 1
                    if not touched[n]:
                        touched[n] = 1
                        unique += 1
                    parity[n] ^= 1

    return parity, applied, unique


def clear_square_multiples(parity: bytearray, limit: int) -> tuple[int, int]:
    root = math.isqrt(limit)
    visits = 0
    cleared = 0
    for n in range(5, root + 1):
        if parity[n]:
            square = n * n
            for k in range(square, limit + 1, square):
                visits += 1
                if parity[k]:
                    cleared += 1
                parity[k] = 0
    return visits, cleared


def run_case(limit: int, max_prime: int) -> PopcountResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    toggle_events_popcount = count_line_popcount(forms)
    parity, toggle_events_applied, unique_targets = apply_toggles_to_bitmap(forms, limit)
    odd_after_toggles = sum(parity)
    square_visits, cleared = clear_square_multiples(parity, limit)
    final_candidates = sum(parity)
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_candidates
    seconds = time.perf_counter() - start

    return PopcountResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        toggle_events_popcount=toggle_events_popcount,
        toggle_events_applied=toggle_events_applied,
        events_outside_limit=toggle_events_popcount - toggle_events_applied,
        unique_targets_touched=unique_targets,
        odd_after_toggles=odd_after_toggles,
        square_clear_visits=square_visits,
        cleared_square_multiples=cleared,
        final_candidates_popcount=final_candidates,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: PopcountResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    collision_events = r.toggle_events_applied - r.unique_targets_touched
    print("[VALIDACAO]")
    print("hipotese: contar por popcount de linha e bitmap final sem emitir lista")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_popcount_linha_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"toggle_events_popcount: {r.toggle_events_popcount}")
    print(f"toggle_events_applied: {r.toggle_events_applied}")
    print(f"events_outside_limit: {r.events_outside_limit}")
    print(f"unique_targets_touched: {r.unique_targets_touched}")
    print(f"collision_events_toggle_minus_unique: {collision_events}")
    print(f"odd_after_toggles: {r.odd_after_toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_multiples: {r.cleared_square_multiples}")
    print(f"final_candidates_popcount: {r.final_candidates_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: popcount de linha mede eventos; pi exige paridade em n e popcount final")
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
