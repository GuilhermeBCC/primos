#!/usr/bin/env python3
"""
Validacao R1: acumuladores Atkin mod 4 bit-sliced + popcount por palavra.

Hipotese: depois de acumular F4, F12a e F12b modulo 4, a conversao para
bitmap Atkin nao precisa visitar cada candidato n. Representando cada funcao
por dois bitsets (lo, hi), a paridade final pode ser extraida por operacoes
word-level e contada por popcount.

Este prototipo ainda enumera pares d*m para alimentar os acumuladores. O teste
isola somente o gargalo identificado na rota anterior: candidate_n_checks.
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

from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402
from validar_atkin_paridade_sieve_residual_v1 import (  # noqa: E402
    chi4_value,
    chi12a_value,
    chi12b_value,
    filter_modulus_for,
    reduced_residues,
    reduced_values_from_residues,
)


WORD_BITS = 64


@dataclass
class BitSlicedPopcountResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    residual_pair_visits: int
    bit_accumulator_updates: int
    candidate_n_checks: int
    word_eval_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    pair_ratio_over_events: float
    eval_ratio_over_events: float
    total_model_ops: int
    total_model_ratio_over_events: float
    status: str
    seconds: float


class BitSlicedMod4:
    def __init__(self, word_count: int) -> None:
        self.lo = [0] * word_count
        self.hi = [0] * word_count

    def add_at(self, n: int, delta: int) -> None:
        idx = n >> 6
        bit = 1 << (n & 63)
        if delta == 1:
            carry = self.lo[idx] & bit
            self.lo[idx] ^= bit
            self.hi[idx] ^= carry
        elif delta == -1:
            borrow = (~self.lo[idx]) & bit
            self.lo[idx] ^= bit
            self.hi[idx] ^= borrow
        elif delta == 2 or delta == -2:
            self.hi[idx] ^= bit
        elif delta != 0:
            raise ValueError(f"delta mod4 inesperado: {delta}")


def valid_word_mask(word_idx: int, limit: int) -> int:
    start = word_idx * WORD_BITS
    if start > limit:
        return 0
    remaining = limit - start + 1
    if remaining >= WORD_BITS:
        return (1 << WORD_BITS) - 1
    return (1 << remaining) - 1


def build_candidate_and_square_masks(
    limit: int,
    max_prime: int,
    values: list[int],
    word_count: int,
) -> tuple[list[int], list[int]]:
    candidate_masks = [0] * word_count
    square_masks = [0] * word_count
    start = max(5, max_prime + 1)

    for n in values:
        if n < start:
            continue
        candidate_masks[n >> 6] |= 1 << (n & 63)

    for root in range(1, math.isqrt(limit) + 1):
        n = root * root
        if n < start:
            continue
        idx = n >> 6
        bit = 1 << (n & 63)
        if candidate_masks[idx] & bit:
            square_masks[idx] |= bit

    return candidate_masks, square_masks


def accumulate_residual_pairs(
    limit: int,
    values: list[int],
    word_count: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)
    pair_visits = 0
    bit_updates = 0

    for d in values:
        max_m = limit // d
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        for m in values:
            if m > max_m:
                break
            n = d * m
            f4.add_at(n, d4)
            f12a.add_at(n, d12a)
            f12b.add_at(n, d12b)
            pair_visits += 1
            bit_updates += 3

    return f4, f12a, f12b, pair_visits, bit_updates


def atkin_bitmap_from_words(
    limit: int,
    candidate_masks: list[int],
    square_masks: list[int],
    f4: BitSlicedMod4,
    f12a: BitSlicedMod4,
    f12b: BitSlicedMod4,
) -> tuple[list[int], int, int]:
    out = [0] * len(candidate_masks)
    word_ops = 0

    for idx, candidate_mask in enumerate(candidate_masks):
        valid = valid_word_mask(idx, limit)
        mask = candidate_mask & valid
        if not mask:
            continue

        residue_1_5 = 0
        residue_7 = 0
        residue_11 = 0
        start = idx * WORD_BITS
        for bit_idx in range(WORD_BITS):
            n = start + bit_idx
            if n > limit:
                break
            bit = 1 << bit_idx
            if not (mask & bit):
                continue
            residue = n % 12
            if residue == 1 or residue == 5:
                residue_1_5 |= bit
            elif residue == 7:
                residue_7 |= bit
            elif residue == 11:
                residue_11 |= bit

        square_mask = square_masks[idx] & residue_1_5
        nonsquare_1_5 = residue_1_5 & ~square_mask

        f4_square_hi_after_sub1 = f4.hi[idx] ^ ((~f4.lo[idx]) & square_mask & valid)
        part_1_5 = (f4.hi[idx] & nonsquare_1_5) | (f4_square_hi_after_sub1 & square_mask)
        part_7 = f12a.hi[idx] & residue_7
        part_11 = (f12b.lo[idx] ^ f12b.hi[idx]) & residue_11

        out[idx] = (part_1_5 | part_7 | part_11) & mask
        word_ops += 1

    odd_before_clear = sum(word.bit_count() for word in out)
    return out, odd_before_clear, word_ops


def clear_square_multiples(bitmap: list[int], limit: int, max_prime: int) -> tuple[int, int]:
    square_visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p <= max_prime:
            continue
        square = p * p
        for n in range(square, limit + 1, square):
            square_visits += 1
            idx = n >> 6
            bit = 1 << (n & 63)
            if bitmap[idx] & bit:
                bitmap[idx] &= ~bit
                cleared += 1
    return square_visits, cleared


def run_case(limit: int, max_prime: int, block_words: int) -> BitSlicedPopcountResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    word_count = (limit + WORD_BITS) // WORD_BITS
    candidate_masks, square_masks = build_candidate_and_square_masks(limit, max_prime, values, word_count)
    f4, f12a, f12b, pair_visits, bit_updates = accumulate_residual_pairs(limit, values, word_count)
    bitmap, odd_before_clear, word_eval_ops = atkin_bitmap_from_words(
        limit,
        candidate_masks,
        square_masks,
        f4,
        f12a,
        f12b,
    )
    square_visits, cleared = clear_square_multiples(bitmap, limit, max_prime)
    final_popcount = sum(word.bit_count() for word in bitmap)
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_model_ops = pair_visits + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return BitSlicedPopcountResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        residual_pair_visits=pair_visits,
        bit_accumulator_updates=bit_updates,
        candidate_n_checks=0,
        word_eval_ops=word_eval_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        pair_ratio_over_events=pair_visits / max(1, baseline_events),
        eval_ratio_over_events=word_eval_ops / max(1, baseline_events),
        total_model_ops=total_model_ops,
        total_model_ratio_over_events=total_model_ops / max(1, baseline_events),
        status=status,
        seconds=seconds,
    )


def print_result(r: BitSlicedPopcountResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: acumuladores mod4 bit-sliced permitem paridade por popcount de palavras")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_popcount_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"residual_pair_visits: {r.residual_pair_visits}")
    print(f"bit_accumulator_updates: {r.bit_accumulator_updates}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"word_eval_ops: {r.word_eval_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"pair_ratio_over_events: {r.pair_ratio_over_events:.6f}")
    print(f"eval_ratio_over_events: {r.eval_ratio_over_events:.6f}")
    print(f"total_model_ops: {r.total_model_ops}")
    print(f"total_model_ratio_over_events: {r.total_model_ratio_over_events:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: remove varredura candidato-a-candidato; ainda depende da enumeracao de pares d*m")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, default=4096)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime, args.block_words)
            print_result(result)
            failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
