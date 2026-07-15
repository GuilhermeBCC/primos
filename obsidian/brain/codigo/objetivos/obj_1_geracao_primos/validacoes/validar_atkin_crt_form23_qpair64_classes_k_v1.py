#!/usr/bin/env python3
"""
Validacao R1: gerar qpair64 por classes/familias de k.

O teste anterior ainda criava um intervalo por termo k. Aqui invertemos a
consulta: para cada y^2 vivo no chunk, contamos diretamente a paridade dos k
em x = x0 + kL que caem na word.

Forma 2:
    word_low <= 3*(x0+kL)^2 + y^2 <= word_high

Forma 3:
    word_low <= 3*(x0+kL)^2 - y^2 <= word_high

Isso vira uma faixa quadratica em k. Se a contagem da faixa for impar, a
classe (x^2 mod 64, y^2 mod 64) alterna no qpair64.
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
from validar_atkin_crt_form23_preimage_keys_v1 import (  # noqa: E402
    PreimageAccum,
    direct_form23_preimage_signature,
    fold_qpair_to_mask,
)
from validar_atkin_crt_form_word_entropy_v1 import clear_square_multiples, materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import bit_offsets, chunk_low_high_local  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events, primes_up_to  # noqa: E402


@dataclass
class KClassAccum:
    qpair64: int = 0
    hit_count_by_count: int = 0
    y_class_checks: int = 0
    nonzero_k_ranges: int = 0
    odd_k_toggles: int = 0


@dataclass
class FormKClassStats:
    form_id: int
    nonzero_words: int
    reference_hits: int
    aggregate_hits_by_count: int
    y_class_checks: int
    nonzero_k_ranges: int
    odd_k_toggles: int
    qpair_mismatches: int
    fold_mismatches: int
    y_check_ratio_over_hits: float
    nonzero_range_ratio_over_hits: float
    odd_toggle_ratio_over_hits: float


@dataclass
class QPairKClassResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    form2: FormKClassStats
    form3: FormKClassStats
    total_reference_hits: int
    total_y_class_checks: int
    total_nonzero_k_ranges: int
    total_odd_k_toggles: int
    total_qpair_mismatches: int
    total_fold_mismatches: int
    total_y_check_ratio_over_hits: float
    total_nonzero_range_ratio_over_hits: float
    total_odd_toggle_ratio_over_hits: float
    seconds: float
    status: str


def ceil_div(a: int, b: int) -> int:
    return -((-a) // b)


def ceil_sqrt(n: int) -> int:
    if n <= 0:
        return 0
    root = math.isqrt(n)
    if root * root == n:
        return root
    return root + 1


def count_k_for_y2(
    form_id: int,
    coeff: int,
    x0: int,
    period: int,
    run_lo: int,
    run_hi: int,
    y2: int,
    word_start: int,
    word_end: int,
) -> int:
    if form_id == 2:
        square_low = ceil_div(word_start - y2, coeff)
        square_high = (word_end - y2) // coeff
    elif form_id == 3:
        square_low = ceil_div(word_start + y2, coeff)
        square_high = (word_end + y2) // coeff
    else:
        raise ValueError(f"forma invalida: {form_id}")

    if square_high < 0:
        return 0
    square_low = max(0, square_low)
    x_low = ceil_sqrt(square_low)
    x_high = math.isqrt(square_high)
    if x_high < x_low:
        return 0

    k_low = ceil_div(x_low - x0, period)
    k_high = (x_high - x0) // period
    k_low = max(k_low, run_lo)
    k_high = min(k_high, run_hi)
    if k_high < k_low:
        return 0
    return k_high - k_low + 1


def aggregate_form23_qpair64_by_k_classes(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    word_idx: int,
    limit: int,
) -> KClassAccum:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    x2_mod = (group.x0 * group.x0) % WORD_BITS
    accum = KClassAccum()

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
            word_start,
            word_end,
        )
        if not k_count:
            continue
        accum.nonzero_k_ranges += 1
        accum.hit_count_by_count += k_count
        if k_count & 1:
            accum.qpair64 ^= 1 << (x2_mod * WORD_BITS + (y2 % WORD_BITS))
            accum.odd_k_toggles += 1

    return accum


def merge_k_class(dst: KClassAccum, src: KClassAccum) -> None:
    dst.qpair64 ^= src.qpair64
    dst.hit_count_by_count += src.hit_count_by_count
    dst.y_class_checks += src.y_class_checks
    dst.nonzero_k_ranges += src.nonzero_k_ranges
    dst.odd_k_toggles += src.odd_k_toggles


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
    aggregate_by_word: dict[int, KClassAccum],
    reference_by_word: dict[int, PreimageAccum],
) -> FormKClassStats:
    words = sorted(set(aggregate_by_word) | set(reference_by_word))
    qpair_mismatches = 0
    fold_mismatches = 0
    reference_hits = 0
    aggregate_hits = 0
    y_checks = 0
    nonzero_ranges = 0
    odd_toggles = 0
    nonzero_words = 0

    for word_idx in words:
        aggregate = aggregate_by_word.get(word_idx, KClassAccum())
        reference = reference_by_word.get(word_idx, PreimageAccum())
        reference_hits += reference.hit_count
        aggregate_hits += aggregate.hit_count_by_count
        y_checks += aggregate.y_class_checks
        nonzero_ranges += aggregate.nonzero_k_ranges
        odd_toggles += aggregate.odd_k_toggles
        aggregate_mask = fold_qpair_to_mask(form_id, aggregate.qpair64, WORD_BITS)
        reference_mask = reference.mask
        if aggregate.qpair64 != reference.qpair64:
            qpair_mismatches += 1
        if aggregate_mask != reference_mask:
            fold_mismatches += 1
        if aggregate_mask:
            nonzero_words += 1

    return FormKClassStats(
        form_id=form_id,
        nonzero_words=nonzero_words,
        reference_hits=reference_hits,
        aggregate_hits_by_count=aggregate_hits,
        y_class_checks=y_checks,
        nonzero_k_ranges=nonzero_ranges,
        odd_k_toggles=odd_toggles,
        qpair_mismatches=qpair_mismatches,
        fold_mismatches=fold_mismatches,
        y_check_ratio_over_hits=y_checks / max(1, reference_hits),
        nonzero_range_ratio_over_hits=nonzero_ranges / max(1, reference_hits),
        odd_toggle_ratio_over_hits=odd_toggles / max(1, reference_hits),
    )


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> QPairKClassResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    aggregate_by_form: dict[int, dict[int, KClassAccum]] = {2: {}, 3: {}}
    reference_by_form: dict[int, dict[int, PreimageAccum]] = {2: {}, 3: {}}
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

                    aggregate = aggregate_form23_qpair64_by_k_classes(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if aggregate.qpair64:
                        dst = aggregate_by_form[group.form_id].setdefault(word_idx, KClassAccum())
                        merge_k_class(dst, aggregate)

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
                        ref_dst = reference_by_form[group.form_id].setdefault(word_idx, PreimageAccum())
                        ref_dst.mask ^= reference.mask
                        ref_dst.hit_count += reference.hit_count
                        ref_dst.qpair64 ^= reference.qpair64

    for form_id in (2, 3):
        for word_idx, aggregate in aggregate_by_form[form_id].items():
            lane_mask = fold_qpair_to_mask(form_id, aggregate.qpair64, WORD_BITS)
            if lane_mask:
                global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask

    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    form2 = build_form_stats(2, aggregate_by_form[2], reference_by_form[2])
    form3 = build_form_stats(3, aggregate_by_form[3], reference_by_form[3])
    total_reference_hits = form2.reference_hits + form3.reference_hits
    total_y_checks = form2.y_class_checks + form3.y_class_checks
    total_nonzero_ranges = form2.nonzero_k_ranges + form3.nonzero_k_ranges
    total_odd_toggles = form2.odd_k_toggles + form3.odd_k_toggles
    total_qpair_mismatches = form2.qpair_mismatches + form3.qpair_mismatches
    total_fold_mismatches = form2.fold_mismatches + form3.fold_mismatches
    total_y_ratio = total_y_checks / max(1, total_reference_hits)
    total_nonzero_ratio = total_nonzero_ranges / max(1, total_reference_hits)
    total_odd_ratio = total_odd_toggles / max(1, total_reference_hits)

    if pi_obtained != GROUND_TRUTH_PI[limit] or total_qpair_mismatches or total_fold_mismatches:
        status = "FALHOU"
    elif total_y_ratio <= 0.75:
        status = "PASSOU"
    else:
        status = "INCONCLUSIVO"

    return QPairKClassResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        form2=form2,
        form3=form3,
        total_reference_hits=total_reference_hits,
        total_y_class_checks=total_y_checks,
        total_nonzero_k_ranges=total_nonzero_ranges,
        total_odd_k_toggles=total_odd_toggles,
        total_qpair_mismatches=total_qpair_mismatches,
        total_fold_mismatches=total_fold_mismatches,
        total_y_check_ratio_over_hits=total_y_ratio,
        total_nonzero_range_ratio_over_hits=total_nonzero_ratio,
        total_odd_toggle_ratio_over_hits=total_odd_ratio,
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_form_stats(stats: FormKClassStats) -> None:
    print(f"form{stats.form_id}_nonzero_words: {stats.nonzero_words}")
    print(f"form{stats.form_id}_reference_hits: {stats.reference_hits}")
    print(f"form{stats.form_id}_aggregate_hits_by_count: {stats.aggregate_hits_by_count}")
    print(f"form{stats.form_id}_y_class_checks: {stats.y_class_checks}")
    print(f"form{stats.form_id}_nonzero_k_ranges: {stats.nonzero_k_ranges}")
    print(f"form{stats.form_id}_odd_k_toggles: {stats.odd_k_toggles}")
    print(f"form{stats.form_id}_qpair_mismatches: {stats.qpair_mismatches}")
    print(f"form{stats.form_id}_fold_mismatches: {stats.fold_mismatches}")
    print(f"form{stats.form_id}_y_check_ratio_over_hits: {stats.y_check_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_nonzero_range_ratio_over_hits: {stats.nonzero_range_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_odd_toggle_ratio_over_hits: {stats.odd_toggle_ratio_over_hits:.6f}")


def print_result(r: QPairKClassResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: qpair64 pode ser gerado contando paridade de k por classe y2")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_classes_k_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: pi({r.limit})={r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print_form_stats(r.form2)
    print_form_stats(r.form3)
    print(f"total_reference_hits: {r.total_reference_hits}")
    print(f"total_y_class_checks: {r.total_y_class_checks}")
    print(f"total_nonzero_k_ranges: {r.total_nonzero_k_ranges}")
    print(f"total_odd_k_toggles: {r.total_odd_k_toggles}")
    print(f"total_qpair_mismatches: {r.total_qpair_mismatches}")
    print(f"total_fold_mismatches: {r.total_fold_mismatches}")
    print(f"total_y_check_ratio_over_hits: {r.total_y_check_ratio_over_hits:.6f}")
    print(f"total_nonzero_range_ratio_over_hits: {r.total_nonzero_range_ratio_over_hits:.6f}")
    print(f"total_odd_toggle_ratio_over_hits: {r.total_odd_toggle_ratio_over_hits:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: referencia enumera hits apenas para validar a contagem por faixas de k")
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
                    failed = failed or result.status == "FALHOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
