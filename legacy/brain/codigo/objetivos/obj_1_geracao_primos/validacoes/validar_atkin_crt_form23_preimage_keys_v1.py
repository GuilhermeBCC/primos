#!/usr/bin/env python3
"""
Validacao R1: trocar coordenada de destino por coordenada de pre-imagem.

O teste anterior tentou prever os masks das formas 2/3 usando apenas
coordenadas do destino (word_idx, bloco, banda, fase sqrt). Isso falhou como
compressao compacta.

Aqui testamos uma coordenada mais estrutural: a paridade das pre-imagens
reduzidas, como (x^2 mod R, y^2 mod R). Para as formas 2/3, a lane final
mod 64 e determinada por:

    forma 2: lane == 3*x^2 + y^2 (mod 64)
    forma 3: lane == 3*x^2 - y^2 (mod 64)

Portanto, se a assinatura por pre-imagem for compacta, ela pode virar o alvo
de uma transformada CRT antes de materializar eventos individuais.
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
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, generate_form_bit_rows  # noqa: E402
from validar_atkin_crt_form_word_entropy_v1 import clear_square_multiples, materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import bit_offsets, chunk_low_high_local, x_in_run  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events, primes_up_to  # noqa: E402


@dataclass
class PreimageAccum:
    mask: int = 0
    hit_count: int = 0
    xpar16: int = 0
    xpar32: int = 0
    xpar64: int = 0
    ypar16: int = 0
    ypar32: int = 0
    ypar64: int = 0
    qpair16: int = 0
    qpair32: int = 0
    qpair64: int = 0
    xypar16: int = 0
    xypar32: int = 0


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


@dataclass
class PreimageKeyResult:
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
    preimage_hit_count: int
    qpair64_fold_mismatches: int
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


def toggle_pair(signature: int, left: int, right: int, modulus: int) -> int:
    return signature ^ (1 << ((left % modulus) * modulus + (right % modulus)))


def add_preimage(accum: PreimageAccum, x: int, y2: int) -> None:
    accum.hit_count += 1
    accum.xpar16 ^= 1 << (x % 16)
    accum.xpar32 ^= 1 << (x % 32)
    accum.xpar64 ^= 1 << (x % 64)
    accum.ypar16 ^= 1 << (y2 % 16)
    accum.ypar32 ^= 1 << (y2 % 32)
    accum.ypar64 ^= 1 << (y2 % 64)

    x2_16 = (x * x) % 16
    x2_32 = (x * x) % 32
    x2_64 = (x * x) % 64
    accum.qpair16 = toggle_pair(accum.qpair16, x2_16, y2, 16)
    accum.qpair32 = toggle_pair(accum.qpair32, x2_32, y2, 32)
    accum.qpair64 = toggle_pair(accum.qpair64, x2_64, y2, 64)
    accum.xypar16 = toggle_pair(accum.xypar16, x, y2, 16)
    accum.xypar32 = toggle_pair(accum.xypar32, x, y2, 32)


def fold_qpair_to_mask(form_id: int, qpair_signature: int, modulus: int) -> int:
    mask = 0
    value = qpair_signature
    while value:
        bit = (value & -value).bit_length() - 1
        x2_mod = bit // modulus
        y2_mod = bit % modulus
        if form_id == 2:
            lane = (3 * x2_mod + y2_mod) % WORD_BITS
        elif form_id == 3:
            lane = (3 * x2_mod - y2_mod) % WORD_BITS
        else:
            raise ValueError(f"forma invalida: {form_id}")
        mask ^= 1 << lane
        value &= value - 1
    return mask


def direct_form23_preimage_signature(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    word_idx: int,
    limit: int,
) -> PreimageAccum:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    lane_count = word_end - word_start + 1
    modulus = group.coeff * group.period
    cx0_square = group.coeff * group.x0 * group.x0
    word_mod = word_start % modulus
    accum = PreimageAccum()

    for y_offset in bit_offsets(chunk_mask):
        y2 = chunk_start + y_offset
        if group.form_id == 2:
            residue = (y2 + cx0_square) % modulus
        elif group.form_id == 3:
            residue = (cx0_square - y2) % modulus
        else:
            raise ValueError(f"forma invalida: {group.form_id}")

        lane = (residue - word_mod) % modulus
        while lane < lane_count:
            n = word_start + lane
            remainder = n - y2 if group.form_id == 2 else n + y2
            if remainder >= 0 and remainder % group.coeff == 0:
                x2 = remainder // group.coeff
                x = math.isqrt(x2)
                if x * x == x2 and x_in_run(x, group.x0, group.period, run_lo, run_hi):
                    accum.mask ^= 1 << lane
                    add_preimage(accum, x, y2)
            lane += modulus

    return accum


def evaluate_key(
    samples: dict[int, PreimageAccum],
    form_id: int,
    key_name: str,
    key_fn: Callable[[PreimageAccum], tuple[int, ...]],
) -> KeyStats:
    buckets: dict[tuple[int, ...], Counter[int]] = defaultdict(Counter)
    for accum in samples.values():
        if accum.mask:
            buckets[key_fn(accum)][accum.mask] += 1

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
    )


def candidate_keys():
    return [
        ("hits_mod8", lambda a: (a.hit_count % 8,)),
        ("xpar16", lambda a: (a.xpar16,)),
        ("xpar32", lambda a: (a.xpar32,)),
        ("xpar64", lambda a: (a.xpar64,)),
        ("ypar16", lambda a: (a.ypar16,)),
        ("ypar32", lambda a: (a.ypar32,)),
        ("ypar64", lambda a: (a.ypar64,)),
        ("xpar16_ypar16", lambda a: (a.xpar16, a.ypar16)),
        ("xpar32_ypar32", lambda a: (a.xpar32, a.ypar32)),
        ("qpair16", lambda a: (a.qpair16,)),
        ("qpair32", lambda a: (a.qpair32,)),
        ("qpair64", lambda a: (a.qpair64,)),
        ("qpair16_hits_mod8", lambda a: (a.qpair16, a.hit_count % 8)),
        ("xypar16", lambda a: (a.xypar16,)),
        ("xypar32", lambda a: (a.xypar32,)),
    ]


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
    return total + sum(1 for p in primes_up_to(max_prime) if p <= limit)


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> PreimageKeyResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    by_form: dict[int, dict[int, PreimageAccum]] = {2: {}, 3: {}}
    global_word_masks: dict[int, int] = {}
    preimage_hit_count = 0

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
                    if group.form_id == 1:
                        lane_mask, _y_queries, _candidates, _sqrt_count, _hits = direct_congruence_lane_mask(
                            group,
                            run_lo,
                            run_hi,
                            chunk_start,
                            chunk_mask,
                            word_idx,
                            limit,
                        )
                        if lane_mask:
                            global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ lane_mask
                        continue
                    if group.form_id not in (2, 3):
                        continue
                    local = direct_form23_preimage_signature(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if not local.mask:
                        continue
                    accum = by_form[group.form_id].setdefault(word_idx, PreimageAccum())
                    accum.mask ^= local.mask
                    accum.hit_count += local.hit_count
                    accum.xpar16 ^= local.xpar16
                    accum.xpar32 ^= local.xpar32
                    accum.xpar64 ^= local.xpar64
                    accum.ypar16 ^= local.ypar16
                    accum.ypar32 ^= local.ypar32
                    accum.ypar64 ^= local.ypar64
                    accum.qpair16 ^= local.qpair16
                    accum.qpair32 ^= local.qpair32
                    accum.qpair64 ^= local.qpair64
                    accum.xypar16 ^= local.xypar16
                    accum.xypar32 ^= local.xypar32
                    global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ local.mask
                    preimage_hit_count += local.hit_count

    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    key_stats: list[KeyStats] = []
    for form_id in (2, 3):
        nonzero_samples = {
            word_idx: accum for word_idx, accum in by_form[form_id].items() if accum.mask
        }
        by_form[form_id] = nonzero_samples
        for key_name, key_fn in candidate_keys():
            key_stats.append(evaluate_key(nonzero_samples, form_id, key_name, key_fn))

    qpair64_fold_mismatches = 0
    for form_id in (2, 3):
        for accum in by_form[form_id].values():
            if fold_qpair_to_mask(form_id, accum.qpair64, WORD_BITS) != accum.mask:
                qpair64_fold_mismatches += 1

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
    if pi_obtained != GROUND_TRUTH_PI[limit] or qpair64_fold_mismatches:
        status = "FALHOU"
    elif compact2.majority_accuracy >= 0.99 and compact3.majority_accuracy >= 0.99:
        status = "PASSOU"
    else:
        status = "INCONCLUSIVO"

    top2 = sorted(
        [s for s in key_stats if s.form_id == 2],
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:8]
    top3 = sorted(
        [s for s in key_stats if s.form_id == 3],
        key=lambda s: (-s.majority_accuracy, s.key_count),
    )[:8]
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

    form2_masks = Counter(accum.mask for accum in by_form[2].values() if accum.mask)
    form3_masks = Counter(accum.mask for accum in by_form[3].values() if accum.mask)
    return PreimageKeyResult(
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
        form2_unique_masks=len(form2_masks),
        form3_unique_masks=len(form3_masks),
        preimage_hit_count=preimage_hit_count,
        qpair64_fold_mismatches=qpair64_fold_mismatches,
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


def print_result(r: PreimageKeyResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: masks das formas 2/3 sao indexaveis por assinatura de pre-imagem")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_preimage_keys_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"chunk_words={r.chunk_words}, filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: pi({r.limit})={r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"preimage_hit_count: {r.preimage_hit_count}")
    print(f"qpair64_fold_mismatches: {r.qpair64_fold_mismatches}")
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
            f"deterministic_key_ratio={stat.deterministic_key_ratio:.6f}"
        )
    print(f"tempo_s: {r.seconds:.3f}")
    print(
        "observacoes: qpair64 exato significa identidade de pre-imagem; "
        "so vira algoritmo se a assinatura for gerada agregadamente"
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
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for block_words in args.block_words:
                for chunk_words in args.chunk_words:
                    result = run_case(limit, max_prime, block_words, chunk_words)
                    print_result(result)
                    failed = failed or result.status == "FALHOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
