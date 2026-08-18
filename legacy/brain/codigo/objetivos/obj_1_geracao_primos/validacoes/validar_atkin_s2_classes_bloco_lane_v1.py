#!/usr/bin/env python3
"""
Validacao R1: S2 finito com classes dos dois lados + restricao bloco/lane.

Hipotese: classes modulares (d mod C, m mod C) so podem ser uteis se forem
combinadas com uma restricao local de bloco/lane. Para cada grupo
(q=floor(N/d), assinatura), comparamos:

    suporte real:   celulas (block, n mod C) atingidas por produtos d*m
    sombra S2:      celulas previstas por produtos de classes d_class*m_class
                    dentro do intervalo de produtos do grupo

O teste mede cobertura e falsos positivos. Ele nao tenta gerar primos ainda;
e um filtro necessario para saber se a rota S2 finita tem suporte compacto.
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
class S2BlockLaneResult:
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
    class_pair_count: int
    actual_cells: int
    shadow_cells: int
    uncovered_actual_cells: int
    false_positive_cells: int
    false_positive_ratio_over_actual: float
    shadow_ratio_over_actual: float
    shadow_ratio_over_baseline: float
    class_pair_ratio_over_pairs: float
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


def residue_exists_in_interval(lo: int, hi: int, residue: int, modulus: int) -> bool:
    if lo > hi:
        return False
    first = lo + ((residue - lo) % modulus)
    return first <= hi


def run_case(limit: int, max_prime: int, class_mod: int, block_words: int) -> S2BlockLaneResult:
    start = time.perf_counter()
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, block_words)
    filter_modulus = filter_modulus_for(max_prime)
    residues = reduced_residues(filter_modulus, limit)
    values = reduced_values_from_residues(residues, filter_modulus, limit)
    groups = build_groups(values, limit)
    block_bits = block_words * WORD_BITS

    direct_pair_visits = 0
    class_pair_count = 0
    actual_cells_total = 0
    shadow_cells_total = 0
    uncovered_total = 0
    false_positive_total = 0

    m_prefix_cache: dict[int, list[int]] = {}
    m_class_cache: dict[int, set[int]] = {}

    for (q, _c4, _c12a, _c12b), divisors in groups.items():
        m_count = bisect.bisect_right(values, q)
        if q not in m_prefix_cache:
            m_prefix_cache[q] = values[:m_count]
            m_class_cache[q] = {m % class_mod for m in m_prefix_cache[q]}
        m_values = m_prefix_cache[q]

        actual_cells: set[tuple[int, int]] = set()
        d_classes = {d % class_mod for d in divisors}
        class_pairs = {(dc, mc) for dc in d_classes for mc in m_class_cache[q]}
        product_residues = {(dc * mc) % class_mod for dc, mc in class_pairs}

        for d in divisors:
            for m in m_values:
                n = d * m
                actual_cells.add((n // block_bits, n % class_mod))
                direct_pair_visits += 1

        min_product = divisors[0] * m_values[0]
        max_product = divisors[-1] * m_values[-1]
        first_block = min_product // block_bits
        last_block = max_product // block_bits
        shadow_cells: set[tuple[int, int]] = set()
        for block in range(first_block, last_block + 1):
            lo = max(min_product, block * block_bits)
            hi = min(max_product, min(limit, (block + 1) * block_bits - 1))
            for residue in product_residues:
                if residue_exists_in_interval(lo, hi, residue, class_mod):
                    shadow_cells.add((block, residue))

        actual_cells_total += len(actual_cells)
        shadow_cells_total += len(shadow_cells)
        uncovered_total += len(actual_cells - shadow_cells)
        false_positive_total += len(shadow_cells - actual_cells)
        class_pair_count += len(class_pairs)

    actual_den = max(1, actual_cells_total)
    status = "PASSOU" if uncovered_total == 0 else "FALHOU"
    seconds = time.perf_counter() - start

    return S2BlockLaneResult(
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
        class_pair_count=class_pair_count,
        actual_cells=actual_cells_total,
        shadow_cells=shadow_cells_total,
        uncovered_actual_cells=uncovered_total,
        false_positive_cells=false_positive_total,
        false_positive_ratio_over_actual=false_positive_total / actual_den,
        shadow_ratio_over_actual=shadow_cells_total / actual_den,
        shadow_ratio_over_baseline=shadow_cells_total / max(1, baseline_events),
        class_pair_ratio_over_pairs=class_pair_count / max(1, direct_pair_visits),
        status=status,
        seconds=seconds,
    )


def print_result(r: S2BlockLaneResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: S2 finito precisa de classes dos dois lados com restricao bloco/lane")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_classes_bloco_lane_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, class_mod={r.class_mod}, "
        f"block_words={r.block_words}, filter_W={r.filter_modulus}"
    )
    print("resultado_esperado: uncovered_actual_cells=0")
    print(f"resultado_obtido: uncovered_actual_cells={r.uncovered_actual_cells}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"group_count: {r.group_count}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"class_pair_count: {r.class_pair_count}")
    print(f"actual_cells: {r.actual_cells}")
    print(f"shadow_cells: {r.shadow_cells}")
    print(f"false_positive_cells: {r.false_positive_cells}")
    print(f"false_positive_ratio_over_actual: {r.false_positive_ratio_over_actual:.6f}")
    print(f"shadow_ratio_over_actual: {r.shadow_ratio_over_actual:.6f}")
    print(f"shadow_ratio_over_baseline: {r.shadow_ratio_over_baseline:.6f}")
    print(f"class_pair_ratio_over_pairs: {r.class_pair_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: diagnostico de suporte; nao reconstrói pi(N)")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--class-mods", type=int, nargs="+", default=[64, 256, 1024])
    parser.add_argument("--block-words", type=int, default=4096)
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
