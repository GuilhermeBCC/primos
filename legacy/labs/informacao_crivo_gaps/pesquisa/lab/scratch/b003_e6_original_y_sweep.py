#!/usr/bin/env python3
"""B-003/E6: sweep q_cut=y through the original C50 mask8 pipeline.

This is a lab wrapper.  It imports the archived C26/C33/C41/C50/C53 code and
does not modify anything under obsidian/brain/.  The only experimental change
from C50 is the direct q_cut grid pre-registered in B-003.
"""

from __future__ import annotations

import json
import math
import os
import platform
import sys
import time
import tracemalloc
from pathlib import Path
from typing import Any


FILE = Path(__file__).resolve()
REPO = FILE.parents[6]
LAB = FILE.parents[3]
ORIGINAL = (
    REPO
    / "obsidian"
    / "brain"
    / "codigo"
    / "pesquisas"
    / "_concluidas"
    / "coordenadas_primoriais"
    / "codigos"
)
sys.path.insert(0, str(ORIGINAL))

import c26_alpha_fixo_10m_50m as c26  # noqa: E402
import c41_horizonte_5_10_300m as c41  # noqa: E402
import c50_controle_negativo_mask8_300m as c50  # noqa: E402
import c53_aplicar_c57_alpha070_300m as c53  # noqa: E402


LIMIT = 300_000_000
Y_GRID = (47, 211, 1009, 2311, 10007, 11691, 12124)
PI_GROUND_TRUTH = {
    1_000_000: 78_498,
    10_000_000: 664_579,
    100_000_000: 5_761_455,
    1_000_000_000: 50_847_534,
}
HISTORICAL = {
    "5": 1.563403,
    "10": 1.565478,
}
CHECKPOINT = FILE.with_name("b003_e6_original_y_sweep_checkpoint.json")
FINAL_REPORT = LAB / "pesquisa" / "relatorios" / "e6_original_y_sweep_2026-08-02.json"


