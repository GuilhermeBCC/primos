#!/usr/bin/env python3
"""
Validacao R1: calcular paridade Atkin por alvo n via divisores mod 12.

Em vez de gerar representacoes (x,y), este teste calcula, para cada candidato
n, a paridade do numero de representacoes das formas de Atkin usando contagens
de divisores por classe modulo 12.

Para n coprimo a 6:

Forma 1: n = 4x^2 + y^2, n mod 12 em {1,5}
    parity = ((D_{1,5} - D_{7,11} - [n quadrado]) / 2) mod 2

Forma 2: n = 3x^2 + y^2, n mod 12 = 7
    parity = ((D_{1,7} - D_{5,11}) / 2) mod 2

Forma 3: n = 3x^2 - y^2, n mod 12 = 11
    parity = ((D_{5,7} - D_{1,11}) / 2) mod 2

onde D_A conta divisores de n em classes residuais A modulo 12.

Isto calcula paridade por alvo n, sem reconstruir representacoes uma a uma.
O custo passa a ser:

    candidatos n testados + fatoracao por SPF + DP pequeno por residuos

O teste compara esse work model contra os eventos Atkin/CRT enumerados.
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
    y_mask_for_block,
)
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    primes_up_to,
)


@dataclass
class TargetParityResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    candidate_n_checks: int
    factorization_steps: int
    divisor_dp_states: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    target_check_ratio_over_events: float
    factor_step_ratio_over_events: float
    total_model_ops: int
    total_model_ratio_over_events: float
    list_emitted: bool
    seconds: float


def spf_sieve(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    if limit >= 1:
        spf[1] = 1
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if spf[p] != p:
            continue
        for n in range(p * p, limit + 1, p):
            if spf[n] == n:
                spf[n] = p
    return spf


def factor_with_spf(n: int, spf: list[int]) -> tuple[list[tuple[int, int]], int]:
    factors: list[tuple[int, int]] = []
    steps = 0
    while n > 1:
        p = spf[n]
        exp = 0
        while n % p == 0:
            n //= p
            exp += 1
        factors.append((p, exp))
        steps += 1
    return factors, steps


def divisor_residue_counts_mod12(factors: list[tuple[int, int]]) -> tuple[list[int], int]:
    counts = [0] * 12
    counts[1] = 1
    dp_states = 0

    for p, exp in factors:
        powers: list[int] = []
        value = 1
        for _ in range(exp + 1):
            powers.append(value)
            value = (value * (p % 12)) % 12

        new_counts = [0] * 12
        for residue, count in enumerate(counts):
            if not count:
                continue
            for power_residue in powers:
                new_counts[(residue * power_residue) % 12] += count
                dp_states += 1
        counts = new_counts

    return counts, dp_states


def atkin_target_parity(n: int, counts: list[int]) -> int:
    residue = n % 12
    if residue == 1 or residue == 5:
        square_adjust = 1 if math.isqrt(n) ** 2 == n else 0
        value = (counts[1] + counts[5]) - (counts[7] + counts[11]) - square_adjust
        return (value // 2) & 1
    if residue == 7:
        value = (counts[1] + counts[7]) - (counts[5] + counts[11])
        return (value // 2) & 1
    if residue == 11:
        value = (counts[5] + counts[7]) - (counts[1] + counts[11])
        return (value // 2) & 1
    return 0


class WordBitmap:
    def __init__(self, limit: int) -> None:
        self.words = [0] * ((limit + WORD_BITS) // WORD_BITS)

    def toggle(self, n: int) -> None:
        self.words[n >> 6] ^= 1 << (n & 63)

    def clear(self, n: int) -> bool:
        idx = n >> 6
        bit = 1 << (n & 63)
        was_set = bool(self.words[idx] & bit)
        self.words[idx] &= ~bit
        return was_set

    def count(self) -> int:
        return sum(word.bit_count() for word in self.words)


def count_baseline_toggle_events(limit: int, max_prime: int, block_words: int) -> tuple[int, int]:
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    events = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        for form in forms:
            for x, row_mask in form.rows.items():
                events += (row_mask & y_mask_for_block(form.form_id, x, low, high)).bit_count()
        low = high + 1

    return events, active_modulus


def run_case(limit: int, max_prime: int, block_words: int) -> TargetParityResult:
    start = time.perf_counter()
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    spf = spf_sieve(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    bitmap = WordBitmap(limit)
    candidate_checks = 0
    factor_steps = 0
    dp_states = 0

    for n in range(max(5, max_prime + 1), limit + 1):
        if math.gcd(n, filter_modulus) != 1:
            continue
        if n % 12 not in (1, 5, 7, 11):
            continue
        candidate_checks += 1
        factors, steps = factor_with_spf(n, spf)
        counts, states = divisor_residue_counts_mod12(factors)
        factor_steps += steps
        dp_states += states
        if atkin_target_parity(n, counts):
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
    total_model_ops = candidate_checks + factor_steps + dp_states
    seconds = time.perf_counter() - start

    return TargetParityResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        candidate_n_checks=candidate_checks,
        factorization_steps=factor_steps,
        divisor_dp_states=dp_states,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        target_check_ratio_over_events=candidate_checks / max(1, baseline_events),
        factor_step_ratio_over_events=factor_steps / max(1, baseline_events),
        total_model_ops=total_model_ops,
        total_model_ratio_over_events=total_model_ops / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: TargetParityResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: paridade Atkin pode ser calculada por alvo n via divisores mod 12")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_por_alvo_n_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"factorization_steps: {r.factorization_steps}")
    print(f"divisor_dp_states: {r.divisor_dp_states}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"target_check_ratio_over_events: {r.target_check_ratio_over_events:.6f}")
    print(f"factor_step_ratio_over_events: {r.factor_step_ratio_over_events:.6f}")
    print(f"total_model_ops: {r.total_model_ops}")
    print(f"total_model_ratio_over_events: {r.total_model_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: calcula paridade por alvo n; usa SPF/fatoracao, nao representacoes (x,y)")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, default=4096)
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6],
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
            result = run_case(limit, max_prime, args.block_words)
            print_result(result)
            failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
