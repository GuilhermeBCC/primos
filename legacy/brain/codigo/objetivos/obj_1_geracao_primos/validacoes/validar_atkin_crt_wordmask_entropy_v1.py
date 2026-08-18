#!/usr/bin/env python3
"""
Validacao R1: entropia e periodicidade dos word masks Atkin/CRT.

Depois de varias rotas cairem de volta nos eventos Atkin, este teste mede se a
camada final compacta de word masks tem estrutura repetivel:

    word_idx -> lane_mask de 64 bits antes do square_clear

Se os masks forem poucos ou previsiveis por word_idx mod P, pode existir uma
rota por tabela/transformada. Se a diversidade for alta e quase todos os
residuos tiverem muitos masks diferentes, a compactacao final nao e facilmente
promovida para gerador assintotico.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, generate_form_bit_rows, primes_up_to  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_wordidx_v1 import schedule_wordidx_agenda  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import (  # noqa: E402
    clear_square_multiples,
    filter_modulus_for,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class PeriodicityStats:
    period: int
    residue_classes: int
    deterministic_residues: int
    avg_unique_masks_per_residue: float
    max_unique_masks_per_residue: int
    majority_prediction_accuracy: float


@dataclass
class WordMaskEntropyResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    word_count: int
    nonzero_word_count: int
    unique_masks_including_zero: int
    unique_nonzero_masks: int
    mask_entropy_bits: float
    nonzero_mask_entropy_bits: float
    top_mask_frequency: int
    top_mask_share: float
    baseline_toggle_events: int
    scheduled_chunk_terms: int
    destination_word_xor_ops: int
    odd_targets_before_square_clear: int
    square_clear_visits: int
    cleared_square_bits: int
    final_popcount_sum: int
    base_prime_count: int
    nonzero_word_ratio_over_events: float
    unique_nonzero_ratio_over_words: float
    unique_nonzero_ratio_over_nonzero_words: float
    periodicity: list[PeriodicityStats]
    seconds: float
    status: str


def entropy_from_counter(counter: Counter[int]) -> float:
    total = sum(counter.values())
    if total == 0:
        return 0.0
    entropy = 0.0
    for count in counter.values():
        p = count / total
        entropy -= p * math.log2(p)
    return entropy


def flatten_global_word_masks(block_word_masks: dict[int, dict[int, int]], block_words: int) -> dict[int, int]:
    result: dict[int, int] = {}
    for block_idx, words in block_word_masks.items():
        base = block_idx * block_words
        for local_word_idx, mask in words.items():
            if mask:
                result[base + local_word_idx] = mask
    return result


def periodicity_stats(masks: list[int], period: int) -> PeriodicityStats:
    by_residue: dict[int, Counter[int]] = defaultdict(Counter)
    for word_idx, mask in enumerate(masks):
        by_residue[word_idx % period][mask] += 1

    unique_counts = [len(counter) for counter in by_residue.values()]
    majority_hits = sum(counter.most_common(1)[0][1] for counter in by_residue.values())
    return PeriodicityStats(
        period=period,
        residue_classes=len(by_residue),
        deterministic_residues=sum(1 for count in unique_counts if count == 1),
        avg_unique_masks_per_residue=sum(unique_counts) / max(1, len(unique_counts)),
        max_unique_masks_per_residue=max(unique_counts) if unique_counts else 0,
        majority_prediction_accuracy=majority_hits / max(1, len(masks)),
    )


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> WordMaskEntropyResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    block_word_masks, stats = schedule_wordidx_agenda(groups, limit, block_words, chunk_bits)
    global_word_masks = flatten_global_word_masks(block_word_masks, block_words)
    word_count = (limit // WORD_BITS) + 1
    masks = [global_word_masks.get(word_idx, 0) for word_idx in range(word_count)]

    counter = Counter(masks)
    nonzero_counter = Counter(mask for mask in masks if mask)
    top_mask_frequency = counter.most_common(1)[0][1] if counter else 0

    block_bits = block_words * WORD_BITS
    square_visits = 0
    cleared_bits = 0
    final_popcount = 0
    odd_before_clear = 0
    blocks = (limit + block_bits) // block_bits
    for block_idx in range(blocks):
        low = block_idx * block_bits
        if low > limit:
            break
        high = min(limit, low + block_bits - 1)
        first_word = low // WORD_BITS
        local_words = {
            word_idx - first_word: global_word_masks[word_idx]
            for word_idx in range(first_word, min(high // WORD_BITS, word_count - 1) + 1)
            if global_word_masks.get(word_idx, 0)
        }
        bits = 0
        for local_word_idx, mask in local_words.items():
            bits |= mask << (local_word_idx * WORD_BITS)
        odd_before_clear += bits.bit_count()
        bits, visits, cleared = clear_square_multiples(bits, low, high, max_prime)
        square_visits += visits
        cleared_bits += cleared
        final_popcount += bits.bit_count()

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"

    word_periods = sorted(
        {
            max(1, active_modulus // math.gcd(active_modulus, WORD_BITS)),
            max(1, filter_modulus_for(min(max_prime, 13)) // math.gcd(filter_modulus_for(min(max_prime, 13)), WORD_BITS)),
            64,
            105,
            420,
        }
    )

    return WordMaskEntropyResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        word_count=word_count,
        nonzero_word_count=sum(1 for mask in masks if mask),
        unique_masks_including_zero=len(counter),
        unique_nonzero_masks=len(nonzero_counter),
        mask_entropy_bits=entropy_from_counter(counter),
        nonzero_mask_entropy_bits=entropy_from_counter(nonzero_counter),
        top_mask_frequency=top_mask_frequency,
        top_mask_share=top_mask_frequency / max(1, word_count),
        baseline_toggle_events=baseline_events,
        scheduled_chunk_terms=stats["scheduled_chunk_terms"],
        destination_word_xor_ops=stats["destination_word_xor_ops"],
        odd_targets_before_square_clear=odd_before_clear,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared_bits,
        final_popcount_sum=final_popcount,
        base_prime_count=base_prime_count,
        nonzero_word_ratio_over_events=sum(1 for mask in masks if mask) / max(1, baseline_events),
        unique_nonzero_ratio_over_words=len(nonzero_counter) / max(1, word_count),
        unique_nonzero_ratio_over_nonzero_words=len(nonzero_counter) / max(1, sum(1 for mask in masks if mask)),
        periodicity=[periodicity_stats(masks, period) for period in word_periods if period <= word_count],
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(r: WordMaskEntropyResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: word masks finais podem ter baixa entropia ou periodicidade CRT exploravel")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_wordmask_entropy_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"word_count: {r.word_count}")
    print(f"nonzero_word_count: {r.nonzero_word_count}")
    print(f"unique_masks_including_zero: {r.unique_masks_including_zero}")
    print(f"unique_nonzero_masks: {r.unique_nonzero_masks}")
    print(f"mask_entropy_bits: {r.mask_entropy_bits:.6f}")
    print(f"nonzero_mask_entropy_bits: {r.nonzero_mask_entropy_bits:.6f}")
    print(f"top_mask_frequency: {r.top_mask_frequency}")
    print(f"top_mask_share: {r.top_mask_share:.6f}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"scheduled_chunk_terms: {r.scheduled_chunk_terms}")
    print(f"destination_word_xor_ops: {r.destination_word_xor_ops}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"final_popcount_sum: {r.final_popcount_sum}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"nonzero_word_ratio_over_events: {r.nonzero_word_ratio_over_events:.6f}")
    print(f"unique_nonzero_ratio_over_words: {r.unique_nonzero_ratio_over_words:.6f}")
    print(f"unique_nonzero_ratio_over_nonzero_words: {r.unique_nonzero_ratio_over_nonzero_words:.6f}")
    for p in r.periodicity:
        print(
            "periodicity: "
            f"period={p.period}, residues={p.residue_classes}, deterministic={p.deterministic_residues}, "
            f"avg_unique={p.avg_unique_masks_per_residue:.6f}, max_unique={p.max_unique_masks_per_residue}, "
            f"majority_accuracy={p.majority_prediction_accuracy:.6f}"
        )
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: mede compressao da camada final; nao mede custo de gerar a agenda")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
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
