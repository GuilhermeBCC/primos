#!/usr/bin/env python3
"""
Validacao R1: agenda de quadrados por bloco para Atkin/CRT segmentado.

A versao segmentada anterior recalculava o primeiro multiplo de q^2 em cada
bloco usando divisao. Este teste mantem uma agenda:

    square = q*q
    next_multiple = square

Para cada bloco [A,B]:
    avancar next_multiple ate >= A por incremento;
    limpar next_multiple, next_multiple+square, ...
    guardar o primeiro multiplo > B para o proximo bloco.

Isso preserva independencia do bitmap de cada bloco e reduz divisoes
repetidas na limpeza por quadrados.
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
class SquareAgenda:
    square: int
    next_multiple: int


@dataclass
class AgendaResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    square_count: int
    division_initializations: int
    agenda_increment_steps: int
    square_clear_visits: int
    square_clear_word_ops: int
    cleared_square_bits: int
    total_toggle_ops: int
    max_toggles_in_block: int
    final_popcount_sum: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


def build_square_agenda(limit: int) -> list[SquareAgenda]:
    root = math.isqrt(limit)
    agenda = []
    for p in primes_up_to(root):
        if p >= 5:
            square = p * p
            agenda.append(SquareAgenda(square=square, next_multiple=square))
    return agenda


def clear_square_multiples_with_agenda(
    block: WordBlock,
    agenda: list[SquareAgenda],
) -> tuple[int, int, int, int]:
    visits = 0
    word_ops = 0
    cleared = 0
    increments = 0

    for item in agenda:
        square = item.square
        if square > block.high:
            break

        while item.next_multiple < block.low:
            item.next_multiple += square
            increments += 1

        n = item.next_multiple
        while n <= block.high:
            visits += 1
            word_ops += 1
            if block.clear(n):
                cleared += 1
            n += square
            increments += 1

        item.next_multiple = n

    return visits, word_ops, cleared, increments


def run_case(limit: int, max_prime: int, block_words: int) -> AgendaResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    agenda = build_square_agenda(limit)
    block_bits = block_words * WORD_BITS

    blocks = 0
    total_toggles = 0
    max_toggles = 0
    square_visits = 0
    square_word_ops = 0
    cleared_bits = 0
    increments = 0
    final_popcount = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)
        blocks += 1

        toggles, _ = apply_toggles_to_block(forms, block)
        total_toggles += toggles
        max_toggles = max(max_toggles, toggles)

        visits, word_ops, cleared, inc = clear_square_multiples_with_agenda(block, agenda)
        square_visits += visits
        square_word_ops += word_ops
        cleared_bits += cleared
        increments += inc
        final_popcount += block.count()
        low = high + 1

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    seconds = time.perf_counter() - start_time

    return AgendaResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        square_count=len(agenda),
        division_initializations=len(agenda),
        agenda_increment_steps=increments,
        square_clear_visits=square_visits,
        square_clear_word_ops=square_word_ops,
        cleared_square_bits=cleared_bits,
        total_toggle_ops=total_toggles,
        max_toggles_in_block=max_toggles,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: AgendaResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    naive_divisions_estimate = r.blocks * r.square_count
    saved_divisions = naive_divisions_estimate - r.division_initializations
    print("[VALIDACAO]")
    print("hipotese: agenda de quadrados evita divisoes repetidas por bloco")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_agenda_quadrados_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"square_count: {r.square_count}")
    print(f"naive_divisions_estimate: {naive_divisions_estimate}")
    print(f"division_initializations: {r.division_initializations}")
    print(f"saved_divisions_vs_naive: {saved_divisions}")
    print(f"agenda_increment_steps: {r.agenda_increment_steps}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"square_clear_word_ops: {r.square_clear_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"total_toggle_ops: {r.total_toggle_ops}")
    print(f"max_toggles_in_block: {r.max_toggles_in_block}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: agenda evita divisoes por bloco; visitas a multiplos continuam iguais")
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
