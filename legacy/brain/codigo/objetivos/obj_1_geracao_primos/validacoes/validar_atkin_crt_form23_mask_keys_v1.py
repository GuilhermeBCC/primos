#!/usr/bin/env python3
"""
Validacao R1: chaves para prever masks das formas 2 e 3.

As formas 2/3 possuem ~120 masks distintos no escopo (forma, word), em 10^7.
Este teste procura uma chave pequena para selecionar o mask:

    word_idx mod P
    (word_idx mod P, block_idx mod B)
    (word_idx mod P, word_band)

A avaliacao usa predicao por maioria dentro de cada chave. Se a acuracia for
alta, a chave pode virar tabela. Se nao for, a baixa diversidade dos masks nao
se traduz em indice simples.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Callable


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitmap_segmentado_v1 import WORD_BITS  # noqa: E402
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI  # noqa: E402
from validar_atkin_crt_form_word_entropy_v1 import (  # noqa: E402
    build_form_word_masks,
    clear_square_multiples,
    materialize_word_masks,
)
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import primes_up_to  # noqa: E402


@dataclass
class KeyStats:
    form_id: int
    key_name: str
    key_count: int
    nonzero_samples: int
    majority_accuracy: float
    key_ratio_over_samples: float
    avg_unique_masks_per_key: float
    max_unique_masks_per_key: int
    deterministic_key_ratio: float
    table_cost_ratio_over_events: float


@dataclass
class Form23KeyResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    form2_nonzero: int
    form3_nonzero: int
    form2_unique_masks: int
    form3_unique_masks: int
    best_form2_key: str
    best_form2_accuracy: float
    best_form2_key_ratio: float
    compact_form2_key: str
    compact_form2_accuracy: float
    compact_form2_key_ratio: float
    best_form3_key: str
    best_form3_accuracy: float
    best_form3_key_ratio: float
    compact_form3_key: str
    compact_form3_accuracy: float
    compact_form3_key_ratio: float
    key_stats: list[KeyStats]
    seconds: float
    status: str


def evaluate_key(
    samples: dict[int, int],
    form_id: int,
    key_name: str,
    key_fn: Callable[[int], tuple[int, ...]],
    baseline_events: int,
) -> KeyStats:
    buckets: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for word_idx, mask in samples.items():
        if mask:
            buckets[key_fn(word_idx)][mask] += 1

    unique_counts = [len(counter) for counter in buckets.values()]
    majority_hits = sum(counter.most_common(1)[0][1] for counter in buckets.values())
    deterministic = sum(1 for count in unique_counts if count == 1)
    nonzero_samples = sum(sum(counter.values()) for counter in buckets.values())
    return KeyStats(
        form_id=form_id,
        key_name=key_name,
        key_count=len(buckets),
        nonzero_samples=nonzero_samples,
        majority_accuracy=majority_hits / max(1, nonzero_samples),
        key_ratio_over_samples=len(buckets) / max(1, nonzero_samples),
        avg_unique_masks_per_key=sum(unique_counts) / max(1, len(unique_counts)),
        max_unique_masks_per_key=max(unique_counts) if unique_counts else 0,
        deterministic_key_ratio=deterministic / max(1, len(buckets)),
        table_cost_ratio_over_events=len(buckets) / max(1, baseline_events),
    )


def candidate_keys(word_count: int, block_words: int, active_modulus: int, filter_modulus: int):
    periods = sorted(
        {
            15,
            21,
            35,
            64,
            105,
            210,
            420,
            max(1, active_modulus // math.gcd(active_modulus, WORD_BITS)),
            max(1, filter_modulus_for(13) // math.gcd(filter_modulus_for(13), WORD_BITS)),
        }
    )
    periods = [p for p in periods if p <= word_count]
    for period in periods:
        yield f"wmod{period}", lambda w, p=period: (w % p,)
    for period in periods:
        for block_mod in (2, 4, 8, 16):
            if block_mod * period > word_count * 2:
                continue
            yield (
                f"wmod{period}_bmod{block_mod}",
                lambda w, p=period, b=block_mod: (w % p, (w // block_words) % b),
            )
    for period in periods:
        for band_count in (4, 8, 16, 32):
            if band_count > word_count:
                continue
            band_size = max(1, (word_count + band_count - 1) // band_count)
            yield (
                f"wmod{period}_band{band_count}",
                lambda w, p=period, bs=band_size: (w % p, w // bs),
            )
    sqrt_periods = [p for p in (4, 8, 16, 32, 60, 84, 105, 210, 420) if p <= word_count]
    compact_word_periods = [p for p in periods if p <= 15015]
    for period in compact_word_periods:
        for sqrt_period in sqrt_periods:
            yield (
                f"wmod{period}_sqrt3hi{sqrt_period}",
                lambda w, p=period, sp=sqrt_period: (
                    w % p,
                    math.isqrt((w * WORD_BITS + WORD_BITS - 1) // 3) % sp,
                ),
            )
            yield (
                f"wmod{period}_sqrt3lo{sqrt_period}",
                lambda w, p=period, sp=sqrt_period: (
                    w % p,
                    math.isqrt((w * WORD_BITS) // 3) % sp,
                ),
            )
            yield (
                f"wmod{period}_sqrt3q{sqrt_period}",
                lambda w, p=period, sp=sqrt_period: (
                    w % p,
                    (math.isqrt((w * WORD_BITS + WORD_BITS - 1) // 3) // max(1, active_modulus)) % sp,
                ),
            )


def count_pi_from_word_masks(
    limit: int,
    max_prime: int,
    block_words: int,
    global_word_masks: dict[int, int],
) -> int:
    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    total = 0
    for block_idx in range(blocks):
        low = block_idx * block_bits
        high = min(limit, low + block_bits - 1)
        first_word = low // WORD_BITS
        last_word = high // WORD_BITS
        local_words = {
            word_idx - first_word: global_word_masks[word_idx]
            for word_idx in range(first_word, last_word + 1)
            if global_word_masks.get(word_idx, 0)
        }
        bits = materialize_word_masks(local_words)
        bits, _visits, _cleared = clear_square_multiples(bits, low, high, max_prime)
        total += bits.bit_count()
    total += sum(1 for p in primes_up_to(max_prime) if p <= limit)
    return total


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> Form23KeyResult:
    start_time = time.perf_counter()
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    form_word_masks, global_word_masks = build_form_word_masks(limit, max_prime, block_words, chunk_words)
    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    word_count = (limit // WORD_BITS) + 1
    by_form = {
        form_id: {
            word_idx: mask
            for (fid, word_idx), mask in form_word_masks.items()
            if fid == form_id and mask
        }
        for form_id in (2, 3)
    }
    key_stats: list[KeyStats] = []
    for form_id in (2, 3):
        for key_name, key_fn in candidate_keys(word_count, block_words, active_modulus, filter_modulus):
            key_stats.append(evaluate_key(by_form[form_id], form_id, key_name, key_fn, baseline_events))

    best2 = max((s for s in key_stats if s.form_id == 2), key=lambda s: s.majority_accuracy)
    best3 = max((s for s in key_stats if s.form_id == 3), key=lambda s: s.majority_accuracy)
    compact_candidates2 = [
        s for s in key_stats if s.form_id == 2 and s.key_ratio_over_samples <= 0.25
    ]
    compact_candidates3 = [
        s for s in key_stats if s.form_id == 3 and s.key_ratio_over_samples <= 0.25
    ]
    compact2 = max(compact_candidates2 or [best2], key=lambda s: s.majority_accuracy)
    compact3 = max(compact_candidates3 or [best3], key=lambda s: s.majority_accuracy)
    if pi_obtained != GROUND_TRUTH_PI[limit]:
        status = "FALHOU"
    elif (
        compact2.majority_accuracy >= 0.99
        and compact3.majority_accuracy >= 0.99
        and compact2.key_ratio_over_samples <= 0.25
        and compact3.key_ratio_over_samples <= 0.25
    ):
        status = "PASSOU"
    else:
        status = "INCONCLUSIVO"
    top2 = sorted(
        [s for s in key_stats if s.form_id == 2],
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:10]
    top3 = sorted(
        [s for s in key_stats if s.form_id == 3],
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:10]
    compact_top2 = sorted(
        compact_candidates2,
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:5]
    compact_top3 = sorted(
        compact_candidates3,
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:5]
    selected_stats = []
    seen = set()
    for stat in top2 + top3 + compact_top2 + compact_top3:
        key = (stat.form_id, stat.key_name)
        if key not in seen:
            selected_stats.append(stat)
            seen.add(key)
    return Form23KeyResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        form2_nonzero=len(by_form[2]),
        form3_nonzero=len(by_form[3]),
        form2_unique_masks=len(set(by_form[2].values())),
        form3_unique_masks=len(set(by_form[3].values())),
        best_form2_key=best2.key_name,
        best_form2_accuracy=best2.majority_accuracy,
        best_form2_key_ratio=best2.key_ratio_over_samples,
        compact_form2_key=compact2.key_name,
        compact_form2_accuracy=compact2.majority_accuracy,
        compact_form2_key_ratio=compact2.key_ratio_over_samples,
        best_form3_key=best3.key_name,
        best_form3_accuracy=best3.majority_accuracy,
        best_form3_key_ratio=best3.key_ratio_over_samples,
        compact_form3_key=compact3.key_name,
        compact_form3_accuracy=compact3.majority_accuracy,
        compact_form3_key_ratio=compact3.key_ratio_over_samples,
        key_stats=selected_stats,
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(r: Form23KeyResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: forms 2/3 podem selecionar ~120 masks por chave simples de word/classe")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_mask_keys_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: pi({r.limit})={r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"form2_nonzero: {r.form2_nonzero}")
    print(f"form3_nonzero: {r.form3_nonzero}")
    print(f"form2_unique_masks: {r.form2_unique_masks}")
    print(f"form3_unique_masks: {r.form3_unique_masks}")
    print(f"best_form2_key: {r.best_form2_key}")
    print(f"best_form2_accuracy: {r.best_form2_accuracy:.6f}")
    print(f"best_form2_key_ratio_over_samples: {r.best_form2_key_ratio:.6f}")
    print(f"compact_form2_key: {r.compact_form2_key}")
    print(f"compact_form2_accuracy: {r.compact_form2_accuracy:.6f}")
    print(f"compact_form2_key_ratio_over_samples: {r.compact_form2_key_ratio:.6f}")
    print(f"best_form3_key: {r.best_form3_key}")
    print(f"best_form3_accuracy: {r.best_form3_accuracy:.6f}")
    print(f"best_form3_key_ratio_over_samples: {r.best_form3_key_ratio:.6f}")
    print(f"compact_form3_key: {r.compact_form3_key}")
    print(f"compact_form3_accuracy: {r.compact_form3_accuracy:.6f}")
    print(f"compact_form3_key_ratio_over_samples: {r.compact_form3_key_ratio:.6f}")
    for stat in r.key_stats:
        print(
            "key_stat: "
            f"form={stat.form_id}, key={stat.key_name}, key_count={stat.key_count}, "
            f"samples={stat.nonzero_samples}, majority_accuracy={stat.majority_accuracy:.6f}, "
            f"key_ratio_over_samples={stat.key_ratio_over_samples:.6f}, "
            f"avg_unique={stat.avg_unique_masks_per_key:.6f}, max_unique={stat.max_unique_masks_per_key}, "
            f"deterministic_key_ratio={stat.deterministic_key_ratio:.6f}, "
            f"table_cost_ratio_over_events={stat.table_cost_ratio_over_events:.6f}"
        )
    print(f"tempo_s: {r.seconds:.3f}")
    print(
        "observacoes: testa chaves simples; PASSOU exige pi correto, acuracia >= 0.99 "
        "e key_ratio_over_samples <= 0.25 nas formas 2 e 3"
    )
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
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for block_words in args.block_words:
                for chunk_words in args.chunk_words:
                    print_result(run_case(limit, max_prime, block_words, chunk_words))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
