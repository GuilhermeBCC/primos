#!/usr/bin/env python3
"""C73: controle alternativo independente por bucket de gap anterior.

Objetivo:
    testar se o sinal de mask8 sobre classes locais de gaps sobrevive a um
    controle negativo mais fino que C71.

Controle:
    shuffle agregado full-data preservando, em cada bucket:

    - janela;
    - spoke;
    - gap_prior_bin;
    - marginal de mask8;
    - marginal da classe do gap atual.

Esse controle ataca a explicacao alternativa de que mask8 estaria apenas
reproduzindo uma mistura local simples associada ao spoke, a janela e ao gap
anterior.

Escopo inicial:
    N=200M, alpha=0.675, horizontes 5 e 10, 20 seeds.
"""

from __future__ import annotations

import json
import random
import sys
from array import array
from math import log2, sqrt
from pathlib import Path
from time import perf_counter

import c26_alpha_fixo_10m_50m as c26
import c35_reproducao_200m_blocos_paridade as c35
import c50_controle_negativo_mask8_300m as c50
import c66_auditar_controle_esperado_vs_seeds_50m as c66


DATE = "2026-05-15"
BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
JSON_OUT = RESULTS / f"c73_controle_prior_gap_bin_200m_alpha0675_{DATE}.json"
MD_OUT = RESULTS / f"c73_controle_prior_gap_bin_200m_alpha0675_{DATE}.md"
CONTROL_ID = "C73"
STATUS_OK = "C73_CONTROLE_PRIOR_GAP_BIN_200M_ALPHA0675_OK"
STATUS_INCONCLUSIVE = "C73_CONTROLE_PRIOR_GAP_BIN_INCONCLUSIVO"
NEXT_STEP_TEXT = (
    "Se este controle passar em duas celulas auditadas por C71, considerar uma auditoria curta do "
    "escopo reforcado. Caso contrario, repetir em `N=300M`, `alpha=0.675`, antes de atualizar "
    "status global."
)

LIMIT = c35.LIMIT
PI_REFERENCE = c35.PI_REFERENCE
WINDOW_COUNT = c35.WINDOW_COUNT
WINDOW_SIZE = c35.WINDOW_SIZE
ALPHA = 0.675
TEST_WINDOWS = tuple(range(10, 20))
TRAIN_WINDOW_SIZES = (5, 10)
SEEDS = tuple(range(1, 21))

CLASS_COUNT = c50.CLASS_COUNT
SPOKE_STATE_COUNT = c50.SPOKE_STATE_COUNT
MASK_STATE_COUNT = c50.MASK_STATE_COUNT
SPOKE_TO_INDEX = c50.SPOKE_TO_INDEX
LAMBDA = c50.LAMBDA
PRIOR_ALPHA = 1.0

# Bins deliberately coarse: they preserve local memory without making buckets
# so sparse that the control degenerates into the real contingency table.
PRIOR_GAP_BIN_LABELS = (
    "start",
    "gap_2_6",
    "gap_8_12",
    "gap_14_20",
    "gap_22_36",
    "gap_38_plus",
)
PRIOR_GAP_BIN_COUNT = len(PRIOR_GAP_BIN_LABELS)
MASK_CLASS_SIZE = MASK_STATE_COUNT * CLASS_COUNT
SPOKE_CLASS_SIZE = SPOKE_STATE_COUNT * CLASS_COUNT


def scale_label(limit: int) -> str:
    if limit % 1_000_000 == 0:
        return f"{limit // 1_000_000}M"
    return str(limit)


def zero_u32(size: int) -> array:
    return array("I", [0]) * size


def summarize(values: list[float]) -> dict[str, float]:
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return {
        "mean": mean,
        "std": sqrt(variance),
        "min": min(values),
        "max": max(values),
    }


def window_index(t: int, spoke: int) -> int:
    n = t * c26.WHEEL + spoke
    idx = n // WINDOW_SIZE
    return min(idx, WINDOW_COUNT - 1)


def prior_gap_bin(gap: int | None) -> int:
    if gap is None:
        return 0
    if gap <= 6:
        return 1
    if gap <= 12:
        return 2
    if gap <= 20:
        return 3
    if gap <= 36:
        return 4
    return 5


