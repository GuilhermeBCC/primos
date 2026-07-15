#!/usr/bin/env python3
"""
Validacao R1: lane_mask por chunks esparsos de {y^2}.

A validacao anterior mostrou que a identidade de bitsets quadraticos e correta,
mas o shift denso toca todas as palavras do bloco por x. Este teste troca o
bitset denso de {y^2} por chunks nao vazios:

    {y^2} -> [(chunk_id, chunk_mask)]

Para cada x/bloco, apenas chunks com algum quadrado no intervalo necessario
sao aplicados. O parametro chunk_words mede o tradeoff:

    chunk menor -> mais chunks, menos palavras tocadas por chunk;
    chunk maior -> menos chunks, mais palavras tocadas por chunk.

O objetivo e verificar se a identidade por formas quadraticas fica competitiva
quando aplicada somente onde ha suporte de quadrados.
"""

from __future__ import annotations

import argparse
import bisect
import math
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class SparseChunkResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    baseline_toggle_events: int
    square_chunk_count: int
    sparse_chunk_applications: int
    sparse_chunk_word_ops_model: int
    candidate_mask_word_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    chunk_app_ratio_over_events: float
    word_model_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def filter_modulus_for(max_prime: int) -> int:
    modulus = 12
    for p in primes_up_to(max_prime):
        if p >= 5:
            modulus *= p
    return modulus


def bit_range_mask(low: int, high: int) -> int:
    if high < low:
        return 0
    return ((1 << (high - low + 1)) - 1) << low


def shifted_mask(mask: int, shift: int) -> int:
    if not mask:
        return 0
    if shift >= 0:
        return mask << shift
    return mask >> (-shift)


def reverse_bits(value: int, width: int) -> int:
    if value == 0 or width <= 0:
        return 0
    return int(f"{value:0{width}b}"[::-1], 2)


def build_square_chunks(root: int, chunk_bits: int) -> tuple[list[int], dict[int, int]]:
    chunks: dict[int, int] = {}
    for y in range(1, root + 1):
        square = y * y
        chunk_id = square // chunk_bits
        bit = square % chunk_bits
        chunks[chunk_id] = chunks.get(chunk_id, 0) | (1 << bit)
    return sorted(chunks), chunks


