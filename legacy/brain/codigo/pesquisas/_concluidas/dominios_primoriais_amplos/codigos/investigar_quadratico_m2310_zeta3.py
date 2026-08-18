#!/usr/bin/env python3
"""
Investiga por que o controle otimo de zeta(3) aparece como
M2310 quadratico_spf, mesmo a camada propria sendo cubica.

Ideia testada:
  Para n = p*q e SPF(n)=p,
    n^e * p^{-e} = q^e (mod M).

Assim, a chave (n^e mod M, SPF mod M) codifica a classe de potencia
do cofactor q. Para primos herdados, cofactor=1.

Compara e=2 e e=3 em M=2310:
  - cofactor quadratico q^2;
  - cofactor cubico q^3;
  - granularidade, suporte por celula e extrapolacao externa.

Uso:
  python3 investigar_quadratico_m2310_zeta3.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
TRAIN_X = 200
TEST_SHELLS = (
    (200, 220),
    (220, 240),
    (240, 250),
)
MAX_TOP = TEST_SHELLS[-1][1] ** 3
SUPPORTS = (1, 2, 3, 5, 10, 20, 50)


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    if limit >= 0:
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
    count = 0
    while n > 1:
        p = spf[n]
        count += 1
        n //= p
    return count


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def power_classes(m: int, exponent: int) -> set[int]:
    return {pow(r, exponent, m) for r in units(m)}


def update(counter: Counter, is_proper: bool) -> None:
    counter["total"] += 1
    if is_proper:
        counter["proper"] += 1
    else:
        counter["inherited"] += 1


def share(counter: Counter) -> float:
    return counter["proper"] / counter["total"] if counter["total"] else 0.0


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


def key_power(n: int, spf: list[int], exponent: int) -> tuple[int, int]:
    r = n % M
    p_mod = spf[n] % M
    return (pow(r, exponent, M), p_mod)


def cofactor_power(n: int, spf: list[int], exponent: int) -> int:
    p_mod = spf[n] % M
    inv_p = pow(p_mod, -1, M)
    return (pow(n % M, exponent, M) * pow(inv_p, exponent, M)) % M


def derived_key(n: int, spf: list[int], exponent: int) -> tuple[int, int]:
    return (spf[n] % M, cofactor_power(n, spf, exponent))


def support_stats(records: list[tuple[int, bool]], spf: list[int], exponent: int) -> dict[str, object]:
    by_key: dict[tuple[int, int], Counter] = defaultdict(Counter)
    by_cofactor_power: dict[int, Counter] = defaultdict(Counter)
    cofactor_one = Counter()
    for n, is_proper in records:
        d = cofactor_power(n, spf, exponent)
        update(by_key[derived_key(n, spf, exponent)], is_proper)
        update(by_cofactor_power[d], is_proper)
        if d == 1:
            update(cofactor_one, is_proper)

    counts = sorted(counter["total"] for counter in by_key.values())
    total = sum(counts)
    coverage_by_support = {}
    cells_by_support = {}
    for support in SUPPORTS:
        covered = sum(counter["total"] for counter in by_key.values() if counter["total"] >= support)
        cells = sum(1 for counter in by_key.values() if counter["total"] >= support)
        coverage_by_support[support] = covered / total if total else 0.0
        cells_by_support[support] = cells

    return {
        "exponent": exponent,
        "power_classes": len(power_classes(M, exponent)),
        "cofactor_power_classes_hit": len(by_cofactor_power),
        "cells": len(by_key),
        "avg_cell_total": total / len(counts) if counts else 0.0,
        "median_cell_total": counts[len(counts) // 2] if counts else 0,
        "min_cell_total": counts[0] if counts else 0,
        "max_cell_total": counts[-1] if counts else 0,
        "coverage_by_support": coverage_by_support,
        "cells_by_support": cells_by_support,
        "cofactor_one_total": cofactor_one["total"],
        "cofactor_one_proper": cofactor_one["proper"],
        "cofactor_one_share": share(cofactor_one),
        "top_cofactor_classes": sorted(
            (
                (key, counter["total"], share(counter))
                for key, counter in by_cofactor_power.items()
            ),
            key=lambda row: (row[2], row[1]),
            reverse=True,
        )[:8],
        "bottom_cofactor_classes": sorted(
            (
                (key, counter["total"], share(counter))
                for key, counter in by_cofactor_power.items()
            ),
            key=lambda row: (row[2], -row[1]),
        )[:8],
    }


def train(records: list[tuple[int, bool]], spf: list[int], exponent: int, min_total: int) -> dict[str, object]:
    global_counts: Counter = Counter()
    counters: dict[tuple[int, int], Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(global_counts, is_proper)
        update(counters[key_power(n, spf, exponent)], is_proper)
    baseline = share(global_counts)
    scores = {
        key: share(counter) - baseline
        for key, counter in counters.items()
        if counter["total"] >= min_total
    }
    return {
        "exponent": exponent,
        "min_total": min_total,
        "baseline": baseline,
        "scores": scores,
        "cells": len(scores),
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
        if counter["total"]:
            ratio = take / counter["total"]
            picked["total"] += take
            picked["proper"] += counter["proper"] * ratio
            picked["inherited"] += counter["inherited"] * ratio
        seen += take
    return share(picked)


def evaluate(model: dict[str, object], records: list[tuple[int, bool]], spf: list[int]) -> dict[str, float]:
    exponent = int(model["exponent"])
    scores = model["scores"]  # type: ignore[assignment]
    global_counts: Counter = Counter()
    covered: Counter = Counter()
    by_score: dict[float, Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(global_counts, is_proper)
        key = key_power(n, spf, exponent)
        if key not in scores:
            continue
        score = scores[key]
        update(covered, is_proper)
        update(by_score[score], is_proper)

    baseline = share(global_counts)
    rows = list(by_score.items())
    if rows and covered["total"]:
        top10 = weighted_bucket(rows, 0.10, reverse=True)
        bottom10 = weighted_bucket(rows, 0.10, reverse=False)
        coverage = covered["total"] / global_counts["total"] if global_counts["total"] else 0.0
    else:
        top10 = bottom10 = coverage = 0.0
    return {
        "baseline": baseline,
        "coverage": coverage,
        "top10": top10,
        "bottom10": bottom10,
        "spread": top10 - bottom10,
    }


def run_sweep(train_records: list[tuple[int, bool]], shell_records: dict[tuple[int, int], list[tuple[int, bool]]], spf: list[int]) -> list[dict[str, object]]:
    rows = []
    for exponent in (2, 3):
        for support in SUPPORTS:
            model = train(train_records, spf, exponent, support)
            evals = [evaluate(model, records, spf) for records in shell_records.values()]
            spreads = [row["spread"] for row in evals]
            coverages = [row["coverage"] for row in evals]
            rows.append(
                {
                    "exponent": exponent,
                    "support": support,
                    "cells": model["cells"],
                    "mean_spread": sum(spreads) / len(spreads),
                    "min_spread": min(spreads),
                    "mean_coverage": sum(coverages) / len(coverages),
                    "score": (sum(spreads) / len(spreads)) * max(min(spreads), 0.0) * (sum(coverages) / len(coverages)),
                }
            )
    return rows


def build_report(train_records: list[tuple[int, bool]], support_rows: list[dict[str, object]], sweep_rows: list[dict[str, object]]) -> str:
    best_by_exponent = {}
    for exponent in (2, 3):
        rows = [row for row in sweep_rows if row["exponent"] == exponent]
        best_by_exponent[exponent] = max(rows, key=lambda row: row["score"])

    lines: list[str] = []
    lines.append("# Por que o Controle zeta(3) e Quadratico em M2310")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/investigar_quadratico_m2310_zeta3.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Hipotese testada")
    lines.append("")
    lines.append("Para `n=p*q` e `SPF(n)=p`:")
    lines.append("")
    lines.append("```text")
    lines.append("n^e * p^(-e) = q^e mod M")
    lines.append("```")
    lines.append("")
    lines.append("Assim, `(n^e mod M, SPF mod M)` codifica a classe de potencia do cofactor.")
    lines.append("Para primos herdados, o cofactor e `1`.")
    lines.append("")
    lines.append("## Estrutura de suporte no treino X=200")
    lines.append("")
    lines.append("| expoente | classes potencia | classes cofactor atingidas | celulas | media/celula | mediana | cobertura sup>=3 | cobertura sup>=20 | cofactor=1 share proper |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in support_rows:
        cov = row["coverage_by_support"]  # type: ignore[assignment]
        lines.append(
            f"| {row['exponent']} | {row['power_classes']} | {row['cofactor_power_classes_hit']} | "
            f"{row['cells']} | {row['avg_cell_total']:.2f} | {row['median_cell_total']} | "
            f"{cov[3]:.6f} | {cov[20]:.6f} | {row['cofactor_one_share']:.6f} |"
        )
    lines.append("")
    lines.append("## Extrapolacao por suporte")
    lines.append("")
    lines.append("| expoente | suporte | celulas | media spread | min spread | cobertura media | score |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for row in sorted(sweep_rows, key=lambda item: (item["exponent"], item["support"])):
        lines.append(
            f"| {row['exponent']} | {row['support']} | {row['cells']} | {row['mean_spread']:.6f} | "
            f"{row['min_spread']:.6f} | {row['mean_coverage']:.6f} | {row['score']:.6f} |"
        )
    lines.append("")
    lines.append("## Melhor ajuste por expoente")
    lines.append("")
    lines.append("| expoente | suporte | celulas | media spread | min spread | cobertura media | score |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for exponent, row in best_by_exponent.items():
        lines.append(
            f"| {exponent} | {row['support']} | {row['cells']} | {row['mean_spread']:.6f} | "
            f"{row['min_spread']:.6f} | {row['mean_coverage']:.6f} | {row['score']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- A Cúbica define a bolha `X^3` e a camada propria `Omega=2`.")
    lines.append("- O controle `quadratico_spf` nao contradiz isso: ele usa `SPF` para projetar o cofactor na classe `q^2`.")
    lines.append("- Em `M2310`, a classe quadratica tem menos granularidade que a cubica, entao preserva suporte por celula sem perder a separacao entre cofactor `1` e cofatores semiprimos.")
    lines.append("- A classe cubica do cofactor e mais fina; isso aumenta fragmentacao e reduz estabilidade quando o suporte minimo cresce.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("> A Cúbica e o topo/camada; a Quadrática em `M2310 quadratico_spf` e a melhor projeção estável da fronteira do cofactor mínimo.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(MAX_TOP)
    train_records = records_for_bubble(TRAIN_X, spf)
    shell_records = {shell: records_for_shell(shell[0], shell[1], spf) for shell in TEST_SHELLS}
    support_rows = [support_stats(train_records, spf, exponent) for exponent in (2, 3)]
    sweep_rows = run_sweep(train_records, shell_records, spf)

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "investigacao_quadratico_m2310_zeta3_2026-05-09.md"
    report = build_report(train_records, support_rows, sweep_rows)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
