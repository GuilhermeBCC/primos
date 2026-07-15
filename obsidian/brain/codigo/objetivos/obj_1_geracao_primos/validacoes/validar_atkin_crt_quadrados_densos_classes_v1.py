#!/usr/bin/env python3
"""
Validacao R1: quadrados densos por classes periodicas de co-fator.

Depois de filtrar os quadrados ja cobertos pelo CRT local, o custo restante
ficou concentrado nos quadrados densos q^2 <= block_bits. Para q coprimo ao
dominio CRT W:

    n = q^2 * m
    gcd(q^2, W) = 1

logo n so pode sobreviver aos filtros locais se m tambem estiver em uma classe
reduzida modulo W. Este teste troca, apenas para quadrados densos:

    visitar todo m

por:

    visitar apenas m com gcd(m, W) = 1

Os quadrados esparsos continuam usando agenda direta, pois ja geram poucos
multiplos por bloco. O objetivo e reduzir dense_square_visits sem alterar
pi(N) e sem emitir lista final de primos.
"""

from __future__ import annotations

import argparse
import bisect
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
class DenseClassAgenda:
    square: int
    next_m: int
    residue_index: int


@dataclass
class SparseAgenda:
    square: int
    next_multiple: int


@dataclass
class DenseClassResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    reduced_residue_count: int
    reduced_residue_density: float
    blocks: int
    active_square_count: int
    dense_square_count: int
    sparse_square_count: int
    filtered_square_visits_baseline: int
    dense_direct_visits_estimate: int
    dense_class_visits: int
    sparse_direct_visits: int
    total_square_visits: int
    saved_dense_visits: int
    saved_total_visits: int
    ratio_saved_dense_visits: float
    ratio_saved_total_visits: float
    square_word_ops: int
    cleared_square_bits: int
    total_toggle_ops: int
    max_toggles_in_block: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def ceil_div(a: int, b: int) -> int:
    return (a + b - 1) // b


def reduced_residues(modulus: int) -> list[int]:
    return [r for r in range(1, modulus) if math.gcd(r, modulus) == 1]


def first_reduced_at_least(
    value: int,
    modulus: int,
    residues: list[int],
) -> tuple[int, int]:
    if value <= 1:
        return residues[0], 0
    cycle, rem = divmod(value, modulus)
    idx = bisect.bisect_left(residues, rem)
    if idx == len(residues):
        cycle += 1
        idx = 0
    return cycle * modulus + residues[idx], idx


def next_reduced(
    current: int,
    index: int,
    modulus: int,
    residues: list[int],
) -> tuple[int, int]:
    index += 1
    if index < len(residues):
        return current + (residues[index] - residues[index - 1]), index
    return current + (modulus + residues[0] - residues[-1]), 0


def build_agendas(
    limit: int,
    covered_primes: set[int],
    block_bits: int,
    residues: list[int],
) -> tuple[list[DenseClassAgenda], list[SparseAgenda], int]:
    root = math.isqrt(limit)
    dense: list[DenseClassAgenda] = []
    sparse: list[SparseAgenda] = []
    skipped = 0

    for p in primes_up_to(root):
        if p < 5:
            continue
        if p in covered_primes:
            skipped += 1
            continue
        square = p * p
        if square <= block_bits:
            dense.append(DenseClassAgenda(square=square, next_m=residues[0], residue_index=0))
        else:
            sparse.append(SparseAgenda(square=square, next_multiple=square))

    return dense, sparse, skipped


