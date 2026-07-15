#!/usr/bin/env python3
"""
Validacao R1: agrupamento por banda q com cancelamento interno de caracteres.

Hipotese: agrupar por (q=floor(N/d)) sem separar assinaturas permite que
contribuicoes positivas e negativas de chi4, chi12a e chi12b se cancelem antes
de virarem payloads de palavra. Isso testa uma agregacao mais forte que
(q, assinatura), ainda preservando a posicao exata.

O prototipo enumera pares para construir as mascaras temporarias por banda.
Logo mede compressibilidade pos-agregacao, nao o custo de gerar essas mascaras.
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
class BandQGroupingResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits: int
    q_group_count: int
    signed_word_payloads: int
    nonzero_f4_words: int
    nonzero_f12a_words: int
    nonzero_f12b_words: int
    max_group_pair_visits: int
    max_group_signed_payloads: int
    candidate_n_checks: int
    word_eval_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    model_ops: int
    model_ratio_over_events: float
    payload_ratio_over_pairs: float
    status: str
    seconds: float


def sparse_add_signed(temp: dict[int, tuple[int, int]], n: int, sign: int) -> None:
    word_idx = n >> 6
    bit = 1 << (n & 63)
    lo, hi = temp.get(word_idx, (0, 0))
    if sign == 1:
        carry = lo & bit
        lo ^= bit
        hi ^= carry
    elif sign == -1:
        borrow = (~lo) & bit
        lo ^= bit
        hi ^= borrow
    else:
        raise ValueError(f"assinatura inesperada: {sign}")
    temp[word_idx] = (lo, hi)


def add_temp(acc: BitSlicedMod4, word_idx: int, lo: int, hi: int) -> None:
    sum_lo = acc.lo[word_idx] ^ lo
    carry = acc.lo[word_idx] & lo
    acc.hi[word_idx] ^= hi ^ carry
    acc.lo[word_idx] = sum_lo


def build_q_groups(values: list[int], limit: int) -> dict[int, list[int]]:
    groups: dict[int, list[int]] = {}
    for d in values:
        q = limit // d
        if q < 1:
            break
        groups.setdefault(q, []).append(d)
    return groups


def nonzero_words(temp: dict[int, tuple[int, int]]) -> int:
    return sum(1 for lo, hi in temp.values() if lo or hi)


def accumulate_by_q(
    limit: int,
    values: list[int],
    word_count: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int, int, int, int, int, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)
    groups = build_q_groups(values, limit)

    direct_pair_visits = 0
    signed_word_payloads = 0
    nonzero_f4 = 0
    nonzero_f12a = 0
    nonzero_f12b = 0
    max_group_pair_visits = 0
    max_group_signed_payloads = 0

    for q, divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        temp4: dict[int, tuple[int, int]] = {}
        temp12a: dict[int, tuple[int, int]] = {}
        temp12b: dict[int, tuple[int, int]] = {}
        group_pair_visits = 0

        for d in divisors:
            c4 = chi4_value(d)
            c12a = chi12a_value(d)
            c12b = chi12b_value(d)
            for m in values[:m_count]:
                n = d * m
                sparse_add_signed(temp4, n, c4)
                sparse_add_signed(temp12a, n, c12a)
                sparse_add_signed(temp12b, n, c12b)
                direct_pair_visits += 1
                group_pair_visits += 1

        group_payloads = 0
        for word_idx, (lo, hi) in temp4.items():
            if lo or hi:
                add_temp(f4, word_idx, lo, hi)
                group_payloads += 1
                nonzero_f4 += 1
        for word_idx, (lo, hi) in temp12a.items():
            if lo or hi:
                add_temp(f12a, word_idx, lo, hi)
                group_payloads += 1
                nonzero_f12a += 1
        for word_idx, (lo, hi) in temp12b.items():
            if lo or hi:
                add_temp(f12b, word_idx, lo, hi)
                group_payloads += 1
                nonzero_f12b += 1

        signed_word_payloads += group_payloads
        max_group_pair_visits = max(max_group_pair_visits, group_pair_visits)
        max_group_signed_payloads = max(max_group_signed_payloads, group_payloads)

    return (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        len(groups),
        signed_word_payloads,
        nonzero_f4,
        nonzero_f12a,
        nonzero_f12b,
        max_group_pair_visits,
        max_group_signed_payloads,
    )


def run_case(limit: int, max_prime: int, block_words: int) -> BandQGroupingResult:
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
        q_group_count,
        signed_word_payloads,
        nonzero_f4_words,
        nonzero_f12a_words,
        nonzero_f12b_words,
        max_group_pair_visits,
        max_group_signed_payloads,
    ) = accumulate_by_q(limit, values, word_count)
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
    model_ops = signed_word_payloads + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return BandQGroupingResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits=direct_pair_visits,
        q_group_count=q_group_count,
        signed_word_payloads=signed_word_payloads,
        nonzero_f4_words=nonzero_f4_words,
        nonzero_f12a_words=nonzero_f12a_words,
        nonzero_f12b_words=nonzero_f12b_words,
        max_group_pair_visits=max_group_pair_visits,
        max_group_signed_payloads=max_group_signed_payloads,
        candidate_n_checks=0,
        word_eval_ops=word_eval_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        model_ops=model_ops,
        model_ratio_over_events=model_ops / max(1, baseline_events),
        payload_ratio_over_pairs=signed_word_payloads / max(1, direct_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: BandQGroupingResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: bandas q puras permitem cancelamento interno dos caracteres")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_q_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"q_group_count: {r.q_group_count}")
    print(f"signed_word_payloads: {r.signed_word_payloads}")
    print(f"nonzero_f4_words: {r.nonzero_f4_words}")
    print(f"nonzero_f12a_words: {r.nonzero_f12a_words}")
    print(f"nonzero_f12b_words: {r.nonzero_f12b_words}")
    print(f"max_group_pair_visits: {r.max_group_pair_visits}")
    print(f"max_group_signed_payloads: {r.max_group_signed_payloads}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"word_eval_ops: {r.word_eval_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"model_ops: {r.model_ops}")
    print(f"model_ratio_over_events: {r.model_ratio_over_events:.6f}")
    print(f"payload_ratio_over_pairs: {r.payload_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: modelo mede payloads assinados por banda; construcao ainda enumera pares")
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
