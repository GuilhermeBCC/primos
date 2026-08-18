#!/usr/bin/env python3
"""
Validacao R1: gerar qpair64 por agregacao em intervalos de k/y^2.

A validacao anterior mostrou que, nas formas 2/3, a assinatura

    qpair64 = paridade de (x^2 mod 64, y^2 mod 64)

determina exatamente o lane_mask. Este teste tenta gerar essa assinatura sem
enumerar cada hit individual. Para cada word, run de k e chunk de y^2:

    forma 2: word_low <= 3*x(k)^2 + y^2 <= word_high
    forma 3: word_low <= 3*x(k)^2 - y^2 <= word_high

Em vez de visitar cada y^2 sobrevivente, o teste calcula o intervalo de y^2
permitido e transforma o submask do chunk em uma linha qpair64 por deslocamento:

    qpair64 ^= y_residue_mask << ((x^2 mod 64) * 64)

Ainda ha enumeracao de termos k. O objetivo aqui e separar "enumerar hits" de
"agregar por intervalo de k" e medir se isso reduz a granularidade.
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
class AggregateAccum:
    qpair64: int = 0
    hit_count_by_popcount: int = 0
    k_interval_checks: int = 0
    nonzero_interval_xors: int = 0


@dataclass
class FormAggregateStats:
    form_id: int
    nonzero_words: int
    reference_hits: int
    aggregate_hits_by_popcount: int
    k_interval_checks: int
    nonzero_interval_xors: int
    qpair_mismatches: int
    fold_mismatches: int
    interval_xor_ratio_over_hits: float
    k_check_ratio_over_hits: float


@dataclass
class QPairAggregateResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    form2: FormAggregateStats
    form3: FormAggregateStats
    total_reference_hits: int
    total_nonzero_interval_xors: int
    total_k_interval_checks: int
    total_qpair_mismatches: int
    total_fold_mismatches: int
    total_interval_xor_ratio_over_hits: float
    total_k_check_ratio_over_hits: float
    seconds: float
    status: str


def range_mask(lo: int, hi: int) -> int:
    if hi < lo:
        return 0
    return ((1 << (hi - lo + 1)) - 1) << lo


def y_residue_mask_from_interval(chunk_start: int, chunk_mask: int, chunk_bits: int, y_lo: int, y_hi: int) -> int:
    lo = max(y_lo, chunk_start)
    hi = min(y_hi, chunk_start + chunk_bits - 1)
    if lo > hi:
        return 0
    selected = chunk_mask & range_mask(lo - chunk_start, hi - chunk_start)
    if not selected:
        return 0
    if chunk_bits <= WORD_BITS and chunk_start % WORD_BITS == 0:
        return selected

    residue_mask = 0
    value = selected
    while value:
        offset = (value & -value).bit_length() - 1
        residue_mask ^= 1 << ((chunk_start + offset) % WORD_BITS)
        value &= value - 1
    return residue_mask


def aggregate_form23_qpair64(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    chunk_bits: int,
    word_idx: int,
    limit: int,
) -> AggregateAccum:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    accum = AggregateAccum()

    for k in range(run_lo, run_hi + 1):
        accum.k_interval_checks += 1
        x = group.x0 + k * group.period
        base = group.coeff * x * x
        if group.form_id == 2:
            y_lo = word_start - base
            y_hi = word_end - base
        elif group.form_id == 3:
            y_lo = base - word_end
            y_hi = base - word_start
        else:
            raise ValueError(f"forma invalida: {group.form_id}")

        ymask = y_residue_mask_from_interval(chunk_start, chunk_mask, chunk_bits, y_lo, y_hi)
        if not ymask:
            continue
        x2_mod = (x * x) % WORD_BITS
        accum.qpair64 ^= ymask << (x2_mod * WORD_BITS)
        accum.hit_count_by_popcount += ymask.bit_count()
        accum.nonzero_interval_xors += 1

    return accum


def merge_aggregate(dst: AggregateAccum, src: AggregateAccum) -> None:
    dst.qpair64 ^= src.qpair64
    dst.hit_count_by_popcount += src.hit_count_by_popcount
    dst.k_interval_checks += src.k_interval_checks
    dst.nonzero_interval_xors += src.nonzero_interval_xors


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
    aggregate_by_word: dict[int, AggregateAccum],
    reference_by_word: dict[int, PreimageAccum],
) -> FormAggregateStats:
    words = sorted(set(aggregate_by_word) | set(reference_by_word))
    qpair_mismatches = 0
    fold_mismatches = 0
    reference_hits = 0
    aggregate_hits = 0
    k_checks = 0
    interval_xors = 0
    nonzero_words = 0

    for word_idx in words:
        aggregate = aggregate_by_word.get(word_idx, AggregateAccum())
        reference = reference_by_word.get(word_idx, PreimageAccum())
        reference_hits += reference.hit_count
        aggregate_hits += aggregate.hit_count_by_popcount
        k_checks += aggregate.k_interval_checks
        interval_xors += aggregate.nonzero_interval_xors
        aggregate_mask = fold_qpair_to_mask(form_id, aggregate.qpair64, WORD_BITS)
        reference_mask = reference.mask
        if aggregate.qpair64 != reference.qpair64:
            qpair_mismatches += 1
        if aggregate_mask != reference_mask:
            fold_mismatches += 1
        if aggregate_mask:
            nonzero_words += 1

    return FormAggregateStats(
        form_id=form_id,
        nonzero_words=nonzero_words,
        reference_hits=reference_hits,
        aggregate_hits_by_popcount=aggregate_hits,
        k_interval_checks=k_checks,
        nonzero_interval_xors=interval_xors,
        qpair_mismatches=qpair_mismatches,
        fold_mismatches=fold_mismatches,
        interval_xor_ratio_over_hits=interval_xors / max(1, reference_hits),
        k_check_ratio_over_hits=k_checks / max(1, reference_hits),
    )


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> QPairAggregateResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    aggregate_by_form: dict[int, dict[int, AggregateAccum]] = {2: {}, 3: {}}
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

                    aggregate = aggregate_form23_qpair64(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        chunk_bits,
                        word_idx,
                        limit,
                    )
                    if aggregate.qpair64:
                        dst = aggregate_by_form[group.form_id].setdefault(word_idx, AggregateAccum())
                        merge_aggregate(dst, aggregate)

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
    total_interval_xors = form2.nonzero_interval_xors + form3.nonzero_interval_xors
    total_k_checks = form2.k_interval_checks + form3.k_interval_checks
    total_qpair_mismatches = form2.qpair_mismatches + form3.qpair_mismatches
    total_fold_mismatches = form2.fold_mismatches + form3.fold_mismatches

    total_interval_ratio = total_interval_xors / max(1, total_reference_hits)
    if pi_obtained != GROUND_TRUTH_PI[limit] or total_qpair_mismatches or total_fold_mismatches:
        status = "FALHOU"
    elif total_interval_ratio <= 0.75:
        status = "PASSOU"
    else:
        status = "INCONCLUSIVO"

    return QPairAggregateResult(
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
        total_nonzero_interval_xors=total_interval_xors,
        total_k_interval_checks=total_k_checks,
        total_qpair_mismatches=total_qpair_mismatches,
        total_fold_mismatches=total_fold_mismatches,
        total_interval_xor_ratio_over_hits=total_interval_ratio,
        total_k_check_ratio_over_hits=total_k_checks / max(1, total_reference_hits),
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_form_stats(stats: FormAggregateStats) -> None:
    print(f"form{stats.form_id}_nonzero_words: {stats.nonzero_words}")
    print(f"form{stats.form_id}_reference_hits: {stats.reference_hits}")
    print(f"form{stats.form_id}_aggregate_hits_by_popcount: {stats.aggregate_hits_by_popcount}")
    print(f"form{stats.form_id}_k_interval_checks: {stats.k_interval_checks}")
    print(f"form{stats.form_id}_nonzero_interval_xors: {stats.nonzero_interval_xors}")
    print(f"form{stats.form_id}_qpair_mismatches: {stats.qpair_mismatches}")
    print(f"form{stats.form_id}_fold_mismatches: {stats.fold_mismatches}")
    print(f"form{stats.form_id}_interval_xor_ratio_over_hits: {stats.interval_xor_ratio_over_hits:.6f}")
    print(f"form{stats.form_id}_k_check_ratio_over_hits: {stats.k_check_ratio_over_hits:.6f}")


def print_result(r: QPairAggregateResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: qpair64 pode ser gerado por intervalos de k/y2 sem enumerar cada hit")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_agregado_k_v1.py")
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
    print(f"total_nonzero_interval_xors: {r.total_nonzero_interval_xors}")
    print(f"total_k_interval_checks: {r.total_k_interval_checks}")
    print(f"total_qpair_mismatches: {r.total_qpair_mismatches}")
    print(f"total_fold_mismatches: {r.total_fold_mismatches}")
    print(f"total_interval_xor_ratio_over_hits: {r.total_interval_xor_ratio_over_hits:.6f}")
    print(f"total_k_check_ratio_over_hits: {r.total_k_check_ratio_over_hits:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: a referencia ainda enumera hits apenas para validar a assinatura agregada")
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
