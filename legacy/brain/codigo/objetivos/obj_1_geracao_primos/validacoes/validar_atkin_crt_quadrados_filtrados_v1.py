#!/usr/bin/env python3
"""
Validacao R1: reduzir visitas de quadrados no bitmap Atkin/CRT segmentado.

A versao segmentada com agenda ainda limpava q^2 para todos os primos q>=5.
Mas os primos locais usados no filtro CRT ja removem qualquer candidato com
F(x,y) == 0 mod p. Logo, para p em filter_primes, multiplos de p^2 nao
precisam ser visitados na etapa de clear: eles ja nao deveriam existir no
bitmap local.

Este teste mede uma agenda filtrada:

    square_bases = primos q <= sqrt(N) com q nao coberto pelo CRT local

e separa quadrados densos/esparsos pelo tamanho do bloco:

    denso:   q^2 <= block_bits
    esparso: q^2 > block_bits

O objetivo e reduzir square_clear_visits preservando pi(N).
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

from validar_atkin_crt_bitmap_segmentado_v1 import (  # noqa: E402
    WORD_BITS,
    WordBlock,
    apply_toggles_to_block,
)
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    primes_up_to,
)


@dataclass
class FilteredSquareAgenda:
    square: int
    next_multiple: int
    dense: bool


@dataclass
class FilteredSquareResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    baseline_square_count: int
    active_square_count: int
    skipped_square_bases_by_crt: int
    dense_square_count: int
    sparse_square_count: int
    baseline_square_visits_estimate: int
    filtered_square_visits: int
    saved_square_visits: int
    dense_square_visits: int
    sparse_square_visits: int
    filtered_square_word_ops: int
    cleared_square_bits: int
    total_toggle_ops: int
    max_toggles_in_block: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def build_filtered_agenda(
    limit: int,
    covered_primes: set[int],
    block_bits: int,
) -> tuple[list[FilteredSquareAgenda], int]:
    root = math.isqrt(limit)
    agenda: list[FilteredSquareAgenda] = []
    skipped = 0
    for p in primes_up_to(root):
        if p < 5:
            continue
        if p in covered_primes:
            skipped += 1
            continue
        square = p * p
        agenda.append(
            FilteredSquareAgenda(
                square=square,
                next_multiple=square,
                dense=square <= block_bits,
            )
        )
    return agenda, skipped


def estimate_unfiltered_square_visits(limit: int) -> int:
    visits = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p < 5:
            continue
        square = p * p
        visits += ((limit - square) // square) + 1
    return visits


def clear_square_multiples_filtered(
    block: WordBlock,
    agenda: list[FilteredSquareAgenda],
) -> tuple[int, int, int, int, int]:
    visits = 0
    dense_visits = 0
    sparse_visits = 0
    word_ops = 0
    cleared = 0

    for item in agenda:
        square = item.square
        if square > block.high:
            break

        while item.next_multiple < block.low:
            item.next_multiple += square

        n = item.next_multiple
        while n <= block.high:
            visits += 1
            word_ops += 1
            if item.dense:
                dense_visits += 1
            else:
                sparse_visits += 1
            if block.clear(n):
                cleared += 1
            n += square

        item.next_multiple = n

    return visits, dense_visits, sparse_visits, word_ops, cleared


def run_case(limit: int, max_prime: int, block_words: int) -> FilteredSquareResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    agenda, skipped = build_filtered_agenda(limit, set(filter_primes), block_bits)
    baseline_square_count = sum(1 for p in primes_up_to(root) if p >= 5)
    dense_count = sum(1 for item in agenda if item.dense)
    sparse_count = len(agenda) - dense_count
    baseline_visits = estimate_unfiltered_square_visits(limit)

    blocks = 0
    total_toggles = 0
    max_toggles = 0
    square_visits = 0
    dense_visits = 0
    sparse_visits = 0
    square_word_ops = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        toggles, _ = apply_toggles_to_block(forms, block)
        total_toggles += toggles
        max_toggles = max(max_toggles, toggles)

        visits, dense, sparse, word_ops, cleared = clear_square_multiples_filtered(block, agenda)
        square_visits += visits
        dense_visits += dense
        sparse_visits += sparse
        square_word_ops += word_ops
        cleared_bits += cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    seconds = time.perf_counter() - start_time

    return FilteredSquareResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        baseline_square_count=baseline_square_count,
        active_square_count=len(agenda),
        skipped_square_bases_by_crt=skipped,
        dense_square_count=dense_count,
        sparse_square_count=sparse_count,
        baseline_square_visits_estimate=baseline_visits,
        filtered_square_visits=square_visits,
        saved_square_visits=baseline_visits - square_visits,
        dense_square_visits=dense_visits,
        sparse_square_visits=sparse_visits,
        filtered_square_word_ops=square_word_ops,
        cleared_square_bits=cleared_bits,
        total_toggle_ops=total_toggles,
        max_toggles_in_block=max_toggles,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: FilteredSquareResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    reduction = r.saved_square_visits / max(1, r.baseline_square_visits_estimate)
    print("[VALIDACAO]")
    print("hipotese: quadrados cobertos pelo CRT local podem ser pulados no clear segmentado")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_quadrados_filtrados_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"baseline_square_count: {r.baseline_square_count}")
    print(f"active_square_count: {r.active_square_count}")
    print(f"skipped_square_bases_by_crt: {r.skipped_square_bases_by_crt}")
    print(f"dense_square_count: {r.dense_square_count}")
    print(f"sparse_square_count: {r.sparse_square_count}")
    print(f"baseline_square_visits_estimate: {r.baseline_square_visits_estimate}")
    print(f"filtered_square_visits: {r.filtered_square_visits}")
    print(f"saved_square_visits: {r.saved_square_visits}")
    print(f"ratio_saved_square_visits: {reduction:.6f}")
    print(f"dense_square_visits: {r.dense_square_visits}")
    print(f"sparse_square_visits: {r.sparse_square_visits}")
    print(f"filtered_square_word_ops: {r.filtered_square_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"total_toggle_ops: {r.total_toggle_ops}")
    print(f"max_toggles_in_block: {r.max_toggles_in_block}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: reducao vem de quadrados ja cobertos pelos filtros CRT locais")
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
