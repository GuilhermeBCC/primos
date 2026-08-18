#!/usr/bin/env python3
"""
Validacao R1: multiplicidade modulo 4 dentro das celulas S2 compactas.

Hipotese: a compressao de suporte (block, n mod C) so vira gerador se a
multiplicidade modulo 4 dentro de cada celula puder ser representada sem
expandir todos os produtos d*m.

Este teste mede duas perdas de informacao:

1. Esparsidade interna: quantos candidatos reduzidos existem na celula contra
   quantos sao realmente atingidos por produtos do grupo.
2. Irregularidade de multiplicidade: se a contagem modulo 4 por n dentro da
   celula e uniforme ou se varia entre posicoes.

O teste e diagnostico: nao tenta gerar primos; tenta refutar a ideia de que a
celula compacta, sozinha, carrega multiplicidade suficiente.
"""

from __future__ import annotations

import argparse
import bisect
import sys
import time
from collections import Counter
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
class CellMultiplicityResult:
    limit: int
    max_prime: int
    class_mod: int
    block_words: int
    block_bits: int
    filter_modulus: int
    reduced_value_count: int
    baseline_toggle_events: int
    group_count: int
    direct_pair_visits: int
    group_cells: int
    occupied_positions: int
    candidate_slots_in_cells: int
    sparse_extra_slots: int
    sparse_extra_ratio_over_occupied: float
    nonuniform_cells: int
    nonuniform_cell_ratio: float
    occupied_positions_in_nonuniform_cells: int
    aggregate_mod4_mismatches: int
    aggregate_mod4_mismatch_ratio: float
    dominant_mod4_mismatches: int
    dominant_mod4_mismatch_ratio: float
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


