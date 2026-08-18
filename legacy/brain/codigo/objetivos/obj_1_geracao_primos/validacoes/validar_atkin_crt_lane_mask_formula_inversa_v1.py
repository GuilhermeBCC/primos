#!/usr/bin/env python3
"""
Validacao R1: formula inversa local para lane_mask.

Para cada palavra destino e cada lane n = 64*word + lane, este prototipo nao
itera k. Ele percorre os y^2 vivos do chunk e resolve:

    forma 1: n = 4*x^2 + y^2
    forma 2: n = 3*x^2 + y^2
    forma 3: n = 3*x^2 - y^2

por raiz inteira de x^2, checando a restricao de progressao x = x0 + kL.

Isto ainda nao e um motor competitivo: a formula troca iteracao em k por
varredura de y^2 por lane. O objetivo e validar se a lane_mask pode ser
obtida por uma regra inversa exata e medir o custo residual.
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
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    clear_square_multiples,
    filter_modulus_for,
)
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import (  # noqa: E402
    k_range_for_word,
    output_word_bounds,
    word_segment_from_shifted_mask,
)
from validar_atkin_crt_lane_mask_progressao_wordidx_v1 import iter_bases_by_second_difference  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class InverseFormulaResult:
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
    inverse_word_queries: int
    inverse_lane_checks: int
    inverse_y_square_checks: int
    inverse_progression_residue_checks: int
    inverse_progression_residue_survivors: int
    inverse_sqrt_checks: int
    inverse_hits: int
    inverse_word_xor_ops: int
    reference_word_checks: int
    reference_mismatches: int
    destination_nonzero_word_masks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    inverse_word_query_ratio_over_events: float
    inverse_y_square_ratio_over_events: float
    inverse_progression_residue_ratio_over_events: float
    inverse_progression_residue_survival_rate: float
    inverse_sqrt_ratio_over_events: float
    inverse_hit_ratio_over_events: float
    inverse_word_xor_ratio_over_events: float
    nonzero_word_ratio_over_events: float
    storage_ratio_over_events: float
    avg_y_squares_per_lane: float
    list_emitted: bool
    seconds: float
    status: str


def bit_offsets(mask: int) -> list[int]:
    offsets: list[int] = []
    value = mask
    while value:
        bit = value & -value
        offsets.append(bit.bit_length() - 1)
        value ^= bit
    return offsets


def x_in_run(x: int, x0: int, period: int, run_lo: int, run_hi: int) -> bool:
    if x < 1:
        return False
    delta = x - x0
    if delta % period != 0:
        return False
    k = delta // period
    return run_lo <= k <= run_hi


def inverse_lane_mask_for_word(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    word_idx: int,
    limit: int,
) -> tuple[int, int, int, int, int, int, int]:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    y_offsets = bit_offsets(chunk_mask)
    lane_checks = word_end - word_start + 1
    y_square_checks = 0
    progression_residue_checks = 0
    progression_residue_survivors = 0
    sqrt_checks = 0
    hits = 0
    lane_mask = 0
    x0_square_mod_period = (group.x0 * group.x0) % group.period

    for lane in range(lane_checks):
        n = word_start + lane
        parity = 0
        for y_offset in y_offsets:
            y_square_checks += 1
            y2 = chunk_start + y_offset
            if group.form_id == 1 or group.form_id == 2:
                remainder = n - y2
            elif group.form_id == 3:
                remainder = n + y2
            else:
                raise ValueError(f"forma invalida: {group.form_id}")

            if remainder < 0 or remainder % group.coeff != 0:
                continue

            x2 = remainder // group.coeff
            progression_residue_checks += 1
            if x2 % group.period != x0_square_mod_period:
                continue
            progression_residue_survivors += 1
            sqrt_checks += 1
            x = math.isqrt(x2)
            if x * x != x2:
                continue

            if x_in_run(x, group.x0, group.period, run_lo, run_hi):
                parity ^= 1
                hits += 1

        if parity:
            lane_mask |= 1 << lane

    return (
        lane_mask,
        lane_checks,
        y_square_checks,
        progression_residue_checks,
        progression_residue_survivors,
        sqrt_checks,
        hits,
    )


def reference_lane_mask_for_word(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    word_idx: int,
    chunk_bits: int,
    limit: int,
) -> int:
    from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import reverse_bits

    k_lo, k_hi = k_range_for_word(group, run_lo, run_hi, word_idx, *chunk_low_high_local(chunk_start, chunk_mask))
    if k_lo > k_hi:
        return 0

    if group.form_id == 1 or group.form_id == 2:
        output_mask = chunk_mask
        start_for_base = chunk_start
    elif group.form_id == 3:
        output_mask = reverse_bits(chunk_mask, chunk_bits)
        start_for_base = -chunk_start - (chunk_bits - 1)
    else:
        raise ValueError(f"forma invalida: {group.form_id}")

    lane_mask = 0
    for base in iter_bases_by_second_difference(group, k_lo, k_hi):
        lane_mask ^= word_segment_from_shifted_mask(base + start_for_base, output_mask, word_idx, limit)
    return lane_mask


def chunk_low_high_local(chunk_start: int, chunk_mask: int) -> tuple[int, int]:
    low_offset = (chunk_mask & -chunk_mask).bit_length() - 1
    high_offset = chunk_mask.bit_length() - 1
    return chunk_start + low_offset, chunk_start + high_offset


def run_case(
    limit: int,
    max_prime: int,
    block_words: int,
    chunk_words: int,
    verify_reference: bool,
    max_word_queries: int,
) -> InverseFormulaResult:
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

    global_word_masks: dict[int, int] = {}
    inverse_word_queries = 0
    inverse_lane_checks = 0
    inverse_y_square_checks = 0
    inverse_progression_residue_checks = 0
    inverse_progression_residue_survivors = 0
    inverse_sqrt_checks = 0
    inverse_hits = 0
    inverse_word_xor_ops = 0
    reference_word_checks = 0
    reference_mismatches = 0
    aborted = False

    for group in groups:
        if aborted:
            break
        for run in group.runs:
            if aborted:
                break
            run_lo = run.k_start
            run_hi = run.k_start + run.length - 1
            for chunk_start, chunk_mask in group.chunks:
                s_low, s_high = chunk_low_high_local(chunk_start, chunk_mask)
                bounds = output_word_bounds(group, run_lo, run_hi, s_low, s_high, limit)
                if bounds is None:
                    continue

                first_word, last_word = bounds
                for word_idx in range(first_word, last_word + 1):
                    if inverse_word_queries >= max_word_queries:
                        aborted = True
                        break

                    inverse_word_queries += 1
                    (
                        lane_mask,
                        lane_checks,
                        y_checks,
                        residue_checks,
                        residue_survivors,
                        sqrt_checks,
                        hits,
                    ) = inverse_lane_mask_for_word(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    inverse_lane_checks += lane_checks
                    inverse_y_square_checks += y_checks
                    inverse_progression_residue_checks += residue_checks
                    inverse_progression_residue_survivors += residue_survivors
                    inverse_sqrt_checks += sqrt_checks
                    inverse_hits += hits

                    if verify_reference:
                        reference_word_checks += 1
                        expected = reference_lane_mask_for_word(
                            group,
                            run_lo,
                            run_hi,
                            chunk_start,
                            chunk_mask,
                            word_idx,
                            chunk_bits,
                            limit,
                        )
                        if lane_mask != expected:
                            reference_mismatches += 1

                    if lane_mask:
                        global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask
                        inverse_word_xor_ops += 1

    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    odd_before_clear = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    if not aborted:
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
    if aborted:
        status = "INCONCLUSIVO"
    elif pi_obtained == GROUND_TRUTH_PI[limit] and reference_mismatches == 0:
        status = "PASSOU"
    else:
        status = "FALHOU"
    nonzero_word_masks = sum(1 for value in global_word_masks.values() if value)
    seconds = time.perf_counter() - start_time

    return InverseFormulaResult(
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
        inverse_word_queries=inverse_word_queries,
        inverse_lane_checks=inverse_lane_checks,
        inverse_y_square_checks=inverse_y_square_checks,
        inverse_progression_residue_checks=inverse_progression_residue_checks,
        inverse_progression_residue_survivors=inverse_progression_residue_survivors,
        inverse_sqrt_checks=inverse_sqrt_checks,
        inverse_hits=inverse_hits,
        inverse_word_xor_ops=inverse_word_xor_ops,
        reference_word_checks=reference_word_checks,
        reference_mismatches=reference_mismatches,
        destination_nonzero_word_masks=nonzero_word_masks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        inverse_word_query_ratio_over_events=inverse_word_queries / max(1, baseline_events),
        inverse_y_square_ratio_over_events=inverse_y_square_checks / max(1, baseline_events),
        inverse_progression_residue_ratio_over_events=inverse_progression_residue_survivors / max(1, baseline_events),
        inverse_progression_residue_survival_rate=(
            inverse_progression_residue_survivors / max(1, inverse_progression_residue_checks)
        ),
        inverse_sqrt_ratio_over_events=inverse_sqrt_checks / max(1, baseline_events),
        inverse_hit_ratio_over_events=inverse_hits / max(1, baseline_events),
        inverse_word_xor_ratio_over_events=inverse_word_xor_ops / max(1, baseline_events),
        nonzero_word_ratio_over_events=nonzero_word_masks / max(1, baseline_events),
        storage_ratio_over_events=storage / max(1, baseline_events),
        avg_y_squares_per_lane=inverse_y_square_checks / max(1, inverse_lane_checks),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: InverseFormulaResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: lane_mask pode ser calculada por formula inversa usando y^2 e raiz inteira de x^2")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_formula_inversa_v1.py")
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
    print(f"inverse_word_queries: {r.inverse_word_queries}")
    print(f"inverse_lane_checks: {r.inverse_lane_checks}")
    print(f"inverse_y_square_checks: {r.inverse_y_square_checks}")
    print(f"inverse_progression_residue_checks: {r.inverse_progression_residue_checks}")
    print(f"inverse_progression_residue_survivors: {r.inverse_progression_residue_survivors}")
    print(f"inverse_sqrt_checks: {r.inverse_sqrt_checks}")
    print(f"inverse_hits: {r.inverse_hits}")
    print(f"inverse_word_xor_ops: {r.inverse_word_xor_ops}")
    print(f"reference_word_checks: {r.reference_word_checks}")
    print(f"reference_mismatches: {r.reference_mismatches}")
    print(f"destination_nonzero_word_masks: {r.destination_nonzero_word_masks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"inverse_word_query_ratio_over_events: {r.inverse_word_query_ratio_over_events:.6f}")
    print(f"inverse_y_square_ratio_over_events: {r.inverse_y_square_ratio_over_events:.6f}")
    print(f"inverse_progression_residue_ratio_over_events: {r.inverse_progression_residue_ratio_over_events:.6f}")
    print(f"inverse_progression_residue_survival_rate: {r.inverse_progression_residue_survival_rate:.6f}")
    print(f"inverse_sqrt_ratio_over_events: {r.inverse_sqrt_ratio_over_events:.6f}")
    print(f"inverse_hit_ratio_over_events: {r.inverse_hit_ratio_over_events:.6f}")
    print(f"inverse_word_xor_ratio_over_events: {r.inverse_word_xor_ratio_over_events:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"storage_ratio_over_events: {r.storage_ratio_over_events:.6f}")
    print(f"avg_y_squares_per_lane: {r.avg_y_squares_per_lane:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: formula exata, mas ainda varre y^2 por lane; custo mede o residual da inversao")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--chunk-words", type=int, nargs="+", default=[1])
    parser.add_argument("--no-reference", action="store_true")
    parser.add_argument("--max-word-queries", type=int, default=2_000_000)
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
                    result = run_case(
                        limit,
                        max_prime,
                        block_words,
                        chunk_words,
                        verify_reference=not args.no_reference,
                        max_word_queries=args.max_word_queries,
                    )
                    print_result(result)
                    failed = failed or result.status == "FALHOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
