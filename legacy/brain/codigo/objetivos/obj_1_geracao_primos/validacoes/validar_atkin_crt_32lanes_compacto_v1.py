#!/usr/bin/env python3
"""
Valida geracao direta dos 32 lanes compactos das formas 2+3.

Em vez de usar qpair64/base65 como estrutura primaria, este teste representa
as formas 2 e 3 como dois masks de 16 bits por word. Cada bit j representa o
lane 3+4j da word de 64 bits. A forma 1 permanece em 64 bits para preservar a
corretude global do Atkin.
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

from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI, generate_form_bit_rows  # noqa: E402
from validar_atkin_crt_form23_preimage_keys_v1 import direct_form23_preimage_signature  # noqa: E402
from validar_atkin_crt_form_word_entropy_v1 import clear_square_multiples, materialize_word_masks  # noqa: E402
from validar_atkin_crt_lane_mask_congruencia_direta_v1 import direct_congruence_lane_mask  # noqa: E402
from validar_atkin_crt_lane_mask_formula_inversa_v1 import bit_offsets, chunk_low_high_local, x_in_run  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events, primes_up_to  # noqa: E402


WORD_BITS = 64
COMPACT_LANES = 16
LANE3_MASK64 = sum(1 << (3 + 4 * idx) for idx in range(COMPACT_LANES))


@dataclass
class CompactResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    active_modulus: int
    filter_modulus: int
    compact_mismatches: int
    forbidden_lane_mismatches: int
    compact_local_events: int
    compact_word_entries_form2: int
    compact_word_entries_form3: int
    compact_word_entries_total: int
    full_word_entries_form23: int
    compact_storage_bits: int
    full_storage_bits: int
    storage_ratio: float
    compact_lane_checks: int
    compact_hits: int
    reference_hits: int
    seconds: float
    status: str


def compact16_from_full(mask64: int) -> int:
    compact = 0
    for idx in range(COMPACT_LANES):
        if mask64 & (1 << (3 + 4 * idx)):
            compact |= 1 << idx
    return compact


def expand_compact16(compact: int) -> int:
    mask64 = 0
    for idx in range(COMPACT_LANES):
        if compact & (1 << idx):
            mask64 |= 1 << (3 + 4 * idx)
    return mask64


def direct_compact16_form23(
    group,
    run_lo: int,
    run_hi: int,
    chunk_start: int,
    chunk_mask: int,
    word_idx: int,
    limit: int,
) -> tuple[int, int, int]:
    word_start = word_idx * WORD_BITS
    word_end = min(limit, word_start + WORD_BITS - 1)
    lane_count = word_end - word_start + 1
    modulus = group.coeff * group.period
    cx0_square = group.coeff * group.x0 * group.x0
    word_mod = word_start % modulus
    compact = 0
    lane_checks = 0
    hits = 0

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
            lane_checks += 1
            if lane & 3 == 3:
                n = word_start + lane
                remainder = n - y2 if group.form_id == 2 else n + y2
                if remainder >= 0 and remainder % group.coeff == 0:
                    x2 = remainder // group.coeff
                    x = math.isqrt(x2)
                    if x * x == x2 and x_in_run(x, group.x0, group.period, run_lo, run_hi):
                        compact ^= 1 << ((lane - 3) // 4)
                        hits += 1
            lane += modulus

    return compact, lane_checks, hits


def count_pi_from_word_masks(limit: int, max_prime: int, block_words: int, global_word_masks: dict[int, int]) -> int:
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


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int) -> CompactResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    _baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    global_word_masks: dict[int, int] = {}
    compact_by_form: dict[int, dict[int, int]] = {2: {}, 3: {}}

    compact_mismatches = 0
    forbidden_lane_mismatches = 0
    compact_local_events = 0
    compact_lane_checks = 0
    compact_hits = 0
    reference_hits = 0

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

                    compact, lane_checks, hits = direct_compact16_form23(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    compact_lane_checks += lane_checks
                    compact_hits += hits

                    reference = direct_form23_preimage_signature(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if reference.mask & ~LANE3_MASK64:
                        forbidden_lane_mismatches += 1
                    reference_compact = compact16_from_full(reference.mask)
                    if compact != reference_compact:
                        compact_mismatches += 1
                    if reference.mask:
                        compact_local_events += 1
                        reference_hits += reference.hit_count
                    if compact:
                        compact_by_form[group.form_id][word_idx] = compact_by_form[group.form_id].get(word_idx, 0) ^ compact
                        global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ expand_compact16(compact)

    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    pi_expected = GROUND_TRUTH_PI.get(limit, -1)

    compact_word_entries_form2 = sum(1 for value in compact_by_form[2].values() if value)
    compact_word_entries_form3 = sum(1 for value in compact_by_form[3].values() if value)
    compact_word_entries_total = compact_word_entries_form2 + compact_word_entries_form3
    full_words_form23 = set(compact_by_form[2]) | set(compact_by_form[3])
    full_word_entries_form23 = sum(1 for word_idx in full_words_form23 if compact_by_form[2].get(word_idx, 0) or compact_by_form[3].get(word_idx, 0))
    compact_storage_bits = compact_word_entries_total * 16
    full_storage_bits = full_word_entries_form23 * 64
    storage_ratio = compact_storage_bits / max(1, full_storage_bits)

    status = "PASSOU" if pi_expected == pi_obtained and compact_mismatches == 0 and forbidden_lane_mismatches == 0 else "FALHOU"
    return CompactResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=pi_expected,
        pi_obtained=pi_obtained,
        active_modulus=active_modulus,
        filter_modulus=filter_modulus,
        compact_mismatches=compact_mismatches,
        forbidden_lane_mismatches=forbidden_lane_mismatches,
        compact_local_events=compact_local_events,
        compact_word_entries_form2=compact_word_entries_form2,
        compact_word_entries_form3=compact_word_entries_form3,
        compact_word_entries_total=compact_word_entries_total,
        full_word_entries_form23=full_word_entries_form23,
        compact_storage_bits=compact_storage_bits,
        full_storage_bits=full_storage_bits,
        storage_ratio=storage_ratio,
        compact_lane_checks=compact_lane_checks,
        compact_hits=compact_hits,
        reference_hits=reference_hits,
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(result: CompactResult) -> None:
    print(f"case: N={result.limit}")
    print(f"  pi_expected: {result.pi_expected}")
    print(f"  pi_obtained: {result.pi_obtained}")
    print(f"  active_modulus: {result.active_modulus}")
    print(f"  filter_modulus: {result.filter_modulus}")
    print(f"  compact_mismatches: {result.compact_mismatches}")
    print(f"  forbidden_lane_mismatches: {result.forbidden_lane_mismatches}")
    print(f"  compact_local_events: {result.compact_local_events}")
    print(f"  compact_word_entries_form2: {result.compact_word_entries_form2}")
    print(f"  compact_word_entries_form3: {result.compact_word_entries_form3}")
    print(f"  compact_word_entries_total: {result.compact_word_entries_total}")
    print(f"  full_word_entries_form23: {result.full_word_entries_form23}")
    print(f"  compact_storage_bits: {result.compact_storage_bits}")
    print(f"  full_storage_bits: {result.full_storage_bits}")
    print(f"  storage_ratio: {result.storage_ratio:.6f}")
    print(f"  compact_lane_checks: {result.compact_lane_checks}")
    print(f"  compact_hits: {result.compact_hits}")
    print(f"  reference_hits: {result.reference_hits}")
    print(f"  lane_check_ratio_over_hits: {result.compact_lane_checks / max(1, result.reference_hits):.6f}")
    print(f"  seconds: {result.seconds:.6f}")
    print(f"  status: {result.status}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", nargs="+", type=int, default=[10**5, 10**6, 10**7])
    parser.add_argument("--max-prime", type=int, default=13)
    parser.add_argument("--block-words", type=int, default=4096)
    parser.add_argument("--chunk-words", type=int, default=1)
    args = parser.parse_args()

    results = [run_case(limit, args.max_prime, args.block_words, args.chunk_words) for limit in args.limits]
    ok = all(result.status == "PASSOU" for result in results)

    print("[VALIDACAO]")
    print("hipotese: gerar diretamente 32 lanes compactos 3 mod 4 para formas 2+3")
    print("arquivo_teste: validar_atkin_crt_32lanes_compacto_v1.py")
    print(f"entrada: limits={args.limits}, max_prime={args.max_prime}, chunk_words={args.chunk_words}")
    print(f"lane3_mask64: {LANE3_MASK64:#018x}")
    for result in results:
        print_result(result)
    print("resultado_esperado: pi(N) correto, compact_mismatches=0, forbidden_lane_mismatches=0")
    print(
        "resultado_obtido: "
        + "; ".join(
            f"N={r.limit}: storage_ratio={r.storage_ratio:.6f}, "
            f"lane_check_ratio={r.compact_lane_checks / max(1, r.reference_hits):.6f}, status={r.status}"
            for r in results
        )
    )
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1/R2; representacao compacta validada, custo algoritmico ainda medido por checks")
    print(
        "observacoes: esta versao abandona qpair64/base65 como armazenamento, "
        "mas ainda usa a mesma granularidade de consultas CRT para validar corretude."
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