def build_candidate_cell_counts(values: list[int], block_bits: int, class_mod: int) -> dict[tuple[int, int], int]:
    counts: dict[tuple[int, int], int] = {}
    for n in values:
        key = (n // block_bits, n % class_mod)
        counts[key] = counts.get(key, 0) + 1
    return counts


def run_case(limit: int, max_prime: int, class_mod: int, block_words: int) -> CellMultiplicityResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    block_bits = block_words * WORD_BITS
    groups = build_groups(values, limit)
    candidate_cell_counts = build_candidate_cell_counts(values, block_bits, class_mod)

    direct_pair_visits = 0
    group_cells = 0
    occupied_positions = 0
    candidate_slots_in_cells = 0
    sparse_extra_slots = 0
    nonuniform_cells = 0
    occupied_positions_in_nonuniform_cells = 0
    aggregate_mod4_mismatches = 0
    dominant_mod4_mismatches = 0

    m_prefix_cache: dict[int, list[int]] = {}

    for (q, _c4, _c12a, _c12b), divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        if q not in m_prefix_cache:
            m_prefix_cache[q] = values[:m_count]
        m_values = m_prefix_cache[q]
        cell_counts: dict[tuple[int, int], dict[int, int]] = {}

        for d in divisors:
            for m in m_values:
                n = d * m
                cell = (n // block_bits, n % class_mod)
                per_n = cell_counts.setdefault(cell, {})
                per_n[n] = (per_n.get(n, 0) + 1) & 3
                direct_pair_visits += 1

        for cell, per_n in cell_counts.items():
            residues_mod4 = [count for count in per_n.values() if count]
            if not residues_mod4:
                continue
            group_cells += 1
            cell_occupied = len(residues_mod4)
            occupied_positions += cell_occupied
            candidate_slots = candidate_cell_counts.get(cell, 0)
            candidate_slots_in_cells += candidate_slots
            sparse_extra_slots += max(0, candidate_slots - cell_occupied)

            histogram = Counter(residues_mod4)
            dominant_count = histogram.most_common(1)[0][1]
            dominant_mod4_mismatches += cell_occupied - dominant_count
            if len(histogram) > 1:
                nonuniform_cells += 1
                occupied_positions_in_nonuniform_cells += cell_occupied

            aggregate_mod4 = sum(residues_mod4) & 3
            aggregate_mod4_mismatches += sum(1 for value in residues_mod4 if value != aggregate_mod4)

    occupied_den = max(1, occupied_positions)
    group_cell_den = max(1, group_cells)
    status = (
        "PASSOU"
        if sparse_extra_slots / occupied_den < 0.25 and aggregate_mod4_mismatches / occupied_den < 0.05
        else "FALHOU"
    )
    seconds = time.perf_counter() - start

    return CellMultiplicityResult(
        limit=limit,
        max_prime=max_prime,
        class_mod=class_mod,
        block_words=block_words,
        block_bits=block_bits,
        filter_modulus=filter_modulus,
        reduced_value_count=len(values),
        baseline_toggle_events=baseline_events,
        group_count=len(groups),
        direct_pair_visits=direct_pair_visits,
        group_cells=group_cells,
        occupied_positions=occupied_positions,
        candidate_slots_in_cells=candidate_slots_in_cells,
        sparse_extra_slots=sparse_extra_slots,
        sparse_extra_ratio_over_occupied=sparse_extra_slots / occupied_den,
        nonuniform_cells=nonuniform_cells,
        nonuniform_cell_ratio=nonuniform_cells / group_cell_den,
        occupied_positions_in_nonuniform_cells=occupied_positions_in_nonuniform_cells,
        aggregate_mod4_mismatches=aggregate_mod4_mismatches,
        aggregate_mod4_mismatch_ratio=aggregate_mod4_mismatches / occupied_den,
        dominant_mod4_mismatches=dominant_mod4_mismatches,
        dominant_mod4_mismatch_ratio=dominant_mod4_mismatches / occupied_den,
        status=status,
        seconds=seconds,
    )


def print_result(r: CellMultiplicityResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: celulas S2 compactas carregam multiplicidade mod4 suficiente")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_multiplicidade_celulas_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, class_mod={r.class_mod}, "
        f"block_words={r.block_words}, filter_W={r.filter_modulus}"
    )
    print("resultado_esperado: sparse_extra_ratio<0.25 e aggregate_mod4_mismatch_ratio<0.05")
    print(
        "resultado_obtido: "
        f"sparse_extra_ratio={r.sparse_extra_ratio_over_occupied:.6f}, "
        f"aggregate_mod4_mismatch_ratio={r.aggregate_mod4_mismatch_ratio:.6f}"
    )
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"group_count: {r.group_count}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"group_cells: {r.group_cells}")
    print(f"occupied_positions: {r.occupied_positions}")
    print(f"candidate_slots_in_cells: {r.candidate_slots_in_cells}")
    print(f"sparse_extra_slots: {r.sparse_extra_slots}")
    print(f"sparse_extra_ratio_over_occupied: {r.sparse_extra_ratio_over_occupied:.6f}")
    print(f"nonuniform_cells: {r.nonuniform_cells}")
    print(f"nonuniform_cell_ratio: {r.nonuniform_cell_ratio:.6f}")
    print(f"occupied_positions_in_nonuniform_cells: {r.occupied_positions_in_nonuniform_cells}")
    print(f"aggregate_mod4_mismatches: {r.aggregate_mod4_mismatches}")
    print(f"aggregate_mod4_mismatch_ratio: {r.aggregate_mod4_mismatch_ratio:.6f}")
    print(f"dominant_mod4_mismatches: {r.dominant_mod4_mismatches}")
    print(f"dominant_mod4_mismatch_ratio: {r.dominant_mod4_mismatch_ratio:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: diagnostico de multiplicidade; nao reconstrói pi(N)")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--class-mods", type=int, nargs="+", default=[8, 16, 32])
    parser.add_argument("--block-words", type=int, default=65536)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        for max_prime in args.max_primes:
            for class_mod in args.class_mods:
                result = run_case(limit, max_prime, class_mod, args.block_words)
                print_result(result)
                failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
