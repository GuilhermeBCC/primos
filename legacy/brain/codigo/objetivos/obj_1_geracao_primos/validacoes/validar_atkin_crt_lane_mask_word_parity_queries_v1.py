#!/usr/bin/env python3
"""
Validacao R1: consultas de paridade por palavra destino.

O teste anterior gerava cada termo agendado por (progressao, chunk). Aqui a
unidade de trabalho vira:

    (progressao, chunk, word_idx destino)

Para cada palavra de 64 lanes, resolvemos por desigualdade quadratica quais k
da progressao podem contribuir para aquela palavra. O prototipo ainda itera as
pre-imagens k dentro da palavra para montar a lane_mask exata; esse custo e
medido como residual. O objetivo e verificar se a representacao "paridade por
palavra" existe e preserva pi(N), antes de tentar uma formula fechada para a
lane_mask.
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
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    primes_up_to,
)
from validar_atkin_crt_lane_mask_agenda_classes_x_v1 import materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import (  # noqa: E402
    XProgressionGroup,
    build_progression_groups,
)
from validar_atkin_crt_lane_mask_progressao_wordidx_v1 import (  # noqa: E402
    base_at,
    chunk_low_high,
    first_k_with_base_ge,
    iter_bases_by_second_difference,
    last_k_with_base_le,
)
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    clear_square_multiples,
    filter_modulus_for,
    reverse_bits,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class WordParityResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    effective_period_lcm: int
    root: int
    blocks: int
    baseline_toggle_events: int
    progression_group_count: int
    progression_run_count: int
    singleton_run_count: int
    progression_terms: int
    progression_chunk_storage: int
    word_range_queries: int
    nonempty_word_queries: int
    word_preimage_terms: int
    word_query_xor_ops: int
    destination_nonzero_word_masks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    word_query_ratio_over_events: float
    nonempty_word_query_ratio_over_events: float
    preimage_ratio_over_events: float
    word_query_xor_ratio_over_events: float
    nonzero_word_ratio_over_events: float
    storage_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def word_segment_from_shifted_mask(bit_start: int, mask: int, word_idx: int, limit: int) -> int:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    mask_start_global = bit_start
    mask_end_global = bit_start + mask.bit_length() - 1

    lo = max(word_start, mask_start_global, 0)
    hi = min(word_end, mask_end_global)
    if lo > hi:
        return 0

    mask_offset = lo - bit_start
    width = hi - lo + 1
    segment = (mask >> mask_offset) & ((1 << width) - 1)
    return segment << (lo - word_start)


def k_range_for_word(
    group: XProgressionGroup,
    run_lo: int,
    run_hi: int,
    word_idx: int,
    s_low: int,
    s_high: int,
) -> tuple[int, int]:
    word_start = word_idx * WORD_BITS
    word_end = word_start + WORD_BITS - 1

    if group.form_id == 1 or group.form_id == 2:
        # [base+s_low, base+s_high] intersects [word_start, word_end].
        min_base = word_start - s_high
        max_base = word_end - s_low
    elif group.form_id == 3:
        # [base-s_high, base-s_low] intersects [word_start, word_end].
        min_base = word_start + s_low
        max_base = word_end + s_high
    else:
        raise ValueError(f"forma invalida: {group.form_id}")

    k_lo = first_k_with_base_ge(group, run_lo, run_hi, min_base)
    k_hi = last_k_with_base_le(group, run_lo, run_hi, max_base)
    return k_lo, k_hi


def output_word_bounds(
    group: XProgressionGroup,
    run_lo: int,
    run_hi: int,
    s_low: int,
    s_high: int,
    limit: int,
) -> tuple[int, int] | None:
    first_base = base_at(group, run_lo)
    last_base = base_at(group, run_hi)

    if group.form_id == 1 or group.form_id == 2:
        out_low = first_base + s_low
        out_high = last_base + s_high
    elif group.form_id == 3:
        out_low = first_base - s_high
        out_high = last_base - s_low
    else:
        raise ValueError(f"forma invalida: {group.form_id}")

    out_low = max(out_low, 0)
    out_high = min(out_high, limit)
    if out_low > out_high:
        return None
    return out_low // WORD_BITS, out_high // WORD_BITS


def accumulate_word_parity_queries(
    groups: list[XProgressionGroup],
    limit: int,
    chunk_bits: int,
) -> tuple[dict[int, int], dict[str, int]]:
    global_word_masks: dict[int, int] = {}
    stats = {
        "word_range_queries": 0,
        "nonempty_word_queries": 0,
        "word_preimage_terms": 0,
        "word_query_xor_ops": 0,
    }

    for group in groups:
        for run in group.runs:
            run_lo = run.k_start
            run_hi = run.k_start + run.length - 1
            for chunk_start, chunk_mask in group.chunks:
                s_low, s_high = chunk_low_high(chunk_start, chunk_mask)
                bounds = output_word_bounds(group, run_lo, run_hi, s_low, s_high, limit)
                if bounds is None:
                    continue

                if group.form_id == 1 or group.form_id == 2:
                    output_mask = chunk_mask
                    start_for_base = chunk_start
                elif group.form_id == 3:
                    output_mask = reverse_bits(chunk_mask, chunk_bits)
                    start_for_base = -chunk_start - (chunk_bits - 1)
                else:
                    raise ValueError(f"forma invalida: {group.form_id}")

                first_word, last_word = bounds
                for word_idx in range(first_word, last_word + 1):
                    stats["word_range_queries"] += 1
                    k_lo, k_hi = k_range_for_word(group, run_lo, run_hi, word_idx, s_low, s_high)
                    if k_lo > k_hi:
                        continue

                    stats["nonempty_word_queries"] += 1
                    query_word_mask = 0
                    for base in iter_bases_by_second_difference(group, k_lo, k_hi):
                        stats["word_preimage_terms"] += 1
                        bit_start = base + start_for_base
                        query_word_mask ^= word_segment_from_shifted_mask(
                            bit_start,
                            output_mask,
                            word_idx,
                            limit,
                        )

                    if query_word_mask:
                        global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ query_word_mask
                        stats["word_query_xor_ops"] += 1

    return global_word_masks, stats


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> WordParityResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, storage, run_count = build_progression_groups(forms, chunk_bits)

    effective_period = 1
    for group in groups:
        effective_period = math.lcm(effective_period, group.period)

    singleton_runs = sum(1 for group in groups for run in group.runs if run.length == 1)
    progression_terms = sum(run.length for group in groups for run in group.runs)

    global_word_masks, stats = accumulate_word_parity_queries(groups, limit, chunk_bits)

    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    odd_before_clear = 0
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
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    nonzero_word_masks = sum(1 for value in global_word_masks.values() if value)
    seconds = time.perf_counter() - start_time

    return WordParityResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        effective_period_lcm=effective_period,
        root=root,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        progression_group_count=len(groups),
        progression_run_count=run_count,
        singleton_run_count=singleton_runs,
        progression_terms=progression_terms,
        progression_chunk_storage=storage,
        word_range_queries=stats["word_range_queries"],
        nonempty_word_queries=stats["nonempty_word_queries"],
        word_preimage_terms=stats["word_preimage_terms"],
        word_query_xor_ops=stats["word_query_xor_ops"],
        destination_nonzero_word_masks=nonzero_word_masks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        word_query_ratio_over_events=stats["word_range_queries"] / max(1, baseline_events),
        nonempty_word_query_ratio_over_events=stats["nonempty_word_queries"] / max(1, baseline_events),
        preimage_ratio_over_events=stats["word_preimage_terms"] / max(1, baseline_events),
        word_query_xor_ratio_over_events=stats["word_query_xor_ops"] / max(1, baseline_events),
        nonzero_word_ratio_over_events=nonzero_word_masks / max(1, baseline_events),
        storage_ratio_over_events=storage / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: WordParityResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: lane_mask por palavra destino pode ser reconstruida por consultas de intervalo quadratico")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_word_parity_queries_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"root: {r.root}")
    print(f"effective_period_lcm: {r.effective_period_lcm}")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"progression_group_count: {r.progression_group_count}")
    print(f"progression_run_count: {r.progression_run_count}")
    print(f"singleton_run_count: {r.singleton_run_count}")
    print(f"progression_terms: {r.progression_terms}")
    print(f"progression_chunk_storage: {r.progression_chunk_storage}")
    print(f"word_range_queries: {r.word_range_queries}")
    print(f"nonempty_word_queries: {r.nonempty_word_queries}")
    print(f"word_preimage_terms: {r.word_preimage_terms}")
    print(f"word_query_xor_ops: {r.word_query_xor_ops}")
    print(f"destination_nonzero_word_masks: {r.destination_nonzero_word_masks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"word_query_ratio_over_events: {r.word_query_ratio_over_events:.6f}")
    print(f"nonempty_word_query_ratio_over_events: {r.nonempty_word_query_ratio_over_events:.6f}")
    print(f"preimage_ratio_over_events: {r.preimage_ratio_over_events:.6f}")
    print(f"word_query_xor_ratio_over_events: {r.word_query_xor_ratio_over_events:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"storage_ratio_over_events: {r.storage_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: prototipo lento; ainda enumera pre-imagens k dentro da palavra para validar a identidade")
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
