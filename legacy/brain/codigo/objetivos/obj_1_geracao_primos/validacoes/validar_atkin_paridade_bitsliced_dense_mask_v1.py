#!/usr/bin/env python3
"""
Validacao R1: acumuladores bit-sliced com add_mask denso/esparso.

Hipotese: a rota bit-sliced so fica competitiva se divisores densos atualizam
F4, F12a e F12b por mascaras de palavra, em vez de um update por par d*m.
Divisores esparsos continuam por update pontual. A etapa final permanece
word-level + popcount, sem varrer candidatos individualmente.
"""

from __future__ import annotations

import argparse
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402
from validar_atkin_paridade_bitsliced_popcount_v1 import (  # noqa: E402
    BitSlicedMod4,
    atkin_bitmap_from_words,
    build_candidate_and_square_masks,
    clear_square_multiples,
)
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
class BitSlicedDenseMaskResult:
    limit: int
    max_prime: int
    dense_threshold: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits: int
    dense_divisors: int
    sparse_divisors: int
    dense_pair_visits: int
    sparse_pair_visits: int
    dense_mask_word_ops: int
    candidate_n_checks: int
    word_eval_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    optimistic_model_ops: int
    character_model_ops: int
    optimistic_ratio_over_events: float
    character_ratio_over_events: float
    status: str
    seconds: float


def add_mask(acc: BitSlicedMod4, word_idx: int, mask: int, delta: int) -> None:
    if not mask:
        return
    if delta == 1:
        carry = acc.lo[word_idx] & mask
        acc.lo[word_idx] ^= mask
        acc.hi[word_idx] ^= carry
    elif delta == -1:
        borrow = (~acc.lo[word_idx]) & mask
        acc.lo[word_idx] ^= mask
        acc.hi[word_idx] ^= borrow
    elif delta == 2 or delta == -2:
        acc.hi[word_idx] ^= mask
    elif delta != 0:
        raise ValueError(f"delta mod4 inesperado: {delta}")


def accumulate_dense_sparse(
    limit: int,
    values: list[int],
    word_count: int,
    dense_threshold: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int, int, int, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)

    direct_pair_visits = 0
    dense_divisors = 0
    sparse_divisors = 0
    dense_pair_visits = 0
    sparse_pair_visits = 0
    dense_mask_word_ops = 0

    for d in values:
        max_m = limit // d
        if max_m < 1:
            break
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)

        if d <= dense_threshold:
            dense_divisors += 1
            masks = [0] * word_count
            for m in values:
                if m > max_m:
                    break
                n = d * m
                masks[n >> 6] |= 1 << (n & 63)
                direct_pair_visits += 1
                dense_pair_visits += 1
            for word_idx, mask in enumerate(masks):
                if not mask:
                    continue
                add_mask(f4, word_idx, mask, d4)
                add_mask(f12a, word_idx, mask, d12a)
                add_mask(f12b, word_idx, mask, d12b)
                dense_mask_word_ops += 1
        else:
            sparse_divisors += 1
            for m in values:
                if m > max_m:
                    break
                n = d * m
                f4.add_at(n, d4)
                f12a.add_at(n, d12a)
                f12b.add_at(n, d12b)
                direct_pair_visits += 1
                sparse_pair_visits += 1

    return (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        dense_divisors,
        sparse_divisors,
        dense_pair_visits,
        sparse_pair_visits,
        dense_mask_word_ops,
    )


def run_case(
    limit: int,
    max_prime: int,
    dense_threshold: int,
    block_words: int,
) -> BitSlicedDenseMaskResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    word_count = (limit + WORD_BITS) // WORD_BITS
    candidate_masks, square_masks = build_candidate_and_square_masks(limit, max_prime, values, word_count)
    (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        dense_divisors,
        sparse_divisors,
        dense_pair_visits,
        sparse_pair_visits,
        dense_mask_word_ops,
    ) = accumulate_dense_sparse(limit, values, word_count, dense_threshold)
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
    optimistic_model_ops = dense_mask_word_ops + sparse_pair_visits + word_eval_ops
    character_model_ops = 3 * dense_mask_word_ops + 3 * sparse_pair_visits + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return BitSlicedDenseMaskResult(
        limit=limit,
        max_prime=max_prime,
        dense_threshold=dense_threshold,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits=direct_pair_visits,
        dense_divisors=dense_divisors,
        sparse_divisors=sparse_divisors,
        dense_pair_visits=dense_pair_visits,
        sparse_pair_visits=sparse_pair_visits,
        dense_mask_word_ops=dense_mask_word_ops,
        candidate_n_checks=0,
        word_eval_ops=word_eval_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        optimistic_model_ops=optimistic_model_ops,
        character_model_ops=character_model_ops,
        optimistic_ratio_over_events=optimistic_model_ops / max(1, baseline_events),
        character_ratio_over_events=character_model_ops / max(1, baseline_events),
        status=status,
        seconds=seconds,
    )


def print_result(r: BitSlicedDenseMaskResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: bit-sliced + add_mask denso/esparso reduz alimentacao dos acumuladores")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_dense_mask_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, dense_threshold={r.dense_threshold}, "
        f"filter_W={r.filter_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"dense_divisors: {r.dense_divisors}")
    print(f"sparse_divisors: {r.sparse_divisors}")
    print(f"dense_pair_visits: {r.dense_pair_visits}")
    print(f"sparse_pair_visits: {r.sparse_pair_visits}")
    print(f"dense_mask_word_ops: {r.dense_mask_word_ops}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"word_eval_ops: {r.word_eval_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"optimistic_model_ops: {r.optimistic_model_ops}")
    print(f"character_model_ops: {r.character_model_ops}")
    print(f"optimistic_ratio_over_events: {r.optimistic_ratio_over_events:.6f}")
    print(f"character_ratio_over_events: {r.character_ratio_over_events:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: add_mask executado por palavra para densos; esparsos continuam pontuais")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--thresholds", type=int, nargs="+", default=[16, 32, 64, 128, 256, 512, 1024])
    parser.add_argument("--block-words", type=int, default=4096)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for threshold in args.thresholds:
                result = run_case(limit, max_prime, threshold, args.block_words)
                print_result(result)
                failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
