#!/usr/bin/env python3
"""
Validacao R1: reconstruir lane_mask por classe residual resolvendo F(x,y).

A representacao hibrida (n mod M, lane) preserva posicao. Este teste verifica
a etapa algebraica seguinte:

    dado (forma, x, residue, lane),
    reconstruir n e resolver F(x,y)=n por raiz quadrada inteira.

Para separar as responsabilidades, o teste usa um ORACULO enumerativo apenas
para descobrir quais mascaras (forma,x,residue)->lane_mask ficam impares. A
reconstrucao do bitmap usa somente as mascaras e resolve y diretamente.

Isto ainda nao e o algoritmo final, porque o oraculo ainda enumera (x,y). O
objetivo e validar que, uma vez conhecida a mascara residual, a expansao para
bitmap exige apenas os bits impares de lane, nao todos os eventos originais.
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

from validar_atkin_crt_bitmap_segmentado_v1 import (  # noqa: E402
    WORD_BITS,
    WordBlock,
    form_n,
    y_mask_for_block,
)
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)
from validar_atkin_crt_quadrados_roda_fatorada_v1 import (  # noqa: E402
    build_agendas,
    build_seed_wheel,
    clear_dense_by_factorized_wheel,
    clear_sparse_direct,
    estimate_direct_visits,
    estimate_factorized_visits,
    first_factorized_reduced_at_least,
    unique_sorted,
)


@dataclass
class DirectLaneOracleResult:
    limit: int
    max_prime: int
    block_words: int
    seed_limit: int
    residual_modulus: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    oracle_toggle_events: int
    oracle_lane_mask_keys: int
    oracle_nonzero_lane_masks: int
    direct_lane_bit_checks: int
    direct_valid_solutions: int
    direct_rejected_solutions: int
    direct_check_ratio_over_events: float
    square_visits: int
    square_expected_visits: int
    square_visits_match_reference: bool
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def lane_for_n(n: int, block_low: int, modulus: int) -> tuple[int, int]:
    residue = n % modulus
    block_low_mod = block_low % modulus
    offset = n - block_low
    base_offset = (residue - block_low_mod) % modulus
    lane_delta = offset - base_offset
    if lane_delta < 0 or lane_delta % modulus != 0:
        raise AssertionError("lane invalida")
    return residue, lane_delta // modulus


def solve_y_for_form(form_id: int, x: int, n: int) -> int | None:
    x2 = x * x
    if form_id == 1:
        y2 = n - 4 * x2
    elif form_id == 2:
        y2 = n - 3 * x2
    elif form_id == 3:
        y2 = 3 * x2 - n
    else:
        raise ValueError(f"forma invalida: {form_id}")

    if y2 <= 0:
        return None
    y = math.isqrt(y2)
    if y * y != y2:
        return None
    if form_id == 3 and y >= x:
        return None
    return y


def build_oracle_lane_masks(forms, block_low: int, block_high: int, modulus: int):
    masks: dict[tuple[int, int, int], int] = {}
    events = 0
    for form in forms:
        for x, row_mask in form.rows.items():
            local_mask = row_mask & y_mask_for_block(form.form_id, x, block_low, block_high)
            if not local_mask:
                continue
            for y in iter_bits(local_mask):
                n = form_n(form.form_id, x, y)
                if not (block_low <= n <= block_high):
                    raise AssertionError(
                        f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={block_low}-{block_high}"
                    )
                residue, lane = lane_for_n(n, block_low, modulus)
                key = (form.form_id, x, residue)
                masks[key] = masks.get(key, 0) ^ (1 << lane)
                events += 1
    return masks, events


def apply_direct_lane_masks(
    forms_by_id,
    block: WordBlock,
    lane_masks: dict[tuple[int, int, int], int],
    modulus: int,
) -> tuple[int, int, int, int]:
    lane_checks = 0
    valid = 0
    rejected = 0
    nonzero_masks = 0
    block_low_mod = block.low % modulus

    for (form_id, x, residue), lane_mask in lane_masks.items():
        if not lane_mask:
            continue
        nonzero_masks += 1
        form = forms_by_id[form_id]
        row_mask = form.rows[x]
        base_offset = (residue - block_low_mod) % modulus
        mask = lane_mask
        while mask:
            low = mask & -mask
            lane = low.bit_length() - 1
            n = block.low + base_offset + lane * modulus
            lane_checks += 1
            y = solve_y_for_form(form_id, x, n)
            if y is None or not (row_mask & (1 << (y - 1))):
                rejected += 1
            else:
                block.toggle(n)
                valid += 1
            mask ^= low

    return nonzero_masks, lane_checks, valid, rejected


def run_case(
    limit: int,
    max_prime: int,
    block_words: int,
    seed_limit: int,
    residual_modulus: int,
) -> DirectLaneOracleResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    domain_factors = unique_sorted([2, 3] + filter_primes)
    seed_primes = [p for p in domain_factors if p <= seed_limit]
    local_filters = [p for p in domain_factors if p not in seed_primes]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    wheel = build_seed_wheel(seed_primes)
    initial_m, initial_index, _, _ = first_factorized_reduced_at_least(1, wheel, local_filters)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    forms_by_id = {form.form_id: form for form in forms}
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    dense_agenda, sparse_agenda = build_agendas(
        limit,
        set(filter_primes),
        block_bits,
        initial_m,
        initial_index,
    )
    dense_squares = [item.square for item in dense_agenda]
    sparse_squares = [item.square for item in sparse_agenda]
    sparse_direct_estimate = estimate_direct_visits(limit, sparse_squares)
    expected_dense_visits = estimate_factorized_visits(limit, dense_squares, domain_factors)
    expected_square_visits = expected_dense_visits + sparse_direct_estimate

    blocks = 0
    oracle_events = 0
    oracle_keys = 0
    oracle_nonzero = 0
    direct_checks = 0
    direct_valid = 0
    direct_rejected = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        lane_masks, events = build_oracle_lane_masks(forms, low, high, residual_modulus)
        oracle_events += events
        oracle_keys += len(lane_masks)

        nonzero, checks, valid, rejected = apply_direct_lane_masks(
            forms_by_id,
            block,
            lane_masks,
            residual_modulus,
        )
        oracle_nonzero += nonzero
        direct_checks += checks
        direct_valid += valid
        direct_rejected += rejected

        d_visits, _, d_cleared, _, _, _ = clear_dense_by_factorized_wheel(
            block,
            dense_agenda,
            wheel,
            local_filters,
        )
        s_visits, _, s_cleared = clear_sparse_direct(block, sparse_agenda)
        square_visits += d_visits + s_visits
        cleared_bits += d_cleared + s_cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    seconds = time.perf_counter() - start

    return DirectLaneOracleResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        seed_limit=seed_limit,
        residual_modulus=residual_modulus,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        oracle_toggle_events=oracle_events,
        oracle_lane_mask_keys=oracle_keys,
        oracle_nonzero_lane_masks=oracle_nonzero,
        direct_lane_bit_checks=direct_checks,
        direct_valid_solutions=direct_valid,
        direct_rejected_solutions=direct_rejected,
        direct_check_ratio_over_events=direct_checks / max(1, oracle_events),
        square_visits=square_visits,
        square_expected_visits=expected_square_visits,
        square_visits_match_reference=square_visits == expected_square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: DirectLaneOracleResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.square_visits_match_reference
        and r.direct_rejected_solutions == 0
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: lane_mask residual permite reconstruir bitmap resolvendo F(x,y)=n")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_direto_oraculo_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"seed_limit={r.seed_limit}, M={r.residual_modulus}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"oracle_toggle_events: {r.oracle_toggle_events}")
    print(f"oracle_lane_mask_keys: {r.oracle_lane_mask_keys}")
    print(f"oracle_nonzero_lane_masks: {r.oracle_nonzero_lane_masks}")
    print(f"direct_lane_bit_checks: {r.direct_lane_bit_checks}")
    print(f"direct_valid_solutions: {r.direct_valid_solutions}")
    print(f"direct_rejected_solutions: {r.direct_rejected_solutions}")
    print(f"direct_check_ratio_over_events: {r.direct_check_ratio_over_events:.6f}")
    print(f"square_visits: {r.square_visits}")
    print(f"square_expected_visits: {r.square_expected_visits}")
    print(f"square_visits_match_reference: {str(r.square_visits_match_reference).lower()}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: usa oraculo enumerativo para descobrir lane_masks; reconstrucao direta nao usa y enumerado")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--seed-limit", type=int, default=11)
    parser.add_argument("--moduli", type=int, nargs="+", default=[60060])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**6, 10**7],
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
            for block_words in args.block_words:
                for modulus in args.moduli:
                    result = run_case(limit, max_prime, block_words, args.seed_limit, modulus)
                    print_result(result)
                    failed = failed or result.pi_obtained != result.pi_expected
                    failed = failed or not result.square_visits_match_reference
                    failed = failed or result.direct_rejected_solutions != 0
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