def prior_from_counts(prior_counts: list[float], train_total: float) -> list[float]:
    denom = train_total + PRIOR_ALPHA * CLASS_COUNT
    return [(count + PRIOR_ALPHA) / denom for count in prior_counts]


def count_sampled_classes(sampled: list[int], class_counts: list[int]) -> list[int]:
    out = [0] * CLASS_COUNT
    if not sampled:
        return out
    sampled.sort()
    cls = 0
    cumulative = class_counts[0]
    for value in sampled:
        while value >= cumulative:
            cls += 1
            cumulative += class_counts[cls]
        out[cls] += 1
    return out


def draw_row_counts(row_total: int, remaining_class_counts: list[int], rng: random.Random) -> list[int]:
    remaining_total = sum(remaining_class_counts)
    if row_total == 0:
        return [0] * CLASS_COUNT
    if row_total == remaining_total:
        selected = list(remaining_class_counts)
        for cls in range(CLASS_COUNT):
            remaining_class_counts[cls] = 0
        return selected
    if row_total <= remaining_total - row_total:
        sampled = rng.sample(range(remaining_total), row_total)
        selected = count_sampled_classes(sampled, remaining_class_counts)
        for cls in range(CLASS_COUNT):
            remaining_class_counts[cls] -= selected[cls]
        return selected

    excluded_total = remaining_total - row_total
    sampled = rng.sample(range(remaining_total), excluded_total)
    excluded = count_sampled_classes(sampled, remaining_class_counts)
    selected = [remaining_class_counts[cls] - excluded[cls] for cls in range(CLASS_COUNT)]
    for cls in range(CLASS_COUNT):
        remaining_class_counts[cls] = excluded[cls]
    return selected


