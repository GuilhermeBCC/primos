#!/usr/bin/env python3
"""
Validacao R1: agregador tipo S2 por classes finitas dos dois lados.

Hipotese: um agregador finito deve atuar em classes modulares de d e m antes
de materializar eventos individuais. Para cada grupo (banda q + assinatura),
testamos celulas:

    (d mod C, m mod C, word)

Cada celula guarda a multiplicidade modulo 4 dos produtos d*m que caem naquela
palavra. O teste reconstrói F4/F12a/F12b a partir dessas celulas e mede se o
payload de celulas fica competitivo contra o baseline Atkin/CRT.

Se o payload crescer muito com C, classes finitas sem restricao adicional de
lane/bloco nao sao uma compressao útil.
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
from validar_atkin_paridade_agrupamento_bandas_caracteres_v1 import add_temp_with_sign  # noqa: E402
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
class FiniteClassAggregatorResult:
    limit: int
    max_prime: int
    class_mod: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    direct_pair_visits: int
    group_count: int
    grouped_word_payloads: int
    finite_cell_payloads: int
    finite_class_pairs: int
    max_cells_per_group: int
    candidate_n_checks: int
    word_eval_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    model_ops: int
    model_ratio_over_events: float
    cell_ratio_over_grouped: float
    cell_ratio_over_pairs: float
    status: str
    seconds: float


def sparse_add_one(temp: dict[tuple[int, int, int], tuple[int, int]], key: tuple[int, int, int], n: int) -> None:
    lo, hi = temp.get(key, (0, 0))
    bit = 1 << (n & 63)
    carry = lo & bit
    lo ^= bit
    hi ^= carry
    temp[key] = (lo, hi)


def sparse_add_grouped_word(temp: dict[int, tuple[int, int]], n: int) -> None:
    word_idx = n >> 6
    bit = 1 << (n & 63)
    lo, hi = temp.get(word_idx, (0, 0))
    carry = lo & bit
    lo ^= bit
    hi ^= carry
    temp[word_idx] = (lo, hi)


def build_groups(values: list[int], limit: int) -> dict[tuple[int, int, int, int], list[int]]:
    groups: dict[tuple[int, int, int, int], list[int]] = {}
    for d in values:
        q = limit // d
        if q < 1:
            break
        key = (q, chi4_value(d), chi12a_value(d), chi12b_value(d))
        groups.setdefault(key, []).append(d)
    return groups


def accumulate_finite_classes(
    limit: int,
    values: list[int],
    word_count: int,
    class_mod: int,
) -> tuple[BitSlicedMod4, BitSlicedMod4, BitSlicedMod4, int, int, int, int, int, int]:
    f4 = BitSlicedMod4(word_count)
    f12a = BitSlicedMod4(word_count)
    f12b = BitSlicedMod4(word_count)
    groups = build_groups(values, limit)

    direct_pair_visits = 0
    grouped_word_payloads = 0
    finite_cell_payloads = 0
    finite_class_pairs = 0
    max_cells_per_group = 0

    for (q, c4, c12a, c12b), divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        grouped_temp: dict[int, tuple[int, int]] = {}
        cell_temp: dict[tuple[int, int, int], tuple[int, int]] = {}
        class_pairs: set[tuple[int, int]] = set()

        for d in divisors:
            d_class = d % class_mod
            for m in values[:m_count]:
                m_class = m % class_mod
                n = d * m
                word_idx = n >> 6
                sparse_add_grouped_word(grouped_temp, n)
                sparse_add_one(cell_temp, (d_class, m_class, word_idx), n)
                class_pairs.add((d_class, m_class))
                direct_pair_visits += 1

        for (d_class, m_class, word_idx), (lo, hi) in cell_temp.items():
            del d_class, m_class
            if lo or hi:
                add_temp_with_sign(f4, word_idx, lo, hi, c4)
                add_temp_with_sign(f12a, word_idx, lo, hi, c12a)
                add_temp_with_sign(f12b, word_idx, lo, hi, c12b)

        group_cells = sum(1 for lo, hi in cell_temp.values() if lo or hi)
        finite_cell_payloads += group_cells
        grouped_word_payloads += sum(1 for lo, hi in grouped_temp.values() if lo or hi)
        finite_class_pairs += len(class_pairs)
        max_cells_per_group = max(max_cells_per_group, group_cells)

    return (
        f4,
        f12a,
        f12b,
        direct_pair_visits,
        len(groups),
        grouped_word_payloads,
        finite_cell_payloads,
        finite_class_pairs,
        max_cells_per_group,
    )


def run_case(limit: int, max_prime: int, class_mod: int, block_words: int) -> FiniteClassAggregatorResult:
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
        finite_cell_payloads,
        finite_class_pairs,
        max_cells_per_group,
    ) = accumulate_finite_classes(limit, values, word_count, class_mod)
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
    model_ops = finite_cell_payloads + word_eval_ops
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return FiniteClassAggregatorResult(
        limit=limit,
        max_prime=max_prime,
        class_mod=class_mod,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        direct_pair_visits=direct_pair_visits,
        group_count=group_count,
        grouped_word_payloads=grouped_word_payloads,
        finite_cell_payloads=finite_cell_payloads,
        finite_class_pairs=finite_class_pairs,
        max_cells_per_group=max_cells_per_group,
        candidate_n_checks=0,
        word_eval_ops=word_eval_ops,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        model_ops=model_ops,
        model_ratio_over_events=model_ops / max(1, baseline_events),
        cell_ratio_over_grouped=finite_cell_payloads / max(1, grouped_word_payloads),
        cell_ratio_over_pairs=finite_cell_payloads / max(1, direct_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: FiniteClassAggregatorResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: agregador S2 por classes finitas compacta produtos antes dos eventos")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_s2_classes_finitas_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, class_mod={r.class_mod}, "
        f"filter_W={r.filter_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"group_count: {r.group_count}")
    print(f"grouped_word_payloads: {r.grouped_word_payloads}")
    print(f"finite_cell_payloads: {r.finite_cell_payloads}")
    print(f"finite_class_pairs: {r.finite_class_pairs}")
    print(f"max_cells_per_group: {r.max_cells_per_group}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"word_eval_ops: {r.word_eval_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"model_ops: {r.model_ops}")
    print(f"model_ratio_over_events: {r.model_ratio_over_events:.6f}")
    print(f"cell_ratio_over_grouped: {r.cell_ratio_over_grouped:.6f}")
    print(f"cell_ratio_over_pairs: {r.cell_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: celulas preservam multiplicidade mod4; payload mede custo de classe/lane")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--class-mods", type=int, nargs="+", default=[1, 4, 16, 64])
    parser.add_argument("--block-words", type=int, default=4096)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for class_mod in args.class_mods:
                result = run_case(limit, max_prime, class_mod, args.block_words)
                print_result(result)
                failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
