#!/usr/bin/env python3
"""
Validacao R1: substituir lista plana de residuos por roda fatorada.

A validacao anterior usava a lista plana de todos os residuos reduzidos
modulo W. Para W=60060, isso materializa 11520 inteiros. Este teste troca
essa tabela por:

    roda semente pequena: fatores 2,3,5
    filtros locais restantes: fatores 7,11,13,...

A roda semente gera candidatos coprimos ao seu modulo; os filtros locais
removem candidatos divisiveis pelos demais fatores de W. O conjunto final de
m visitados deve ser o mesmo de gcd(m,W)=1, mas a representacao deixa de ser
proporcional a phi(W).

O objetivo desta etapa nao e reduzir total_square_visits em relacao a
validar_atkin_crt_quadrados_densos_classes_v1.py. O objetivo e preservar os
mesmos visits e a mesma contagem usando uma representacao escalavel.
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
class SeedWheel:
    primes: list[int]
    modulus: int
    residues: list[int]
    gaps: list[int]


@dataclass
class DenseWheelAgenda:
    square: int
    next_m: int
    seed_index: int


@dataclass
class SparseAgenda:
    square: int
    next_multiple: int


@dataclass
class FactorizedWheelResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    domain_factor_count: int
    flat_residue_storage_units: int
    seed_wheel_modulus: int
    seed_wheel_residue_count: int
    seed_wheel_gap_count: int
    local_filter_count: int
    factorized_storage_units: int
    memory_reduction_ratio: float
    blocks: int
    active_square_count: int
    dense_square_count: int
    sparse_square_count: int
    filtered_square_visits_baseline: int
    dense_direct_visits_estimate: int
    dense_factorized_visits: int
    sparse_direct_visits: int
    total_square_visits: int
    expected_total_square_visits_from_flat: int
    visits_match_flat_reference: bool
    seed_candidate_checks: int
    rejected_by_local_filters: int
    skipped_to_block_start_checks: int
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


def unique_sorted(values: list[int]) -> list[int]:
    return sorted(set(values))


def product(values: list[int]) -> int:
    result = 1
    for value in values:
        result *= value
    return result


def phi_from_prime_factors(modulus: int, factors: list[int]) -> int:
    phi = modulus
    for p in unique_sorted(factors):
        phi = (phi // p) * (p - 1)
    return phi


def build_seed_wheel(seed_primes: list[int]) -> SeedWheel:
    modulus = product(seed_primes)
    residues = [r for r in range(1, modulus) if math.gcd(r, modulus) == 1]
    gaps = [
        residues[i + 1] - residues[i]
        for i in range(len(residues) - 1)
    ]
    gaps.append(modulus + residues[0] - residues[-1])
    return SeedWheel(
        primes=seed_primes,
        modulus=modulus,
        residues=residues,
        gaps=gaps,
    )


def first_seed_at_least(value: int, wheel: SeedWheel) -> tuple[int, int]:
    if value <= 1:
        return wheel.residues[0], 0
    cycle, rem = divmod(value, wheel.modulus)
    idx = bisect.bisect_left(wheel.residues, rem)
    if idx == len(wheel.residues):
        cycle += 1
        idx = 0
    return cycle * wheel.modulus + wheel.residues[idx], idx


def next_seed(value: int, index: int, wheel: SeedWheel) -> tuple[int, int]:
    return value + wheel.gaps[index], (index + 1) % len(wheel.gaps)


def allowed_by_local_filters(value: int, local_filters: list[int]) -> bool:
    for p in local_filters:
        if value % p == 0:
            return False
    return True


def first_factorized_reduced_at_least(
    value: int,
    wheel: SeedWheel,
    local_filters: list[int],
) -> tuple[int, int, int, int]:
    candidate, index = first_seed_at_least(value, wheel)
    checks = 0
    rejected = 0
    while True:
        checks += 1
        if allowed_by_local_filters(candidate, local_filters):
            return candidate, index, checks, rejected
        rejected += 1
        candidate, index = next_seed(candidate, index, wheel)


def next_factorized_reduced(
    value: int,
    index: int,
    wheel: SeedWheel,
    local_filters: list[int],
) -> tuple[int, int, int, int]:
    candidate, index = next_seed(value, index, wheel)
    checks = 0
    rejected = 0
    while True:
        checks += 1
        if allowed_by_local_filters(candidate, local_filters):
            return candidate, index, checks, rejected
        rejected += 1
        candidate, index = next_seed(candidate, index, wheel)


def build_agendas(
    limit: int,
    covered_primes: set[int],
    block_bits: int,
    initial_m: int,
    initial_seed_index: int,
) -> tuple[list[DenseWheelAgenda], list[SparseAgenda]]:
    root = math.isqrt(limit)
    dense: list[DenseWheelAgenda] = []
    sparse: list[SparseAgenda] = []

    for p in primes_up_to(root):
        if p < 5:
            continue
        if p in covered_primes:
            continue
        square = p * p
        if square <= block_bits:
            dense.append(
                DenseWheelAgenda(
                    square=square,
                    next_m=initial_m,
                    seed_index=initial_seed_index,
                )
            )
        else:
            sparse.append(SparseAgenda(square=square, next_multiple=square))

    return dense, sparse


def estimate_direct_visits(limit: int, squares: list[int]) -> int:
    visits = 0
    for square in squares:
        if square <= limit:
            visits += ((limit - square) // square) + 1
    return visits


def estimate_factorized_visits(limit: int, squares: list[int], domain_factors: list[int]) -> int:
    visits = 0
    for square in squares:
        m_max = limit // square
        for m in range(1, m_max + 1):
            if all(m % p != 0 for p in domain_factors):
                visits += 1
    return visits


def clear_dense_by_factorized_wheel(
    block: WordBlock,
    agenda: list[DenseWheelAgenda],
    wheel: SeedWheel,
    local_filters: list[int],
) -> tuple[int, int, int, int, int, int]:
    visits = 0
    word_ops = 0
    cleared = 0
    candidate_checks = 0
    rejected = 0
    skipped_checks = 0

    for item in agenda:
        square = item.square
        if square > block.high:
            break

        m_low = max(1, ceil_div(block.low, square))
        m_high = block.high // square
        if m_low > m_high:
            continue

        if item.next_m < m_low:
            item.next_m, item.seed_index, checks, rejects = first_factorized_reduced_at_least(
                m_low,
                wheel,
                local_filters,
            )
            candidate_checks += checks
            skipped_checks += checks
            rejected += rejects

        m = item.next_m
        idx = item.seed_index
        while m <= m_high:
            visits += 1
            word_ops += 1
            if block.clear(square * m):
                cleared += 1
            m, idx, checks, rejects = next_factorized_reduced(
                m,
                idx,
                wheel,
                local_filters,
            )
            candidate_checks += checks
            rejected += rejects

        item.next_m = m
        item.seed_index = idx

    return visits, word_ops, cleared, candidate_checks, rejected, skipped_checks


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


def run_case(limit: int, max_prime: int, block_words: int, seed_limit: int) -> FactorizedWheelResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    domain_factors = unique_sorted([2, 3] + filter_primes)
    seed_primes = [p for p in domain_factors if p <= seed_limit]
    local_filters = [p for p in domain_factors if p not in seed_primes]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    wheel = build_seed_wheel(seed_primes)
    initial_m, initial_index, _, _ = first_factorized_reduced_at_least(
        1,
        wheel,
        local_filters,
    )
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    dense_agenda, sparse_agenda = build_agendas(
        limit,
        set(filter_primes),
        block_bits,
        initial_m,
        initial_index,
    )
    dense_squares = [item.square for item in dense_agenda]
    sparse_squares = [item.square for item in sparse_agenda]
    dense_direct_estimate = estimate_direct_visits(limit, dense_squares)
    sparse_direct_estimate = estimate_direct_visits(limit, sparse_squares)
    filtered_baseline = dense_direct_estimate + sparse_direct_estimate
    expected_dense_visits = estimate_factorized_visits(limit, dense_squares, domain_factors)
    expected_total_visits = expected_dense_visits + sparse_direct_estimate

    blocks = 0
    total_toggles = 0
    max_toggles = 0
    dense_visits = 0
    sparse_visits = 0
    word_ops = 0
    cleared_bits = 0
    final_popcount = 0
    candidate_checks = 0
    rejected = 0
    skipped_checks = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        toggles, _ = apply_toggles_to_block(forms, block)
        total_toggles += toggles
        max_toggles = max(max_toggles, toggles)

        d_visits, d_ops, d_cleared, checks, rejects, skip_checks = clear_dense_by_factorized_wheel(
            block,
            dense_agenda,
            wheel,
            local_filters,
        )
        s_visits, s_ops, s_cleared = clear_sparse_direct(block, sparse_agenda)
        dense_visits += d_visits
        sparse_visits += s_visits
        word_ops += d_ops + s_ops
        cleared_bits += d_cleared + s_cleared
        candidate_checks += checks
        rejected += rejects
        skipped_checks += skip_checks
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_visits = dense_visits + sparse_visits
    flat_storage = phi_from_prime_factors(filter_modulus, domain_factors)
    factorized_storage = len(wheel.residues) + len(wheel.gaps) + len(local_filters)
    seconds = time.perf_counter() - start_time

    return FactorizedWheelResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        domain_factor_count=len(domain_factors),
        flat_residue_storage_units=flat_storage,
        seed_wheel_modulus=wheel.modulus,
        seed_wheel_residue_count=len(wheel.residues),
        seed_wheel_gap_count=len(wheel.gaps),
        local_filter_count=len(local_filters),
        factorized_storage_units=factorized_storage,
        memory_reduction_ratio=1 - (factorized_storage / max(1, flat_storage)),
        blocks=blocks,
        active_square_count=len(dense_agenda) + len(sparse_agenda),
        dense_square_count=len(dense_agenda),
        sparse_square_count=len(sparse_agenda),
        filtered_square_visits_baseline=filtered_baseline,
        dense_direct_visits_estimate=dense_direct_estimate,
        dense_factorized_visits=dense_visits,
        sparse_direct_visits=sparse_visits,
        total_square_visits=total_visits,
        expected_total_square_visits_from_flat=expected_total_visits,
        visits_match_flat_reference=total_visits == expected_total_visits,
        seed_candidate_checks=candidate_checks,
        rejected_by_local_filters=rejected,
        skipped_to_block_start_checks=skipped_checks,
        square_word_ops=word_ops,
        cleared_square_bits=cleared_bits,
        total_toggle_ops=total_toggles,
        max_toggles_in_block=max_toggles,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: FactorizedWheelResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.visits_match_flat_reference
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: roda fatorada substitui lista plana de residuos reduzidos")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_quadrados_roda_fatorada_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"domain_factor_count: {r.domain_factor_count}")
    print(f"flat_residue_storage_units: {r.flat_residue_storage_units}")
    print(f"seed_wheel_modulus: {r.seed_wheel_modulus}")
    print(f"seed_wheel_residue_count: {r.seed_wheel_residue_count}")
    print(f"seed_wheel_gap_count: {r.seed_wheel_gap_count}")
    print(f"local_filter_count: {r.local_filter_count}")
    print(f"factorized_storage_units: {r.factorized_storage_units}")
    print(f"memory_reduction_ratio: {r.memory_reduction_ratio:.6f}")
    print(f"blocks: {r.blocks}")
    print(f"active_square_count: {r.active_square_count}")
    print(f"dense_square_count: {r.dense_square_count}")
    print(f"sparse_square_count: {r.sparse_square_count}")
    print(f"filtered_square_visits_baseline: {r.filtered_square_visits_baseline}")
    print(f"dense_direct_visits_estimate: {r.dense_direct_visits_estimate}")
    print(f"dense_factorized_visits: {r.dense_factorized_visits}")
    print(f"sparse_direct_visits: {r.sparse_direct_visits}")
    print(f"total_square_visits: {r.total_square_visits}")
    print(f"expected_total_square_visits_from_flat: {r.expected_total_square_visits_from_flat}")
    print(f"visits_match_flat_reference: {str(r.visits_match_flat_reference).lower()}")
    print(f"seed_candidate_checks: {r.seed_candidate_checks}")
    print(f"rejected_by_local_filters: {r.rejected_by_local_filters}")
    print(f"skipped_to_block_start_checks: {r.skipped_to_block_start_checks}")
    print(f"square_word_ops: {r.square_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"total_toggle_ops: {r.total_toggle_ops}")
    print(f"max_toggles_in_block: {r.max_toggles_in_block}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: visitas iguais a referencia plana; memoria de classe usa roda semente + filtros locais")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096, 16384])
    parser.add_argument("--seed-limit", type=int, default=5)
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
                result = run_case(limit, max_prime, block_words, args.seed_limit)
                print_result(result)
                failed = failed or result.pi_obtained != result.pi_expected
                failed = failed or not result.visits_match_flat_reference
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
