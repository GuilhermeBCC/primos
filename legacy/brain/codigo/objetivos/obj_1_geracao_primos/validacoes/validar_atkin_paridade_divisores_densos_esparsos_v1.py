#!/usr/bin/env python3
"""
Validacao R1: divisores densos por mascaras periodicas e esparsos diretos.

Hipotese: a rota por divisores fica competitiva se divisores pequenos, que
tocam muitos alvos, forem aplicados como mascaras periodicas por palavra/bloco,
enquanto divisores grandes continuarem por enumeracao direta.

Este prototipo ainda enumera os pares d*m para validar a corretude e medir os
conjuntos de palavras tocadas. O modelo de trabalho conta:

    d <= dense_threshold: palavras tocadas por mascara
    d >  dense_threshold: visitas diretas d*m

O objetivo e medir se existe limiar com custo modelado abaixo de
baseline_toggle_events, preservando odd_targets_before_square_clear e pi(N).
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


@dataclass
class DenseSparseDivisorResult:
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
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    optimistic_model_ops: int
    character_model_ops: int
    optimistic_ratio_over_events: float
    character_ratio_over_events: float
    dense_mask_ratio_over_dense_pairs: float
    status: str
    seconds: float


class WordBitmap:
    def __init__(self, limit: int) -> None:
        self.words = [0] * ((limit + 64) // 64)

    def toggle(self, n: int) -> None:
        self.words[n >> 6] ^= 1 << (n & 63)

    def clear(self, n: int) -> bool:
        idx = n >> 6
        bit = 1 << (n & 63)
        was_set = bool(self.words[idx] & bit)
        self.words[idx] &= ~bit
        return was_set

    def count(self) -> int:
        return sum(word.bit_count() for word in self.words)


def parity_from_mod4(n: int, f4: int, f12a: int, f12b: int) -> int:
    residue = n % 12
    if residue == 1 or residue == 5:
        square_adjust = 1 if math.isqrt(n) ** 2 == n else 0
        return (((f4 - square_adjust) % 4) // 2) & 1
    if residue == 7:
        return ((f12a % 4) // 2) & 1
    if residue == 11:
        return (((-f12b) % 4) // 2) & 1
    return 0


def add_mod4(value: int, delta: int) -> int:
    return (value + delta) & 3


def run_case(limit: int, max_prime: int, dense_threshold: int, block_words: int) -> DenseSparseDivisorResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)

    f4 = bytearray(limit + 1)
    f12a = bytearray(limit + 1)
    f12b = bytearray(limit + 1)

    direct_pair_visits = 0
    dense_pair_visits = 0
    sparse_pair_visits = 0
    dense_mask_word_ops = 0
    dense_divisors = 0
    sparse_divisors = 0

    for d in values:
        max_m = limit // d
        if max_m < 1:
            break
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        is_dense = d <= dense_threshold
        if is_dense:
            dense_divisors += 1
            touched_words: set[int] = set()
        else:
            sparse_divisors += 1
            touched_words = set()

        for m in values:
            if m > max_m:
                break
            n = d * m
            f4[n] = add_mod4(f4[n], d4)
            f12a[n] = add_mod4(f12a[n], d12a)
            f12b[n] = add_mod4(f12b[n], d12b)
            direct_pair_visits += 1
            if is_dense:
                dense_pair_visits += 1
                touched_words.add(n >> 6)
            else:
                sparse_pair_visits += 1

        if is_dense:
            dense_mask_word_ops += len(touched_words)

    bitmap = WordBitmap(limit)
    candidate_checks = 0
    for n in values:
        if n < max(5, max_prime + 1):
            continue
        candidate_checks += 1
        if parity_from_mod4(n, f4[n], f12a[n], f12b[n]):
            bitmap.toggle(n)

    odd_before_clear = bitmap.count()
    square_visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p <= max_prime:
            continue
        square = p * p
        for n in range(square, limit + 1, square):
            square_visits += 1
            if bitmap.clear(n):
                cleared += 1

    final_popcount = bitmap.count()
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    optimistic_model_ops = dense_mask_word_ops + sparse_pair_visits + candidate_checks
    character_model_ops = 3 * dense_mask_word_ops + 3 * sparse_pair_visits + candidate_checks
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return DenseSparseDivisorResult(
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
        candidate_n_checks=candidate_checks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        optimistic_model_ops=optimistic_model_ops,
        character_model_ops=character_model_ops,
        optimistic_ratio_over_events=optimistic_model_ops / max(1, baseline_events),
        character_ratio_over_events=character_model_ops / max(1, baseline_events),
        dense_mask_ratio_over_dense_pairs=dense_mask_word_ops / max(1, dense_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: DenseSparseDivisorResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: divisores pequenos podem ser mascaras periodicas e grandes diretos")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_divisores_densos_esparsos_v1.py")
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
    print(f"dense_mask_ratio_over_dense_pairs: {r.dense_mask_ratio_over_dense_pairs:.6f}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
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
    print("observacoes: calculo explicito valida corretude; modelo assume mascara precomputada para divisores densos")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--thresholds", type=int, nargs="+", default=[16, 32, 64, 128, 256, 512])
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
