#!/usr/bin/env python3
"""
Validacao R1: roda hierarquica de gaps para co-fatores de quadrados.

A versao fatorada anterior usava uma roda semente fixa de 30 e filtrava os
demais fatores por testes locais. Isso evita tabela plana de residuos, mas
gera candidatos intermediarios rejeitados.

Este teste compara sementes crescentes:

    30, 210, 2310, 30030, ...

mantendo duas restricoes:

1. a contagem pi(N) deve permanecer correta;
2. total_square_visits deve bater a referencia plana de gcd(m,W)=1.

O objetivo e encontrar o melhor ponto de compromisso entre:

    armazenamento da roda de gaps
    seed_candidate_checks
    rejected_by_local_filters

Sem promover o resultado acima de R1: isto ainda e um prototipo Python e nao
mede performance final contra primesieve.
"""

from __future__ import annotations

import argparse
import sys
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI  # noqa: E402
from validar_atkin_crt_quadrados_roda_fatorada_v1 import (  # noqa: E402
    FactorizedWheelResult,
    run_case as run_factorized_wheel_case,
)


@dataclass
class HierarchicalSummary:
    limit: int
    max_prime: int
    block_words: int
    best_seed_limit: int
    best_seed_wheel_modulus: int
    best_factorized_storage_units: int
    best_seed_candidate_checks: int
    best_rejected_by_local_filters: int
    best_total_square_visits: int
    best_pi_obtained: int
    expected_pi: int
    all_passed: bool
    best_is_full_flat_equivalent: bool


def is_full_flat_equivalent(result: FactorizedWheelResult) -> bool:
    return result.factorized_storage_units >= result.flat_residue_storage_units


def choose_best(results: list[FactorizedWheelResult]) -> FactorizedWheelResult:
    admissible = [
        r for r in results
        if r.pi_obtained == r.pi_expected
        and r.visits_match_flat_reference
        and not is_full_flat_equivalent(r)
    ]
    if not admissible:
        admissible = [
            r for r in results
            if r.pi_obtained == r.pi_expected and r.visits_match_flat_reference
        ]
    return min(
        admissible,
        key=lambda r: (
            r.seed_candidate_checks,
            r.factorized_storage_units,
            r.rejected_by_local_filters,
        ),
    )


def print_case(result: FactorizedWheelResult, seed_limit: int) -> None:
    status = "PASSOU" if (
        result.pi_obtained == result.pi_expected
        and result.visits_match_flat_reference
    ) else "FALHOU"
    full_like = is_full_flat_equivalent(result)
    print("[CASO_RODA]")
    print(f"seed_limit: {seed_limit}")
    print(f"seed_wheel_modulus: {result.seed_wheel_modulus}")
    print(f"status: {status}")
    print(f"pi_obtained: {result.pi_obtained}")
    print(f"pi_expected: {result.pi_expected}")
    print(f"visits_match_flat_reference: {str(result.visits_match_flat_reference).lower()}")
    print(f"flat_residue_storage_units: {result.flat_residue_storage_units}")
    print(f"factorized_storage_units: {result.factorized_storage_units}")
    print(f"memory_reduction_ratio: {result.memory_reduction_ratio:.6f}")
    print(f"full_flat_equivalent: {str(full_like).lower()}")
    print(f"local_filter_count: {result.local_filter_count}")
    print(f"seed_candidate_checks: {result.seed_candidate_checks}")
    print(f"rejected_by_local_filters: {result.rejected_by_local_filters}")
    print(f"total_square_visits: {result.total_square_visits}")
    print(f"cleared_square_bits: {result.cleared_square_bits}")
    print()


def print_summary(summary: HierarchicalSummary) -> None:
    status = "PASSOU" if summary.all_passed else "FALHOU"
    print("[VALIDACAO]")
    print("hipotese: roda hierarquica reduz candidatos intermediarios sem tabela plana")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_roda_hierarquica_v1.py")
    print(
        f"entrada: N={summary.limit}, max_prime={summary.max_prime}, "
        f"block_words={summary.block_words}"
    )
    print(f"resultado_esperado: pi({summary.limit})={summary.expected_pi}")
    print(f"resultado_obtido: {summary.best_pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"best_seed_limit: {summary.best_seed_limit}")
    print(f"best_seed_wheel_modulus: {summary.best_seed_wheel_modulus}")
    print(f"best_factorized_storage_units: {summary.best_factorized_storage_units}")
    print(f"best_seed_candidate_checks: {summary.best_seed_candidate_checks}")
    print(f"best_rejected_by_local_filters: {summary.best_rejected_by_local_filters}")
    print(f"best_total_square_visits: {summary.best_total_square_visits}")
    print(f"best_is_full_flat_equivalent: {str(summary.best_is_full_flat_equivalent).lower()}")
    print("observacoes: melhor caso exclui roda completa quando ha alternativa sub-plana valida")
    print()


def run_hierarchy(
    limit: int,
    max_prime: int,
    block_words: int,
    seed_limits: list[int],
) -> tuple[HierarchicalSummary, list[tuple[int, FactorizedWheelResult]]]:
    cases: list[tuple[int, FactorizedWheelResult]] = []
    for seed_limit in seed_limits:
        result = run_factorized_wheel_case(limit, max_prime, block_words, seed_limit)
        cases.append((seed_limit, result))

    results = [result for _, result in cases]
    best = choose_best(results)
    best_seed_limit = next(seed for seed, result in cases if result is best)
    all_passed = all(
        result.pi_obtained == result.pi_expected
        and result.visits_match_flat_reference
        for _, result in cases
    )
    summary = HierarchicalSummary(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        best_seed_limit=best_seed_limit,
        best_seed_wheel_modulus=best.seed_wheel_modulus,
        best_factorized_storage_units=best.factorized_storage_units,
        best_seed_candidate_checks=best.seed_candidate_checks,
        best_rejected_by_local_filters=best.rejected_by_local_filters,
        best_total_square_visits=best.total_square_visits,
        best_pi_obtained=best.pi_obtained,
        expected_pi=best.pi_expected,
        all_passed=all_passed,
        best_is_full_flat_equivalent=is_full_flat_equivalent(best),
    )
    return summary, cases


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument("--seed-limits", type=int, nargs="+", default=[5, 7, 11, 13])
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**6, 10**7],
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
            for block_words in args.block_words:
                summary, cases = run_hierarchy(
                    limit,
                    max_prime,
                    block_words,
                    args.seed_limits,
                )
                for seed_limit, result in cases:
                    print_case(result, seed_limit)
                print_summary(summary)
                failed = failed or not summary.all_passed
                failed = failed or summary.best_pi_obtained != summary.expected_pi
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
