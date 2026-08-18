#!/usr/bin/env python3
"""
Validacao R1: onde o XOR cancela eventos Atkin/CRT.

A camada final por word masks e compacta, mas a entropia dos masks e alta.
Este teste mede em qual escopo o cancelamento acontece:

1. eventos/candidatos brutos;
2. mascara local por (progressao, chunk, word);
3. acumulacao por (forma, word);
4. acumulacao global por word.

Se o cancelamento ja aparece em escopos locais, uma transformada por classe pode
ser promissora. Se ele so aparece no word global, a transformada precisa somar
contribuicoes de muitas classes antes de gerar bits.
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

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, generate_form_bit_rows, primes_up_to  # noqa: E402
from validar_atkin_crt_lane_mask_agenda_classes_x_v1 import materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import chunk_low_high_local  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import clear_square_multiples, filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class CancellationScopeResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    raw_candidate_lanes: int
    local_query_count: int
    local_query_nonzero_count: int
    local_query_popcount_sum: int
    form_word_nonzero_count: int
    form_word_popcount_sum: int
    global_word_nonzero_count: int
    global_word_popcount_sum: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    local_popcount_ratio_over_events: float
    form_word_popcount_ratio_over_events: float
    global_word_popcount_ratio_over_events: float
    local_cancellation_rate: float
    form_scope_cancellation_rate: float
    global_scope_cancellation_rate: float
    nonzero_word_ratio_over_events: float
    seconds: float
    status: str


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> CancellationScopeResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    raw_candidate_lanes = 0
    local_query_count = 0
    local_query_nonzero_count = 0
    local_query_popcount_sum = 0
    form_word_masks: dict[tuple[int, int], int] = {}
    global_word_masks: dict[int, int] = {}

    for group in groups:
        for run in group.runs:
            run_lo = run.k_start
            run_hi = run.k_start + run.length - 1
            for chunk_start, chunk_mask in group.chunks:
                s_low, s_high = chunk_low_high_local(chunk_start, chunk_mask)
                bounds = output_word_bounds(group, run_lo, run_hi, s_low, s_high, limit)
                if bounds is None:
                    continue
                first_word, last_word = bounds
                for word_idx in range(first_word, last_word + 1):
                    local_query_count += 1
                    lane_mask, _y_queries, candidates, _sqrt_count, _hits = direct_congruence_lane_mask(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    raw_candidate_lanes += candidates
                    if not lane_mask:
                        continue
                    local_query_nonzero_count += 1
                    local_query_popcount_sum += lane_mask.bit_count()
                    form_key = (group.form_id, word_idx)
                    form_word_masks[form_key] = form_word_masks.get(form_key, 0) ^ lane_mask
                    global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask

    form_word_nonzero_count = sum(1 for mask in form_word_masks.values() if mask)
    form_word_popcount_sum = sum(mask.bit_count() for mask in form_word_masks.values())
    global_word_nonzero_count = sum(1 for mask in global_word_masks.values() if mask)
    global_word_popcount_sum = sum(mask.bit_count() for mask in global_word_masks.values())

    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0
    for block_idx in range(blocks):
        low = block_idx * block_bits
        if low > limit:
            break
        high = min(limit, low + block_bits - 1)
        first_word = low // WORD_BITS
        last_word = high // WORD_BITS
        local_words = {
            word_idx - first_word: global_word_masks[word_idx]
            for word_idx in range(first_word, last_word + 1)
            if global_word_masks.get(word_idx, 0)
        }
        bits = materialize_word_masks(local_words)
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"

    return CancellationScopeResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        raw_candidate_lanes=raw_candidate_lanes,
        local_query_count=local_query_count,
        local_query_nonzero_count=local_query_nonzero_count,
        local_query_popcount_sum=local_query_popcount_sum,
        form_word_nonzero_count=form_word_nonzero_count,
        form_word_popcount_sum=form_word_popcount_sum,
        global_word_nonzero_count=global_word_nonzero_count,
        global_word_popcount_sum=global_word_popcount_sum,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        local_popcount_ratio_over_events=local_query_popcount_sum / max(1, baseline_events),
        form_word_popcount_ratio_over_events=form_word_popcount_sum / max(1, baseline_events),
        global_word_popcount_ratio_over_events=global_word_popcount_sum / max(1, baseline_events),
        local_cancellation_rate=1 - (local_query_popcount_sum / max(1, raw_candidate_lanes)),
        form_scope_cancellation_rate=1 - (form_word_popcount_sum / max(1, local_query_popcount_sum)),
        global_scope_cancellation_rate=1 - (global_word_popcount_sum / max(1, form_word_popcount_sum)),
        nonzero_word_ratio_over_events=global_word_nonzero_count / max(1, baseline_events),
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(r: CancellationScopeResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: cancelamento XOR pode ocorrer em escopo local antes dos eventos globais")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_xor_cancellation_scopes_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"raw_candidate_lanes: {r.raw_candidate_lanes}")
    print(f"local_query_count: {r.local_query_count}")
    print(f"local_query_nonzero_count: {r.local_query_nonzero_count}")
    print(f"local_query_popcount_sum: {r.local_query_popcount_sum}")
    print(f"form_word_nonzero_count: {r.form_word_nonzero_count}")
    print(f"form_word_popcount_sum: {r.form_word_popcount_sum}")
    print(f"global_word_nonzero_count: {r.global_word_nonzero_count}")
    print(f"global_word_popcount_sum: {r.global_word_popcount_sum}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"local_popcount_ratio_over_events: {r.local_popcount_ratio_over_events:.6f}")
    print(f"form_word_popcount_ratio_over_events: {r.form_word_popcount_ratio_over_events:.6f}")
    print(f"global_word_popcount_ratio_over_events: {r.global_word_popcount_ratio_over_events:.6f}")
    print(f"local_cancellation_rate: {r.local_cancellation_rate:.6f}")
    print(f"form_scope_cancellation_rate: {r.form_scope_cancellation_rate:.6f}")
    print(f"global_scope_cancellation_rate: {r.global_scope_cancellation_rate:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: separa cancelamento local, por forma e global por word")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--chunk-words", type=int, nargs="+", default=[1])
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for block_words in args.block_words:
                for chunk_words in args.chunk_words:
                    result = run_case(limit, max_prime, block_words, chunk_words)
                    print_result(result)
                    failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
