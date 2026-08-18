#!/usr/bin/env python3
"""
Validacao R1: bitmap Atkin/CRT segmentado por blocos de palavras.

Cada bloco [A,B] recebe um bitmap local de palavras de 64 bits:

    1. aplicar apenas toggles cujo n cai no bloco;
    2. limpar multiplos de quadrados dentro do bloco;
    3. somar popcount do bloco;
    4. descartar o bloco.

O teste nao emite lista de primos. Ele valida a contagem por blocos e mede
localidade: quantos toggles, palavras tocadas e clears ocorrem por bloco.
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

from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)


WORD_BITS = 64


@dataclass
class SegmentedResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    total_words_allocated: int
    max_words_per_block: int
    total_toggle_ops: int
    max_toggles_in_block: int
    total_toggle_word_touches: int
    max_toggle_words_in_block: int
    square_clear_visits: int
    square_clear_word_ops: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


class WordBlock:
    def __init__(self, low: int, high: int) -> None:
        self.low = low
        self.high = high
        self.words = [0] * (((high - low + 1) + WORD_BITS - 1) // WORD_BITS)

    def toggle(self, n: int) -> int:
        offset = n - self.low
        idx = offset >> 6
        self.words[idx] ^= 1 << (offset & 63)
        return idx

    def clear(self, n: int) -> bool:
        offset = n - self.low
        idx = offset >> 6
        bit = 1 << (offset & 63)
        was_set = bool(self.words[idx] & bit)
        self.words[idx] &= ~bit
        return was_set

    def count(self) -> int:
        return sum(word.bit_count() for word in self.words)


def ceil_sqrt(n: int) -> int:
    if n <= 0:
        return 0
    r = math.isqrt(n)
    return r if r * r == n else r + 1


def low_mask_inclusive(max_y: int) -> int:
    if max_y <= 0:
        return 0
    return (1 << max_y) - 1


def range_mask(y_min: int, y_max: int) -> int:
    if y_max < y_min or y_max <= 0:
        return 0
    y_min = max(1, y_min)
    return low_mask_inclusive(y_max) & ~low_mask_inclusive(y_min - 1)


def y_mask_for_block(form_id: int, x: int, block_low: int, block_high: int) -> int:
    x2 = x * x
    if form_id == 1:
        y_min = ceil_sqrt(block_low - 4 * x2)
        y_max = math.isqrt(block_high - 4 * x2) if block_high >= 4 * x2 else 0
        return range_mask(y_min, y_max)
    if form_id == 2:
        y_min = ceil_sqrt(block_low - 3 * x2)
        y_max = math.isqrt(block_high - 3 * x2) if block_high >= 3 * x2 else 0
        return range_mask(y_min, y_max)
    if form_id == 3:
        # block_low <= 3x^2 - y^2 <= block_high
        # 3x^2 - block_high <= y^2 <= 3x^2 - block_low
        upper_square = 3 * x2 - block_low
        lower_square = 3 * x2 - block_high
        if upper_square < 1:
            return 0
        y_min = ceil_sqrt(lower_square)
        y_max = math.isqrt(upper_square)
        return range_mask(y_min, y_max)
    raise ValueError(f"forma invalida: {form_id}")


def form_n(form_id: int, x: int, y: int) -> int:
    if form_id == 1:
        return 4 * x * x + y * y
    if form_id == 2:
        return 3 * x * x + y * y
    if form_id == 3:
        return 3 * x * x - y * y
    raise ValueError(f"forma invalida: {form_id}")


def apply_toggles_to_block(forms, block: WordBlock) -> tuple[int, int]:
    toggle_ops = 0
    touched_words: set[int] = set()
    for form in forms:
        for x, row_mask in form.rows.items():
            local_mask = row_mask & y_mask_for_block(form.form_id, x, block.low, block.high)
            if not local_mask:
                continue
            for y in iter_bits(local_mask):
                n = form_n(form.form_id, x, y)
                if block.low <= n <= block.high:
                    touched_words.add(block.toggle(n))
                    toggle_ops += 1
                else:
                    raise AssertionError(
                        f"filtro de bloco falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={block.low}-{block.high}"
                    )
    return toggle_ops, len(touched_words)


def clear_square_multiples_in_block(
    block: WordBlock,
    square_primes: list[int],
) -> tuple[int, int, int]:
    visits = 0
    word_ops = 0
    cleared = 0
    for p in square_primes:
        square = p * p
        if square > block.high:
            break
        start = max(square, ((block.low + square - 1) // square) * square)
        for n in range(start, block.high + 1, square):
            visits += 1
            word_ops += 1
            if block.clear(n):
                cleared += 1
    return visits, word_ops, cleared


def run_case(limit: int, max_prime: int, block_words: int) -> SegmentedResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    square_primes = [p for p in primes_up_to(root) if p >= 5]
    block_bits = block_words * WORD_BITS

    blocks = 0
    total_words = 0
    max_words = 0
    total_toggles = 0
    max_toggles = 0
    total_toggle_word_touches = 0
    max_toggle_words = 0
    square_visits = 0
    square_word_ops = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1
        total_words += len(block.words)
        max_words = max(max_words, len(block.words))

        toggles, touched_words = apply_toggles_to_block(forms, block)
        total_toggles += toggles
        max_toggles = max(max_toggles, toggles)
        total_toggle_word_touches += touched_words
        max_toggle_words = max(max_toggle_words, touched_words)

        visits, word_ops, cleared = clear_square_multiples_in_block(block, square_primes)
        square_visits += visits
        square_word_ops += word_ops
        cleared_bits += cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    seconds = time.perf_counter() - start_time

    return SegmentedResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        total_words_allocated=total_words,
        max_words_per_block=max_words,
        total_toggle_ops=total_toggles,
        max_toggles_in_block=max_toggles,
        total_toggle_word_touches=total_toggle_word_touches,
        max_toggle_words_in_block=max_toggle_words,
        square_clear_visits=square_visits,
        square_clear_word_ops=square_word_ops,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: SegmentedResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: bitmap segmentado por blocos de palavras preserva contagem")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_bitmap_segmentado_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"total_words_allocated: {r.total_words_allocated}")
    print(f"max_words_per_block: {r.max_words_per_block}")
    print(f"total_toggle_ops: {r.total_toggle_ops}")
    print(f"max_toggles_in_block: {r.max_toggles_in_block}")
    print(f"total_toggle_word_touches: {r.total_toggle_word_touches}")
    print(f"max_toggle_words_in_block: {r.max_toggle_words_in_block}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"square_clear_word_ops: {r.square_clear_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: cada bloco e contado por popcount e descartado")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096, 16384])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6, 10**7],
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
                result = run_case(limit, max_prime, block_words)
                print_result(result)
                failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
