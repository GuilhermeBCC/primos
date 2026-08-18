#!/usr/bin/env python3
"""
Validacao R1: agenda por classes de x para chunks CRT.

O teste anterior usava uma lista plana:

    (forma, x) -> chunks de y^2 vivos pelo row_mask CRT

Aqui as linhas sao agrupadas por assinatura periodica:

    (forma, x mod active_modulus, shift quadratico mod chunk_bits, chunks)

e a aplicacao do bloco passa por uma agenda de grupos. As contribuicoes de
chunks sao acumuladas primeiro em mascaras de palavra por XOR; so depois o
bitmap local e materializado. Isso mede duas coisas separadas:

1. quanto armazenamento de chunks pode ser compartilhado por classes de x;
2. quanto a agenda cancela/compacta antes de aplicar no bitmap.

Ainda ha uma lista de x dentro de cada grupo; portanto este e um diagnostico
de compressao por periodicidade, nao uma prova de ganho assintotico.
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

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    primes_up_to,
)
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    chunks_from_row_mask,
    clear_square_multiples,
    filter_modulus_for,
    reverse_bits,
    shifted_mask,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


WORD_MASK = (1 << WORD_BITS) - 1


@dataclass
class XClassGroup:
    form_id: int
    active_modulus: int
    x_mod: int
    shift_mod: int
    chunks: tuple[tuple[int, int], ...]
    xs: list[int]


@dataclass
class AgendaClassResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    baseline_toggle_events: int
    flat_row_count: int
    flat_row_chunk_storage: int
    class_group_count: int
    class_chunk_storage: int
    x_schedule_items: int
    agenda_chunk_inputs: int
    agenda_word_xor_ops: int
    agenda_nonzero_word_masks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    class_storage_ratio_over_flat: float
    class_storage_ratio_over_events: float
    agenda_input_ratio_over_events: float
    agenda_word_xor_ratio_over_events: float
    nonzero_word_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def quadratic_shift_mod(form_id: int, x: int, chunk_bits: int) -> int:
    if form_id == 1:
        return (4 * x * x) % chunk_bits
    if form_id == 2 or form_id == 3:
        return (3 * x * x) % chunk_bits
    raise ValueError(f"forma invalida: {form_id}")


def build_x_class_groups(forms, chunk_bits: int) -> tuple[list[XClassGroup], int, int, int]:
    groups: dict[tuple[int, int, int, tuple[tuple[int, int], ...]], list[int]] = {}
    flat_rows = 0
    flat_storage = 0
    for form in forms:
        for x, row_mask in form.rows.items():
            chunks = tuple(chunks_from_row_mask(row_mask, chunk_bits))
            if not chunks:
                continue
            flat_rows += 1
            flat_storage += len(chunks)
            key = (
                form.form_id,
                x % form.active_modulus,
                quadratic_shift_mod(form.form_id, x, chunk_bits),
                chunks,
            )
            groups.setdefault(key, []).append(x)

    result: list[XClassGroup] = []
    class_storage = 0
    for (form_id, x_mod, shift_mod, chunks), xs in groups.items():
        active_modulus = next(form.active_modulus for form in forms if form.form_id == form_id)
        result.append(
            XClassGroup(
                form_id=form_id,
                active_modulus=active_modulus,
                x_mod=x_mod,
                shift_mod=shift_mod,
                chunks=chunks,
                xs=xs,
            )
        )
        class_storage += len(chunks)

    return result, flat_rows, flat_storage, class_storage


def xor_local_into_word_masks(word_masks: dict[int, int], local: int) -> int:
    ops = 0
    value = local
    while value:
        lowest_bit = (value & -value).bit_length() - 1
        word_idx = lowest_bit // WORD_BITS
        shift = word_idx * WORD_BITS
        word = (value >> shift) & WORD_MASK
        if word:
            word_masks[word_idx] = word_masks.get(word_idx, 0) ^ word
            value &= ~(word << shift)
            ops += 1
        else:
            value &= value - 1
    return ops


def apply_group_agenda(
    groups: list[XClassGroup],
    low: int,
    high: int,
    block_mask: int,
    chunk_bits: int,
) -> tuple[dict[int, int], int, int]:
    word_masks: dict[int, int] = {}
    chunk_inputs = 0
    word_xor_ops = 0

    for group in groups:
        for x in group.xs:
            if group.form_id == 1:
                base = 4 * x * x
                if base + 1 > high:
                    continue
                for chunk_start, chunk_mask in group.chunks:
                    s_high = chunk_start + chunk_mask.bit_length() - 1
                    if base + chunk_start > high:
                        break
                    if base + s_high < low:
                        continue
                    local = shifted_mask(chunk_mask, base + chunk_start - low) & block_mask
                    if local:
                        word_xor_ops += xor_local_into_word_masks(word_masks, local)
                    chunk_inputs += 1
            elif group.form_id == 2:
                base = 3 * x * x
                if base + 1 > high:
                    continue
                for chunk_start, chunk_mask in group.chunks:
                    s_high = chunk_start + chunk_mask.bit_length() - 1
                    if base + chunk_start > high:
                        break
                    if base + s_high < low:
                        continue
                    local = shifted_mask(chunk_mask, base + chunk_start - low) & block_mask
                    if local:
                        word_xor_ops += xor_local_into_word_masks(word_masks, local)
                    chunk_inputs += 1
            elif group.form_id == 3:
                base = 3 * x * x
                if base - 1 < low:
                    continue
                for chunk_start, chunk_mask in group.chunks:
                    s_high = chunk_start + chunk_mask.bit_length() - 1
                    if base - chunk_start > high and base - s_high > high:
                        continue
                    if base - chunk_start < low:
                        break
                    reversed_chunk = reverse_bits(chunk_mask, chunk_bits)
                    local = shifted_mask(reversed_chunk, base - low - chunk_start - (chunk_bits - 1)) & block_mask
                    if local:
                        word_xor_ops += xor_local_into_word_masks(word_masks, local)
                    chunk_inputs += 1
            else:
                raise ValueError(f"forma invalida: {group.form_id}")

    return word_masks, chunk_inputs, word_xor_ops


def materialize_word_masks(word_masks: dict[int, int]) -> int:
    bits = 0
    for word_idx, word in word_masks.items():
        if word:
            bits ^= word << (word_idx * WORD_BITS)
    return bits


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> AgendaClassResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, flat_rows, flat_storage, class_storage = build_x_class_groups(forms, chunk_bits)
    x_schedule_items = sum(len(group.xs) for group in groups)

    block_bits = block_words * WORD_BITS
    blocks = 0
    agenda_chunk_inputs = 0
    agenda_word_xor_ops = 0
    agenda_nonzero_word_masks = 0
    odd_before_clear = 0
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        bit_count = high - low + 1
        block_mask = (1 << bit_count) - 1
        blocks += 1

        word_masks, chunk_inputs, word_xor_ops = apply_group_agenda(groups, low, high, block_mask, chunk_bits)
        agenda_chunk_inputs += chunk_inputs
        agenda_word_xor_ops += word_xor_ops
        nonzero_words = sum(1 for word in word_masks.values() if word)
        agenda_nonzero_word_masks += nonzero_words

        bits = materialize_word_masks(word_masks)
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start_time

    return AgendaClassResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        flat_row_count=flat_rows,
        flat_row_chunk_storage=flat_storage,
        class_group_count=len(groups),
        class_chunk_storage=class_storage,
        x_schedule_items=x_schedule_items,
        agenda_chunk_inputs=agenda_chunk_inputs,
        agenda_word_xor_ops=agenda_word_xor_ops,
        agenda_nonzero_word_masks=agenda_nonzero_word_masks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        class_storage_ratio_over_flat=class_storage / max(1, flat_storage),
        class_storage_ratio_over_events=class_storage / max(1, baseline_events),
        agenda_input_ratio_over_events=agenda_chunk_inputs / max(1, baseline_events),
        agenda_word_xor_ratio_over_events=agenda_word_xor_ops / max(1, baseline_events),
        nonzero_word_ratio_over_events=agenda_nonzero_word_masks / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: AgendaClassResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: agenda por classes de x comprime chunks CRT antes do bitmap")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_agenda_classes_x_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"flat_row_count: {r.flat_row_count}")
    print(f"flat_row_chunk_storage: {r.flat_row_chunk_storage}")
    print(f"class_group_count: {r.class_group_count}")
    print(f"class_chunk_storage: {r.class_chunk_storage}")
    print(f"x_schedule_items: {r.x_schedule_items}")
    print(f"agenda_chunk_inputs: {r.agenda_chunk_inputs}")
    print(f"agenda_word_xor_ops: {r.agenda_word_xor_ops}")
    print(f"agenda_nonzero_word_masks: {r.agenda_nonzero_word_masks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"class_storage_ratio_over_flat: {r.class_storage_ratio_over_flat:.6f}")
    print(f"class_storage_ratio_over_events: {r.class_storage_ratio_over_events:.6f}")
    print(f"agenda_input_ratio_over_events: {r.agenda_input_ratio_over_events:.6f}")
    print(f"agenda_word_xor_ratio_over_events: {r.agenda_word_xor_ratio_over_events:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: grupos compartilham chunks; xs ainda sao enumerados dentro da agenda")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000, 1_000_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--chunk-words", type=int, nargs="+", default=[1])
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for block_words in args.block_words:
                for chunk_words in args.chunk_words:
                    result = run_case(limit, max_prime, block_words, chunk_words)
                    print_result(result)
                    failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
