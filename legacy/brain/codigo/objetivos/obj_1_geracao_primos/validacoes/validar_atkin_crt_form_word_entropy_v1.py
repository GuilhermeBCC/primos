#!/usr/bin/env python3
"""
Validacao R1: entropia dos masks por (forma, word).

O teste de escopos mostrou que o primeiro cancelamento real acontece dentro de
(forma, word). Este script mede se os masks nesse escopo tem diversidade ou
periodicidade exploravel, e reporta o limite ideal de um oraculo que gerasse
um mask por (forma, word) nao nulo.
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
from validar_atkin_crt_lane_mask_agenda_classes_x_v1 import materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import chunk_low_high_local  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import clear_square_multiples, filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events  # noqa: E402


@dataclass
class FormPeriodStats:
    form_id: int
    period: int
    residue_classes: int
    avg_unique_masks_per_residue: float
    majority_accuracy: float


@dataclass
class FormWordEntropyResult:
    limit: int
    max_prime: int
    block_words: int
    chunk_words: int
    pi_expected: int
    pi_obtained: int
    filter_modulus: int
    active_modulus: int
    baseline_toggle_events: int
    form_word_slots: int
    form_word_nonzero_count: int
    unique_form_word_masks: int
    form_word_popcount_sum: int
    global_word_nonzero_count: int
    global_word_popcount_sum: int
    ideal_form_word_query_ratio_over_events: float
    unique_form_word_ratio_over_nonzero: float
    form_word_popcount_ratio_over_events: float
    global_word_popcount_ratio_over_events: float
    form1_nonzero: int
    form2_nonzero: int
    form3_nonzero: int
    form1_unique_masks: int
    form2_unique_masks: int
    form3_unique_masks: int
    periodicity: list[FormPeriodStats]
    seconds: float
    status: str


def entropy_counter_masks(form_word_masks: dict[tuple[int, int], int]) -> Counter[int]:
    return Counter(mask for mask in form_word_masks.values() if mask)


def periodicity_stats(form_masks: dict[int, int], form_id: int, period: int, word_count: int) -> FormPeriodStats:
    by_residue: dict[int, Counter[int]] = defaultdict(Counter)
    for word_idx in range(word_count):
        by_residue[word_idx % period][form_masks.get(word_idx, 0)] += 1
    unique_counts = [len(counter) for counter in by_residue.values()]
    majority_hits = sum(counter.most_common(1)[0][1] for counter in by_residue.values())
    return FormPeriodStats(
        form_id=form_id,
        period=period,
        residue_classes=len(by_residue),
        avg_unique_masks_per_residue=sum(unique_counts) / max(1, len(unique_counts)),
        majority_accuracy=majority_hits / max(1, word_count),
    )


def build_form_word_masks(limit: int, max_prime: int, block_words: int, chunk_words: int):
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)
    form_word_masks: dict[tuple[int, int], int] = {}
    global_word_masks: dict[int, int] = {}

    for group in groups:
        for run in group.runs:
            run_lo = run.k_start
            run_hi = run.k_start + run.length - 1
            for chunk_start, chunk_mask in group.chunks:
                s_low, s_high = chunk_low_high_local(chunk_start, chunk_mask)
                bounds = output_word_bounds(group, run_lo, run_hi, s_low, s_high, limit)
                if bounds is None:
                    continue
                first_word, last_word = bounds
                for word_idx in range(first_word, last_word + 1):
                    lane_mask, _y_queries, _candidates, _sqrt_count, _hits = direct_congruence_lane_mask(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if not lane_mask:
                        continue
                    form_key = (group.form_id, word_idx)
                    form_word_masks[form_key] = form_word_masks.get(form_key, 0) ^ lane_mask
                    global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask

    return form_word_masks, global_word_masks


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> FormWordEntropyResult:
    start_time = time.perf_counter()
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    form_word_masks, global_word_masks = build_form_word_masks(limit, max_prime, block_words, chunk_words)
    word_count = (limit // WORD_BITS) + 1

    form_word_nonzero = {key: mask for key, mask in form_word_masks.items() if mask}
    form_counters = {
        form_id: Counter(mask for (fid, _word_idx), mask in form_word_nonzero.items() if fid == form_id)
        for form_id in (1, 2, 3)
    }
    global_nonzero = {word_idx: mask for word_idx, mask in global_word_masks.items() if mask}

    block_bits = block_words * WORD_BITS
    blocks = (limit + block_bits) // block_bits
    final_popcount = 0
    for block_idx in range(blocks):
        low = block_idx * block_bits
        if low > limit:
            break
        high = min(limit, low + block_bits - 1)
        first_word = low // WORD_BITS
        last_word = high // WORD_BITS
        local_words = {
            word_idx - first_word: global_nonzero[word_idx]
            for word_idx in range(first_word, last_word + 1)
            if word_idx in global_nonzero
        }
        bits = materialize_word_masks(local_words)
        bits, _visits, _cleared = clear_square_multiples(bits, low, high, max_prime)
        final_popcount += bits.bit_count()

    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    periods = sorted(
        {
            64,
            105,
            420,
            max(1, active_modulus // math.gcd(active_modulus, WORD_BITS)),
        }
    )
    by_form_word = {
        form_id: {
            word_idx: mask
            for (fid, word_idx), mask in form_word_nonzero.items()
            if fid == form_id
        }
        for form_id in (1, 2, 3)
    }

    return FormWordEntropyResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        chunk_words=chunk_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        baseline_toggle_events=baseline_events,
        form_word_slots=3 * word_count,
        form_word_nonzero_count=len(form_word_nonzero),
        unique_form_word_masks=len(entropy_counter_masks(form_word_nonzero)),
        form_word_popcount_sum=sum(mask.bit_count() for mask in form_word_nonzero.values()),
        global_word_nonzero_count=len(global_nonzero),
        global_word_popcount_sum=sum(mask.bit_count() for mask in global_nonzero.values()),
        ideal_form_word_query_ratio_over_events=len(form_word_nonzero) / max(1, baseline_events),
        unique_form_word_ratio_over_nonzero=len(entropy_counter_masks(form_word_nonzero)) / max(1, len(form_word_nonzero)),
        form_word_popcount_ratio_over_events=sum(mask.bit_count() for mask in form_word_nonzero.values()) / max(1, baseline_events),
        global_word_popcount_ratio_over_events=sum(mask.bit_count() for mask in global_nonzero.values()) / max(1, baseline_events),
        form1_nonzero=sum(form_counters[1].values()),
        form2_nonzero=sum(form_counters[2].values()),
        form3_nonzero=sum(form_counters[3].values()),
        form1_unique_masks=len(form_counters[1]),
        form2_unique_masks=len(form_counters[2]),
        form3_unique_masks=len(form_counters[3]),
        periodicity=[
            periodicity_stats(by_form_word[form_id], form_id, period, word_count)
            for form_id in (1, 2, 3)
            for period in periods
            if period <= word_count
        ],
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(r: FormWordEntropyResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: masks por (forma, word) podem ser alvo de transformada com baixa diversidade")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form_word_entropy_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"form_word_slots: {r.form_word_slots}")
    print(f"form_word_nonzero_count: {r.form_word_nonzero_count}")
    print(f"unique_form_word_masks: {r.unique_form_word_masks}")
    print(f"form_word_popcount_sum: {r.form_word_popcount_sum}")
    print(f"global_word_nonzero_count: {r.global_word_nonzero_count}")
    print(f"global_word_popcount_sum: {r.global_word_popcount_sum}")
    print(f"ideal_form_word_query_ratio_over_events: {r.ideal_form_word_query_ratio_over_events:.6f}")
    print(f"unique_form_word_ratio_over_nonzero: {r.unique_form_word_ratio_over_nonzero:.6f}")
    print(f"form_word_popcount_ratio_over_events: {r.form_word_popcount_ratio_over_events:.6f}")
    print(f"global_word_popcount_ratio_over_events: {r.global_word_popcount_ratio_over_events:.6f}")
    print(f"form1_nonzero: {r.form1_nonzero}")
    print(f"form2_nonzero: {r.form2_nonzero}")
    print(f"form3_nonzero: {r.form3_nonzero}")
    print(f"form1_unique_masks: {r.form1_unique_masks}")
    print(f"form2_unique_masks: {r.form2_unique_masks}")
    print(f"form3_unique_masks: {r.form3_unique_masks}")
    for p in r.periodicity:
        print(
            "periodicity: "
            f"form={p.form_id}, period={p.period}, residues={p.residue_classes}, "
            f"avg_unique={p.avg_unique_masks_per_residue:.6f}, "
            f"majority_accuracy={p.majority_accuracy:.6f}"
        )
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: mede limite ideal e repeticao no escopo onde o XOR cancela")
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
