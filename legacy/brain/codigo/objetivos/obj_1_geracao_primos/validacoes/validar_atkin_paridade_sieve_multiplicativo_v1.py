#!/usr/bin/env python3
"""
Validacao R1: paridade Atkin por sieve multiplicativo de caracteres.

A validacao anterior calculava a paridade por alvo n fatorando cada candidato
com SPF. Este teste evita fatoracao por candidato: depois de construir SPF,
calcula para todo n as tres somas multiplicativas:

    F4(n)  = sum_{d|n} chi_4(d)
    F12a(n)= sum_{d|n} chi_a(d), chi_a positivo em {1,7} mod 12
    F12b(n)= sum_{d|n} chi_b(d), chi_b positivo em {1,11} mod 12

por recorrencia de potencia prima:

    n = core * p^e
    F(n) = F(core) * (1 + chi(p) + ... + chi(p)^e)

Assim, cada n e processado uma vez. O teste mede se essa rota e
computacionalmente melhor que os eventos Atkin/CRT.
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

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS, y_mask_for_block  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    primes_up_to,
)


@dataclass
class MultiplicativeParityResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    spf_mark_writes: int
    multiplicative_recurrence_items: int
    character_term_ops: int
    candidate_n_checks: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount: int
    base_prime_count: int
    recurrence_ratio_over_events: float
    total_model_ops: int
    total_model_ratio_over_events: float
    list_emitted: bool
    seconds: float


def chi4_prime(p: int) -> int:
    if p == 2:
        return 0
    return 1 if p % 4 == 1 else -1


def chi12a_prime(p: int) -> int:
    if p == 2 or p == 3:
        return 0
    return 1 if p % 12 in (1, 7) else -1


def chi12b_prime(p: int) -> int:
    if p == 2 or p == 3:
        return 0
    return 1 if p % 12 in (1, 11) else -1


def prime_power_sum(chi: int, exp: int) -> int:
    if chi == 0:
        return 1
    if chi == 1:
        return exp + 1
    return 1 if exp % 2 == 0 else 0


def spf_sieve(limit: int) -> tuple[list[int], int]:
    spf = list(range(limit + 1))
    if limit >= 1:
        spf[1] = 1
    writes = 0
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if spf[p] != p:
            continue
        for n in range(p * p, limit + 1, p):
            if spf[n] == n:
                spf[n] = p
                writes += 1
    return spf, writes


def build_character_sums(limit: int, spf: list[int]) -> tuple[list[int], list[int], list[int], int, int]:
    f4 = [0] * (limit + 1)
    f12a = [0] * (limit + 1)
    f12b = [0] * (limit + 1)
    exp = [0] * (limit + 1)
    core = [0] * (limit + 1)
    f4[1] = f12a[1] = f12b[1] = 1
    core[1] = 1
    recurrence_items = 0
    term_ops = 0

    for n in range(2, limit + 1):
        p = spf[n]
        m = n // p
        if m % p == 0:
            exp[n] = exp[m] + 1
            core[n] = core[m]
        else:
            exp[n] = 1
            core[n] = m

        c = core[n]
        e = exp[n]
        f4[n] = f4[c] * prime_power_sum(chi4_prime(p), e)
        f12a[n] = f12a[c] * prime_power_sum(chi12a_prime(p), e)
        f12b[n] = f12b[c] * prime_power_sum(chi12b_prime(p), e)
        recurrence_items += 1
        term_ops += 3

    return f4, f12a, f12b, recurrence_items, term_ops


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


def atkin_target_parity_from_sums(n: int, f4: list[int], f12a: list[int], f12b: list[int]) -> int:
    residue = n % 12
    if residue == 1 or residue == 5:
        square_adjust = 1 if math.isqrt(n) ** 2 == n else 0
        return ((f4[n] - square_adjust) // 2) & 1
    if residue == 7:
        return (f12a[n] // 2) & 1
    if residue == 11:
        return ((-f12b[n]) // 2) & 1
    return 0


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


def run_case(limit: int, max_prime: int, block_words: int) -> MultiplicativeParityResult:
    start = time.perf_counter()
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    spf, spf_writes = spf_sieve(limit)
    f4, f12a, f12b, recurrence_items, term_ops = build_character_sums(limit, spf)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    bitmap = WordBitmap(limit)
    candidate_checks = 0
    for n in range(max(5, max_prime + 1), limit + 1):
        if math.gcd(n, filter_modulus) != 1:
            continue
        if n % 12 not in (1, 5, 7, 11):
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
    total_model_ops = spf_writes + recurrence_items + term_ops + candidate_checks
    seconds = time.perf_counter() - start

    return MultiplicativeParityResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        spf_mark_writes=spf_writes,
        multiplicative_recurrence_items=recurrence_items,
        character_term_ops=term_ops,
        candidate_n_checks=candidate_checks,
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        recurrence_ratio_over_events=recurrence_items / max(1, baseline_events),
        total_model_ops=total_model_ops,
        total_model_ratio_over_events=total_model_ops / max(1, baseline_events),
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: MultiplicativeParityResult) -> None:
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: funcoes de divisor Atkin podem ser calculadas por sieve multiplicativo")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_sieve_multiplicativo_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"spf_mark_writes: {r.spf_mark_writes}")
    print(f"multiplicative_recurrence_items: {r.multiplicative_recurrence_items}")
    print(f"character_term_ops: {r.character_term_ops}")
    print(f"candidate_n_checks: {r.candidate_n_checks}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"recurrence_ratio_over_events: {r.recurrence_ratio_over_events:.6f}")
    print(f"total_model_ops: {r.total_model_ops}")
    print(f"total_model_ratio_over_events: {r.total_model_ratio_over_events:.6f}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: evita fatorar cada candidato, mas calcula funcoes para todo n")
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
