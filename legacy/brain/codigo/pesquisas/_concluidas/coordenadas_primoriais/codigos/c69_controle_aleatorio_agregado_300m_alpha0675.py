#!/usr/bin/env python3
"""C69: controle aleatorio full-data agregado em N=300M, alpha=0.675.

Inicia o bloco full-data agregado em N=300M usando o mesmo motor de C66/C67/C68.
"""

from __future__ import annotations

import json
from time import perf_counter

import c41_horizonte_5_10_300m as c41
import c66_auditar_controle_esperado_vs_seeds_50m as c66


LIMIT = c41.LIMIT
PI_REFERENCE = c41.PI_REFERENCE
WINDOW_COUNT = c41.WINDOW_COUNT
WINDOW_SIZE = c41.WINDOW_SIZE
ALPHA = 0.675


def configure_c66_engine() -> None:
    c66.LIMIT = LIMIT
    c66.PI_REFERENCE = PI_REFERENCE
    c66.WINDOW_COUNT = WINDOW_COUNT
    c66.WINDOW_SIZE = WINDOW_SIZE
    c66.ALPHAS = (ALPHA,)
    c66.TEST_WINDOWS = tuple(range(20, 30))


def main() -> None:
    configure_c66_engine()
    started = perf_counter()
    primes, _is_prime = c66.c26.sieve_primes(LIMIT)
    after_sieve = perf_counter()
    alpha_result = c66.run_alpha(primes, ALPHA)
    finished = perf_counter()

    random_positive = all(
        row["random_all_positive"]
        for row in alpha_result["comparison_rows"]
    )
    real_beats_random_max = all(
        row["random_B_excesso_bits"]["min"] > 0
        for row in alpha_result["comparison_rows"]
    )
    checks = {
        "pi_300m_reference_ok": len(primes) == PI_REFERENCE,
        "alpha_is_0675": alpha_result["alpha"] == ALPHA,
        "full_data_used": alpha_result["total_gap_records_full_data"] > 15_000_000,
        "seed_count_20": len(c66.SEEDS) == 20,
        "random_B_excesso_positive_all_horizons": random_positive,
        "real_beats_random_max_all_horizons": real_beats_random_max,
    }
    print(
        json.dumps(
            {
                "status": "C69_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA0675_OK"
                if all(checks.values())
                else "C69_INCONCLUSIVO",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "alpha": ALPHA,
                "window_count": WINDOW_COUNT,
                "window_size": WINDOW_SIZE,
                "test_windows": c66.TEST_WINDOWS,
                "train_window_sizes": c66.TRAIN_WINDOW_SIZES,
                "seeds": c66.SEEDS,
                "control_random": "shuffle agregado exato preservando mask8 | janela, spoke",
                "control_expected": "reportado apenas para comparacao; nao usado como criterio",
                "alpha_result": alpha_result,
                "timing_seconds": {
                    "sieve": after_sieve - started,
                    "alpha_evaluation": finished - after_sieve,
                    "total": finished - started,
                },
                "checks": checks,
                "limitations": [
                    "executado apenas para alpha=0.675",
                    "alpha=0.70 em N=300M ainda pendente",
                    "sem comparacao de originalidade externa",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
