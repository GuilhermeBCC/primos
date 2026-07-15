#!/usr/bin/env python3
"""
K-fold temporal por bolhas para a camada propria de zeta(3).

Universo de cada bolha:
  n em (X, X^3] sobrevivente ao crivo por todos os primos p <= X.

Rotulo:
  inherited = Omega(n)=1
  proper    = Omega(n)=2

Treino/teste:
  Treina em bolhas menores acumuladas e testa na proxima bolha maior.

Dominios comparados, sem produto:
  - quadratico_classe: r^2 mod M
  - cubico_classe:     r^3 mod M
  - quadratico_spf:    (r^2 mod M, SPF mod M)
  - cubico_spf:        (r^3 mod M, SPF mod M)

Uso:
  python3 kfold_bolhas_cubica_propria.py [MAX_TOP]

Padrao:
  MAX_TOP=10000000
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_MAX_TOP = 10_000_000
BASE_XS = (20, 47, 100, 200)
MODULES = (30, 210, 2310)
DOMAINS = (
    "quadratico_classe",
    "cubico_classe",
    "quadratico_spf",
    "cubico_spf",
)
MIN_TOTAL = {
    30: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 20,
        "cubico_spf": 20,
    },
    210: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 10,
        "cubico_spf": 10,
    },
    2310: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 3,
        "cubico_spf": 3,
    },
}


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


def update(counter: Counter, is_proper: bool) -> None:
    counter["total"] += 1
    if is_proper:
        counter["proper"] += 1
    else:
        counter["inherited"] += 1


def share(counter: Counter) -> float:
    return counter["proper"] / counter["total"] if counter["total"] else 0.0


def key_for(domain: str, m: int, n: int, spf: list[int]) -> object:
    r = n % m
    p_mod = spf[n] % m
    if domain == "quadratico_classe":
        return pow(r, 2, m)
    if domain == "cubico_classe":
        return pow(r, 3, m)
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    raise ValueError(f"Dominio desconhecido: {domain}")


def bubble_records(x: int, spf: list[int]) -> list[tuple[int, bool]]:
    top = x**3
    records: list[tuple[int, bool]] = []
    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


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


def train_models(
    train_xs: tuple[int, ...],
    records_by_x: dict[int, list[tuple[int, bool]]],
    spf: list[int],
) -> tuple[dict[str, dict[str, object]], dict[int, Counter]]:
    global_by_m: dict[int, Counter] = {m: Counter() for m in MODULES}
    counters: dict[str, dict[object, Counter]] = {
        f"M{m} {domain}": defaultdict(Counter)
        for m in MODULES
        for domain in DOMAINS
    }

    for x in train_xs:
        for n, is_proper in records_by_x[x]:
            for m in MODULES:
                if gcd(n, m) != 1:
                    continue
                update(global_by_m[m], is_proper)
                for domain in DOMAINS:
                    update(counters[f"M{m} {domain}"][key_for(domain, m, n, spf)], is_proper)

    models: dict[str, dict[str, object]] = {}
    for m in MODULES:
        baseline = share(global_by_m[m])
        for domain in DOMAINS:
            label = f"M{m} {domain}"
            min_total = MIN_TOTAL[m][domain]
            scores = {
                key: share(counter) - baseline
                for key, counter in counters[label].items()
                if counter["total"] >= min_total
            }
            models[label] = {
                "m": m,
                "domain": domain,
                "baseline": baseline,
                "min_total": min_total,
                "scores": scores,
                "cells": len(scores),
            }
    return models, global_by_m


def evaluate_models(
    test_x: int,
    records: list[tuple[int, bool]],
    models: dict[str, dict[str, object]],
    spf: list[int],
) -> dict[str, object]:
    global_by_m: dict[int, Counter] = {m: Counter() for m in MODULES}
    covered_counts: dict[str, Counter] = {label: Counter() for label in models}
    by_score: dict[str, dict[float, Counter]] = {label: defaultdict(Counter) for label in models}

    for n, is_proper in records:
        for m in MODULES:
            if gcd(n, m) != 1:
                continue
            update(global_by_m[m], is_proper)
            for domain in DOMAINS:
                label = f"M{m} {domain}"
                model = models[label]
                scores = model["scores"]  # type: ignore[assignment]
                key = key_for(domain, m, n, spf)
                if key not in scores:
                    continue
                score = scores[key]
                update(covered_counts[label], is_proper)
                update(by_score[label][score], is_proper)

    summaries: dict[str, dict[str, float]] = {}
    for label, model in models.items():
        m = int(model["m"])
        baseline_test = share(global_by_m[m])
        counts = covered_counts[label]
        rows = list(by_score[label].items())
        if rows and counts["total"]:
            top10 = weighted_bucket(rows, 0.10, reverse=True)
            bottom10 = weighted_bucket(rows, 0.10, reverse=False)
            spread = top10 - bottom10
            coverage = counts["total"] / global_by_m[m]["total"] if global_by_m[m]["total"] else 0.0
        else:
            top10 = bottom10 = spread = coverage = 0.0
        summaries[label] = {
            "test_x": float(test_x),
            "train_baseline": float(model["baseline"]),
            "test_baseline": baseline_test,
            "coverage": coverage,
            "cells": float(model["cells"]),
            "top10": top10,
            "bottom10": bottom10,
            "spread": spread,
            "lift_top": top10 - baseline_test,
            "lift_bottom": bottom10 - baseline_test,
        }

    return {
        "global_by_m": global_by_m,
        "summaries": summaries,
    }


def aggregate_fold_stats(fold_rows: list[dict[str, object]]) -> dict[str, dict[str, float]]:
    labels = sorted({label for fold in fold_rows for label in fold["summaries"]})  # type: ignore[index]
    wins = Counter()
    for fold in fold_rows:
        summaries = fold["summaries"]  # type: ignore[assignment]
        winner = max(summaries.items(), key=lambda item: item[1]["spread"])[0]
        wins[winner] += 1

    out: dict[str, dict[str, float]] = {}
    for label in labels:
        rows = [fold["summaries"][label] for fold in fold_rows]  # type: ignore[index]
        spreads = [row["spread"] for row in rows]
        coverages = [row["coverage"] for row in rows]
        out[label] = {
            "mean_spread": sum(spreads) / len(spreads),
            "min_spread": min(spreads),
            "max_spread": max(spreads),
            "mean_coverage": sum(coverages) / len(coverages),
            "wins": float(wins[label]),
        }
    return out


def build_report(
    max_top: int,
    records_by_x: dict[int, list[tuple[int, bool]]],
    fold_rows: list[dict[str, object]],
) -> str:
    aggregate = aggregate_fold_stats(fold_rows)
    lines: list[str] = []
    lines.append("# K-fold por Bolhas da Cubica Propria")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/kfold_bolhas_cubica_propria.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append("- Universo: sobreviventes da bolha `(X, X^3]` depois de crivar por `p <= X`.")
    lines.append("- Positivo: camada propria `Omega=2` de `zeta(3)`.")
    lines.append("- Negativo: camada herdada `Omega=1` de `zeta(2)`.")
    lines.append("- Dominios comparados: `quadratico_classe`, `cubico_classe`, `quadratico_spf`, `cubico_spf`.")
    lines.append("- Dominio `produto` excluido para evitar o atalho do cofactor.")
    lines.append(f"- Topo maximo analisado: `{max_top}`")
    lines.append("")
    lines.append("## Bolhas")
    lines.append("")
    lines.append("| X | topo X^3 | registros | proper Omega=2 | share proper |")
    lines.append("|---:|---:|---:|---:|---:|")
    for x, records in records_by_x.items():
        total = len(records)
        proper = sum(1 for _, is_proper in records if is_proper)
        lines.append(f"| {x} | {x**3} | {total} | {proper} | {proper / total if total else 0.0:.6f} |")
    lines.append("")
    lines.append("## Resultado por fold")
    lines.append("")
    lines.append("| treino | teste X | dominio | baseline teste | cobertura | celulas | top 10% | bottom 10% | spread |")
    lines.append("|---|---:|---|---:|---:|---:|---:|---:|---:|")
    for fold in fold_rows:
        train_label = ",".join(str(x) for x in fold["train_xs"])  # type: ignore[index]
        summaries = fold["summaries"]  # type: ignore[assignment]
        for label, row in sorted(summaries.items(), key=lambda item: item[1]["spread"], reverse=True):
            lines.append(
                f"| {train_label} | {int(row['test_x'])} | {label} | {row['test_baseline']:.6f} | "
                f"{row['coverage']:.6f} | {int(row['cells'])} | {row['top10']:.6f} | "
                f"{row['bottom10']:.6f} | {row['spread']:.6f} |"
            )
    lines.append("")
    lines.append("## Estabilidade agregada")
    lines.append("")
    lines.append("| dominio | media spread | min spread | max spread | cobertura media | vitorias |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for label, row in sorted(aggregate.items(), key=lambda item: item[1]["mean_spread"], reverse=True):
        lines.append(
            f"| {label} | {row['mean_spread']:.6f} | {row['min_spread']:.6f} | "
            f"{row['max_spread']:.6f} | {row['mean_coverage']:.6f} | {int(row['wins'])} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- Dominios com `SPF` devem vencer as classes puras se a separacao da camada propria depender da primeira fatoracao.")
    lines.append("- Classes puras medem geometria da bolha, mas nao devem ser esperadas como seletores fortes de `Omega=2`.")
    lines.append("- O vencedor robusto precisa manter spread alto e cobertura alta em folds futuros, nao apenas saturar um fold pequeno.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    max_top = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_MAX_TOP
    xs = tuple(x for x in BASE_XS if x**3 <= max_top)
    if len(xs) < 2:
        raise SystemExit("Sao necessarias pelo menos duas bolhas dentro de MAX_TOP")

    spf = sieve_spf(max_top)
    records_by_x = {x: bubble_records(x, spf) for x in xs}
    fold_rows: list[dict[str, object]] = []
    for index in range(1, len(xs)):
        train_xs = xs[:index]
        test_x = xs[index]
        models, _ = train_models(train_xs, records_by_x, spf)
        evaluated = evaluate_models(test_x, records_by_x[test_x], models, spf)
        fold_rows.append(
            {
                "train_xs": train_xs,
                "test_x": test_x,
                "summaries": evaluated["summaries"],
            }
        )

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"kfold_bolhas_cubica_propria_MAX{max_top}_2026-05-08.md"
    report = build_report(max_top, records_by_x, fold_rows)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
