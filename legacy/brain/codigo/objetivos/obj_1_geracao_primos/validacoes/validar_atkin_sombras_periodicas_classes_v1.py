#!/usr/bin/env python3
"""
Validacao R1: sombras periodicas por classe para agrupamentos Atkin.

Hipotese: antes de materializar pares d*m, uma familia de divisores pode ser
representada por uma "sombra" de words/lanes atingiveis usando apenas:

    q = floor(N/d)
    assinatura de caracteres
    residuos CRT dos divisores
    residuos CRT dos cofatores

Este teste compara a sombra contra o suporte real de palavras dos produtos.
Se a sombra tiver poucos falsos positivos, ela pode guiar uma geracao por
familia; se explodir, a rota de bacias/sombras precisa de refinamento.
"""

from __future__ import annotations

import argparse
import bisect
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402
from validar_atkin_paridade_sieve_residual_v1 import (  # noqa: E402
    chi4_value,
    chi12a_value,
    chi12b_value,
    filter_modulus_for,
    reduced_residues,
    reduced_values_from_residues,
)


WORD_BITS = 64


@dataclass
class PeriodicShadowResult:
    limit: int
    max_prime: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    group_count: int
    direct_pair_visits: int
    actual_word_payloads: int
    interval_shadow_payloads: int
    residue_shadow_payloads: int
    uncovered_actual_words: int
    interval_false_positive_words: int
    residue_false_positive_words: int
    interval_fp_ratio_over_actual: float
    residue_fp_ratio_over_actual: float
    residue_shadow_ratio_over_baseline: float
    residue_shadow_ratio_over_actual: float
    status: str
    seconds: float


def build_groups(values: list[int], limit: int) -> dict[tuple[int, int, int, int], list[int]]:
    groups: dict[tuple[int, int, int, int], list[int]] = {}
    for d in values:
        q = limit // d
        if q < 1:
            break
        key = (q, chi4_value(d), chi12a_value(d), chi12b_value(d))
        groups.setdefault(key, []).append(d)
    return groups


def word_has_product_residue(word_idx: int, limit: int, modulus: int, residues: set[int]) -> bool:
    start = word_idx * WORD_BITS
    end = min(limit, start + WORD_BITS - 1)
    for n in range(start, end + 1):
        if n % modulus in residues:
            return True
    return False


def run_case(limit: int, max_prime: int, block_words: int) -> PeriodicShadowResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(modulus, limit)
    values = reduced_values_from_residues(residues, modulus, limit)
    groups = build_groups(values, limit)

    direct_pair_visits = 0
    actual_word_payloads = 0
    interval_shadow_payloads = 0
    residue_shadow_payloads = 0
    uncovered_actual_words = 0
    interval_false_positive_words = 0
    residue_false_positive_words = 0

    m_residue_cache: dict[int, set[int]] = {}

    for (q, _c4, _c12a, _c12b), divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        m_values = values[:m_count]
        actual_words: set[int] = set()
        for d in divisors:
            for m in m_values:
                actual_words.add((d * m) >> 6)
                direct_pair_visits += 1
        actual_word_payloads += len(actual_words)

        min_product = divisors[0] * m_values[0]
        max_product = divisors[-1] * m_values[-1]
        first_word = min_product >> 6
        last_word = max_product >> 6
        interval_words = set(range(first_word, last_word + 1))
        interval_shadow_payloads += len(interval_words)

        if q not in m_residue_cache:
            m_residue_cache[q] = {m % modulus for m in m_values}
        m_residues = m_residue_cache[q]
        d_residues = {d % modulus for d in divisors}
        product_residues = {(dr * mr) % modulus for dr in d_residues for mr in m_residues}
        residue_words = {
            word_idx
            for word_idx in interval_words
            if word_has_product_residue(word_idx, limit, modulus, product_residues)
        }
        residue_shadow_payloads += len(residue_words)

        uncovered_actual_words += len(actual_words - residue_words)
        interval_false_positive_words += len(interval_words - actual_words)
        residue_false_positive_words += len(residue_words - actual_words)

    status = "PASSOU" if uncovered_actual_words == 0 else "FALHOU"
    seconds = time.perf_counter() - start
    actual_den = max(1, actual_word_payloads)

    return PeriodicShadowResult(
        limit=limit,
        max_prime=max_prime,
        filter_modulus=modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        group_count=len(groups),
        direct_pair_visits=direct_pair_visits,
        actual_word_payloads=actual_word_payloads,
        interval_shadow_payloads=interval_shadow_payloads,
        residue_shadow_payloads=residue_shadow_payloads,
        uncovered_actual_words=uncovered_actual_words,
        interval_false_positive_words=interval_false_positive_words,
        residue_false_positive_words=residue_false_positive_words,
        interval_fp_ratio_over_actual=interval_false_positive_words / actual_den,
        residue_fp_ratio_over_actual=residue_false_positive_words / actual_den,
        residue_shadow_ratio_over_baseline=residue_shadow_payloads / max(1, baseline_events),
        residue_shadow_ratio_over_actual=residue_shadow_payloads / actual_den,
        status=status,
        seconds=seconds,
    )


def print_result(r: PeriodicShadowResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: sombras periodicas por classe aproximam o suporte real de words")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, filter_W={r.filter_modulus}")
    print("resultado_esperado: uncovered_actual_words=0")
    print(f"resultado_obtido: uncovered_actual_words={r.uncovered_actual_words}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"group_count: {r.group_count}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"actual_word_payloads: {r.actual_word_payloads}")
    print(f"interval_shadow_payloads: {r.interval_shadow_payloads}")
    print(f"residue_shadow_payloads: {r.residue_shadow_payloads}")
    print(f"interval_false_positive_words: {r.interval_false_positive_words}")
    print(f"residue_false_positive_words: {r.residue_false_positive_words}")
    print(f"interval_fp_ratio_over_actual: {r.interval_fp_ratio_over_actual:.6f}")
    print(f"residue_fp_ratio_over_actual: {r.residue_fp_ratio_over_actual:.6f}")
    print(f"residue_shadow_ratio_over_baseline: {r.residue_shadow_ratio_over_baseline:.6f}")
    print(f"residue_shadow_ratio_over_actual: {r.residue_shadow_ratio_over_actual:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: sombra cobre suporte real, mas falsos positivos medem utilidade como gerador")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, default=4096)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime, args.block_words)
            print_result(result)
            failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
