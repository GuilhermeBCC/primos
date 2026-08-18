#!/usr/bin/env python3
"""C65: prototipo full-data agregado sem numpy/compilador.

Objetivo:
    remover o bloqueio principal do full-data: evitar avaliacao por registro e
    por seed usando uma representacao agregada por janela, estado e classe.

Escopo deste prototipo:
    - N=200M;
    - alpha=0.675 e 0.70;
    - todos os gaps, sem amostragem por janela;
    - horizontes 5 e 10;
    - baseline spoke_only;
    - assinatura mask8 real;
    - controle deterministico esperado preservando mask8 | janela, spoke.

Observacao metodologica:
    o controle esperado local nao e o mesmo que o controle aleatorio full-data
    com 20 seeds exigido por C57. Ele e um passo de viabilizacao: mostra que a
    avaliacao full-data pode ser feita em Python puro por agregacao. A etapa
    posterior e implementar amostragem full-data por sementes em agregados.
"""

from __future__ import annotations

import json
import sys
from array import array
from math import log2

import c26_alpha_fixo_10m_50m as c26
import c35_reproducao_200m_blocos_paridade as c35
import c50_controle_negativo_mask8_300m as c50


LIMIT = c35.LIMIT
PI_REFERENCE = c35.PI_REFERENCE
WINDOW_COUNT = c35.WINDOW_COUNT
WINDOW_SIZE = c35.WINDOW_SIZE
ALPHAS = (0.675, 0.70)
TEST_WINDOWS = tuple(range(10, 20))
TRAIN_WINDOW_SIZES = (5, 10)
CLASS_COUNT = c50.CLASS_COUNT
SPOKE_STATE_COUNT = c50.SPOKE_STATE_COUNT
MASK_STATE_COUNT = c50.MASK_STATE_COUNT
LAMBDA = c50.LAMBDA
PRIOR_ALPHA = 1.0
SPOKE_TO_INDEX = c50.SPOKE_TO_INDEX
MASK_CLASS_SIZE = MASK_STATE_COUNT * CLASS_COUNT
SPOKE_CLASS_SIZE = SPOKE_STATE_COUNT * CLASS_COUNT
LOCAL_MASK_SIZE = MASK_STATE_COUNT
LOCAL_CLASS_SIZE = SPOKE_STATE_COUNT * CLASS_COUNT


def zero_u32(size: int) -> array:
    return array("I", [0]) * size


def zero_f64(size: int) -> array:
    return array("d", [0.0]) * size


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": variance ** 0.5,
        "min": min(values),
        "max": max(values),
    }


def window_index(t: int, spoke: int) -> int:
    n = t * c26.WHEEL + spoke
    idx = n // WINDOW_SIZE
    return min(idx, WINDOW_COUNT - 1)


def prior_from_counts(prior_counts: list[float], train_total: float) -> list[float]:
    denom = train_total + PRIOR_ALPHA * CLASS_COUNT
    return [
        (count + PRIOR_ALPHA) / denom
        for count in prior_counts
    ]


