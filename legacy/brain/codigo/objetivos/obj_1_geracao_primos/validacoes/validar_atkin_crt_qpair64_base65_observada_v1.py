#!/usr/bin/env python3
"""
Constroi a base explicita de 65 coordenadas para formas 2+3 e mede se os
masks reais observados em N=10^5,10^6,10^7 ocupam todo o subespaco.

Dois escopos sao medidos:
- local: cada contribuicao (progressao, run, chunk, word) antes de acumular.
- word: mask final por word apos XOR das contribuicoes das formas 2 e 3.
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
from validar_atkin_crt_lane_mask_formula_inversa_v1 import chunk_low_high_local  # noqa: E402
from validar_atkin_crt_lane_mask_progressao_quadratica_x_v1 import build_progression_groups  # noqa: E402
from validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1 import filter_modulus_for  # noqa: E402
from validar_atkin_crt_lane_mask_word_parity_queries_v1 import output_word_bounds  # noqa: E402
from validar_atkin_paridade_sieve_multiplicativo_v1 import count_baseline_toggle_events, primes_up_to  # noqa: E402


WORD_BITS = 64


@dataclass(frozen=True)
class Base65:
    labels: list[str]
    rank: int
    rows: list[int]


@dataclass
class ObservedResult:
    limit: int
    max_prime: int
    pi_expected: int
    pi_obtained: int
    active_modulus: int
    filter_modulus: int
    base_rank: int
    local_rank: int
    word_rank: int
    local_rank_form2: int
    local_rank_form3: int
    word_rank_form2: int
    word_rank_form3: int
    local_nonzero_vectors: int
    word_nonzero_vectors: int
    local_unique_vectors: int
    word_unique_vectors: int
    local_pivot_labels: list[str]
    word_pivot_labels: list[str]
    local_active_labels: list[str]
    word_active_labels: list[str]
    local_occupies_base: bool
    word_occupies_base: bool
    seconds: float
    status: str


def gf2_rank_vectors(vectors: list[int]) -> int:
    basis: dict[int, int] = {}
    for original in vectors:
        value = original
        while value:
            pivot = value.bit_length() - 1
            if pivot not in basis:
                basis[pivot] = value
                break
            value ^= basis[pivot]
    return len(basis)


def bit_label(bit_idx: int) -> str:
    if bit_idx < WORD_BITS:
        return f"F2:lane{bit_idx}"
    return f"F3:lane{bit_idx - WORD_BITS}"


def gf2_pivot_labels(vectors: list[int]) -> list[str]:
    basis: dict[int, int] = {}
    labels: list[str] = []
    for original in vectors:
        value = original
        while value:
            pivot = value.bit_length() - 1
            if pivot not in basis:
                basis[pivot] = value
                labels.append(bit_label(pivot))
                break
            value ^= basis[pivot]
    return labels


def active_bit_labels(vectors: list[int]) -> list[str]:
    active = 0
    for vector in vectors:
        active |= vector
    return [bit_label(bit_idx) for bit_idx in range(2 * WORD_BITS) if active & (1 << bit_idx)]


def square_residue_domain() -> list[tuple[int, int]]:
    residues = sorted({(z * z) % WORD_BITS for z in range(WORD_BITS)})
    return [(x2, y2) for x2 in residues for y2 in residues]


def lane_for(form_id: int, x2_mod: int, y2_mod: int) -> int:
    if form_id == 2:
        return (3 * x2_mod + y2_mod) % WORD_BITS
    if form_id == 3:
        return (3 * x2_mod - y2_mod) % WORD_BITS
    raise ValueError(f"forma invalida: {form_id}")


def build_base65() -> Base65:
    domain = square_residue_domain()
    rows: list[int] = []
    labels: list[str] = []
    for form_id in (2, 3):
        for lane in range(WORD_BITS):
            row = 0
            for col_idx, (x2_mod, y2_mod) in enumerate(domain):
                if lane_for(form_id, x2_mod, y2_mod) == lane:
                    row |= 1 << col_idx
            rows.append(row)
            labels.append(f"F{form_id}:lane{lane}")

    basis: dict[int, int] = {}
    base_labels: list[str] = []
    base_rows: list[int] = []
    for label, row in zip(labels, rows):
        value = row
        while value:
            pivot = value.bit_length() - 1
            if pivot not in basis:
                basis[pivot] = value
                base_labels.append(label)
                base_rows.append(row)
                break
            value ^= basis[pivot]

    return Base65(labels=base_labels, rank=len(base_labels), rows=base_rows)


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


def run_case(limit: int, max_prime: int, block_words: int, chunk_words: int, base: Base65) -> ObservedResult:
    start_time = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = filter_modulus_for(max_prime)
    _baseline_events, active_modulus = count_baseline_toggle_events(limit, max_prime, block_words)
    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    chunk_bits = chunk_words * WORD_BITS
    groups, _flat_rows, _storage, _run_count = build_progression_groups(forms, chunk_bits)

    local_vectors: list[int] = []
    word_vectors: dict[int, int] = {}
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

                    reference = direct_form23_preimage_signature(
                        group,
                        run_lo,
                        run_hi,
                        chunk_start,
                        chunk_mask,
                        word_idx,
                        limit,
                    )
                    if not reference.mask:
                        continue

                    combined = reference.mask if group.form_id == 2 else reference.mask << WORD_BITS
                    local_vectors.append(combined)
                    word_vectors[word_idx] = word_vectors.get(word_idx, 0) ^ combined
                    global_word_masks[word_idx] = global_word_masks.get(word_idx, 0) ^ reference.mask

    pi_obtained = count_pi_from_word_masks(limit, max_prime, block_words, global_word_masks)
    pi_expected = GROUND_TRUTH_PI.get(limit, -1)
    word_nonzero = [value for value in word_vectors.values() if value]
    local_rank = gf2_rank_vectors(local_vectors)
    word_rank = gf2_rank_vectors(word_nonzero)
    local_form2 = [value & ((1 << WORD_BITS) - 1) for value in local_vectors if value & ((1 << WORD_BITS) - 1)]
    local_form3 = [value >> WORD_BITS for value in local_vectors if value >> WORD_BITS]
    word_form2 = [value & ((1 << WORD_BITS) - 1) for value in word_nonzero if value & ((1 << WORD_BITS) - 1)]
    word_form3 = [value >> WORD_BITS for value in word_nonzero if value >> WORD_BITS]
    status = "PASSOU" if pi_expected == pi_obtained and local_rank <= base.rank and word_rank <= base.rank else "FALHOU"

    return ObservedResult(
        limit=limit,
        max_prime=max_prime,
        pi_expected=pi_expected,
        pi_obtained=pi_obtained,
        active_modulus=active_modulus,
        filter_modulus=filter_modulus,
        base_rank=base.rank,
        local_rank=local_rank,
        word_rank=word_rank,
        local_rank_form2=gf2_rank_vectors(local_form2),
        local_rank_form3=gf2_rank_vectors(local_form3),
        word_rank_form2=gf2_rank_vectors(word_form2),
        word_rank_form3=gf2_rank_vectors(word_form3),
        local_nonzero_vectors=len(local_vectors),
        word_nonzero_vectors=len(word_nonzero),
        local_unique_vectors=len(set(local_vectors)),
        word_unique_vectors=len(set(word_nonzero)),
        local_pivot_labels=gf2_pivot_labels(local_vectors),
        word_pivot_labels=gf2_pivot_labels(word_nonzero),
        local_active_labels=active_bit_labels(local_vectors),
        word_active_labels=active_bit_labels(word_nonzero),
        local_occupies_base=local_rank == base.rank,
        word_occupies_base=word_rank == base.rank,
        seconds=time.perf_counter() - start_time,
        status=status,
    )


def print_result(result: ObservedResult) -> None:
    print(f"case: N={result.limit}")
    print(f"  pi_expected: {result.pi_expected}")
    print(f"  pi_obtained: {result.pi_obtained}")
    print(f"  active_modulus: {result.active_modulus}")
    print(f"  filter_modulus: {result.filter_modulus}")
    print(f"  base_rank: {result.base_rank}")
    print(f"  local_rank: {result.local_rank}")
    print(f"  word_rank: {result.word_rank}")
    print(f"  local_rank_form2: {result.local_rank_form2}")
    print(f"  local_rank_form3: {result.local_rank_form3}")
    print(f"  word_rank_form2: {result.word_rank_form2}")
    print(f"  word_rank_form3: {result.word_rank_form3}")
    print(f"  local_occupies_base: {result.local_occupies_base}")
    print(f"  word_occupies_base: {result.word_occupies_base}")
    print(f"  local_pivot_labels: {result.local_pivot_labels}")
    print(f"  word_pivot_labels: {result.word_pivot_labels}")
    print(f"  local_active_labels_count: {len(result.local_active_labels)}")
    print(f"  word_active_labels_count: {len(result.word_active_labels)}")
    print(f"  local_active_labels: {result.local_active_labels}")
    print(f"  word_active_labels: {result.word_active_labels}")
    print(f"  local_nonzero_vectors: {result.local_nonzero_vectors}")
    print(f"  word_nonzero_vectors: {result.word_nonzero_vectors}")
    print(f"  local_unique_vectors: {result.local_unique_vectors}")
    print(f"  word_unique_vectors: {result.word_unique_vectors}")
    print(f"  seconds: {result.seconds:.6f}")
    print(f"  status: {result.status}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", nargs="+", type=int, default=[10**5, 10**6, 10**7])
    parser.add_argument("--max-prime", type=int, default=13)
    parser.add_argument("--block-words", type=int, default=4096)
    parser.add_argument("--chunk-words", type=int, default=1)
    args = parser.parse_args()

    base = build_base65()
    results = [run_case(limit, args.max_prime, args.block_words, args.chunk_words, base) for limit in args.limits]
    ok = base.rank == 65 and all(result.status == "PASSOU" for result in results)

    print("[VALIDACAO]")
    print("hipotese: base explicita de 65 bits para formas 2+3 e rank observado por escala")
    print("arquivo_teste: validar_atkin_crt_qpair64_base65_observada_v1.py")
    print(f"entrada: limits={args.limits}, max_prime={args.max_prime}, chunk_words={args.chunk_words}")
    print(f"base65_rank: {base.rank}")
    print(f"base65_labels: {base.labels}")
    for result in results:
        print_result(result)
    print("resultado_esperado: pi(N) correto; ranks observados <= 65; medir se ocupam todo o subespaco")
    print(
        "resultado_obtido: "
        + "; ".join(
            f"N={r.limit}: local_rank={r.local_rank}, word_rank={r.word_rank}, "
            f"local_full={r.local_occupies_base}, word_full={r.word_occupies_base}"
            for r in results
        )
    )
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1/R2 diagnostico; promover apenas se estabilidade aparecer em multiplas escalas")
    print(
        "observacoes: rank local mede variedade das contribuicoes antes do XOR por word; "
        "rank word mede os masks reais acumulados por word antes do square-clear."
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