def build_count_windows(primes: list[int], masks: bytearray) -> dict[str, object]:
    mask_counts = [zero_u32(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    spoke_counts = [zero_u32(SPOKE_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    class_counts = [zero_u32(CLASS_COUNT) for _ in range(WINDOW_COUNT)]

    bucket_count = SPOKE_STATE_COUNT * PRIOR_GAP_BIN_COUNT
    bucket_mask_marginals = [
        [zero_u32(256) for _ in range(bucket_count)]
        for _ in range(WINDOW_COUNT)
    ]
    bucket_class_marginals = [
        [zero_u32(CLASS_COUNT) for _ in range(bucket_count)]
        for _ in range(WINDOW_COUNT)
    ]
    bucket_totals = [
        zero_u32(bucket_count)
        for _ in range(WINDOW_COUNT)
    ]
    window_totals = [0] * WINDOW_COUNT
    prior_bin_totals = [0] * PRIOR_GAP_BIN_COUNT

    prev_gap: int | None = None
    for idx in range(1, len(primes) - 1):
        p = primes[idx]
        nxt = primes[idx + 1]
        if p <= c26.WHEEL or nxt > LIMIT:
            prev_gap = nxt - p
            continue
        spoke = p % c26.WHEEL
        spoke_idx = SPOKE_TO_INDEX.get(spoke)
        if spoke_idx is None:
            prev_gap = nxt - p
            continue

        t = p // c26.WHEEL
        cls = c50.gap_class_index(nxt - p)
        window = window_index(t, spoke)
        mask = masks[t]
        mask_state = spoke_idx * 256 + mask
        prior_bin = prior_gap_bin(prev_gap)
        bucket = spoke_idx * PRIOR_GAP_BIN_COUNT + prior_bin

        mask_counts[window][mask_state * CLASS_COUNT + cls] += 1
        spoke_counts[window][spoke_idx * CLASS_COUNT + cls] += 1
        class_counts[window][cls] += 1
        bucket_mask_marginals[window][bucket][mask] += 1
        bucket_class_marginals[window][bucket][cls] += 1
        bucket_totals[window][bucket] += 1
        window_totals[window] += 1
        prior_bin_totals[prior_bin] += 1
        prev_gap = nxt - p

    return {
        "mask_counts": mask_counts,
        "spoke_counts": spoke_counts,
        "class_counts": class_counts,
        "bucket_mask_marginals": bucket_mask_marginals,
        "bucket_class_marginals": bucket_class_marginals,
        "bucket_totals": bucket_totals,
        "window_totals": window_totals,
        "prior_bin_totals": prior_bin_totals,
    }


def build_random_prior_gap_bin_counts(counts: dict[str, object], seed: int) -> list[array]:
    rng = random.Random(seed)
    randomized = [zero_u32(MASK_CLASS_SIZE) for _ in range(WINDOW_COUNT)]
    bucket_mask_marginals = counts["bucket_mask_marginals"]
    bucket_class_marginals = counts["bucket_class_marginals"]
    bucket_count = SPOKE_STATE_COUNT * PRIOR_GAP_BIN_COUNT

    for window in range(WINDOW_COUNT):
        for bucket in range(bucket_count):
            spoke_idx = bucket // PRIOR_GAP_BIN_COUNT
            mask_values = [
                mask
                for mask in range(256)
                if bucket_mask_marginals[window][bucket][mask]
            ]
            remaining_class_counts = [
                bucket_class_marginals[window][bucket][cls]
                for cls in range(CLASS_COUNT)
            ]
            for offset, mask in enumerate(mask_values):
                row_total = bucket_mask_marginals[window][bucket][mask]
                if offset == len(mask_values) - 1:
                    selected = remaining_class_counts
                    remaining_class_counts = [0] * CLASS_COUNT
                else:
                    selected = draw_row_counts(row_total, remaining_class_counts, rng)
                out_base = (spoke_idx * 256 + mask) * CLASS_COUNT
                for cls, value in enumerate(selected):
                    if value:
                        randomized[window][out_base + cls] += value
    return randomized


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


def evaluate_by_size(
    window_counts: list[array],
    class_counts: list[array],
    state_count: int,
) -> dict[str, dict[str, object]]:
    return {
        str(size): evaluate_model(window_counts, class_counts, state_count, size)
        for size in TRAIN_WINDOW_SIZES
    }


def metrics_from_control(
    spoke_by_size: dict[str, dict[str, object]],
    real_by_size: dict[str, dict[str, object]],
    control_by_size: dict[str, dict[str, object]],
    q_count: int,
) -> list[dict[str, float]]:
    rows = []
    for size in TRAIN_WINDOW_SIZES:
        key = str(size)
        l_base = spoke_by_size[key]["log_loss_bits"]["mean"]
        l_real = real_by_size[key]["log_loss_bits"]["mean"]
        l_control = control_by_size[key]["log_loss_bits"]["mean"]
        b_raw = l_base - l_real
        b_ctrl = l_base - l_control
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "horizon": size,
                "L_spoke_bits": l_base,
                "L_mask8_bits": l_real,
                "L_control_bits": l_control,
                "B_raw_bits": b_raw,
                "B_ctrl_bits": b_ctrl,
                "B_excesso_bits": b_excesso,
                "B_excesso_per_q_bits": b_excesso / q_count,
            }
        )
    return rows


def row_table(rows: list[dict[str, object]]) -> str:
    lines = [
        "| horizonte | `B_excesso_mean` | std | min | max | `B_excesso/q` mean | real vence max seed |",
        "|---:|---:|---:|---:|---:|---:|---|",
    ]
    for row in rows:
        b = row["random_B_excesso_bits"]
        q = row["random_B_excesso_per_q_bits"]
        lines.append(
            "| {h} | {mean:.6f} | {std:.6f} | {minv:.6f} | {maxv:.6f} | {perq:.9f} | {beats} |".format(
                h=row["horizon"],
                mean=b["mean"],
                std=b["std"],
                minv=b["min"],
                maxv=b["max"],
                perq=q["mean"],
                beats="sim" if row["real_beats_control_max"] else "nao",
            )
        )
    return "\n".join(lines)


def run() -> dict[str, object]:
    started = perf_counter()
    print(f"[{CONTROL_ID}] preparando sieve N={scale_label(LIMIT)}", file=sys.stderr, flush=True)
    primes, _is_prime = c26.sieve_primes(LIMIT)
    after_sieve = perf_counter()

    q_cut = c26.q_cut_for_alpha(LIMIT, ALPHA)
    active_qs = c26.active_qs(primes, q_cut)
    masks = bytearray(LIMIT // c26.WHEEL + 1)
    print(f"[{CONTROL_ID}] alpha={ALPHA} Q={q_cut} q_count={len(active_qs)}", file=sys.stderr, flush=True)
    for q in active_qs:
        c26.mark_q(masks, q)
    after_masks = perf_counter()

    counts = build_count_windows(primes, masks)
    after_counts = perf_counter()

    spoke_by_size = {}
    real_by_size = {}
    for size in TRAIN_WINDOW_SIZES:
        print(f"[{CONTROL_ID}] real horizonte={size}", file=sys.stderr, flush=True)
        key = str(size)
        spoke_by_size[key] = evaluate_model(
            counts["spoke_counts"], counts["class_counts"], SPOKE_STATE_COUNT, size
        )
        real_by_size[key] = evaluate_model(
            counts["mask_counts"], counts["class_counts"], MASK_STATE_COUNT, size
        )

    seed_rows_by_horizon = {size: [] for size in TRAIN_WINDOW_SIZES}
    for seed in SEEDS:
        print(f"[{CONTROL_ID}] controle prior_gap_bin seed={seed}", file=sys.stderr, flush=True)
        random_counts = build_random_prior_gap_bin_counts(counts, seed)
        control_by_size = evaluate_by_size(random_counts, counts["class_counts"], MASK_STATE_COUNT)
        for row in metrics_from_control(spoke_by_size, real_by_size, control_by_size, len(active_qs)):
            seed_rows_by_horizon[row["horizon"]].append(
                {
                    "seed": seed,
                    "L_control_bits": row["L_control_bits"],
                    "B_ctrl_bits": row["B_ctrl_bits"],
                    "B_excesso_bits": row["B_excesso_bits"],
                    "B_excesso_per_q_bits": row["B_excesso_per_q_bits"],
                }
            )
    after_control = perf_counter()

    comparison_rows = []
    for size in TRAIN_WINDOW_SIZES:
        seed_rows = seed_rows_by_horizon[size]
        random_b = [row["B_excesso_bits"] for row in seed_rows]
        random_l = [row["L_control_bits"] for row in seed_rows]
        random_per_q = [row["B_excesso_per_q_bits"] for row in seed_rows]
        b_stats = summarize(random_b)
        l_stats = summarize(random_l)
        per_q_stats = summarize(random_per_q)
        l_real = real_by_size[str(size)]["log_loss_bits"]["mean"]
        comparison_rows.append(
            {
                "horizon": size,
                "L_spoke_bits": spoke_by_size[str(size)]["log_loss_bits"]["mean"],
                "L_mask8_bits": l_real,
                "random_L_control_bits": l_stats,
                "random_B_excesso_bits": b_stats,
                "random_B_excesso_per_q_bits": per_q_stats,
                "real_beats_control_max": b_stats["min"] > 0,
                "random_all_positive": all(value > 0 for value in random_b),
            }
        )

    checks = {
        "pi_reference_ok": len(primes) == PI_REFERENCE,
        "alpha_expected_ok": ALPHA == 0.675,
        "full_data_used": sum(counts["window_totals"]) > 10_000_000,
        "seed_count_20": len(SEEDS) == 20,
        "prior_gap_bins_used": len([x for x in counts["prior_bin_totals"] if x > 0]) >= 5,
        "random_B_excesso_positive_all_horizons": all(
            row["random_all_positive"] for row in comparison_rows
        ),
        "real_beats_control_max_all_horizons": all(
            row["real_beats_control_max"] for row in comparison_rows
        ),
        "B_excesso_per_q_positive_all_horizons": all(
            row["random_B_excesso_per_q_bits"]["min"] > 0 for row in comparison_rows
        ),
    }
    status = STATUS_OK if all(checks.values()) else STATUS_INCONCLUSIVE
    finished = perf_counter()
    return {
        "status": status,
        "limit": LIMIT,
        "pi_reference": PI_REFERENCE,
        "prime_count": len(primes),
        "alpha": ALPHA,
        "q_cut": q_cut,
        "q_count": len(active_qs),
        "window_count": WINDOW_COUNT,
        "window_size": WINDOW_SIZE,
        "test_windows": TEST_WINDOWS,
        "train_window_sizes": TRAIN_WINDOW_SIZES,
        "seeds": SEEDS,
        "lambda": LAMBDA,
        "control": "shuffle agregado full-data por bucket (janela, spoke, gap_prior_bin)",
        "prior_gap_bins": {
            "labels": PRIOR_GAP_BIN_LABELS,
            "totals": counts["prior_bin_totals"],
        },
        "total_gap_records_full_data": sum(counts["window_totals"]),
        "window_totals": counts["window_totals"],
        "spoke_by_size": spoke_by_size,
        "mask8_by_size": real_by_size,
        "comparison_rows": comparison_rows,
        "checks": checks,
        "timing_seconds": {
            "sieve": after_sieve - started,
            "mark_masks": after_masks - after_sieve,
            "build_counts": after_counts - after_masks,
            "control_evaluation": after_control - after_counts,
            "total": finished - started,
        },
        "limitations": [
            f"executado para uma celula: N={scale_label(LIMIT)}, alpha={ALPHA}",
            "controle por gap anterior nao substitui terceira escala",
            "controle por assinatura deslocada temporalmente ainda nao executado",
            "controle marginal estratificado independente ainda nao executado",
        ],
    }


def write_markdown(result: dict[str, object]) -> None:
    scale = scale_label(result["limit"])
    md = f"""# {CONTROL_ID} — Controle Alternativo por Gap Anterior

## Autor

Guilherme Farias Lima

## Status

{result["status"]}

## Nivel de Rigor

R2 forte para uma celula full-data (`N={scale}`, `alpha={result["alpha"]}`).

Nao promove R3 geral.

## Hipotese

Se a informacao operacional de `mask8` nao for apenas efeito de marginais locais simples, entao o
sinal deve sobreviver a um controle que preserve `(janela, spoke, gap_prior_bin)` e embaralhe a
associacao entre `mask8` e classe do gap atual dentro desses buckets.

## Predicao

Esperava-se observar `B_excesso > 0` e `B_excesso/q > 0` nos horizontes 5 e 10, com a assinatura real
vencendo o maximo das 20 seeds do controle.

## Desenho

| parametro | valor |
|---|---:|
| N | `{scale}` |
| ground truth | `pi({scale})={result["pi_reference"]}` |
| alpha | `{result["alpha"]}` |
| q_count | `{result["q_count"]}` |
| gaps full-data | `{result["total_gap_records_full_data"]}` |
| controle | `(janela, spoke, gap_prior_bin)` |
| seeds | `20` |
| horizontes | `5`, `10` |

Bins de gap anterior:

| bin | total |
|---|---:|
"""
    for label, total in zip(PRIOR_GAP_BIN_LABELS, result["prior_gap_bins"]["totals"]):
        md += f"| `{label}` | {total} |\n"

    md += f"""
## Resultado

{row_table(result["comparison_rows"])}

## Checks

| check | status |
|---|---|
"""
    for key, value in result["checks"].items():
        md += f"| `{key}` | {'passou' if value else 'falhou'} |\n"

    md += f"""
## Interpretacao

O controle {CONTROL_ID} e mais forte que o controle agregado de C71 para a explicacao alternativa ligada a
memoria local simples, porque preserva tambem uma discretizacao do gap anterior dentro de cada
janela e spoke.

Se o status for `OK`, a leitura correta e restrita:

```txt
em N={scale}, alpha={result["alpha"]}, mask8 mantem informacao operacional positiva mesmo contra
controle full-data por (janela, spoke, gap_prior_bin).
```

Isso fortalece a interpretacao informacional, mas ainda nao prova lei geral dos gaps.

## Red Team

**Possivel contraexemplo:** o sinal pode colapsar em `N=300M`, `alpha=0.70`, com bins mais finos ou
com assinatura deslocada temporalmente.

**Risco de artefato:** medio/baixo para esta celula, pois ha 20 seeds e full-data. Ainda e uma unica
celula.

**Metrica mede o avanco real?** Parcial. Mede log-loss operacional fora da amostra, nao prova
mecanismo matematico geral.

## Custo

| etapa | segundos |
|---|---:|
| crivo | {result["timing_seconds"]["sieve"]:.2f} |
| marcar mascaras | {result["timing_seconds"]["mark_masks"]:.2f} |
| construir contagens | {result["timing_seconds"]["build_counts"]:.2f} |
| avaliar controle | {result["timing_seconds"]["control_evaluation"]:.2f} |
| total | {result["timing_seconds"]["total"]:.2f} |

## Proximo Passo

{NEXT_STEP_TEXT}
"""
    MD_OUT.write_text(md, encoding="utf-8")


def main() -> None:
    result = run()
    JSON_OUT.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    write_markdown(result)
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
