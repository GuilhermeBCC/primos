#!/usr/bin/env python3
"""
Validacao R1: testar bandas multi-word para familias de k.

As familias de k dentro de uma word falharam porque a word tem apenas 64
lanes, enquanto o salto da parabola em x=x0+kL e muito maior. Este teste mede
se familias aparecem quando o destino e uma banda de varias words.

Este ainda nao e um gerador final: a referencia por word e mantida para
validar pi(N) e os hits. O objetivo e medir se a granularidade de familias
por banda cai abaixo dos hits antes de implementar um projetor exato
banda -> words.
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
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, generate_form_bit_rows  # noqa: E402
from validar_atkin_crt_form23_preimage_keys_v1 import PreimageAccum, direct_form23_preimage_signature  # noqa: E402
from validar_atkin_crt_form_word_entropy_v1 import clear_square_multiples, materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import bit_offsets, chunk_low_high_local  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_crt_form23_qpair64_classes_k_v1 import count_k_for_y2  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events, primes_up_to  # noqa: E402


@dataclass
class BandAccum:
    hit_count_by_count: int = 0
    y_class_checks: int = 0
    nonzero_k_ranges: int = 0
    odd_k_ranges: int = 0
    max_k_count: int = 0
    multi_k_ranges: int = 0


@dataclass
class FormBandStats:
    form_id: int
    reference_hits: int
    band_hits_by_count: int
    y_class_checks: int
    nonzero_k_ranges: int
    odd_k_ranges: int
    multi_k_ranges: int
    max_k_count: int
    hit_count_mismatch: int
    y_check_ratio_over_hits: float
    nonzero_range_ratio_over_hits: float
    odd_range_ratio_over_hits: float
    multi_range_ratio_over_ranges: float


@dataclass
class BandResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    band_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    form2: FormBandStats
    form3: FormBandStats
    total_reference_hits: int
    total_band_hits_by_count: int
    total_y_class_checks: int
    total_nonzero_k_ranges: int
    total_odd_k_ranges: int
    total_multi_k_ranges: int
    total_hit_count_mismatch: int
    total_y_check_ratio_over_hits: float
    total_nonzero_range_ratio_over_hits: float
    total_odd_range_ratio_over_hits: float
    total_multi_range_ratio_over_ranges: float
    seconds: float
    status: str


def merge_band(dst: BandAccum, src: BandAccum) -> None:
    dst.hit_count_by_count += src.hit_count_by_count
    dst.y_class_checks += src.y_class_checks
    dst.nonzero_k_ranges += src.nonzero_k_ranges
    dst.odd_k_ranges += src.odd_k_ranges
    dst.max_k_count = max(dst.max_k_count, src.max_k_count)
    dst.multi_k_ranges += src.multi_k_ranges


def aggregate_band_families(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    band_idx: int,
    band_words: int,
    limit: int,
) -> BandAccum:
    band_start = band_idx * band_words * WORD_BITS
    band_end = min(limit, band_start + band_words * WORD_BITS - 1)
    accum = BandAccum()

    for y_offset in bit_offsets(chunk_mask):
        y2 = chunk_start + y_offset
        accum.y_class_checks += 1
        k_count = count_k_for_y2(
            group.form_id,
            group.coeff,
            group.x0,
            group.period,
            run_lo,
            run_hi,
            y2,
            band_start,
            band_end,
        )
        if not k_count:
            continue
        accum.nonzero_k_ranges += 1
        accum.hit_count_by_count += k_count
        accum.max_k_count = max(accum.max_k_count, k_count)
        if k_count & 1:
            accum.odd_k_ranges += 1
        if k_count > 1:
            accum.multi_k_ranges += 1

    return accum


def count_pi_from_word_masks(
    limit: int,
    max_prime: int,
    block_words: int,
    global_word_masks: dict[int, int],
) -> int:
    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    total = 0
    for block_idx in range(blocks):
        low = block_idx * block_bits
        high = min(limit, low + block_bits - 1)
        first_word = low // WORD_BITS
        last_word = high // WORD_BITS
        local_words = {
            word_idx - first_word: global_word_masks[word_idx]
            for word_idx in range(first_word, last_word + 1)
            if global_word_masks.get(word_idx, 0)
        }
        bits = materialize_word_masks(local_words)
        bits, _visits, _cleared = clear_square_multiples(bits, low, high, max_prime)
        total += bits.bit_count()
    return total + sum(1 for p in primes_up_to(max_prime) if p <= limit)


def build_form_stats(
    form_id: int,
    band_accum: BandAccum,
    reference_hits: int,
) -> FormBandStats:
    mismatch = 0 if band_accum.hit_count_by_count == reference_hits else 1
    return FormBandStats(
        form_id=form_id,
        reference_hits=reference_hits,
        band_hits_by_count=band_accum.hit_count_by_count,
        y_class_checks=band_accum.y_class_checks,
        nonzero_k_ranges=band_accum.nonzero_k_ranges,
        odd_k_ranges=band_accum.odd_k_ranges,
        multi_k_ranges=band_accum.multi_k_ranges,
        max_k_count=band_accum.max_k_count,
        hit_count_mismatch=mismatch,
        y_check_ratio_over_hits=band_accum.y_class_checks / max(1, reference_hits),
        nonzero_range_ratio_over_hits=band_accum.nonzero_k_ranges / max(1, reference_hits),
        odd_range_ratio_over_hits=band_accum.odd_k_ranges / max(1, reference_hits),
        multi_range_ratio_over_ranges=band_accum.multi_k_ranges / max(1, band_accum.nonzero_k_ranges),
    )


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int, band_words: int) -> BandResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    band_by_form = {2: BandAccum(), 3: BandAccum()}
    reference_hits = {2: 0, 3: 0}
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
                    if group.form_id == 1:
                        lane_mask, _y_queries, _candidates, _sqrt_count, _hits = direct_congruence_lane_mask(
                            group,
                            run_lo,
                            run_hi,
                            chunk_start,
                            chunk_mask,
                            word_idx,
                            limit,
                        )
                        if lane_mask:
                            global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask
                        continue
                    if group.form_id not in (2, 3):
                        continue
                    reference = direct_form23_preimage_signature(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if reference.mask:
                        reference_hits[group.form_id] += reference.hit_count
                        global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ reference.mask

                if group.form_id not in (2, 3):
                    continue
                first_band = first_word // band_words
                last_band = last_word // band_words
                for band_idx in range(first_band, last_band + 1):
                    band_accum = aggregate_band_families(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        band_idx,
                        band_words,
                        limit,
                    )
                    merge_band(band_by_form[group.form_id], band_accum)

    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    form2 = build_form_stats(2, band_by_form[2], reference_hits[2])
    form3 = build_form_stats(3, band_by_form[3], reference_hits[3])
    total_reference_hits = form2.reference_hits + form3.reference_hits
    total_band_hits = form2.band_hits_by_count + form3.band_hits_by_count
    total_y_checks = form2.y_class_checks + form3.y_class_checks
    total_ranges = form2.nonzero_k_ranges + form3.nonzero_k_ranges
    total_odd = form2.odd_k_ranges + form3.odd_k_ranges
    total_multi = form2.multi_k_ranges + form3.multi_k_ranges
    total_mismatch = form2.hit_count_mismatch + form3.hit_count_mismatch
    total_range_ratio = total_ranges / max(1, total_reference_hits)

    if pi_obtained != GROUND_TRUTH_PI[limit] or total_mismatch:
        status = "FALHOU"
    elif total_range_ratio <= 0.75:
        status = "PASSOU"
    else:
        status = "INCONCLUSIVO"

    return BandResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        band_words=band_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        form2=form2,
        form3=form3,
        total_reference_hits=total_reference_hits,
        total_band_hits_by_count=total_band_hits,
        total_y_class_checks=total_y_checks,
        total_nonzero_k_ranges=total_ranges,
        total_odd_k_ranges=total_odd,
        total_multi_k_ranges=total_multi,
        total_hit_count_mismatch=total_mismatch,
        total_y_check_ratio_over_hits=total_y_checks / max(1, total_reference_hits),
        total_nonzero_range_ratio_over_hits=total_range_ratio,
        total_odd_range_ratio_over_hits=total_odd / max(1, total_reference_hits),
        total_multi_range_ratio_over_ranges=total_multi / max(1, total_ranges),
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_form_stats(stats: FormBandStats) -> None:
    print(f"form{stats.form_id}_reference_hits: {stats.reference_hits}")
    print(f"form{stats.form_id}_band_hits_by_count: {stats.band_hits_by_count}")
    print(f"form{stats.form_id}_y_class_checks: {stats.y_class_checks}")
    print(f"form{stats.form_id}_nonzero_k_ranges: {stats.nonzero_k_ranges}")
    print(f"form{stats.form_id}_odd_k_ranges: {stats.odd_k_ranges}")
    print(f"form{stats.form_id}_multi_k_ranges: {stats.multi_k_ranges}")
    print(f"form{stats.form_id}_max_k_count: {stats.max_k_count}")
    print(f"form{stats.form_id}_hit_count_mismatch: {stats.hit_count_mismatch}")
    print(f"form{stats.form_id}_y_check_ratio_over_hits: {stats.y_check_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_nonzero_range_ratio_over_hits: {stats.nonzero_range_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_odd_range_ratio_over_hits: {stats.odd_range_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_multi_range_ratio_over_ranges: {stats.multi_range_ratio_over_ranges:.6f}")


def print_result(r: BandResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: bandas multi-word revelam familias de k para gerar qpair64")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_bandas_multiword_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, band_words={r.band_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: pi({r.limit})={r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print_form_stats(r.form2)
    print_form_stats(r.form3)
    print(f"total_reference_hits: {r.total_reference_hits}")
    print(f"total_band_hits_by_count: {r.total_band_hits_by_count}")
    print(f"total_y_class_checks: {r.total_y_class_checks}")
    print(f"total_nonzero_k_ranges: {r.total_nonzero_k_ranges}")
    print(f"total_odd_k_ranges: {r.total_odd_k_ranges}")
    print(f"total_multi_k_ranges: {r.total_multi_k_ranges}")
    print(f"total_hit_count_mismatch: {r.total_hit_count_mismatch}")
    print(f"total_y_check_ratio_over_hits: {r.total_y_check_ratio_over_hits:.6f}")
    print(f"total_nonzero_range_ratio_over_hits: {r.total_nonzero_range_ratio_over_hits:.6f}")
    print(f"total_odd_range_ratio_over_hits: {r.total_odd_range_ratio_over_hits:.6f}")
    print(f"total_multi_range_ratio_over_ranges: {r.total_multi_range_ratio_over_ranges:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: mede pre-viabilidade de banda; ainda nao projeta qpair64 de banda para words")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--chunk-words", type=int, nargs="+", default=[1])
    parser.add_argument("--band-words", type=int, nargs="+", default=[64])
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
                    for band_words in args.band_words:
                        result = run_case(limit, max_prime, block_words, chunk_words, band_words)
                        print_result(result)
                        failed = failed or result.status == "FALHOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
