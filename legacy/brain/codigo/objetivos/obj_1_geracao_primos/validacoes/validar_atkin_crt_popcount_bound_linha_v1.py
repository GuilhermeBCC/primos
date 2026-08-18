#!/usr/bin/env python3
"""
Validacao R1: popcount de linha com fronteira n<=N.

A versao `validar_atkin_crt_popcount_linha_v1.py` mostrou que o popcount
bruto das linhas inclui pares vivos cujo valor n cai fora da janela [1,N].

Este teste aplica mascaras de fronteira por forma:

    4x^2 + y^2 <= N
    3x^2 + y^2 <= N
    0 < 3x^2 - y^2 <= N

Depois disso, o popcount das linhas deve coincidir com os toggles aplicados
no bitmap de paridade.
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
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)


@dataclass
class BoundedPopcountResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    raw_line_popcount: int
    bounded_line_popcount: int
    boundary_removed: int
    toggle_events_applied: int
    unique_targets_touched: int
    collision_events: int
    odd_after_toggles: int
    square_clear_visits: int
    cleared_square_multiples: int
    final_candidates_popcount: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def ceil_sqrt(n: int) -> int:
    if n <= 0:
        return 0
    r = math.isqrt(n)
    return r if r * r == n else r + 1


def low_mask_inclusive(max_y: int) -> int:
    if max_y <= 0:
        return 0
    return (1 << max_y) - 1


def trim_form_rows_to_limit(form, limit: int) -> tuple[int, int, int]:
    raw = 0
    bounded = 0
    empty_rows: list[int] = []

    for x, mask in form.rows.items():
        raw += mask.bit_count()
        if form.form_id == 1:
            rem = limit - 4 * x * x
            new_mask = mask & low_mask_inclusive(math.isqrt(rem)) if rem >= 1 else 0
        elif form.form_id == 2:
            rem = limit - 3 * x * x
            new_mask = mask & low_mask_inclusive(math.isqrt(rem)) if rem >= 1 else 0
        else:
            # Rows already enforce y < x. Need 3x^2 - y^2 <= limit.
            lower_square = 3 * x * x - limit
            min_y = ceil_sqrt(lower_square)
            if min_y <= 1:
                new_mask = mask
            else:
                below_min = (1 << (min_y - 1)) - 1
                new_mask = mask & ~below_min
        if new_mask:
            form.rows[x] = new_mask
            bounded += new_mask.bit_count()
        else:
            empty_rows.append(x)

    for x in empty_rows:
        del form.rows[x]

    return raw, bounded, raw - bounded


def form_n(form_id: int, x: int, y: int) -> int:
    if form_id == 1:
        return 4 * x * x + y * y
    if form_id == 2:
        return 3 * x * x + y * y
    if form_id == 3:
        return 3 * x * x - y * y
    raise ValueError(f"forma invalida: {form_id}")


def apply_toggles(forms, limit: int) -> tuple[bytearray, int, int]:
    parity = bytearray(limit + 1)
    touched = bytearray(limit + 1)
    applied = 0
    unique = 0
    for form in forms:
        for x, y_mask in form.rows.items():
            for y in iter_bits(y_mask):
                n = form_n(form.form_id, x, y)
                if 0 < n <= limit:
                    applied += 1
                    if not touched[n]:
                        touched[n] = 1
                        unique += 1
                    parity[n] ^= 1
                else:
                    raise AssertionError(f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}")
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


def run_case(limit: int, max_prime: int) -> BoundedPopcountResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    raw = 0
    bounded = 0
    removed = 0
    for form in forms:
        r, b, rem = trim_form_rows_to_limit(form, limit)
        raw += r
        bounded += b
        removed += rem

    parity, applied, unique = apply_toggles(forms, limit)
    odd_after = sum(parity)
    square_visits, cleared = clear_square_multiples(parity, limit)
    final_candidates = sum(parity)
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_candidates
    seconds = time.perf_counter() - start

    return BoundedPopcountResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        raw_line_popcount=raw,
        bounded_line_popcount=bounded,
        boundary_removed=removed,
        toggle_events_applied=applied,
        unique_targets_touched=unique,
        collision_events=applied - unique,
        odd_after_toggles=odd_after,
        square_clear_visits=square_visits,
        cleared_square_multiples=cleared,
        final_candidates_popcount=final_candidates,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: BoundedPopcountResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.bounded_line_popcount == r.toggle_events_applied
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: popcount de linha com fronteira conta exatamente toggles aplicados")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_popcount_bound_linha_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"raw_line_popcount: {r.raw_line_popcount}")
    print(f"bounded_line_popcount: {r.bounded_line_popcount}")
    print(f"boundary_removed: {r.boundary_removed}")
    print(f"toggle_events_applied: {r.toggle_events_applied}")
    print(f"unique_targets_touched: {r.unique_targets_touched}")
    print(f"collision_events: {r.collision_events}")
    print(f"odd_after_toggles: {r.odd_after_toggles}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_multiples: {r.cleared_square_multiples}")
    print(f"final_candidates_popcount: {r.final_candidates_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: conta por popcount ate a paridade; lista de primos nao foi emitida")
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
            failed = failed or result.bounded_line_popcount != result.toggle_events_applied
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
