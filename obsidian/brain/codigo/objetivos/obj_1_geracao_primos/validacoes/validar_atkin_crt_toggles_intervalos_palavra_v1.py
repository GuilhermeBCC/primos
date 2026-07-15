#!/usr/bin/env python3
"""
Validacao R1 exploratoria: toggles por intervalos de palavra.

A agregacao por palavra reduziu escritas no bitmap, mas ainda enumerava cada
evento (x,y). Este teste mede uma alternativa intermediaria:

    para cada linha x ativa e bloco:
        varrer palavras de n que intersectam a linha;
        calcular a faixa de y que cai naquela palavra;
        produzir a mascara da palavra.

Neste prototipo Python, a mascara exata ainda e construida iterando os y
ativos dentro da palavra. Por isso, o teste separa:

1. baseline_toggle_events;
2. word_interval_checks;
3. nonempty_word_intervals;
4. exact_y_visits_for_mask_build.

Se nonempty_word_intervals << baseline_toggle_events, ha um alvo real para uma
tabela/template de y^2 por palavra. Se word_interval_checks explodir, o caminho
precisa de skip/gaps antes de virar algoritmo.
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
class ToggleIntervalResult:
    limit: int
    max_prime: int
    block_words: int
    seed_limit: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    baseline_toggle_events: int
    word_interval_checks: int
    nonempty_word_intervals: int
    exact_y_visits_for_mask_build: int
    final_word_xor_ops: int
    interval_check_ratio: float
    nonempty_interval_ratio: float
    y_visit_ratio: float
    square_visits: int
    square_expected_visits: int
    square_visits_match_reference: bool
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def first_bit(mask: int) -> int:
    low = mask & -mask
    return low.bit_length()


def last_bit(mask: int) -> int:
    return mask.bit_length()


def apply_toggles_by_word_intervals(forms, block: WordBlock) -> tuple[int, int, int, int, int]:
    baseline_events = 0
    interval_checks = 0
    nonempty_intervals = 0
    y_visits = 0
    word_masks: dict[int, int] = {}

    for form in forms:
        for x, row_mask in form.rows.items():
            block_y_mask = row_mask & y_mask_for_block(form.form_id, x, block.low, block.high)
            if not block_y_mask:
                continue

            baseline_events += block_y_mask.bit_count()
            y_first = first_bit(block_y_mask)
            y_last = last_bit(block_y_mask)
            n_a = form_n(form.form_id, x, y_first)
            n_b = form_n(form.form_id, x, y_last)
            n_min = min(n_a, n_b)
            n_max = max(n_a, n_b)
            word_start = max(block.low, n_min) >> 6
            word_end = min(block.high, n_max) >> 6

            for global_word in range(word_start, word_end + 1):
                word_low = max(block.low, global_word * WORD_BITS)
                word_high = min(block.high, word_low + WORD_BITS - 1)
                interval_checks += 1
                local_y_mask = row_mask & y_mask_for_block(
                    form.form_id,
                    x,
                    word_low,
                    word_high,
                )
                if not local_y_mask:
                    continue
                nonempty_intervals += 1
                local_word_idx = global_word - (block.low >> 6)
                mask = word_masks.get(local_word_idx, 0)
                for y in iter_bits(local_y_mask):
                    y_visits += 1
                    n = form_n(form.form_id, x, y)
                    if not (word_low <= n <= word_high):
                        raise AssertionError(
                            f"intervalo falhou: form={form.form_id}, x={x}, y={y}, n={n}, word={word_low}-{word_high}"
                        )
                    mask ^= 1 << ((n - block.low) & 63)
                word_masks[local_word_idx] = mask

    word_xor_ops = 0
    for idx, mask in word_masks.items():
        if mask:
            block.words[idx] ^= mask
            word_xor_ops += 1

    return baseline_events, interval_checks, nonempty_intervals, y_visits, word_xor_ops


def run_case(limit: int, max_prime: int, block_words: int, seed_limit: int) -> ToggleIntervalResult:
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
    baseline_events = 0
    interval_checks = 0
    nonempty_intervals = 0
    y_visits = 0
    word_xor_ops = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        events, checks, nonempty, y_count, xor_ops = apply_toggles_by_word_intervals(
            forms,
            block,
        )
        baseline_events += events
        interval_checks += checks
        nonempty_intervals += nonempty
        y_visits += y_count
        word_xor_ops += xor_ops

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

    return ToggleIntervalResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        seed_limit=seed_limit,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        word_interval_checks=interval_checks,
        nonempty_word_intervals=nonempty_intervals,
        exact_y_visits_for_mask_build=y_visits,
        final_word_xor_ops=word_xor_ops,
        interval_check_ratio=interval_checks / max(1, baseline_events),
        nonempty_interval_ratio=nonempty_intervals / max(1, baseline_events),
        y_visit_ratio=y_visits / max(1, baseline_events),
        square_visits=square_visits,
        square_expected_visits=expected_square_visits,
        square_visits_match_reference=square_visits == expected_square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: ToggleIntervalResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.square_visits_match_reference
        and r.exact_y_visits_for_mask_build == r.baseline_toggle_events
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: intervalos de palavra medem potencial para reduzir eventos de toggle")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_toggles_intervalos_palavra_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"seed_limit={r.seed_limit}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"word_interval_checks: {r.word_interval_checks}")
    print(f"nonempty_word_intervals: {r.nonempty_word_intervals}")
    print(f"exact_y_visits_for_mask_build: {r.exact_y_visits_for_mask_build}")
    print(f"final_word_xor_ops: {r.final_word_xor_ops}")
    print(f"interval_check_ratio: {r.interval_check_ratio:.6f}")
    print(f"nonempty_interval_ratio: {r.nonempty_interval_ratio:.6f}")
    print(f"y_visit_ratio: {r.y_visit_ratio:.6f}")
    print(f"square_visits: {r.square_visits}")
    print(f"square_expected_visits: {r.square_expected_visits}")
    print(f"square_visits_match_reference: {str(r.square_visits_match_reference).lower()}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: prototipo ainda visita y para construir mascaras exatas; nonempty_word_intervals mede alvo para template")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--seed-limit", type=int, default=11)
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**6],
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
                result = run_case(limit, max_prime, block_words, args.seed_limit)
                print_result(result)
                failed = failed or result.pi_obtained != result.pi_expected
                failed = failed or not result.square_visits_match_reference
                failed = failed or result.exact_y_visits_for_mask_build != result.baseline_toggle_events
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