def pi_lucy(x: int) -> int:
    """Exact O(sqrt(x))-space prime-counting transform used as an independent gate."""
    if x < 2:
        return 0
    root = math.isqrt(x)
    small = [0] * (root + 1)
    large = [0] * (root + 1)
    for i in range(1, root + 1):
        small[i] = i - 1
        large[i] = x // i - 1
    for p in range(2, root + 1):
        if small[p] == small[p - 1]:
            continue
        pi_prev = small[p - 1]
        p2 = p * p
        lim = min(root, x // p2)
        for i in range(1, lim + 1):
            v = x // i
            vp = v // p
            svp = small[vp] if vp <= root else large[x // vp]
            large[i] -= svp - pi_prev
        for i in range(root, p2 - 1, -1):
            small[i] -= small[i // p] - pi_prev
    return large[1]


def write_json(path: Path, value: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, indent=2, ensure_ascii=True), encoding="utf-8")
    temporary.replace(path)


def finite_ratio(values: list[float]) -> float | None:
    if not values or any(not math.isfinite(value) or value <= 0 for value in values):
        return None
    return max(values) / min(values)


def protocol_rows(
    spoke_by_size: dict[str, dict[str, Any]],
    real_by_size: dict[str, dict[str, Any]],
    controls: list[dict[str, Any]],
    q_count: int,
) -> dict[str, Any]:
    primary = c53.find_control(controls, "shuffle_by_spoke")
    return c53.protocol_metrics(spoke_by_size, real_by_size, primary, q_count)


def direct_sample_arrays(primes: list[int], limit: int) -> dict[str, Any]:
    """Reproduce C26 -> C41 -> C50 sampling without materializing all gap tuples.

    C50 selects indices floor(i*n/SAMPLE_PER_WINDOW) from each ordered window.
    Two passes over the prime list are therefore sufficient: count each window,
    then retain exactly those precomputed local indices.
    """
    counts_by_window = [0] * c41.WINDOW_COUNT
    for index in range(1, len(primes) - 1):
        p = primes[index]
        nxt = primes[index + 1]
        if p <= c26.WHEEL or nxt > limit or math.gcd(p, c26.WHEEL) != 1:
            continue
        window = min(p // c41.WINDOW_SIZE, c41.WINDOW_COUNT - 1)
        counts_by_window[window] += 1

    wanted: list[list[int]] = []
    sampled_counts: list[int] = []
    for count in counts_by_window:
        if count <= c50.SAMPLE_PER_WINDOW:
            indices = list(range(count))
        else:
            indices = [(i * count) // c50.SAMPLE_PER_WINDOW for i in range(c50.SAMPLE_PER_WINDOW)]
        wanted.append(indices)
        sampled_counts.append(len(indices))

    spokes: list[int] = []
    targets: list[int] = []
    turns: list[int] = []
    local_indices = [0] * c41.WINDOW_COUNT
    wanted_positions = [0] * c41.WINDOW_COUNT
    for index in range(1, len(primes) - 1):
        p = primes[index]
        nxt = primes[index + 1]
        if p <= c26.WHEEL or nxt > limit or math.gcd(p, c26.WHEEL) != 1:
            continue
        window = min(p // c41.WINDOW_SIZE, c41.WINDOW_COUNT - 1)
        local = local_indices[window]
        position = wanted_positions[window]
        if position < len(wanted[window]) and local == wanted[window][position]:
            spokes.append(c50.SPOKE_TO_INDEX[p % c26.WHEEL])
            targets.append(c50.gap_class_index(nxt - p))
            turns.append(p // c26.WHEEL)
            wanted_positions[window] += 1
        local_indices[window] += 1

    starts: list[int] = []
    ends: list[int] = []
    cumulative = 0
    for count in sampled_counts:
        starts.append(cumulative)
        cumulative += count
        ends.append(cumulative)
    if cumulative != len(spokes) or wanted_positions != sampled_counts:
        raise RuntimeError("direct sampler did not retain the precomputed C50 indices")
    return {
        "spokes": spokes,
        "targets": targets,
        "turns": turns,
        "window_starts": starts,
        "window_ends": ends,
        "sampled_counts_by_window": sampled_counts,
    }


def sampler_ground_truth() -> dict[str, Any]:
    """Compare the memory-bounded sampler with the literal original at 1e6."""
    limit = 1_000_000
    primes, _ = c26.sieve_primes(limit)
    records, _ = c26.build_gap_records(primes, limit)
    windows = c41.build_windows(records)
    masks = bytearray(limit // c26.WHEEL + 1)
    literal = c50.build_sample_arrays(windows, masks)
    direct = direct_sample_arrays(primes, limit)
    checks = {
        "spokes": literal["spokes"] == direct["spokes"],
        "targets": literal["targets"] == direct["targets"],
        "starts": literal["window_starts"] == direct["window_starts"],
        "ends": literal["window_ends"] == direct["window_ends"],
        "counts": literal["sampled_counts_by_window"] == direct["sampled_counts_by_window"],
    }
    return {"limit": limit, "checks": checks, "passed": all(checks.values())}


def main() -> int:
    started = time.perf_counter()
    tracemalloc.start()
    environment = {
        "python": sys.version,
        "executable": sys.executable,
        "platform": platform.platform(),
        "cpu_count": os.cpu_count(),
        "script": str(FILE.relative_to(REPO)),
        "original_modules": str(ORIGINAL.relative_to(REPO)),
    }
    print("[AMBIENTE]", json.dumps(environment, ensure_ascii=True), flush=True)

    ground_truth: dict[str, Any] = {}
    print("[GROUND_TRUTH]", flush=True)
    for x, expected in PI_GROUND_TRUTH.items():
        t0 = time.perf_counter()
        obtained = pi_lucy(x)
        passed = obtained == expected
        ground_truth[str(x)] = {
            "expected": expected,
            "obtained": obtained,
            "passed": passed,
            "seconds": time.perf_counter() - t0,
        }
        print(
            f"pi({x}) esperado={expected} obtido={obtained} "
            f"status={'PASSOU' if passed else 'FALHOU'}",
            flush=True,
        )
        if not passed:
            return 1

    sampling_gate = sampler_ground_truth()
    print(
        "amostrador_dois_passes_vs_C50_1e6 "
        f"status={'PASSOU' if sampling_gate['passed'] else 'FALHOU'} "
        f"checks={sampling_gate['checks']}",
        flush=True,
    )
    if not sampling_gate["passed"]:
        return 4

    print("[PREPARO] crivo original N=300M", flush=True)
    primes, is_prime = c26.sieve_primes(LIMIT)
    pi_300m_ok = len(primes) == c41.PI_REFERENCE == 16_252_325
    print(
        f"pi(300000000) esperado=16252325 obtido={len(primes)} "
        f"status={'PASSOU' if pi_300m_ok else 'FALHOU'}",
        flush=True,
    )
    if not pi_300m_ok:
        return 2

    print("[PREPARO] amostra C50 em dois passes sem materializar todos os gaps", flush=True)
    del is_prime
    sample = direct_sample_arrays(primes, LIMIT)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    spokes = sample["spokes"]
    targets = sample["targets"]
    turns = sample["turns"]
    starts = sample["window_starts"]
    ends = sample["window_ends"]
    sample_signature = {
        "sampled_records": len(spokes),
        "sampled_counts_by_window": sample["sampled_counts_by_window"],
        "spokes_sum": sum(spokes),
        "targets_sum": sum(targets),
        "turns_sum": sum(turns),
        "sampler_ground_truth": sampling_gate,
    }

    c50.TEST_WINDOWS = tuple(range(20, 30))
    spoke_by_size: dict[str, dict[str, Any]] = {}
    for size in c50.TRAIN_WINDOW_SIZES:
        key = str(size)
        spoke_by_size[key] = c50.evaluate_spoke_size(spokes, targets, starts, ends, size)

    active_all = c26.active_qs(primes, max(Y_GRID))
    active_index = 0
    cells: list[dict[str, Any]] = []

    for y in Y_GRID:
        cell_started = time.perf_counter()
        while active_index < len(active_all) and active_all[active_index] <= y:
            c26.mark_q(masks, active_all[active_index])
            active_index += 1
        q_count = active_index
        invariants_ok = True
        real_masks = [masks[turn] for turn in turns]
        real_by_size: dict[str, dict[str, Any]] = {}
        for size in c50.TRAIN_WINDOW_SIZES:
            key = str(size)
            real_by_size[key] = c50.evaluate_mask_size(
                spokes,
                targets,
                real_masks,
                starts,
                ends,
                spoke_by_size[key]["fold_losses"],
                size,
            )
        controls = [
            c50.evaluate_control_family(
                name,
                spokes,
                targets,
                real_masks,
                starts,
                ends,
                spoke_by_size,
                real_by_size,
            )
            for name in ("shuffle_global", "shuffle_by_spoke")
        ]
        protocol = protocol_rows(spoke_by_size, real_by_size, controls, q_count)
        rows = {str(row["horizon"]): row for row in protocol["signature_rows"]}
        cell = {
            "y": y,
            "q_count": q_count,
            "sample_invariants_ok": invariants_ok,
            "mask_distinct_states": len(set(real_masks)),
            "mask_dead_mean": sum(mask.bit_count() for mask in real_masks) / len(real_masks),
            "real": {
                "spoke_by_size": spoke_by_size,
                "mask8_by_size": real_by_size,
            },
            "controls": controls,
            "protocol_metrics": protocol,
            "B_excesso": {key: rows[key]["B_excesso_bits"] for key in ("5", "10")},
            "B_excesso_per_q": {key: rows[key]["B_excesso_per_q_bits"] for key in ("5", "10")},
            "seconds": time.perf_counter() - cell_started,
        }
        cells.append(cell)
        checkpoint = {
            "status": "EM_EXECUCAO",
            "environment": environment,
            "ground_truth": ground_truth,
            "sampler_ground_truth": sampling_gate,
            "pi_300m_ok": pi_300m_ok,
            "parameters": {
                "limit": LIMIT,
                "y_grid": Y_GRID,
                "sample_per_window": c50.SAMPLE_PER_WINDOW,
                "test_windows": c50.TEST_WINDOWS,
                "train_window_sizes": c50.TRAIN_WINDOW_SIZES,
                "seeds": c50.SEEDS,
                "lambda": c50.LAMBDA,
            },
            "sample_signature": sample_signature,
            "cells": cells,
            "elapsed_seconds": time.perf_counter() - started,
        }
        write_json(CHECKPOINT, checkpoint)
        print(
            f"[CELL] y={y} q={q_count} "
            f"B5={cell['B_excesso']['5']:.9f} B10={cell['B_excesso']['10']:.9f} "
            f"states={cell['mask_distinct_states']} sec={cell['seconds']:.2f}",
            flush=True,
        )

    b5 = [cell["B_excesso"]["5"] for cell in cells]
    b10 = [cell["B_excesso"]["10"] for cell in cells]
    ratios = {"5": finite_ratio(b5), "10": finite_ratio(b10)}
    monotone = {
        "5": sum(b >= a for a, b in zip(b5, b5[1:])),
        "10": sum(b >= a for a, b in zip(b10, b10[1:])),
        "comparisons": len(Y_GRID) - 1,
    }
    historical_cell = next(cell for cell in cells if cell["y"] == 11691)
    historical_reproduction = {}
    for horizon in ("5", "10"):
        obtained = historical_cell["B_excesso"][horizon]
        expected = HISTORICAL[horizon]
        historical_reproduction[horizon] = {
            "expected_rounded": expected,
            "obtained": obtained,
            "absolute_error": abs(obtained - expected),
            "passed_5e_6": abs(obtained - expected) <= 5e-6,
        }
    historical_ok = all(row["passed_5e_6"] for row in historical_reproduction.values())
    positive = all(value > 0 and math.isfinite(value) for value in b5 + b10)
    death_ha = positive and historical_ok and any(
        ratio is not None and ratio > 2 for ratio in ratios.values()
    )
    prediction_both = positive and historical_ok and all(
        ratio is not None and ratio > 2 for ratio in ratios.values()
    )
    support_stability = positive and historical_ok and all(
        ratio is not None and ratio <= 1.25 for ratio in ratios.values()
    )
    if death_ha:
        verdict = "H-A_REFUTADA"
    elif support_stability:
        verdict = "ESTABILIDADE_RESTRITA_APOIADA"
    else:
        verdict = "INCONCLUSIVO"
    _, peak_bytes = tracemalloc.get_traced_memory()
    report = {
        "status": "PASSOU" if historical_ok and positive else "INCONCLUSIVO",
        "verdict_pre_registered": verdict,
        "rigor": "R1_exploratorio",
        "environment": environment,
        "ground_truth": ground_truth,
        "sampler_ground_truth": sampling_gate,
        "pi_300m": {
            "expected": c41.PI_REFERENCE,
            "obtained": len(primes),
            "passed": pi_300m_ok,
        },
        "parameters": {
            "limit": LIMIT,
            "y_grid": Y_GRID,
            "sample_per_window": c50.SAMPLE_PER_WINDOW,
            "test_windows": c50.TEST_WINDOWS,
            "train_window_sizes": c50.TRAIN_WINDOW_SIZES,
            "seeds": c50.SEEDS,
            "lambda": c50.LAMBDA,
            "controls": ["shuffle_global", "shuffle_by_spoke"],
        },
        "sample_signature": sample_signature,
        "cells": cells,
        "summary": {
            "ratios_max_min": ratios,
            "monotone_adjacent_non_decreasing": monotone,
            "all_B_positive": positive,
            "historical_reproduction": historical_reproduction,
            "historical_reproduction_ok": historical_ok,
            "death_H_A": death_ha,
            "prediction_ratio_gt_2_both": prediction_both,
            "support_restricted_stability": support_stability,
        },
        "anomalies": {
            "sign_crossing": not positive,
            "non_monotone_horizons": [
                horizon for horizon in ("5", "10")
                if monotone[horizon] < monotone["comparisons"]
            ],
            "historical_divergence": not historical_ok,
        },
        "runtime": {
            "seconds": time.perf_counter() - started,
            "tracemalloc_peak_mib": peak_bytes / (2**20),
        },
        "traceability": {
            "wrapper": str(FILE.relative_to(REPO)),
            "checkpoint": str(CHECKPOINT.relative_to(REPO)),
            "original_code_unchanged": True,
            "semantic_change": "q_cut varied directly; all C50 folds, sampled indices, smoothing and controls fixed",
            "memory_bounded_sampler": "two passes; exact equality with literal C26/C41/C50 pipeline verified at 1e6",
            "attempt_1": "stopped before any y cell at 5.16 GiB RSS, above the pre-registered 4 GiB cap",
        },
    }
    write_json(FINAL_REPORT, report)
    write_json(CHECKPOINT, {**report, "status": "CONCLUIDO"})
    print("[RESULTADO]", json.dumps(report["summary"], ensure_ascii=True), flush=True)
    print("[VALIDACAO]", flush=True)
    print("hipotese: B_excesso original depende fortemente de y", flush=True)
    print(f"arquivo_teste: {FILE.relative_to(REPO)}", flush=True)
    print(f"entrada: N={LIMIT}, y={Y_GRID}", flush=True)
    print("resultado_esperado: max/min > 2 nos dois horizontes", flush=True)
    print(f"resultado_obtido: ratios={ratios}", flush=True)
    print(f"status: {verdict}", flush=True)
    print("nivel_rigor: R1", flush=True)
    return 0 if historical_ok and positive else 3


if __name__ == "__main__":
    raise SystemExit(main())
