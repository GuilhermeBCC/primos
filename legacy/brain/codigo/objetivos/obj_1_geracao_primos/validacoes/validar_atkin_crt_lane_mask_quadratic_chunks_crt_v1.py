#!/usr/bin/env python3
"""
Validacao R1: chunks esparsos de {y^2} fatorados pelo row_mask CRT.

A versao anterior aplicava chunks de todos os quadrados y^2 e filtrava o alvo n
depois. Isso visitava pares brutos das formas quadraticas. Aqui os chunks sao
precomputados por linha CRT:

    (forma, x) -> chunks de y^2 para y vivos no row_mask

Assim a aplicacao por bloco usa apenas suporte que sobrevive aos filtros locais
do dominio primorial. O teste ainda visita x e chunks, mas nao visita cada
par (x,y) dentro do bloco.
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
    iter_bits,
    primes_up_to,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class RowSquareChunks:
    x: int
    chunks: list[tuple[int, int]]


@dataclass
class CRTChunkResult:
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
    row_chunk_storage: int
    row_chunk_applications: int
    row_chunk_word_ops_model: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    chunk_app_ratio_over_events: float
    word_model_ratio_over_events: float
    storage_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def filter_modulus_for(max_prime: int) -> int:
    modulus = 12
    for p in primes_up_to(max_prime):
        if p >= 5:
            modulus *= p
    return modulus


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


def chunks_from_row_mask(row_mask: int, chunk_bits: int) -> list[tuple[int, int]]:
    chunks: dict[int, int] = {}
    for y in iter_bits(row_mask):
        square = y * y
        chunk_start = (square // chunk_bits) * chunk_bits
        chunks[chunk_start] = chunks.get(chunk_start, 0) | (1 << (square - chunk_start))
    return sorted(chunks.items())


def precompute_row_square_chunks(forms, chunk_bits: int) -> dict[int, list[RowSquareChunks]]:
    by_form: dict[int, list[RowSquareChunks]] = {}
    for form in forms:
        rows: list[RowSquareChunks] = []
        for x, row_mask in form.rows.items():
            chunks = chunks_from_row_mask(row_mask, chunk_bits)
            if chunks:
                rows.append(RowSquareChunks(x=x, chunks=chunks))
        by_form[form.form_id] = rows
    return by_form


def apply_additive_rows(
    coeff: int,
    rows: list[RowSquareChunks],
    low: int,
    high: int,
    block_mask: int,
    chunk_words: int,
) -> tuple[int, int, int]:
    bits = 0
    applications = 0
    word_ops = 0
    for row in rows:
        base = coeff * row.x * row.x
        if base + 1 > high:
            continue
        for chunk_start, chunk_mask in row.chunks:
            s_low = chunk_start
            s_high = chunk_start + chunk_mask.bit_length() - 1
            if base + s_low > high:
                break
            if base + s_high < low:
                continue
            local = shifted_mask(chunk_mask, base + chunk_start - low) & block_mask
            if local:
                bits ^= local
            applications += 1
            word_ops += chunk_words
    return bits, applications, word_ops


def apply_subtractive_rows(
    rows: list[RowSquareChunks],
    low: int,
    high: int,
    block_mask: int,
    chunk_bits: int,
    chunk_words: int,
) -> tuple[int, int, int]:
    bits = 0
    applications = 0
    word_ops = 0
    for row in rows:
        base = 3 * row.x * row.x
        if base - 1 < low:
            continue
        for chunk_start, chunk_mask in row.chunks:
            if base - chunk_start > high and base - (chunk_start + chunk_mask.bit_length() - 1) > high:
                continue
            if base - chunk_start < low:
                break
            reversed_chunk = reverse_bits(chunk_mask, chunk_bits)
            local = shifted_mask(reversed_chunk, base - low - chunk_start - (chunk_bits - 1)) & block_mask
            if local:
                bits ^= local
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


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> CRTChunkResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    rows_by_form = precompute_row_square_chunks(forms, chunk_bits)
    row_chunk_storage = sum(len(row.chunks) for rows in rows_by_form.values() for row in rows)

    block_bits = block_words * WORD_BITS
    blocks = 0
    row_chunk_apps = 0
    row_chunk_word_ops = 0
    odd_before_clear = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        bit_count = high - low + 1
        block_mask = (1 << bit_count) - 1
        blocks += 1

        f1_bits, f1_apps, f1_word_ops = apply_additive_rows(
            4,
            rows_by_form[1],
            low,
            high,
            block_mask,
            chunk_words,
        )
        f2_bits, f2_apps, f2_word_ops = apply_additive_rows(
            3,
            rows_by_form[2],
            low,
            high,
            block_mask,
            chunk_words,
        )
        f3_bits, f3_apps, f3_word_ops = apply_subtractive_rows(
            rows_by_form[3],
            low,
            high,
            block_mask,
            chunk_bits,
            chunk_words,
        )
        row_chunk_apps += f1_apps + f2_apps + f3_apps
        row_chunk_word_ops += f1_word_ops + f2_word_ops + f3_word_ops

        bits = f1_bits ^ f2_bits ^ f3_bits
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start_time

    return CRTChunkResult(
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
        row_chunk_storage=row_chunk_storage,
        row_chunk_applications=row_chunk_apps,
        row_chunk_word_ops_model=row_chunk_word_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        chunk_app_ratio_over_events=row_chunk_apps / max(1, baseline_events),
        word_model_ratio_over_events=row_chunk_word_ops / max(1, baseline_events),
        storage_ratio_over_events=row_chunk_storage / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: CRTChunkResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: chunks de y^2 fatorados por row_mask CRT reduzem aplicacoes abaixo dos eventos")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1.py")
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
    print(f"row_chunk_storage: {r.row_chunk_storage}")
    print(f"row_chunk_applications: {r.row_chunk_applications}")
    print(f"row_chunk_word_ops_model: {r.row_chunk_word_ops_model}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"chunk_app_ratio_over_events: {r.chunk_app_ratio_over_events:.6f}")
    print(f"word_model_ratio_over_events: {r.word_model_ratio_over_events:.6f}")
    print(f"storage_ratio_over_events: {r.storage_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: aplica chunks prefiltrados por CRT; nao enumera y dentro do bloco")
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
