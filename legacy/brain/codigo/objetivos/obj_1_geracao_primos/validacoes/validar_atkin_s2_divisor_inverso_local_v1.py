#!/usr/bin/env python3
"""
Validacao R1: identidade local por divisor/inverso sobre suporte S2.

Hipotese: depois que uma rota S2 fornece um suporte compacto, a multiplicidade
modulo 4 pode ser calculada por posicao n contando apenas divisores locais:

    contribuicao(n) = sum_{d|n, d reduzido, n/d reduzido} chi(d)

Este teste usa a enumeracao de pares apenas como ORACULO para obter o suporte
real de posicoes n. Em seguida, reconstrói F4/F12a/F12b por divisores de cada
n suportado. O objetivo e medir uma condicao necessaria:

    mesmo com suporte perfeito de graça, a contagem local por divisores bate
    o baseline Atkin/CRT?

Se nao bater, a rota local por inverso/divisor morre. Se bater, o problema
restante e localizar o suporte sem enumerar pares.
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
class LocalDivisorResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits_for_support: int
    support_positions: int
    divisor_enum_items: int
    divisor_hits: int
    candidate_n_checks: int
    word_eval_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    oracle_model_ops: int
    oracle_model_ratio_over_events: float
    full_with_support_generation_ops: int
    full_with_support_generation_ratio: float
    divisor_items_ratio_over_pairs: float
    status: str
    seconds: float


def spf_sieve(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    if limit >= 1:
        spf[1] = 1
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if spf[p] != p:
            continue
        for n in range(p * p, limit + 1, p):
            if spf[n] == n:
                spf[n] = p
    return spf


def divisors_from_spf(n: int, spf: list[int]) -> list[int]:
    factors: list[tuple[int, int]] = []
    x = n
    while x > 1:
        p = spf[x]
        exp = 0
        while x % p == 0:
            x //= p
            exp += 1
        factors.append((p, exp))

    divisors = [1]
    for p, exp in factors:
        current = divisors[:]
        power = 1
        for _ in range(exp):
            power *= p
            for d in current:
                divisors.append(d * power)
    return divisors


def build_exact_support(limit: int, values: list[int]) -> tuple[set[int], int]:
    support: set[int] = set()
    pair_visits = 0
    for d in values:
        max_m = limit // d
        if max_m < 1:
            break
        for m in values:
            if m > max_m:
                break
            support.add(d * m)
            pair_visits += 1
    return support, pair_visits


def accumulate_by_local_divisors(
    limit: int,
    support: set[int],
    reduced_set: set[int],
    word_count: int,
    spf: list[int],
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)
    divisor_enum_items = 0
    divisor_hits = 0

    for n in sorted(support):
        for d in divisors_from_spf(n, spf):
            divisor_enum_items += 1
            if d not in reduced_set:
                continue
            m = n // d
            if m not in reduced_set or m > limit:
                continue
            f4.add_at(n, chi4_value(d))
            f12a.add_at(n, chi12a_value(d))
            f12b.add_at(n, chi12b_value(d))
            divisor_hits += 1

    return f4, f12a, f12b, divisor_enum_items, divisor_hits


def run_case(limit: int, max_prime: int, block_words: int) -> LocalDivisorResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    reduced_set = set(values)
    word_count = (limit + WORD_BITS) // WORD_BITS
    support, pair_visits = build_exact_support(limit, values)
    spf = spf_sieve(limit)
    f4, f12a, f12b, divisor_enum_items, divisor_hits = accumulate_by_local_divisors(
        limit,
        support,
        reduced_set,
        word_count,
        spf,
    )
    candidate_masks, square_masks = build_candidate_and_square_masks(limit, max_prime, values, word_count)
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
    oracle_model_ops = divisor_enum_items + word_eval_ops
    full_ops = pair_visits + divisor_enum_items + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return LocalDivisorResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits_for_support=pair_visits,
        support_positions=len(support),
        divisor_enum_items=divisor_enum_items,
        divisor_hits=divisor_hits,
        candidate_n_checks=0,
        word_eval_ops=word_eval_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        oracle_model_ops=oracle_model_ops,
        oracle_model_ratio_over_events=oracle_model_ops / max(1, baseline_events),
        full_with_support_generation_ops=full_ops,
        full_with_support_generation_ratio=full_ops / max(1, baseline_events),
        divisor_items_ratio_over_pairs=divisor_enum_items / max(1, pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: LocalDivisorResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: suporte S2 perfeito + divisores locais calcula multiplicidade abaixo do baseline")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_divisor_inverso_local_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits_for_support: {r.direct_pair_visits_for_support}")
    print(f"support_positions: {r.support_positions}")
    print(f"divisor_enum_items: {r.divisor_enum_items}")
    print(f"divisor_hits: {r.divisor_hits}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"word_eval_ops: {r.word_eval_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"oracle_model_ops: {r.oracle_model_ops}")
    print(f"oracle_model_ratio_over_events: {r.oracle_model_ratio_over_events:.6f}")
    print(f"full_with_support_generation_ops: {r.full_with_support_generation_ops}")
    print(f"full_with_support_generation_ratio: {r.full_with_support_generation_ratio:.6f}")
    print(f"divisor_items_ratio_over_pairs: {r.divisor_items_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: suporte real veio de oraculo por pares; modelo oracle exclui custo de localizar suporte")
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
