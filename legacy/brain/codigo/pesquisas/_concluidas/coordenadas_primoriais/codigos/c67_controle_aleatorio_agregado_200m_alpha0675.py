#!/usr/bin/env python3
"""C67: controle aleatorio full-data agregado em N=200M, alpha=0.675.

Objetivo:
    aplicar em N=200M o controle aleatorio agregado implementado em C66,
    com 20 seeds, comecando por alpha=0.675 para medir custo e estabilidade.

Controle:
    shuffle agregado exato preservando:

    - mask8 | janela, spoke;
    - classe_de_gap | janela, spoke.

Este teste nao exige que o controle esperado seja proximo da media das seeds;
essa hipotese ja falhou em C66. O criterio aqui e se as 20 seeds full-data
mantem B_excesso_random > 0 nos horizontes 5 e 10.
"""

from __future__ import annotations

import json
from time import perf_counter

import c35_reproducao_200m_blocos_paridade as c35
import c66_auditar_controle_esperado_vs_seeds_50m as c66


LIMIT = c35.LIMIT
PI_REFERENCE = c35.PI_REFERENCE
WINDOW_COUNT = c35.WINDOW_COUNT
WINDOW_SIZE = c35.WINDOW_SIZE
ALPHA = 0.675


def configure_c66_engine() -> None:
    c66.LIMIT = LIMIT
    c66.PI_REFERENCE = PI_REFERENCE
    c66.WINDOW_COUNT = WINDOW_COUNT
    c66.WINDOW_SIZE = WINDOW_SIZE
    c66.ALPHAS = (ALPHA,)
    c66.TEST_WINDOWS = tuple(range(10, 20))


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
        "pi_200m_reference_ok": len(primes) == PI_REFERENCE,
        "alpha_is_0675": alpha_result["alpha"] == ALPHA,
        "full_data_used": alpha_result["total_gap_records_full_data"] > 10_000_000,
        "seed_count_20": len(c66.SEEDS) == 20,
        "random_B_excesso_positive_all_horizons": random_positive,
        "real_beats_random_max_all_horizons": real_beats_random_max,
    }
    print(
        json.dumps(
            {
                "status": "C67_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA0675_OK"
                if all(checks.values())
                else "C67_INCONCLUSIVO",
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
                    "controle full-data agregado ainda nao repetido em alpha=0.70 ou N=300M",
                    "sem comparacao de originalidade externa",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
