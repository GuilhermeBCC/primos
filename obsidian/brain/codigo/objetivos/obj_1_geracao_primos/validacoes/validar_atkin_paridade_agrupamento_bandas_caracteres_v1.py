#!/usr/bin/env python3
"""
Validacao R1: agrupamento por banda q=floor(N/d) e assinatura de caracteres.

Hipotese: em vez de aplicar uma mascara por divisor d, podemos agregar muitos
divisores que possuem a mesma banda de cofatores e a mesma assinatura
(chi4, chi12a, chi12b). A contribuicao agregada e uma mascara temporaria mod 4
por palavra, aplicada uma vez aos acumuladores globais.

Este prototipo ainda enumera os pares dentro de cada grupo para construir a
mascara temporaria. Portanto ele testa a identidade e mede a compressibilidade
pos-agregacao; nao prova que a mascara temporaria pode ser gerada barato.
"""

from __future__ import annotations

import argparse
import bisect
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
class BandCharacterGroupingResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits: int
    group_count: int
    grouped_word_payloads: int
    max_group_pair_visits: int
    max_group_word_payloads: int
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
    payload_ratio_over_pairs: float
    status: str
    seconds: float


def sparse_add_one(temp: dict[int, tuple[int, int]], n: int) -> None:
    word_idx = n >> 6
    bit = 1 << (n & 63)
    lo, hi = temp.get(word_idx, (0, 0))
    carry = lo & bit
    lo ^= bit
    hi ^= carry
    temp[word_idx] = (lo, hi)


def add_temp_with_sign(acc: BitSlicedMod4, word_idx: int, lo: int, hi: int, sign: int) -> None:
    if sign == 1:
        src_lo = lo
        src_hi = hi
    elif sign == -1:
        src_lo = lo
        src_hi = hi ^ lo
    else:
        raise ValueError(f"assinatura inesperada: {sign}")

    sum_lo = acc.lo[word_idx] ^ src_lo
    carry = acc.lo[word_idx] & src_lo
    acc.hi[word_idx] ^= src_hi ^ carry
    acc.lo[word_idx] = sum_lo


def build_groups(values: list[int], limit: int) -> dict[tuple[int, int, int, int], list[int]]:
    groups: dict[tuple[int, int, int, int], list[int]] = {}
    for d in values:
        q = limit // d
        if q < 1:
            break
        key = (q, chi4_value(d), chi12a_value(d), chi12b_value(d))
        groups.setdefault(key, []).append(d)
    return groups


def accumulate_grouped(
    limit: int,
    values: list[int],
    word_count: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int, int, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)
    groups = build_groups(values, limit)

    direct_pair_visits = 0
    grouped_word_payloads = 0
    max_group_pair_visits = 0
    max_group_word_payloads = 0

    for (q, c4, c12a, c12b), divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        temp: dict[int, tuple[int, int]] = {}
        group_pair_visits = 0
        for d in divisors:
            for m in values[:m_count]:
                sparse_add_one(temp, d * m)
                direct_pair_visits += 1
                group_pair_visits += 1

        for word_idx, (lo, hi) in temp.items():
            if lo or hi:
                add_temp_with_sign(f4, word_idx, lo, hi, c4)
                add_temp_with_sign(f12a, word_idx, lo, hi, c12a)
                add_temp_with_sign(f12b, word_idx, lo, hi, c12b)
                grouped_word_payloads += 1

        max_group_pair_visits = max(max_group_pair_visits, group_pair_visits)
        max_group_word_payloads = max(max_group_word_payloads, len(temp))

    return (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        len(groups),
        grouped_word_payloads,
        max_group_pair_visits,
        max_group_word_payloads,
    )


def run_case(limit: int, max_prime: int, block_words: int) -> BandCharacterGroupingResult:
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
        group_count,
        grouped_word_payloads,
        max_group_pair_visits,
        max_group_word_payloads,
    ) = accumulate_grouped(limit, values, word_count)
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
    optimistic_model_ops = grouped_word_payloads + word_eval_ops
    character_model_ops = 3 * grouped_word_payloads + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return BandCharacterGroupingResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits=direct_pair_visits,
        group_count=group_count,
        grouped_word_payloads=grouped_word_payloads,
        max_group_pair_visits=max_group_pair_visits,
        max_group_word_payloads=max_group_word_payloads,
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
        payload_ratio_over_pairs=grouped_word_payloads / max(1, direct_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: BandCharacterGroupingResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: bandas q + assinaturas de caracteres agregam contribuicoes antes dos eventos")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_caracteres_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"group_count: {r.group_count}")
    print(f"grouped_word_payloads: {r.grouped_word_payloads}")
    print(f"max_group_pair_visits: {r.max_group_pair_visits}")
    print(f"max_group_word_payloads: {r.max_group_word_payloads}")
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
    print(f"payload_ratio_over_pairs: {r.payload_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: modelo mede aplicacao pos-agregacao; construcao da mascara ainda enumerou pares")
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
