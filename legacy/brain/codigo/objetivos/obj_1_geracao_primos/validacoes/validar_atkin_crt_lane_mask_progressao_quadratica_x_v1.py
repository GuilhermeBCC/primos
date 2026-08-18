#!/usr/bin/env python3
"""
Validacao R1: substituir x explicito por progressoes quadraticas.

A agenda anterior agrupava linhas por classes, mas ainda mantinha a lista de x.
Este teste substitui essa lista por runs aritmeticos:

    x = x0 + kL

onde L = lcm(active_modulus, chunk_bits). Dentro de cada run, o termo
quadratico e atualizado por segunda diferenca:

    base_k     = c*x_k^2
    delta_k    = base_{k+1} - base_k
    delta_{k+1}= delta_k + 2*c*L^2

O objetivo e medir se as escalas atuais ja possuem runs longos suficientes para
remover a enumeracao de x. Se quase todos os runs sao singletons, a recorrencia
esta correta mas nao gera ganho operacional.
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
from validar_atkin_crt_lane_mask_agenda_classes_x_v1 import (  # noqa: E402
    WORD_MASK,
    materialize_word_masks,
    xor_local_into_word_masks,
)
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    chunks_from_row_mask,
    clear_square_multiples,
    filter_modulus_for,
    reverse_bits,
    shifted_mask,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class ProgressionRun:
    k_start: int
    length: int


@dataclass
class XProgressionGroup:
    form_id: int
    coeff: int
    period: int
    x0: int
    chunks: tuple[tuple[int, int], ...]
    runs: list[ProgressionRun]


@dataclass
class QuadraticProgressionResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    effective_period_lcm: int
    root: int
    blocks: int
    baseline_toggle_events: int
    flat_row_count: int
    progression_group_count: int
    progression_run_count: int
    singleton_run_count: int
    progression_terms: int
    multi_term_progression_terms: int
    progression_chunk_storage: int
    progression_chunk_inputs: int
    progression_word_xor_ops: int
    progression_nonzero_word_masks: int
    second_difference_steps: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    multi_term_ratio: float
    progression_input_ratio_over_events: float
    progression_word_xor_ratio_over_events: float
    nonzero_word_ratio_over_events: float
    storage_ratio_over_events: float
    list_emitted: bool
    seconds: float
    status: str


def coefficient_for_form(form_id: int) -> int:
    if form_id == 1:
        return 4
    if form_id == 2 or form_id == 3:
        return 3
    raise ValueError(f"forma invalida: {form_id}")


def make_runs(xs: list[int], x0: int, period: int) -> list[ProgressionRun]:
    ks = sorted((x - x0) // period for x in xs)
    runs: list[ProgressionRun] = []
    i = 0
    while i < len(ks):
        start = ks[i]
        length = 1
        i += 1
        while i < len(ks) and ks[i] == start + length:
            length += 1
            i += 1
        runs.append(ProgressionRun(k_start=start, length=length))
    return runs


def build_progression_groups(forms, chunk_bits: int) -> tuple[list[XProgressionGroup], int, int, int]:
    grouped: dict[tuple[int, int, int, tuple[tuple[int, int], ...]], list[int]] = {}
    flat_rows = 0
    effective_lcm = 1

    for form in forms:
        period = math.lcm(form.active_modulus, chunk_bits)
        effective_lcm = math.lcm(effective_lcm, period)
        for x, row_mask in form.rows.items():
            chunks = tuple(chunks_from_row_mask(row_mask, chunk_bits))
            if not chunks:
                continue
            flat_rows += 1
            key = (form.form_id, period, x % period, chunks)
            grouped.setdefault(key, []).append(x)

    result: list[XProgressionGroup] = []
    storage = 0
    run_count = 0
    for (form_id, period, x0, chunks), xs in grouped.items():
        runs = make_runs(xs, x0, period)
        result.append(
            XProgressionGroup(
                form_id=form_id,
                coeff=coefficient_for_form(form_id),
                period=period,
                x0=x0,
                chunks=chunks,
                runs=runs,
            )
        )
        storage += len(chunks)
        run_count += len(runs)

    return result, flat_rows, storage, run_count


def iter_quadratic_bases(group: XProgressionGroup, run: ProgressionRun):
    # x0 may be zero when the positive representative is period.
    x = group.x0 + run.k_start * group.period
    base = group.coeff * x * x
    delta = group.coeff * (2 * x * group.period + group.period * group.period)
    second = 2 * group.coeff * group.period * group.period
    for _ in range(run.length):
        yield base
        base += delta
        delta += second


def apply_progression_agenda(
    groups: list[XProgressionGroup],
    low: int,
    high: int,
    block_mask: int,
    chunk_bits: int,
) -> tuple[dict[int, int], int, int, int]:
    word_masks: dict[int, int] = {}
    chunk_inputs = 0
    word_xor_ops = 0
    second_difference_steps = 0

    for group in groups:
        for run in group.runs:
            for base in iter_quadratic_bases(group, run):
                second_difference_steps += 1
                if group.form_id == 1 or group.form_id == 2:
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

    return word_masks, chunk_inputs, word_xor_ops, second_difference_steps


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> QuadraticProgressionResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, flat_rows, storage, run_count = build_progression_groups(forms, chunk_bits)
    effective_period = 1
    for group in groups:
        effective_period = math.lcm(effective_period, group.period)

    singleton_runs = sum(1 for group in groups for run in group.runs if run.length == 1)
    progression_terms = sum(run.length for group in groups for run in group.runs)
    multi_terms = sum(run.length for group in groups for run in group.runs if run.length > 1)

    block_bits = block_words * WORD_BITS
    blocks = 0
    progression_chunk_inputs = 0
    progression_word_xor_ops = 0
    progression_nonzero_word_masks = 0
    second_difference_steps = 0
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

        word_masks, chunk_inputs, word_xor_ops, second_steps = apply_progression_agenda(
            groups,
            low,
            high,
            block_mask,
            chunk_bits,
        )
        progression_chunk_inputs += chunk_inputs
        progression_word_xor_ops += word_xor_ops
        second_difference_steps += second_steps
        progression_nonzero_word_masks += sum(1 for word in word_masks.values() if word)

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

    return QuadraticProgressionResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        effective_period_lcm=effective_period,
        root=root,
        blocks=blocks,
        baseline_toggle_events=baseline_events,
        flat_row_count=flat_rows,
        progression_group_count=len(groups),
        progression_run_count=run_count,
        singleton_run_count=singleton_runs,
        progression_terms=progression_terms,
        multi_term_progression_terms=multi_terms,
        progression_chunk_storage=storage,
        progression_chunk_inputs=progression_chunk_inputs,
        progression_word_xor_ops=progression_word_xor_ops,
        progression_nonzero_word_masks=progression_nonzero_word_masks,
        second_difference_steps=second_difference_steps,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        multi_term_ratio=multi_terms / max(1, progression_terms),
        progression_input_ratio_over_events=progression_chunk_inputs / max(1, baseline_events),
        progression_word_xor_ratio_over_events=progression_word_xor_ops / max(1, baseline_events),
        nonzero_word_ratio_over_events=progression_nonzero_word_masks / max(1, baseline_events),
        storage_ratio_over_events=storage / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
        status=status,
    )


def print_result(r: QuadraticProgressionResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: progressoes x=x0+kL e segunda diferenca substituem lista explicita de x")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_quadratica_x_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"root: {r.root}")
    print(f"effective_period_lcm: {r.effective_period_lcm}")
    print(f"blocks: {r.blocks}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"flat_row_count: {r.flat_row_count}")
    print(f"progression_group_count: {r.progression_group_count}")
    print(f"progression_run_count: {r.progression_run_count}")
    print(f"singleton_run_count: {r.singleton_run_count}")
    print(f"progression_terms: {r.progression_terms}")
    print(f"multi_term_progression_terms: {r.multi_term_progression_terms}")
    print(f"progression_chunk_storage: {r.progression_chunk_storage}")
    print(f"progression_chunk_inputs: {r.progression_chunk_inputs}")
    print(f"progression_word_xor_ops: {r.progression_word_xor_ops}")
    print(f"progression_nonzero_word_masks: {r.progression_nonzero_word_masks}")
    print(f"second_difference_steps: {r.second_difference_steps}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"multi_term_ratio: {r.multi_term_ratio:.6f}")
    print(f"progression_input_ratio_over_events: {r.progression_input_ratio_over_events:.6f}")
    print(f"progression_word_xor_ratio_over_events: {r.progression_word_xor_ratio_over_events:.6f}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"storage_ratio_over_events: {r.storage_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: usa recorrencia de segunda diferenca; mede se ha runs longos de x")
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
