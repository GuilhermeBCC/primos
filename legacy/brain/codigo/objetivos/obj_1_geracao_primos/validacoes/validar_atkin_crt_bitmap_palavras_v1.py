#!/usr/bin/env python3
"""
Validacao R1: bitmap final em palavras para Atkin/CRT.

Este teste substitui o bitmap de paridade byte-a-byte por um vetor de palavras
de 64 bits:

    toggle(n): word[n>>6] ^= 1 << (n&63)
    clear(n):  word[n>>6] &= ~(1 << (n&63))
    count:     sum(popcount(word))

O objetivo e validar o pipeline sem emitir lista explicita de primos:

1. bitsets por linha x filtram eventos de Atkin/CRT;
2. mascara de fronteira remove eventos fora de n<=N;
3. toggles sao aplicados em bitmap por palavras;
4. multiplos de quadrados sao limpos no mesmo bitmap;
5. pi(N) e obtido por popcount final + primos da base.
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

from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)
from validar_atkin_crt_popcount_bound_linha_v1 import (  # noqa: E402
    form_n,
    trim_form_rows_to_limit,
)


WORD_BITS = 64


@dataclass
class WordBitmapResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    words: int
    bounded_line_popcount: int
    toggle_xor_ops: int
    unique_words_touched_by_toggles: int
    odd_after_toggles_popcount: int
    square_clear_visits: int
    square_clear_word_ops: int
    cleared_square_bits: int
    final_bitmap_popcount: int
    base_prime_count: int
    list_emitted: bool
    seconds: float


class WordBitmap:
    def __init__(self, limit: int) -> None:
        self.limit = limit
        self.words = [0] * ((limit + WORD_BITS) // WORD_BITS)

    def toggle(self, n: int) -> None:
        self.words[n >> 6] ^= 1 << (n & 63)

    def clear(self, n: int) -> bool:
        idx = n >> 6
        bit = 1 << (n & 63)
        was_set = bool(self.words[idx] & bit)
        self.words[idx] &= ~bit
        return was_set

    def get(self, n: int) -> bool:
        return bool(self.words[n >> 6] & (1 << (n & 63)))

    def count(self) -> int:
        return sum(word.bit_count() for word in self.words)


def apply_toggles_word_bitmap(forms, limit: int) -> tuple[WordBitmap, int, int]:
    bitmap = WordBitmap(limit)
    toggle_ops = 0
    touched_words: set[int] = set()
    for form in forms:
        for x, y_mask in form.rows.items():
            for y in iter_bits(y_mask):
                n = form_n(form.form_id, x, y)
                if not (0 < n <= limit):
                    raise AssertionError(
                        f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}"
                    )
                bitmap.toggle(n)
                toggle_ops += 1
                touched_words.add(n >> 6)
    return bitmap, toggle_ops, len(touched_words)


def clear_square_multiples_word_bitmap(bitmap: WordBitmap, limit: int) -> tuple[int, int, int]:
    root = math.isqrt(limit)
    visits = 0
    word_ops = 0
    cleared = 0
    for n in range(5, root + 1):
        if bitmap.get(n):
            square = n * n
            for k in range(square, limit + 1, square):
                visits += 1
                word_ops += 1
                if bitmap.clear(k):
                    cleared += 1
    return visits, word_ops, cleared


def run_case(limit: int, max_prime: int) -> WordBitmapResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    bounded_popcount = 0
    for form in forms:
        _, bounded, _ = trim_form_rows_to_limit(form, limit)
        bounded_popcount += bounded

    bitmap, toggle_ops, touched_words = apply_toggles_word_bitmap(forms, limit)
    odd_after_toggles = bitmap.count()
    square_visits, square_word_ops, cleared = clear_square_multiples_word_bitmap(bitmap, limit)
    final_count = bitmap.count()
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_count
    seconds = time.perf_counter() - start

    return WordBitmapResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        words=len(bitmap.words),
        bounded_line_popcount=bounded_popcount,
        toggle_xor_ops=toggle_ops,
        unique_words_touched_by_toggles=touched_words,
        odd_after_toggles_popcount=odd_after_toggles,
        square_clear_visits=square_visits,
        square_clear_word_ops=square_word_ops,
        cleared_square_bits=cleared,
        final_bitmap_popcount=final_count,
        base_prime_count=base_prime_count,
        list_emitted=False,
        seconds=seconds,
    )


def print_result(r: WordBitmapResult) -> None:
    status = "PASSOU" if (
        r.pi_obtained == r.pi_expected
        and r.bounded_line_popcount == r.toggle_xor_ops
    ) else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: bitmap final em palavras conta primos sem emitir lista")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_bitmap_palavras_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"bitmap_words_64: {r.words}")
    print(f"bounded_line_popcount: {r.bounded_line_popcount}")
    print(f"toggle_xor_ops: {r.toggle_xor_ops}")
    print(f"unique_words_touched_by_toggles: {r.unique_words_touched_by_toggles}")
    print(f"odd_after_toggles_popcount: {r.odd_after_toggles_popcount}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"square_clear_word_ops: {r.square_clear_word_ops}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_bitmap_popcount: {r.final_bitmap_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"list_emitted: {str(r.list_emitted).lower()}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: bitmap final usa palavras; nenhuma lista de primos foi gerada")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[7, 11, 13])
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
            result = run_case(limit, max_prime)
            print_result(result)
            failed = failed or result.pi_obtained != result.pi_expected
            failed = failed or result.bounded_line_popcount != result.toggle_xor_ops
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
