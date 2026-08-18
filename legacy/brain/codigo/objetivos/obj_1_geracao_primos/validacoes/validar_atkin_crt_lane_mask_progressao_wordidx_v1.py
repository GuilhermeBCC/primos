#!/usr/bin/env python3
"""
Validacao R1: recorrencia no nivel dos destinos word_idx.

A validacao anterior trocou a lista explicita de x por progressoes

    x = x0 + kL

mas ainda aplicava cada chunk dentro de cada bloco. Este teste inverte a
agenda: para cada progressao e chunk fixo, calcula a faixa global de k que
pode atingir [0, N], gera diretamente os destinos globais de palavra e so
depois materializa os blocos para popcount/square-clear.

O objetivo e testar se a recorrencia quadratica em destino reduz os insumos da
agenda, e nao apenas o custo aritmetico de c*x^2.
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
from validar_atkin_crt_lane_mask_agenda_classes_x_v1 import (  # noqa: E402
    WORD_MASK,
    materialize_word_masks,
)
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import (  # noqa: E402
    XProgressionGroup,
    build_progression_groups,
)
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    clear_square_multiples,
    filter_modulus_for,
    reverse_bits,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class WordIdxResult:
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
    range_queries: int
    empty_range_queries: int
    implicit_chunk_terms: int
    range_pruned_chunk_terms: int
    scheduled_chunk_terms: int
    destination_word_xor_ops: int
    destination_nonzero_word_masks: int
    old_block_rescan_base_steps_model: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    range_query_ratio_over_events: float
    scheduled_ratio_over_events: float
    word_xor_ratio_over_events: float
    nonzero_word_ratio_over_events: float
    storage_ratio_over_events: float
    range_prune_ratio: float
    old_block_rescan_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def chunk_low_high(chunk_start: int, chunk_mask: int) -> tuple[int, int]:
    low_offset = (chunk_mask & -chunk_mask).bit_length() - 1
    high_offset = chunk_mask.bit_length() - 1
    return chunk_start + low_offset, chunk_start + high_offset


def base_at(group: XProgressionGroup, k: int) -> int:
    x = group.x0 + k * group.period
    return group.coeff * x * x


def first_k_with_base_ge(group: XProgressionGroup, lo: int, hi: int, threshold: int) -> int:
    if base_at(group, hi) < threshold:
        return hi + 1
    if base_at(group, lo) >= threshold:
        return lo
    left = lo
    right = hi
    while left < right:
        mid = (left + right) // 2
        if base_at(group, mid) >= threshold:
            right = mid
        else:
            left = mid + 1
    return left


def last_k_with_base_le(group: XProgressionGroup, lo: int, hi: int, threshold: int) -> int:
    if base_at(group, lo) > threshold:
        return lo - 1
    if base_at(group, hi) <= threshold:
        return hi
    left = lo
    right = hi
    while left < right:
        mid = (left + right + 1) // 2
        if base_at(group, mid) <= threshold:
            left = mid
        else:
            right = mid - 1
    return left


def iter_bases_by_second_difference(group: XProgressionGroup, k_start: int, k_end: int):
    x = group.x0 + k_start * group.period
    base = group.coeff * x * x
    delta = group.coeff * (2 * x * group.period + group.period * group.period)
    second = 2 * group.coeff * group.period * group.period
    for _ in range(k_start, k_end + 1):
        yield base
        base += delta
        delta += second


def xor_mask_global(
    block_word_masks: dict[int, dict[int, int]],
    block_words: int,
    limit: int,
    bit_start: int,
    mask: int,
) -> int:
    if not mask:
        return 0

    if bit_start < 0:
        drop = -bit_start
        if drop >= mask.bit_length():
            return 0
        mask >>= drop
        bit_start = 0

    if bit_start > limit:
        return 0

    max_width = limit - bit_start + 1
    if max_width <= 0:
        return 0
    if mask.bit_length() > max_width:
        mask &= (1 << max_width) - 1
    if not mask:
        return 0

    ops = 0
    offset = 0
    value = mask
    while value:
        skip = (value & -value).bit_length() - 1
        offset += skip
        value >>= skip

        pos = bit_start + offset
        dest_shift = pos % WORD_BITS
        width = WORD_BITS - dest_shift
        segment = value & ((1 << width) - 1)
        if segment:
            global_word_idx = pos // WORD_BITS
            block_idx = global_word_idx // block_words
            local_word_idx = global_word_idx % block_words
            block_words_map = block_word_masks.setdefault(block_idx, {})
            block_words_map[local_word_idx] = block_words_map.get(local_word_idx, 0) ^ (segment << dest_shift)
            ops += 1

        value >>= width
        offset += width

    return ops


def schedule_wordidx_agenda(
    groups: list[XProgressionGroup],
    limit: int,
    block_words: int,
    chunk_bits: int,
) -> tuple[dict[int, dict[int, int]], dict[str, int]]:
    block_word_masks: dict[int, dict[int, int]] = {}
    stats = {
        "range_queries": 0,
        "empty_range_queries": 0,
        "implicit_chunk_terms": 0,
        "range_pruned_chunk_terms": 0,
        "scheduled_chunk_terms": 0,
        "destination_word_xor_ops": 0,
    }

    for group in groups:
        for run in group.runs:
            run_lo = run.k_start
            run_hi = run.k_start + run.length - 1
            for chunk_start, chunk_mask in group.chunks:
                stats["range_queries"] += 1
                stats["implicit_chunk_terms"] += run.length
                s_low, s_high = chunk_low_high(chunk_start, chunk_mask)

                if group.form_id == 1 or group.form_id == 2:
                    k_lo = run_lo
                    k_hi = last_k_with_base_le(group, run_lo, run_hi, limit - s_low)
                    output_mask = chunk_mask
                    start_for_base = chunk_start
                elif group.form_id == 3:
                    k_lo = first_k_with_base_ge(group, run_lo, run_hi, s_low)
                    k_hi = last_k_with_base_le(group, run_lo, run_hi, limit + s_high)
                    output_mask = reverse_bits(chunk_mask, chunk_bits)
                    start_for_base = -chunk_start - (chunk_bits - 1)
                else:
                    raise ValueError(f"forma invalida: {group.form_id}")

                if k_lo > k_hi:
                    stats["empty_range_queries"] += 1
                    stats["range_pruned_chunk_terms"] += run.length
                    continue

                scheduled = k_hi - k_lo + 1
                stats["scheduled_chunk_terms"] += scheduled
                stats["range_pruned_chunk_terms"] += run.length - scheduled

                for base in iter_bases_by_second_difference(group, k_lo, k_hi):
                    bit_start = base + start_for_base
                    stats["destination_word_xor_ops"] += xor_mask_global(
                        block_word_masks,
                        block_words,
                        limit,
                        bit_start,
                        output_mask,
                    )

    return block_word_masks, stats


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> WordIdxResult:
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

    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    block_word_masks, stats = schedule_wordidx_agenda(groups, limit, block_words, chunk_bits)

    odd_before_clear = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0
    nonzero_word_masks = 0

    for block_idx in range(blocks):
        low = block_idx * block_bits
        if low > limit:
            break
        high = min(limit, low + block_bits - 1)
        word_masks = block_word_masks.get(block_idx, {})
        nonzero_word_masks += sum(1 for word in word_masks.values() if word)
        bits = materialize_word_masks(word_masks)
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start_time

    old_block_rescan_base_steps = blocks * progression_terms
    implicit_terms = stats["implicit_chunk_terms"]

    return WordIdxResult(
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
        range_queries=stats["range_queries"],
        empty_range_queries=stats["empty_range_queries"],
        implicit_chunk_terms=implicit_terms,
        range_pruned_chunk_terms=stats["range_pruned_chunk_terms"],
        scheduled_chunk_terms=stats["scheduled_chunk_terms"],
        destination_word_xor_ops=stats["destination_word_xor_ops"],
        destination_nonzero_word_masks=nonzero_word_masks,
        old_block_rescan_base_steps_model=old_block_rescan_base_steps,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        range_query_ratio_over_events=stats["range_queries"] / max(1, baseline_events),
        scheduled_ratio_over_events=stats["scheduled_chunk_terms"] / max(1, baseline_events),
        word_xor_ratio_over_events=stats["destination_word_xor_ops"] / max(1, baseline_events),
        nonzero_word_ratio_over_events=nonzero_word_masks / max(1, baseline_events),
        storage_ratio_over_events=storage / max(1, baseline_events),
        range_prune_ratio=stats["range_pruned_chunk_terms"] / max(1, implicit_terms),
        old_block_rescan_ratio_over_events=old_block_rescan_base_steps / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: WordIdxResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: recorrencia por progressao+chunk gera destinos word_idx e pula termos fora de [0,N]")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_wordidx_v1.py")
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
    print(f"range_queries: {r.range_queries}")
    print(f"empty_range_queries: {r.empty_range_queries}")
    print(f"implicit_chunk_terms: {r.implicit_chunk_terms}")
    print(f"range_pruned_chunk_terms: {r.range_pruned_chunk_terms}")
    print(f"scheduled_chunk_terms: {r.scheduled_chunk_terms}")
    print(f"destination_word_xor_ops: {r.destination_word_xor_ops}")
    print(f"destination_nonzero_word_masks: {r.destination_nonzero_word_masks}")
    print(f"old_block_rescan_base_steps_model: {r.old_block_rescan_base_steps_model}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"range_query_ratio_over_events: {r.range_query_ratio_over_events:.6f}")
    print(f"scheduled_ratio_over_events: {r.scheduled_ratio_over_events:.6f}")
    print(f"word_xor_ratio_over_events: {r.word_xor_ratio_over_events:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"storage_ratio_over_events: {r.storage_ratio_over_events:.6f}")
    print(f"range_prune_ratio: {r.range_prune_ratio:.6f}")
    print(f"old_block_rescan_ratio_over_events: {r.old_block_rescan_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: agenda global evita varrer blocos por x, mas ainda mede se os termos agendados colam no baseline")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000, 1_000_000])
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