def estimate_direct_visits(limit: int, squares: list[int]) -> int:
    visits = 0
    for square in squares:
        if square <= limit:
            visits += ((limit - square) // square) + 1
    return visits


def clear_dense_by_reduced_classes(
    block: WordBlock,
    agenda: list[DenseClassAgenda],
    modulus: int,
    residues: list[int],
) -> tuple[int, int, int]:
    visits = 0
    word_ops = 0
    cleared = 0

    for item in agenda:
        square = item.square
        if square > block.high:
            break

        m_low = max(1, ceil_div(block.low, square))
        m_high = block.high // square
        if m_low > m_high:
            continue

        if item.next_m < m_low:
            item.next_m, item.residue_index = first_reduced_at_least(
                m_low,
                modulus,
                residues,
            )

        m = item.next_m
        idx = item.residue_index
        while m <= m_high:
            visits += 1
            word_ops += 1
            if block.clear(square * m):
                cleared += 1
            m, idx = next_reduced(m, idx, modulus, residues)

        item.next_m = m
        item.residue_index = idx

    return visits, word_ops, cleared


def clear_sparse_direct(
    block: WordBlock,
    agenda: list[SparseAgenda],
) -> tuple[int, int, int]:
    visits = 0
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
            if block.clear(n):
                cleared += 1
            n += square

        item.next_multiple = n

    return visits, word_ops, cleared


def run_case(limit: int, max_prime: int, block_words: int) -> DenseClassResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    residues = reduced_residues(filter_modulus)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    dense_agenda, sparse_agenda, _ = build_agendas(
        limit,
        set(filter_primes),
        block_bits,
        residues,
    )
    dense_squares = [item.square for item in dense_agenda]
    sparse_squares = [item.square for item in sparse_agenda]
    dense_direct_estimate = estimate_direct_visits(limit, dense_squares)
    sparse_direct_estimate = estimate_direct_visits(limit, sparse_squares)
    filtered_baseline = dense_direct_estimate + sparse_direct_estimate

    blocks = 0
    total_toggles = 0
    max_toggles = 0
    dense_visits = 0
    sparse_visits = 0
    word_ops = 0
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

        d_visits, d_ops, d_cleared = clear_dense_by_reduced_classes(
            block,
            dense_agenda,
            filter_modulus,
            residues,
        )
        s_visits, s_ops, s_cleared = clear_sparse_direct(block, sparse_agenda)
        dense_visits += d_visits
        sparse_visits += s_visits
        word_ops += d_ops + s_ops
        cleared_bits += d_cleared + s_cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_visits = dense_visits + sparse_visits
    saved_dense = dense_direct_estimate - dense_visits
    saved_total = filtered_baseline - total_visits
    seconds = time.perf_counter() - start_time

    return DenseClassResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        reduced_residue_count=len(residues),
        reduced_residue_density=len(residues) / filter_modulus,
        blocks=blocks,
        active_square_count=len(dense_agenda) + len(sparse_agenda),
        dense_square_count=len(dense_agenda),
        sparse_square_count=len(sparse_agenda),
        filtered_square_visits_baseline=filtered_baseline,
        dense_direct_visits_estimate=dense_direct_estimate,
        dense_class_visits=dense_visits,
        sparse_direct_visits=sparse_visits,
        total_square_visits=total_visits,
        saved_dense_visits=saved_dense,
        saved_total_visits=saved_total,
        ratio_saved_dense_visits=saved_dense / max(1, dense_direct_estimate),
        ratio_saved_total_visits=saved_total / max(1, filtered_baseline),
        square_word_ops=word_ops,
        cleared_square_bits=cleared_bits,
        total_toggle_ops=total_toggles,
        max_toggles_in_block=max_toggles,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: DenseClassResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: quadrados densos podem ser limpos por classes periodicas de co-fator")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_quadrados_densos_classes_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"reduced_residue_count: {r.reduced_residue_count}")
    print(f"reduced_residue_density: {r.reduced_residue_density:.6f}")
    print(f"blocks: {r.blocks}")
    print(f"active_square_count: {r.active_square_count}")
    print(f"dense_square_count: {r.dense_square_count}")
    print(f"sparse_square_count: {r.sparse_square_count}")
    print(f"filtered_square_visits_baseline: {r.filtered_square_visits_baseline}")
    print(f"dense_direct_visits_estimate: {r.dense_direct_visits_estimate}")
    print(f"dense_class_visits: {r.dense_class_visits}")
    print(f"sparse_direct_visits: {r.sparse_direct_visits}")
    print(f"total_square_visits: {r.total_square_visits}")
    print(f"saved_dense_visits: {r.saved_dense_visits}")
    print(f"saved_total_visits: {r.saved_total_visits}")
    print(f"ratio_saved_dense_visits: {r.ratio_saved_dense_visits:.6f}")
    print(f"ratio_saved_total_visits: {r.ratio_saved_total_visits:.6f}")
    print(f"square_word_ops: {r.square_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"total_toggle_ops: {r.total_toggle_ops}")
    print(f"max_toggles_in_block: {r.max_toggles_in_block}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: densos usam classes reduzidas de m mod W; esparsos usam agenda direta")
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