def iter_square_chunks_in_range(
    chunk_ids: list[int],
    chunks: dict[int, int],
    chunk_bits: int,
    s_low: int,
    s_high: int,
):
    if s_low > s_high:
        return
    start_chunk = max(0, s_low // chunk_bits)
    end_chunk = s_high // chunk_bits
    pos = bisect.bisect_left(chunk_ids, start_chunk)
    while pos < len(chunk_ids):
        chunk_id = chunk_ids[pos]
        if chunk_id > end_chunk:
            break
        chunk_start = chunk_id * chunk_bits
        lo = max(0, s_low - chunk_start)
        hi = min(chunk_bits - 1, s_high - chunk_start)
        mask = chunks[chunk_id] & bit_range_mask(lo, hi)
        if mask:
            yield chunk_start, mask
        pos += 1


def form_candidate_mask(
    low: int,
    high: int,
    max_prime: int,
    filter_modulus: int,
    residues: set[int],
) -> int:
    mask = 0
    start = max(low, max_prime + 1, 5)
    for n in range(start, high + 1):
        if n % 12 not in residues:
            continue
        if math.gcd(n, filter_modulus) != 1:
            continue
        mask |= 1 << (n - low)
    return mask


def apply_additive_form_sparse(
    coeff: int,
    low: int,
    high: int,
    block_mask: int,
    candidate_mask: int,
    chunk_ids: list[int],
    chunks: dict[int, int],
    chunk_bits: int,
    chunk_words: int,
) -> tuple[int, int, int]:
    bits = 0
    applications = 0
    word_ops = 0
    max_x = math.isqrt((high - 1) // coeff) if high > 1 else 0
    for x in range(1, max_x + 1):
        base = coeff * x * x
        if base + 1 > high:
            break
        s_low = max(1, low - base)
        s_high = high - base
        for chunk_start, chunk_mask in iter_square_chunks_in_range(
            chunk_ids,
            chunks,
            chunk_bits,
            s_low,
            s_high,
        ):
            local = shifted_mask(chunk_mask, base + chunk_start - low) & block_mask
            if local:
                bits ^= local & candidate_mask
            applications += 1
            word_ops += chunk_words
    return bits, applications, word_ops


def apply_subtractive_form_sparse(
    low: int,
    high: int,
    block_mask: int,
    candidate_mask: int,
    root: int,
    chunk_ids: list[int],
    chunks: dict[int, int],
    chunk_bits: int,
    chunk_words: int,
) -> tuple[int, int, int]:
    bits = 0
    applications = 0
    word_ops = 0
    for x in range(2, root + 1):
        base = 3 * x * x
        if base - 1 < low:
            continue
        if base - 1 > high and base - (x - 1) * (x - 1) > high:
            continue

        s_low = max(1, base - high)
        s_high = min((x - 1) * (x - 1), base - low)
        if s_low > s_high:
            continue

        for chunk_start, chunk_mask in iter_square_chunks_in_range(
            chunk_ids,
            chunks,
            chunk_bits,
            s_low,
            s_high,
        ):
            reversed_chunk = reverse_bits(chunk_mask, chunk_bits)
            local = shifted_mask(reversed_chunk, base - low - chunk_start - (chunk_bits - 1)) & block_mask
            if local:
                bits ^= local & candidate_mask
            applications += 1
            word_ops += chunk_words
    return bits, applications, word_ops


def clear_square_multiples(
    bits: int,
    low: int,
    high: int,
    max_prime: int,
) -> tuple[int, int, int]:
    visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(high)):
        if p <= max_prime:
            continue
        square = p * p
        if square > high:
            break
        start = max(square, ((low + square - 1) // square) * square)
        for n in range(start, high + 1, square):
            visits += 1
            bit = 1 << (n - low)
            if bits & bit:
                bits &= ~bit
                cleared += 1
    return bits, visits, cleared


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> SparseChunkResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    block_bits = block_words * WORD_BITS
    chunk_bits = chunk_words * WORD_BITS
    chunk_ids, chunks = build_square_chunks(root, chunk_bits)

    blocks = 0
    chunk_apps = 0
    chunk_word_ops = 0
    candidate_mask_word_ops = 0
    odd_before_clear = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        bit_count = high - low + 1
        block_mask = (1 << bit_count) - 1
        words_in_block = (bit_count + WORD_BITS - 1) // WORD_BITS
        blocks += 1

        mask_f1 = form_candidate_mask(low, high, max_prime, filter_modulus, {1, 5})
        mask_f2 = form_candidate_mask(low, high, max_prime, filter_modulus, {7})
        mask_f3 = form_candidate_mask(low, high, max_prime, filter_modulus, {11})
        candidate_mask_word_ops += 3 * words_in_block

        f1_bits, f1_apps, f1_word_ops = apply_additive_form_sparse(
            4,
            low,
            high,
            block_mask,
            mask_f1,
            chunk_ids,
            chunks,
            chunk_bits,
            chunk_words,
        )
        f2_bits, f2_apps, f2_word_ops = apply_additive_form_sparse(
            3,
            low,
            high,
            block_mask,
            mask_f2,
            chunk_ids,
            chunks,
            chunk_bits,
            chunk_words,
        )
        f3_bits, f3_apps, f3_word_ops = apply_subtractive_form_sparse(
            low,
            high,
            block_mask,
            mask_f3,
            root,
            chunk_ids,
            chunks,
            chunk_bits,
            chunk_words,
        )

        chunk_apps += f1_apps + f2_apps + f3_apps
        chunk_word_ops += f1_word_ops + f2_word_ops + f3_word_ops
        bits = f1_bits ^ f2_bits ^ f3_bits
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_word_model = chunk_word_ops + candidate_mask_word_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start_time

    return SparseChunkResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        square_chunk_count=len(chunk_ids),
        sparse_chunk_applications=chunk_apps,
        sparse_chunk_word_ops_model=chunk_word_ops,
        candidate_mask_word_ops=candidate_mask_word_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        chunk_app_ratio_over_events=chunk_apps / max(1, baseline_events),
        word_model_ratio_over_events=total_word_model / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: SparseChunkResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: chunks esparsos de y^2 aplicam lane_mask somente onde ha suporte")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"square_chunk_count: {r.square_chunk_count}")
    print(f"sparse_chunk_applications: {r.sparse_chunk_applications}")
    print(f"sparse_chunk_word_ops_model: {r.sparse_chunk_word_ops_model}")
    print(f"candidate_mask_word_ops: {r.candidate_mask_word_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"chunk_app_ratio_over_events: {r.chunk_app_ratio_over_events:.6f}")
    print(f"word_model_ratio_over_events: {r.word_model_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: nao enumera pares; chunk_words controla suporte esparso versus custo por chunk")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000, 1_000_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--chunk-words", type=int, nargs="+", default=[1, 2, 4, 8, 16])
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
