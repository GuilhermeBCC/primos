#!/usr/bin/env python3
"""
Validacao R1: paridade Atkin por sieve multiplicativo em classes residuais.

Esta variante evita fatorar candidatos e evita calcular as funcoes para todos
os inteiros. Ela enumera apenas pares reduzidos:

    n = d * m, gcd(d, W) = gcd(m, W) = 1

onde W e o dominio primorial usado pelo filtro CRT. Para cada par, acumula as
tres somas de caracteres que determinam a paridade Atkin por alvo n.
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

from validar_atkin_paridade_sieve_multiplicativo_v1 import (  # noqa: E402
    WordBitmap,
    atkin_target_parity_from_sums,
    count_baseline_toggle_events,
)
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, primes_up_to  # noqa: E402


@dataclass
class ResidualSieveResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    reduced_residue_count: int
    reduced_value_count: int
    baseline_toggle_events: int
    residual_divisor_pair_visits: int
    character_term_ops: int
    candidate_n_checks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    pair_ratio_over_events: float
    total_model_ops: int
    total_model_ratio_over_events: float
    list_emitted: bool
    seconds: float


def chi4_value(n: int) -> int:
    return 1 if n % 4 == 1 else -1


def chi12a_value(n: int) -> int:
    return 1 if n % 12 in (1, 7) else -1


def chi12b_value(n: int) -> int:
    return 1 if n % 12 in (1, 11) else -1


def filter_modulus_for(max_prime: int) -> int:
    modulus = 12
    for p in primes_up_to(max_prime):
        if p >= 5:
            modulus *= p
    return modulus


def reduced_residues(modulus: int, limit: int) -> list[int]:
    residue_limit = min(modulus, limit)
    return [r for r in range(1, residue_limit + 1) if math.gcd(r, modulus) == 1]


def reduced_values_from_residues(residues: list[int], modulus: int, limit: int) -> list[int]:
    values: list[int] = []
    base = 0
    while base <= limit:
        for residue in residues:
            n = base + residue
            if n > limit:
                break
            values.append(n)
        base += modulus
    return values


def precompute_character_values(values: list[int]) -> tuple[dict[int, int], dict[int, int], dict[int, int]]:
    c4: dict[int, int] = {}
    c12a: dict[int, int] = {}
    c12b: dict[int, int] = {}
    for value in values:
        c4[value] = chi4_value(value)
        c12a[value] = chi12a_value(value)
        c12b[value] = chi12b_value(value)
    return c4, c12a, c12b


def build_residual_character_sums(
    limit: int,
    values: list[int],
    c4: dict[int, int],
    c12a: dict[int, int],
    c12b: dict[int, int],
) -> tuple[list[int], list[int], list[int], int, int]:
    f4 = [0] * (limit + 1)
    f12a = [0] * (limit + 1)
    f12b = [0] * (limit + 1)
    pair_visits = 0
    term_ops = 0

    for d in values:
        max_m = limit // d
        d4 = c4[d]
        d12a = c12a[d]
        d12b = c12b[d]
        for m in values:
            if m > max_m:
                break
            n = d * m
            f4[n] += d4
            f12a[n] += d12a
            f12b[n] += d12b
            pair_visits += 1
            term_ops += 3

    return f4, f12a, f12b, pair_visits, term_ops


def run_case(limit: int, max_prime: int, block_words: int) -> ResidualSieveResult:
    start = time.perf_counter()
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    c4, c12a, c12b = precompute_character_values(values)
    f4, f12a, f12b, pair_visits, term_ops = build_residual_character_sums(
        limit,
        values,
        c4,
        c12a,
        c12b,
    )

    bitmap = WordBitmap(limit)
    candidate_checks = 0
    for n in values:
        if n < max(5, max_prime + 1):
            continue
        candidate_checks += 1
        if atkin_target_parity_from_sums(n, f4, f12a, f12b):
            bitmap.toggle(n)

    odd_before_clear = bitmap.count()
    square_visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p <= max_prime:
            continue
        square = p * p
        for n in range(square, limit + 1, square):
            square_visits += 1
            if bitmap.clear(n):
                cleared += 1

    final_popcount = bitmap.count()
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    total_model_ops = pair_visits + term_ops + candidate_checks
    seconds = time.perf_counter() - start

    return ResidualSieveResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        reduced_residue_count=len(residues),
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        residual_divisor_pair_visits=pair_visits,
        character_term_ops=term_ops,
        candidate_n_checks=candidate_checks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        pair_ratio_over_events=pair_visits / max(1, baseline_events),
        total_model_ops=total_model_ops,
        total_model_ratio_over_events=total_model_ops / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: ResidualSieveResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: funcoes de divisor Atkin podem ser calculadas por sieve residual")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_sieve_residual_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"reduced_residue_count: {r.reduced_residue_count}")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"residual_divisor_pair_visits: {r.residual_divisor_pair_visits}")
    print(f"character_term_ops: {r.character_term_ops}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"pair_ratio_over_events: {r.pair_ratio_over_events:.6f}")
    print(f"total_model_ops: {r.total_model_ops}")
    print(f"total_model_ratio_over_events: {r.total_model_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: sem fatoracao por candidato, mas ainda enumera pares divisor-cofator")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, default=4096)
    parser.add_argument("--limits", type=int, nargs="+", default=[10**5, 10**6])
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
            failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
