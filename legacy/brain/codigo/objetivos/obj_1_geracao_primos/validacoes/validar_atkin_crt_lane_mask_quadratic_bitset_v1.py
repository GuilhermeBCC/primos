#!/usr/bin/env python3
"""
Validacao R1: lane_mask por bitsets das formas quadraticas.

Hipotese: a paridade Atkin por bloco pode ser gerada por mascaras densas dos
conjuntos quadraticos, sem visitar cada par (x,y), sem divisores e sem SPF:

    4x^2 + y^2  -> shift do bitset {y^2} por 4x^2
    3x^2 + y^2  -> shift do bitset {y^2} por 3x^2
    3x^2 - y^2  -> reverso de janela do bitset {y^2: y < x}

O teste ainda visita x por bloco. Portanto e um prototipo de identidade de
mascaras/lane, nao uma reivindicacao de ganho assintotico.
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
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class QuadraticBitsetResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    baseline_toggle_events: int
    quadratic_mask_applications: int
    quadratic_word_ops_model: int
    candidate_mask_word_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    mask_app_ratio_over_events: float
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


def reverse_bits(value: int, width: int) -> int:
    if value == 0 or width <= 0:
        return 0
    # R1/prototipo: simplicidade e verificabilidade acima de velocidade.
    return int(f"{value:0{width}b}"[::-1], 2)


def square_bitset(root: int) -> int:
    bits = 0
    for y in range(1, root + 1):
        bits |= 1 << (y * y)
    return bits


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


def apply_additive_form(
    coeff: int,
    low: int,
    high: int,
    block_mask: int,
    y_square_bits: int,
    candidate_mask: int,
) -> tuple[int, int]:
    bits = 0
    applications = 0
    max_x = math.isqrt((high - 1) // coeff) if high > 1 else 0
    for x in range(1, max_x + 1):
        base = coeff * x * x
        if base + 1 > high:
            break
        local = ((y_square_bits << base) >> low) & block_mask
        if local:
            bits ^= local & candidate_mask
        applications += 1
    return bits, applications


def apply_subtractive_form(
    low: int,
    high: int,
    block_mask: int,
    candidate_mask: int,
    root: int,
) -> tuple[int, int]:
    bits = 0
    applications = 0
    prefix_y_squares = 0

    for x in range(1, root + 1):
        if x > 1:
            y = x - 1
            prefix_y_squares |= 1 << (y * y)

        base = 3 * x * x
        if base - 1 < low:
            continue
        if base - 1 > high and base - (x - 1) * (x - 1) > high:
            # All allowed y<x still produce n above the block.
            continue

        s_low = max(1, base - high)
        s_high = min((x - 1) * (x - 1), base - low)
        if s_low > s_high:
            continue

        width = s_high - s_low + 1
        window = (prefix_y_squares >> s_low) & ((1 << width) - 1)
        if not window:
            continue

        # s=s_high maps to the smallest offset still present in this clipped
        # y<x window; s=s_low maps to offset_min + width - 1.
        offset_min = base - low - s_high
        local = (reverse_bits(window, width) << offset_min) & block_mask
        if local:
            bits ^= local & candidate_mask
        applications += 1

    return bits, applications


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


def run_case(limit: int, max_prime: int, block_words: int) -> QuadraticBitsetResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    block_bits = block_words * WORD_BITS
    y_square_bits = square_bitset(root)

    blocks = 0
    mask_apps = 0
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

        f1_bits, f1_apps = apply_additive_form(4, low, high, block_mask, y_square_bits, mask_f1)
        f2_bits, f2_apps = apply_additive_form(3, low, high, block_mask, y_square_bits, mask_f2)
        f3_bits, f3_apps = apply_subtractive_form(low, high, block_mask, mask_f3, root)
        mask_apps += f1_apps + f2_apps + f3_apps

        bits = f1_bits ^ f2_bits ^ f3_bits
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    quadratic_word_ops = mask_apps * block_words
    total_word_model = quadratic_word_ops + candidate_mask_word_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start_time

    return QuadraticBitsetResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        quadratic_mask_applications=mask_apps,
        quadratic_word_ops_model=quadratic_word_ops,
        candidate_mask_word_ops=candidate_mask_word_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        mask_app_ratio_over_events=mask_apps / max(1, baseline_events),
        word_model_ratio_over_events=total_word_model / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: QuadraticBitsetResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: lane_mask por bitsets quadraticos gera paridade sem enumerar pares")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_bitset_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"quadratic_mask_applications: {r.quadratic_mask_applications}")
    print(f"quadratic_word_ops_model: {r.quadratic_word_ops_model}")
    print(f"candidate_mask_word_ops: {r.candidate_mask_word_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"mask_app_ratio_over_events: {r.mask_app_ratio_over_events:.6f}")
    print(f"word_model_ratio_over_events: {r.word_model_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: nao enumera pares (x,y); modelo word_ops evidencia custo de shifts densos por x/bloco")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000, 1_000_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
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
                failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
