#!/usr/bin/env python3
"""
Validacao R1: mascaras por progressao d -> d*m em palavras.

Hipotese: em vez de materializar cada produto d*m, cada divisor d pode gerar
uma sequencia de mascaras por palavra. Se essas mascaras forem construidas por
aritmetica de intervalos/progressoes, o custo relevante passa de pares para
palavras tocadas por progressao.

Este prototipo ainda enumera m para construir a mascara exata de cada d. Isso
serve para validar a identidade e medir o limite inferior do modelo
"uma operacao por palavra tocada por d", antes de tentar gerar a mascara sem
enumerar m.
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
from validar_atkin_paridade_bitsliced_dense_mask_v1 import add_mask  # noqa: E402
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
class ProgressionMaskResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits: int
    divisor_count: int
    progression_word_ops: int
    max_words_for_divisor: int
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
    word_ops_ratio_over_pairs: float
    status: str
    seconds: float


def accumulate_progression_masks(
    limit: int,
    values: list[int],
    word_count: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)

    direct_pair_visits = 0
    divisor_count = 0
    progression_word_ops = 0
    max_words_for_divisor = 0

    for d in values:
        max_m = limit // d
        if max_m < 1:
            break
        divisor_count += 1
        masks: dict[int, int] = {}
        for m in values:
            if m > max_m:
                break
            n = d * m
            masks[n >> 6] = masks.get(n >> 6, 0) | (1 << (n & 63))
            direct_pair_visits += 1

        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        for word_idx, mask in masks.items():
            add_mask(f4, word_idx, mask, d4)
            add_mask(f12a, word_idx, mask, d12a)
            add_mask(f12b, word_idx, mask, d12b)

        words_for_divisor = len(masks)
        progression_word_ops += words_for_divisor
        max_words_for_divisor = max(max_words_for_divisor, words_for_divisor)

    return (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        divisor_count,
        progression_word_ops,
        max_words_for_divisor,
    )


def run_case(limit: int, max_prime: int, block_words: int) -> ProgressionMaskResult:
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
        divisor_count,
        progression_word_ops,
        max_words_for_divisor,
    ) = accumulate_progression_masks(limit, values, word_count)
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
    optimistic_model_ops = progression_word_ops + word_eval_ops
    character_model_ops = 3 * progression_word_ops + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return ProgressionMaskResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits=direct_pair_visits,
        divisor_count=divisor_count,
        progression_word_ops=progression_word_ops,
        max_words_for_divisor=max_words_for_divisor,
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
        word_ops_ratio_over_pairs=progression_word_ops / max(1, direct_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: ProgressionMaskResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: mascaras por progressao reduzem pares d*m para palavras tocadas por d")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_mascaras_progressao_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"divisor_count: {r.divisor_count}")
    print(f"progression_word_ops: {r.progression_word_ops}")
    print(f"max_words_for_divisor: {r.max_words_for_divisor}")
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
    print(f"word_ops_ratio_over_pairs: {r.word_ops_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: construcao ainda enumera m; modelo assume mascara por d/word gerada aritmeticamente")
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
