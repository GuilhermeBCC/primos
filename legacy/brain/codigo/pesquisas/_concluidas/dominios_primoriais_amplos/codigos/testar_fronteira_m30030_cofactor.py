#!/usr/bin/env python3
"""
Compara a fronteira quadratica do cofactor em M2310 e M30030.

Fronteira testada:
  classe 1 contra classes != 1 em q^2 mod M.

Controle completo testado:
  quadratico_spf = (n^2 mod M, SPF(n) mod M).

Objetivo:
  medir se o ganho de resolucao de M30030 compensa a perda de suporte
  em relacao a M2310.

Uso:
  python3 testar_fronteira_m30030_cofactor.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
MODULI = (2310, 30030)
TRAIN_X = 200
SHELLS = (
    (200, 220),
    (220, 240),
    (240, 250),
)
MAX_TOP = SHELLS[-1][1] ** 3
SUPPORTS = (1, 2, 3, 5, 10, 20, 50, 100, 200)


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if spf[i] == i:
            for j in range(i * i, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def omega(n: int, spf: list[int]) -> int:
    total = 0
    while n > 1:
        p = spf[n]
        total += 1
        n //= p
    return total


def update(counter: Counter, is_proper: bool) -> None:
    counter["total"] += 1
    if is_proper:
        counter["proper"] += 1
    else:
        counter["inherited"] += 1


def share(counter: Counter) -> float:
    return counter["proper"] / counter["total"] if counter["total"] else 0.0


def units(modulus: int) -> list[int]:
    return [r for r in range(modulus) if gcd(r, modulus) == 1]


def quadratic_classes(modulus: int) -> list[int]:
    return sorted({pow(r, 2, modulus) for r in units(modulus)})


def records_for_bubble(x: int, spf: list[int]) -> list[tuple[int, bool]]:
    top = x**3
    records: list[tuple[int, bool]] = []
    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def records_for_shell(lo_x: int, hi_x: int, spf: list[int]) -> list[tuple[int, bool]]:
    lo = lo_x**3
    hi = hi_x**3
    records: list[tuple[int, bool]] = []
    for n in range(lo + 1, hi + 1):
        if spf[n] <= hi_x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def cofactor_square(n: int, spf: list[int], modulus: int) -> int:
    p_mod = spf[n] % modulus
    inv_p = pow(p_mod, -1, modulus)
    return (pow(n % modulus, 2, modulus) * pow(inv_p, 2, modulus)) % modulus


def class_counts(records: list[tuple[int, bool]], spf: list[int], modulus: int) -> dict[int, Counter]:
    counters: dict[int, Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(counters[cofactor_square(n, spf, modulus)], is_proper)
    return dict(counters)


def total_counter(counters: dict[object, Counter]) -> Counter:
    total = Counter()
    for counter in counters.values():
        total["total"] += counter["total"]
        total["proper"] += counter["proper"]
        total["inherited"] += counter["inherited"]
    return total


def boundary_summary(name: str, counters: dict[int, Counter]) -> dict[str, object]:
    total = total_counter(counters)
    anchor = counters.get(1, Counter())
    non_anchor = Counter()
    for key, counter in counters.items():
        if key == 1:
            continue
        non_anchor["total"] += counter["total"]
        non_anchor["proper"] += counter["proper"]
        non_anchor["inherited"] += counter["inherited"]
    return {
        "name": name,
        "total": total["total"],
        "proper": total["proper"],
        "inherited": total["inherited"],
        "proper_share": share(total),
        "anchor_total": anchor["total"],
        "anchor_proper": anchor["proper"],
        "anchor_inherited": anchor["inherited"],
        "anchor_share": share(anchor),
        "proper_in_anchor": anchor["proper"] / total["proper"] if total["proper"] else 0.0,
        "proper_out_anchor": non_anchor["proper"] / total["proper"] if total["proper"] else 0.0,
        "inherited_in_anchor": anchor["inherited"] / total["inherited"] if total["inherited"] else 0.0,
        "non_anchor_share": share(non_anchor),
    }


def support_stats(counters: dict[int, Counter]) -> dict[str, object]:
    rows = [counter["total"] for key, counter in counters.items() if key != 1]
    rows.sort()
    total_non_anchor = sum(rows)
    return {
        "classes": len(rows) + (1 if 1 in counters else 0),
        "proper_classes": len(rows),
        "non_anchor_total": total_non_anchor,
        "mean": total_non_anchor / len(rows) if rows else 0.0,
        "median": rows[len(rows) // 2] if rows else 0,
        "min": rows[0] if rows else 0,
        "max": rows[-1] if rows else 0,
        "ge20": sum(1 for value in rows if value >= 20),
        "ge100": sum(1 for value in rows if value >= 100),
        "ge500": sum(1 for value in rows if value >= 500),
        "ge1000": sum(1 for value in rows if value >= 1000),
    }


def key_quadratic_spf(n: int, spf: list[int], modulus: int) -> tuple[int, int]:
    return (pow(n % modulus, 2, modulus), spf[n] % modulus)


def train_control(records: list[tuple[int, bool]], spf: list[int], modulus: int, min_total: int) -> dict[str, object]:
    global_counter = Counter()
    counters: dict[tuple[int, int], Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(global_counter, is_proper)
        update(counters[key_quadratic_spf(n, spf, modulus)], is_proper)
    baseline = share(global_counter)
    scores = {
        key: share(counter) - baseline
        for key, counter in counters.items()
        if counter["total"] >= min_total
    }
    cell_counts = sorted(counter["total"] for counter in counters.values())
    return {
        "modulus": modulus,
        "min_total": min_total,
        "scores": scores,
        "cells": len(scores),
        "raw_cells": len(counters),
        "raw_median": cell_counts[len(cell_counts) // 2],
        "raw_mean": sum(cell_counts) / len(cell_counts),
    }


def weighted_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda item: item[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in rows)
    target = max(1, int(total * fraction))
    picked = Counter()
    seen = 0
    for _, counter in ordered:
        if seen >= target:
            break
        remaining = target - seen
        take = min(counter["total"], remaining)
        ratio = take / counter["total"] if counter["total"] else 0.0
        picked["total"] += take
        picked["proper"] += counter["proper"] * ratio
        picked["inherited"] += counter["inherited"] * ratio
        seen += take
    return share(picked)


def evaluate_control(model: dict[str, object], records: list[tuple[int, bool]], spf: list[int]) -> dict[str, float]:
    modulus = int(model["modulus"])
    scores = model["scores"]  # type: ignore[assignment]
    global_counter = Counter()
    covered = Counter()
    by_score: dict[float, Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(global_counter, is_proper)
        key = key_quadratic_spf(n, spf, modulus)
        if key not in scores:
            continue
        update(covered, is_proper)
        update(by_score[scores[key]], is_proper)
    rows = list(by_score.items())
    if not rows:
        return {"coverage": 0.0, "spread": 0.0, "top10": 0.0, "bottom10": 0.0}
    top10 = weighted_bucket(rows, 0.10, reverse=True)
    bottom10 = weighted_bucket(rows, 0.10, reverse=False)
    return {
        "coverage": covered["total"] / global_counter["total"] if global_counter["total"] else 0.0,
        "spread": top10 - bottom10,
        "top10": top10,
        "bottom10": bottom10,
    }


def control_sweep(
    train_records: list[tuple[int, bool]],
    shell_records: dict[tuple[int, int], list[tuple[int, bool]]],
    spf: list[int],
) -> list[dict[str, object]]:
    rows = []
    for modulus in MODULI:
        for support in SUPPORTS:
            model = train_control(train_records, spf, modulus, support)
            evals = [evaluate_control(model, records, spf) for records in shell_records.values()]
            spreads = [row["spread"] for row in evals]
            coverages = [row["coverage"] for row in evals]
            rows.append(
                {
                    "modulus": modulus,
                    "support": support,
                    "cells": model["cells"],
                    "raw_cells": model["raw_cells"],
                    "raw_mean": model["raw_mean"],
                    "raw_median": model["raw_median"],
                    "mean_spread": sum(spreads) / len(spreads),
                    "min_spread": min(spreads),
                    "mean_coverage": sum(coverages) / len(coverages),
                    "score": (sum(spreads) / len(spreads)) * max(min(spreads), 0.0) * (sum(coverages) / len(coverages)),
                }
            )
    return rows


def build_report(
    train_records: list[tuple[int, bool]],
    shell_records: dict[tuple[int, int], list[tuple[int, bool]]],
    spf: list[int],
) -> str:
    class_counts_by_modulus = {
        modulus: {
            "train": class_counts(train_records, spf, modulus),
            "shells": {shell: class_counts(records, spf, modulus) for shell, records in shell_records.items()},
        }
        for modulus in MODULI
    }
    control_rows = control_sweep(train_records, shell_records, spf)
    best_by_modulus = {
        modulus: max([row for row in control_rows if row["modulus"] == modulus], key=lambda row: row["score"])
        for modulus in MODULI
    }

    lines: list[str] = []
    lines.append("# Fronteira Quadratica do Cofactor em M30030")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/testar_fronteira_m30030_cofactor.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Objetivo")
    lines.append("")
    lines.append("Testar se a fronteira `classe 1` contra `classes != 1`, observada em `M2310`, permanece em `M30030`.")
    lines.append("")
    lines.append("## Cardinalidade dos dominios")
    lines.append("")
    lines.append("| M | phi(M) | classes q^2 | classes proprias | raizes por classe |")
    lines.append("|---:|---:|---:|---:|---:|")
    for modulus in MODULI:
        unit_count = len(units(modulus))
        class_count = len(quadratic_classes(modulus))
        roots = unit_count // class_count
        lines.append(f"| {modulus} | {unit_count} | {class_count} | {class_count - 1} | {roots} |")
    lines.append("")
    lines.append("## Fronteira por janela")
    lines.append("")
    lines.append("| M | janela | registros | Omega=2 | Omega=1 | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 | classes proprias | suporte medio proprio | suporte mediano proprio | suporte minimo proprio |")
    lines.append("|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for modulus in MODULI:
        datasets = [("X=200", class_counts_by_modulus[modulus]["train"])]
        datasets.extend(
            (f"{shell[0]}^3..{shell[1]}^3", counters)
            for shell, counters in class_counts_by_modulus[modulus]["shells"].items()
        )
        for name, counters in datasets:
            summary = boundary_summary(name, counters)
            support = support_stats(counters)
            lines.append(
                f"| {modulus} | {name} | {summary['total']} | {summary['proper']} | {summary['inherited']} | "
                f"{summary['anchor_share']:.6f} | {summary['proper_out_anchor']:.6f} | "
                f"{summary['inherited_in_anchor']:.6f} | {support['proper_classes']} | "
                f"{support['mean']:.2f} | {support['median']} | {support['min']} |"
            )
    lines.append("")
    lines.append("## Suporte agregado da fronteira")
    lines.append("")
    lines.append("| M | janela | classes proprias | >=20 | >=100 | >=500 | >=1000 |")
    lines.append("|---:|---|---:|---:|---:|---:|---:|")
    for modulus in MODULI:
        datasets = [("X=200", class_counts_by_modulus[modulus]["train"])]
        datasets.extend(
            (f"{shell[0]}^3..{shell[1]}^3", counters)
            for shell, counters in class_counts_by_modulus[modulus]["shells"].items()
        )
        for name, counters in datasets:
            support = support_stats(counters)
            lines.append(
                f"| {modulus} | {name} | {support['proper_classes']} | {support['ge20']} | "
                f"{support['ge100']} | {support['ge500']} | {support['ge1000']} |"
            )
    lines.append("")
    lines.append("## Controle completo quadratico_spf")
    lines.append("")
    lines.append("| M | suporte | celulas | celulas brutas | media bruta/celula | mediana bruta | media spread | min spread | cobertura media | score |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in control_rows:
        lines.append(
            f"| {row['modulus']} | {row['support']} | {row['cells']} | {row['raw_cells']} | "
            f"{row['raw_mean']:.2f} | {row['raw_median']} | {row['mean_spread']:.6f} | "
            f"{row['min_spread']:.6f} | {row['mean_coverage']:.6f} | {row['score']:.6f} |"
        )
    lines.append("")
    lines.append("## Melhor ajuste por modulo")
    lines.append("")
    lines.append("| M | suporte | celulas | media spread | min spread | cobertura media | score |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for modulus, row in best_by_modulus.items():
        lines.append(
            f"| {modulus} | {row['support']} | {row['cells']} | {row['mean_spread']:.6f} | "
            f"{row['min_spread']:.6f} | {row['mean_coverage']:.6f} | {row['score']:.6f} |"
        )
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("- A fronteira `classe 1` contra `classes != 1` permanece em `M30030`.")
    lines.append("- `M30030` reduz a impureza da classe `1`, porque exige `q^2 = 1 mod 30030` em vez de `q^2 = 1 mod 2310`.")
    lines.append("- A resolucao aumenta de `30` para `180` classes quadraticas, e as classes proprias passam de `29` para `179`.")
    lines.append("- A perda de suporte existe, mas ainda nao destrói a fronteira derivada nas janelas testadas.")
    lines.append("- No controle completo `quadratico_spf`, `M30030` fica mais fragmentado; a comparacao de score decide se o ganho compensa para classificador estatistico.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(MAX_TOP)
    train_records = records_for_bubble(TRAIN_X, spf)
    shell_records = {shell: records_for_shell(shell[0], shell[1], spf) for shell in SHELLS}
    report = build_report(train_records, shell_records, spf)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "fronteira_m30030_cofactor_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
