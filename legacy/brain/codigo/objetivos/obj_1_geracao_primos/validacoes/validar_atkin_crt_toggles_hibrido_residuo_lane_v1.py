#!/usr/bin/env python3
"""
Validacao R1: toggles em representacao hibrida (n mod M, lane).

O teste anterior mostrou que n mod M comprime, mas perde posicao. Aqui a
posicao dentro do bloco e preservada por uma segunda coordenada:

    residue = n mod M
    base_offset = (residue - block_low) mod M
    lane = (offset - base_offset) / M

Dentro de um bloco fixo, (residue, lane) identifica exatamente o offset de n.
Assim, podemos acumular paridade como uma mascara pequena de lanes por classe
residual. A estrutura primaria deixa de ser o bitmap inteiro; o bitmap local e
reconstruido depois, apenas para validar corretude e aplicar quadrados.

Esta ainda nao reduz a enumeracao matematica de (x,y), mas mede o alvo certo:
quantas mascaras residuais precisam existir depois da paridade.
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
    form_n,
    y_mask_for_block,
)
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)
from validar_atkin_crt_quadrados_roda_fatorada_v1 import (  # noqa: E402
    build_agendas,
    build_seed_wheel,
    clear_dense_by_factorized_wheel,
    clear_sparse_direct,
    estimate_direct_visits,
    estimate_factorized_visits,
    first_factorized_reduced_at_least,
    unique_sorted,
)


@dataclass
class HybridToggleResult:
    limit: int
    max_prime: int
    block_words: int
    seed_limit: int
    residual_modulus: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    max_lanes_per_class: int
    toggle_events_generated: int
    touched_residue_classes: int
    nonzero_class_masks_after_parity: int
    odd_position_bits_after_parity: int
    class_mask_ratio_over_events: float
    odd_position_ratio_over_events: float
    class_masks_cancelled_by_parity: int
    max_nonzero_class_masks_in_block: int
    max_odd_position_bits_in_block: int
    square_visits: int
    square_expected_visits: int
    square_visits_match_reference: bool
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


class HybridResidueLaneBlock:
    def __init__(self, modulus: int, block_low: int, block_high: int) -> None:
        self.modulus = modulus
        self.block_low = block_low
        self.block_high = block_high
        self.block_low_mod = block_low % modulus
        self.masks: dict[int, int] = {}

    def toggle(self, n: int) -> None:
        offset = n - self.block_low
        residue = n % self.modulus
        base_offset = (residue - self.block_low_mod) % self.modulus
        if offset < base_offset:
            raise AssertionError("offset menor que base_offset")
        lane_delta = offset - base_offset
        if lane_delta % self.modulus != 0:
            raise AssertionError("lane nao inteira")
        lane = lane_delta // self.modulus
        self.masks[residue] = self.masks.get(residue, 0) ^ (1 << lane)

    def materialize_into(self, block: WordBlock) -> tuple[int, int, int]:
        touched_classes = len(self.masks)
        nonzero_classes = 0
        odd_positions = 0

        for residue, lane_mask in self.masks.items():
            if not lane_mask:
                continue
            nonzero_classes += 1
            base_offset = (residue - self.block_low_mod) % self.modulus
            mask = lane_mask
            while mask:
                low = mask & -mask
                lane = low.bit_length() - 1
                offset = base_offset + lane * self.modulus
                n = self.block_low + offset
                if not (self.block_low <= n <= self.block_high):
                    raise AssertionError(
                        f"offset fora do bloco: residue={residue}, lane={lane}, n={n}, block={self.block_low}-{self.block_high}"
                    )
                block.toggle(n)
                odd_positions += 1
                mask ^= low

        return touched_classes, nonzero_classes, odd_positions


def run_case(
    limit: int,
    max_prime: int,
    block_words: int,
    seed_limit: int,
    residual_modulus: int,
) -> HybridToggleResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    domain_factors = unique_sorted([2, 3] + filter_primes)
    seed_primes = [p for p in domain_factors if p <= seed_limit]
    local_filters = [p for p in domain_factors if p not in seed_primes]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    wheel = build_seed_wheel(seed_primes)
    initial_m, initial_index, _, _ = first_factorized_reduced_at_least(1, wheel, local_filters)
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
    sparse_direct_estimate = estimate_direct_visits(limit, sparse_squares)
    expected_dense_visits = estimate_factorized_visits(limit, dense_squares, domain_factors)
    expected_square_visits = expected_dense_visits + sparse_direct_estimate

    blocks = 0
    toggle_events = 0
    touched_classes_total = 0
    nonzero_classes_total = 0
    odd_positions_total = 0
    max_nonzero_classes = 0
    max_odd_positions = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        hybrid = HybridResidueLaneBlock(residual_modulus, low, high)
        blocks += 1

        for form in forms:
            for x, row_mask in form.rows.items():
                local_mask = row_mask & y_mask_for_block(form.form_id, x, low, high)
                if not local_mask:
                    continue
                for y in iter_bits(local_mask):
                    n = form_n(form.form_id, x, y)
                    if not (low <= n <= high):
                        raise AssertionError(
                            f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={low}-{high}"
                        )
                    hybrid.toggle(n)
                    toggle_events += 1

        touched, nonzero, odd_positions = hybrid.materialize_into(block)
        touched_classes_total += touched
        nonzero_classes_total += nonzero
        odd_positions_total += odd_positions
        max_nonzero_classes = max(max_nonzero_classes, nonzero)
        max_odd_positions = max(max_odd_positions, odd_positions)

        d_visits, _, d_cleared, _, _, _ = clear_dense_by_factorized_wheel(
            block,
            dense_agenda,
            wheel,
            local_filters,
        )
        s_visits, _, s_cleared = clear_sparse_direct(block, sparse_agenda)
        square_visits += d_visits + s_visits
        cleared_bits += d_cleared + s_cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    seconds = time.perf_counter() - start
    max_lanes = (block_bits + residual_modulus - 1) // residual_modulus

    return HybridToggleResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        seed_limit=seed_limit,
        residual_modulus=residual_modulus,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        max_lanes_per_class=max_lanes,
        toggle_events_generated=toggle_events,
        touched_residue_classes=touched_classes_total,
        nonzero_class_masks_after_parity=nonzero_classes_total,
        odd_position_bits_after_parity=odd_positions_total,
        class_mask_ratio_over_events=nonzero_classes_total / max(1, toggle_events),
        odd_position_ratio_over_events=odd_positions_total / max(1, toggle_events),
        class_masks_cancelled_by_parity=touched_classes_total - nonzero_classes_total,
        max_nonzero_class_masks_in_block=max_nonzero_classes,
        max_odd_position_bits_in_block=max_odd_positions,
        square_visits=square_visits,
        square_expected_visits=expected_square_visits,
        square_visits_match_reference=square_visits == expected_square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: HybridToggleResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.square_visits_match_reference
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: representacao hibrida n mod M + lane preserva posicao com menos mascaras")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_toggles_hibrido_residuo_lane_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"seed_limit={r.seed_limit}, M={r.residual_modulus}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"max_lanes_per_class: {r.max_lanes_per_class}")
    print(f"toggle_events_generated: {r.toggle_events_generated}")
    print(f"touched_residue_classes: {r.touched_residue_classes}")
    print(f"nonzero_class_masks_after_parity: {r.nonzero_class_masks_after_parity}")
    print(f"odd_position_bits_after_parity: {r.odd_position_bits_after_parity}")
    print(f"class_mask_ratio_over_events: {r.class_mask_ratio_over_events:.6f}")
    print(f"odd_position_ratio_over_events: {r.odd_position_ratio_over_events:.6f}")
    print(f"class_masks_cancelled_by_parity: {r.class_masks_cancelled_by_parity}")
    print(f"max_nonzero_class_masks_in_block: {r.max_nonzero_class_masks_in_block}")
    print(f"max_odd_position_bits_in_block: {r.max_odd_position_bits_in_block}")
    print(f"square_visits: {r.square_visits}")
    print(f"square_expected_visits: {r.square_expected_visits}")
    print(f"square_visits_match_reference: {str(r.square_visits_match_reference).lower()}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: eventos ainda sao enumerados para montar mascaras; estrutura hibrida preserva bitmap")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--seed-limit", type=int, default=11)
    parser.add_argument("--moduli", type=int, nargs="+", default=[60060])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**6, 10**7],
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
                for modulus in args.moduli:
                    result = run_case(limit, max_prime, block_words, args.seed_limit, modulus)
                    print_result(result)
                    failed = failed or result.pi_obtained != result.pi_expected
                    failed = failed or not result.square_visits_match_reference
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