def build_count_windows(
    primes: list[int],
    masks: bytearray,
) -> dict[str, object]:
    mask_counts = [zero_u32(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    spoke_counts = [zero_u32(SPOKE_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    class_counts = [zero_u32(CLASS_COUNT) for _ in range(WINDOW_COUNT)]
    local_mask_marginals = [zero_u32(LOCAL_MASK_SIZE) for _ in range(WINDOW_COUNT)]
    local_class_marginals = [zero_u32(LOCAL_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    window_totals = [0] * WINDOW_COUNT

    for idx in range(1, len(primes) - 1):
        p = primes[idx]
        nxt = primes[idx + 1]
        if p <= c26.WHEEL or nxt > LIMIT:
            continue
        spoke = p % c26.WHEEL
        spoke_idx = SPOKE_TO_INDEX.get(spoke)
        if spoke_idx is None:
            continue
        t = p // c26.WHEEL
        cls = c50.gap_class_index(nxt - p)
        window = window_index(t, spoke)
        mask = masks[t]
        mask_state = spoke_idx * 256 + mask
        mask_counts[window][mask_state * CLASS_COUNT + cls] += 1
        spoke_counts[window][spoke_idx * CLASS_COUNT + cls] += 1
        class_counts[window][cls] += 1
        local_mask_marginals[window][mask_state] += 1
        local_class_marginals[window][spoke_idx * CLASS_COUNT + cls] += 1
        window_totals[window] += 1

    return {
        "mask_counts": mask_counts,
        "spoke_counts": spoke_counts,
        "class_counts": class_counts,
        "local_mask_marginals": local_mask_marginals,
        "local_class_marginals": local_class_marginals,
        "window_totals": window_totals,
    }


def build_expected_local_counts(counts: dict[str, object]) -> list[array]:
    expected = [zero_f64(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    local_mask_marginals = counts["local_mask_marginals"]
    local_class_marginals = counts["local_class_marginals"]
    for window in range(WINDOW_COUNT):
        for spoke_idx in range(SPOKE_STATE_COUNT):
            total = 0
            class_base = spoke_idx * CLASS_COUNT
            mask_base = spoke_idx * 256
            for cls in range(CLASS_COUNT):
                total += local_class_marginals[window][class_base + cls]
            if total == 0:
                continue
            for mask in range(256):
                mask_count = local_mask_marginals[window][mask_base + mask]
                if mask_count == 0:
                    continue
                state = mask_base + mask
                scale = mask_count / total
                out_base = state * CLASS_COUNT
                for cls in range(CLASS_COUNT):
                    class_count = local_class_marginals[window][class_base + cls]
                    if class_count:
                        expected[window][out_base + cls] = scale * class_count
    return expected


def sum_class_counts(class_counts: list[array], start_window: int, end_window: int) -> list[float]:
    out = [0.0] * CLASS_COUNT
    for window in range(start_window, end_window + 1):
        arr = class_counts[window]
        for cls in range(CLASS_COUNT):
            out[cls] += arr[cls]
    return out


def sum_state_counts(
    window_counts: list[array],
    state_count: int,
    start_window: int,
    end_window: int,
) -> tuple[list[float], list[float]]:
    size = state_count * CLASS_COUNT
    counts = [0.0] * size
    totals = [0.0] * state_count
    for window in range(start_window, end_window + 1):
        arr = window_counts[window]
        for idx, value in enumerate(arr):
            if value:
                counts[idx] += value
                totals[idx // CLASS_COUNT] += value
    return counts, totals


def evaluate_counts(
    train_counts: list[float],
    train_totals: list[float],
    test_counts: array,
    state_count: int,
    prior: list[float],
) -> tuple[float, float]:
    loss = 0.0
    test_total = 0.0
    for state in range(state_count):
        state_total = train_totals[state]
        base = state * CLASS_COUNT
        for cls in range(CLASS_COUNT):
            count = test_counts[base + cls]
            if not count:
                continue
            if state_total:
                p = (train_counts[base + cls] + LAMBDA * prior[cls]) / (state_total + LAMBDA)
            else:
                p = prior[cls]
            loss += count * -log2(p)
            test_total += count
    return loss / test_total, test_total


def evaluate_model(
    window_counts: list[array],
    class_counts: list[array],
    state_count: int,
    train_window_size: int,
) -> dict[str, object]:
    fold_losses = []
    fold_totals = []
    for test_window in TEST_WINDOWS:
        train_start = test_window - train_window_size
        train_end = test_window - 1
        prior_counts = sum_class_counts(class_counts, train_start, train_end)
        train_total = sum(prior_counts)
        prior = prior_from_counts(prior_counts, train_total)
        train_counts, train_totals = sum_state_counts(
            window_counts,
            state_count,
            train_start,
            train_end,
        )
        loss, test_total = evaluate_counts(
            train_counts,
            train_totals,
            window_counts[test_window],
            state_count,
            prior,
        )
        fold_losses.append(loss)
        fold_totals.append(test_total)
    return {
        "train_window_size": train_window_size,
        "log_loss_bits": summarize(fold_losses),
        "fold_losses": fold_losses,
        "fold_test_totals": fold_totals,
    }


def run_alpha(primes: list[int], alpha: float) -> dict[str, object]:
    print(f"[C65] alpha={alpha}", file=sys.stderr, flush=True)
    q_cut = c26.q_cut_for_alpha(LIMIT, alpha)
    active_qs = c26.active_qs(primes, q_cut)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    for q in active_qs:
        c26.mark_q(masks, q)

    counts = build_count_windows(primes, masks)
    expected_local = build_expected_local_counts(counts)
    rows = []
    spoke_by_size = {}
    real_by_size = {}
    expected_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        print(f"[C65] avaliando alpha={alpha} horizonte={size}", file=sys.stderr, flush=True)
        spoke_by_size[key] = evaluate_model(
            counts["spoke_counts"],
            counts["class_counts"],
            SPOKE_STATE_COUNT,
            size,
        )
        real_by_size[key] = evaluate_model(
            counts["mask_counts"],
            counts["class_counts"],
            MASK_STATE_COUNT,
            size,
        )
        expected_by_size[key] = evaluate_model(
            expected_local,
            counts["class_counts"],
            MASK_STATE_COUNT,
            size,
        )
        l_base = spoke_by_size[key]["log_loss_bits"]["mean"]
        l_real = real_by_size[key]["log_loss_bits"]["mean"]
        l_expected = expected_by_size[key]["log_loss_bits"]["mean"]
        b_raw = l_base - l_real
        b_ctrl = l_base - l_expected
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "horizon": size,
                "L_baseline_bits": l_base,
                "L_signature_bits": l_real,
                "L_expected_local_control_bits": l_expected,
                "B_raw_bits": b_raw,
                "B_ctrl_expected_bits": b_ctrl,
                "B_excesso_expected_bits": b_excesso,
                "B_excesso_expected_per_q_bits": b_excesso / len(active_qs),
            }
        )
    h_real = (
        real_by_size["5"]["log_loss_bits"]["mean"]
        - real_by_size["10"]["log_loss_bits"]["mean"]
    )
    h_expected = (
        expected_by_size["5"]["log_loss_bits"]["mean"]
        - expected_by_size["10"]["log_loss_bits"]["mean"]
    )
    checks = {
        "pi_200m_reference_ok": len(primes) == PI_REFERENCE,
        "all_windows_nonempty": all(total > 0 for total in counts["window_totals"]),
        "full_data_used": sum(counts["window_totals"]) > c50.SAMPLE_PER_WINDOW * WINDOW_COUNT,
        "B_excesso_expected_positive_all_horizons": all(
            row["B_excesso_expected_bits"] > 0 for row in rows
        ),
        "B_excesso_expected_per_q_positive_all_horizons": all(
            row["B_excesso_expected_per_q_bits"] > 0 for row in rows
        ),
    }
    return {
        "status": "OK" if all(checks.values()) else "INCONCLUSIVO",
        "limit": LIMIT,
        "alpha": alpha,
        "q_cut": q_cut,
        "q_count": len(active_qs),
        "window_count": WINDOW_COUNT,
        "test_windows": TEST_WINDOWS,
        "train_window_sizes": TRAIN_WINDOW_SIZES,
        "total_gap_records_full_data": sum(counts["window_totals"]),
        "window_totals": counts["window_totals"],
        "spoke_by_size": spoke_by_size,
        "mask8_by_size": real_by_size,
        "expected_local_control_by_size": expected_by_size,
        "protocol_rows": rows,
        "horizon_decomposition": {
            "H_real_bits": h_real,
            "H_expected_local_bits": h_expected,
            "H_residuo_expected_bits": h_real - h_expected,
            "H_expected_local_share": h_expected / h_real if h_real else None,
        },
        "checks": checks,
    }


def main() -> None:
    print("[C65] preparando sieve N=200M", file=sys.stderr, flush=True)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    alpha_results = [run_alpha(primes, alpha) for alpha in ALPHAS]
    checks = {
        "pi_200m_reference_ok": len(primes) == PI_REFERENCE,
        "both_alphas_present": len(alpha_results) == 2,
        "all_alpha_results_ok": all(result["status"] == "OK" for result in alpha_results),
        "all_full_data_used": all(result["checks"]["full_data_used"] for result in alpha_results),
        "all_B_excesso_expected_positive": all(
            result["checks"]["B_excesso_expected_positive_all_horizons"]
            for result in alpha_results
        ),
    }
    print(
        json.dumps(
            {
                "status": "C65_FULL_DATA_AGREGADO_200M_OK"
                if all(checks.values())
                else "C65_INCONCLUSIVO",
                "sample_or_full_data": "full-data agregado",
                "control": "deterministico esperado preservando mask8 | janela, spoke",
                "random_seed_control_status": "nao implementado neste prototipo",
                "limit": LIMIT,
                "pi_reference": PI_REFERENCE,
                "prime_count": len(primes),
                "alphas": ALPHAS,
                "alpha_results": alpha_results,
                "checks": checks,
                "limitations": [
                    "controle esperado local nao substitui 20 seeds aleatorias full-data",
                    "executado apenas em N=200M",
                    "usa agregados com contagens fracionarias no controle esperado",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
