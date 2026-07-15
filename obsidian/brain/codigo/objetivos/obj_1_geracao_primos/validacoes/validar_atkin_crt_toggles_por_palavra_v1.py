#!/usr/bin/env python3
"""
Validacao R1: aplicar toggles por palavra/bloco em vez de escrever por evento.

O pipeline anterior aplicava:

    para cada (x,y) sobrevivente:
        bitmap[n] ^= 1

Mesmo quando varios toggles caem na mesma palavra de 64 bits. Este teste
mantem a enumeracao matematica dos eventos, mas acumula a paridade por
palavra dentro de cada bloco:

    word_masks[word_index] ^= bit
    block.words[word_index] ^= word_masks[word_index]

Assim, separa duas metricas:

1. toggle_events_generated: eventos matematicos ainda enumerados;
2. toggle_word_xor_ops: escritas efetivas no bitmap por palavra.

O objetivo e validar a reducao de aplicacao no bitmap sem mudar pi(N). A
reducao assintotica de enumeracao de eventos fica para a proxima hipotese.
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
    phi_from_prime_factors,
    unique_sorted,
)


@dataclass
class ToggleWordResult:
    limit: int
    max_prime: int
    block_words: int
    seed_limit: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    toggle_events_generated: int
    toggle_word_xor_ops: int
    toggle_word_reduction_ratio: float
    zero_word_masks_after_parity: int
    max_toggle_word_xor_ops_in_block: int
    square_visits: int
    square_expected_visits: int
    square_visits_match_reference: bool
    square_word_ops: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    flat_residue_storage_units: int
    factorized_storage_units: int
    seconds: float


def product(values: list[int]) -> int:
    result = 1
    for value in values:
        result *= value
    return result


def apply_toggles_to_block_by_word(forms, block: WordBlock) -> tuple[int, int, int]:
    events = 0
    word_masks: dict[int, int] = {}

    for form in forms:
        for x, row_mask in form.rows.items():
            local_mask = row_mask & y_mask_for_block(form.form_id, x, block.low, block.high)
            if not local_mask:
                continue
            for y in iter_bits(local_mask):
                n = form_n(form.form_id, x, y)
                if not (block.low <= n <= block.high):
                    raise AssertionError(
                        f"filtro de bloco falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={block.low}-{block.high}"
                    )
                offset = n - block.low
                idx = offset >> 6
                bit = 1 << (offset & 63)
                word_masks[idx] = word_masks.get(idx, 0) ^ bit
                events += 1

    word_xor_ops = 0
    zero_masks = 0
    for idx, mask in word_masks.items():
        if mask:
            block.words[idx] ^= mask
            word_xor_ops += 1
        else:
            zero_masks += 1

    return events, word_xor_ops, zero_masks


def run_case(limit: int, max_prime: int, block_words: int, seed_limit: int) -> ToggleWordResult:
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
    sparse_direct_estimate = estimate_direct_visits(limit, sparse_squares)
    expected_dense_visits = estimate_factorized_visits(limit, dense_squares, domain_factors)
    expected_square_visits = expected_dense_visits + sparse_direct_estimate

    blocks = 0
    total_events = 0
    total_word_xor_ops = 0
    zero_masks = 0
    max_word_xor_ops = 0
    square_visits = 0
    square_word_ops = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        events, word_xor_ops, zero = apply_toggles_to_block_by_word(forms, block)
        total_events += events
        total_word_xor_ops += word_xor_ops
        zero_masks += zero
        max_word_xor_ops = max(max_word_xor_ops, word_xor_ops)

        d_visits, d_ops, d_cleared, _, _, _ = clear_dense_by_factorized_wheel(
            block,
            dense_agenda,
            wheel,
            local_filters,
        )
        s_visits, s_ops, s_cleared = clear_sparse_direct(block, sparse_agenda)
        square_visits += d_visits + s_visits
        square_word_ops += d_ops + s_ops
        cleared_bits += d_cleared + s_cleared
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    flat_storage = phi_from_prime_factors(filter_modulus, domain_factors)
    factorized_storage = len(wheel.residues) + len(wheel.gaps) + len(local_filters)
    seconds = time.perf_counter() - start

    return ToggleWordResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        seed_limit=seed_limit,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        toggle_events_generated=total_events,
        toggle_word_xor_ops=total_word_xor_ops,
        toggle_word_reduction_ratio=1 - (total_word_xor_ops / max(1, total_events)),
        zero_word_masks_after_parity=zero_masks,
        max_toggle_word_xor_ops_in_block=max_word_xor_ops,
        square_visits=square_visits,
        square_expected_visits=expected_square_visits,
        square_visits_match_reference=square_visits == expected_square_visits,
        square_word_ops=square_word_ops,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        flat_residue_storage_units=flat_storage,
        factorized_storage_units=factorized_storage,
        seconds=seconds,
    )


def print_result(r: ToggleWordResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.square_visits_match_reference
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: toggles podem ser aplicados por palavra de bitmap sem mudar paridade")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_toggles_por_palavra_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"seed_limit={r.seed_limit}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"toggle_events_generated: {r.toggle_events_generated}")
    print(f"toggle_word_xor_ops: {r.toggle_word_xor_ops}")
    print(f"toggle_word_reduction_ratio: {r.toggle_word_reduction_ratio:.6f}")
    print(f"zero_word_masks_after_parity: {r.zero_word_masks_after_parity}")
    print(f"max_toggle_word_xor_ops_in_block: {r.max_toggle_word_xor_ops_in_block}")
    print(f"square_visits: {r.square_visits}")
    print(f"square_expected_visits: {r.square_expected_visits}")
    print(f"square_visits_match_reference: {str(r.square_visits_match_reference).lower()}")
    print(f"square_word_ops: {r.square_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"flat_residue_storage_units: {r.flat_residue_storage_units}")
    print(f"factorized_storage_units: {r.factorized_storage_units}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: eventos ainda sao enumerados; escrita no bitmap e agregada por palavra")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--seed-limit", type=int, default=11)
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
                result = run_case(limit, max_prime, block_words, args.seed_limit)
                print_result(result)
                failed = failed or result.pi_obtained != result.pi_expected
                failed = failed or not result.square_visits_match_reference
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
