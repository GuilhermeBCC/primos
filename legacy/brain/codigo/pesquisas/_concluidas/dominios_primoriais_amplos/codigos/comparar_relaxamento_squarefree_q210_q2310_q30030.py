#!/usr/bin/env python3
"""
Compara o relaxamento do fundo squarefree em Q210, Q2310 e Q30030.

Mede, lado a lado:
  - regularidade do fundo squarefree condicionado em U_M;
  - distancia do fundo squarefree ao esperado em Q_M;
  - contraste entre primos e squarefree compostos;
  - estabilidade do residual primos - squarefree compostos por bloco.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, pi, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

MODULES = (210, 2310, 30030)
LIMIT = 60_000_000
CUTOFF = 24_000
BLOCK = 3_000_000


def prime_factors(n: int) -> tuple[int, ...]:
    factors: list[int] = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        factors.append(n)
    return tuple(factors)


def sieve(limit: int) -> tuple[bytearray, bytearray]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            start = p * p
            is_prime[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return is_prime, is_squarefree


def q_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            lookup[r] = (r * r) % module
    return lookup


def q_cells(lookup: list[int]) -> tuple[int, ...]:
    return tuple(sorted({cell for cell in lookup if cell >= 0}))


def expected_q_distribution(module: int, cells: tuple[int, ...]) -> dict[int, float]:
    roots = Counter()
    for r in range(module):
        if gcd(r, module) == 1:
            roots[(r * r) % module] += 1
    total = sum(roots.values())
    return {cell: roots[cell] / total for cell in cells}


def expected_squarefree_density_in_units(module: int) -> float:
    density = 6 / (pi * pi)
    for p in prime_factors(module):
        density /= 1 - 1 / (p * p)
    return density


def windows() -> list[tuple[int, int, str]]:
    out: list[tuple[int, int, str]] = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + BLOCK, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def tv(a: dict[int, float], b: dict[int, float]) -> float:
    return 0.5 * sum(abs(a[cell] - b[cell]) for cell in a)


def cosine_vector(a: dict[int, float], b: dict[int, float]) -> float:
    dot = sum(a[cell] * b[cell] for cell in a)
    na = sqrt(sum(value * value for value in a.values()))
    nb = sqrt(sum(value * value for value in b.values()))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)


def subtract_dist(a: dict[int, float], b: dict[int, float]) -> dict[int, float]:
    return {cell: a[cell] - b[cell] for cell in a}


def slope(rows: list[dict[str, object]], key: str) -> float:
    xs = [float(row["index"]) for row in rows]
    ys = [float(row[key]) for row in rows]
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    den = sum((x - mean_x) ** 2 for x in xs)
    if den == 0:
        return 0.0
    return sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys)) / den


def collect_module(module: int, is_prime: bytearray, is_squarefree: bytearray) -> dict[str, object]:
    lookup = q_lookup(module)
    cells = q_cells(lookup)
    expected = expected_q_distribution(module, cells)
    rows: list[dict[str, object]] = []
    total_counts = {
        "eligible": Counter(),
        "prime": Counter(),
        "sq_all": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
    }

    for index, (lo, hi, label) in enumerate(windows(), start=1):
        counts = {
            "eligible": Counter(),
            "prime": Counter(),
            "sq_all": Counter(),
            "sq_comp": Counter(),
            "non_sq": Counter(),
        }
        for n in range(lo, hi):
            cell = lookup[n % module]
            if cell < 0:
                continue
            counts["eligible"][cell] += 1
            if is_prime[n]:
                counts["prime"][cell] += 1
                counts["sq_all"][cell] += 1
            elif is_squarefree[n]:
                counts["sq_comp"][cell] += 1
                counts["sq_all"][cell] += 1
            else:
                counts["non_sq"][cell] += 1

        for name in total_counts:
            total_counts[name].update(counts[name])

        dist = {name: distribution(counter, cells) for name, counter in counts.items()}
        eligible_total = sum(counts["eligible"].values())
        squarefree_total = sum(counts["sq_all"].values())
        residual = subtract_dist(dist["prime"], dist["sq_comp"])
        rows.append(
            {
                "index": index,
                "label": label,
                "lo": lo,
                "hi": hi,
                "eligible": eligible_total,
                "prime": sum(counts["prime"].values()),
                "sq_comp": sum(counts["sq_comp"].values()),
                "non_sq": sum(counts["non_sq"].values()),
                "squarefree_density": squarefree_total / eligible_total if eligible_total else 0.0,
                "eligible_vs_expected": tv(dist["eligible"], expected),
                "prime_vs_sq_comp": tv(dist["prime"], dist["sq_comp"]),
                "prime_vs_expected": tv(dist["prime"], expected),
                "sq_comp_vs_expected": tv(dist["sq_comp"], expected),
                "sq_all_vs_expected": tv(dist["sq_all"], expected),
                "non_sq_vs_expected": tv(dist["non_sq"], expected),
                "residual": residual,
            }
        )

    total_dist = {name: distribution(counter, cells) for name, counter in total_counts.items()}
    total_residual = subtract_dist(total_dist["prime"], total_dist["sq_comp"])
    residual_tv = 0.5 * sum(abs(value) for value in total_residual.values())
    residual_distances = []
    residual_cosines = []
    for row in rows:
        residual = row["residual"]
        residual_distances.append(0.5 * sum(abs(residual[cell] - total_residual[cell]) for cell in cells))
        residual_cosines.append(cosine_vector(residual, total_residual))

    summary = summarize(rows)
    expected_density = expected_squarefree_density_in_units(module)
    summary["expected_squarefree_density"] = expected_density
    summary["density_error_mean"] = abs(summary["mean_squarefree_density"] - expected_density)
    summary["density_error_last"] = abs(summary["last_squarefree_density"] - expected_density)
    summary["residual_tv_total"] = residual_tv
    summary["residual_distance_mean"] = sum(residual_distances) / len(residual_distances)
    summary["residual_distance_max"] = max(residual_distances)
    summary["residual_cosine_mean"] = sum(residual_cosines) / len(residual_cosines)
    summary["residual_cosine_min"] = min(residual_cosines)
    summary["q_cells"] = len(cells)
    summary["units"] = sum(1 for r in range(module) if gcd(r, module) == 1)
    summary["eligible_total"] = sum(total_counts["eligible"].values())
    summary["prime_total"] = sum(total_counts["prime"].values())
    summary["sq_comp_total"] = sum(total_counts["sq_comp"].values())
    summary["non_sq_total"] = sum(total_counts["non_sq"].values())
    return {"module": module, "cells": cells, "rows": rows, "summary": summary}


def summarize(rows: list[dict[str, object]]) -> dict[str, float]:
    keys = (
        "squarefree_density",
        "eligible_vs_expected",
        "prime_vs_sq_comp",
        "prime_vs_expected",
        "sq_comp_vs_expected",
        "sq_all_vs_expected",
        "non_sq_vs_expected",
    )
    summary: dict[str, float] = {}
    for key in keys:
        values = [float(row[key]) for row in rows]
        summary[f"mean_{key}"] = sum(values) / len(values)
        summary[f"first_{key}"] = values[0]
        summary[f"last_{key}"] = values[-1]
        summary[f"min_{key}"] = min(values)
        summary[f"max_{key}"] = max(values)
        summary[f"slope_{key}"] = slope(rows, key)
    return summary


def rank_modules(results: list[dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for result in results:
        summary = result["summary"]
        background_score = (
            float(summary["density_error_mean"])
            + float(summary["mean_sq_all_vs_expected"])
            + abs(float(summary["slope_squarefree_density"]))
        )
        contrast_score = float(summary["mean_prime_vs_sq_comp"])
        stability_penalty = float(summary["residual_distance_mean"])
        contrast_stability = contrast_score / stability_penalty if stability_penalty else 0.0
        rows.append(
            {
                "module": result["module"],
                "background_score": background_score,
                "contrast_score": contrast_score,
                "stability_penalty": stability_penalty,
                "contrast_stability": contrast_stability,
            }
        )
    return rows


def build_report(results: list[dict[str, object]]) -> str:
    ranks = rank_modules(results)
    best_background = min(ranks, key=lambda row: row["background_score"])
    best_contrast = max(ranks, key=lambda row: row["contrast_score"])
    best_stable_contrast = max(ranks, key=lambda row: row["contrast_stability"])

    lines: list[str] = []
    lines.append("# Comparacao do Relaxamento Squarefree em Q210, Q2310 e Q30030")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append("- Dominios: `Q210`, `Q2310`, `Q30030`.")
    lines.append("- Populacao: numeros em `U_M`, separados em primos, squarefree compostos e nao-squarefree.")
    lines.append("- Medida principal: distancia TV entre distribuicoes nas classes quadraticas.")
    lines.append("")
    lines.append("## Comparativo central")
    lines.append("")
    lines.append("| dominio | units | classes Q | elegiveis | primos | sq comps | nao-sq | dens sq esperada | dens sq media | erro dens | sq all vs esp | primo vs sq comp | residual TV | dist residual media | cos residual medio |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for result in results:
        s = result["summary"]
        lines.append(
            f"| Q{result['module']} | {int(s['units'])} | {int(s['q_cells'])} | {int(s['eligible_total'])} | "
            f"{int(s['prime_total'])} | {int(s['sq_comp_total'])} | {int(s['non_sq_total'])} | "
            f"{s['expected_squarefree_density']:.9f} | {s['mean_squarefree_density']:.9f} | "
            f"{s['density_error_mean']:.9f} | {s['mean_sq_all_vs_expected']:.6f} | "
            f"{s['mean_prime_vs_sq_comp']:.6f} | {s['residual_tv_total']:.6f} | "
            f"{s['residual_distance_mean']:.6f} | {s['residual_cosine_mean']:.6f} |"
        )
    lines.append("")
    lines.append("## Tendencias por dominio")
    lines.append("")
    lines.append("| dominio | slope dens sq | slope primo vs sq comp | slope primo vs esperado | slope sq comp vs esperado | slope sq all vs esperado |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for result in results:
        s = result["summary"]
        lines.append(
            f"| Q{result['module']} | {s['slope_squarefree_density']:.12f} | "
            f"{s['slope_prime_vs_sq_comp']:.9f} | {s['slope_prime_vs_expected']:.9f} | "
            f"{s['slope_sq_comp_vs_expected']:.9f} | {s['slope_sq_all_vs_expected']:.9f} |"
        )
    lines.append("")
    lines.append("## Ranking operacional")
    lines.append("")
    lines.append("| dominio | score fundo | contraste | penalidade estabilidade | contraste/estabilidade |")
    lines.append("|---|---:|---:|---:|---:|")
    for row in sorted(ranks, key=lambda item: item["background_score"]):
        lines.append(
            f"| Q{row['module']} | {row['background_score']:.9f} | {row['contrast_score']:.6f} | "
            f"{row['stability_penalty']:.6f} | {row['contrast_stability']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    lines.append(f"- Fundo mais regular: `Q{best_background['module']}` pelo menor score combinado de erro de densidade, desvio de `sq_all` e slope.")
    lines.append(f"- Maior contraste bruto dos primos contra squarefree compostos: `Q{best_contrast['module']}`.")
    lines.append(f"- Melhor contraste ajustado pela estabilidade do residual: `Q{best_stable_contrast['module']}`.")
    lines.append("- `Q30030` ganha resolucao, mas paga com fragmentacao; sua funcao continua sendo lupa local.")
    lines.append("- `Q210` comprime demais a geometria fina; serve melhor como controle de projecao.")
    lines.append("- A decisao sobre dominio-base deve equilibrar regularidade do fundo, resolucao e estabilidade do residual.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    if best_background["module"] == 2310 and best_stable_contrast["module"] == 2310:
        lines.append("`Q2310` permanece como melhor dominio-base: tem o fundo mais regular e tambem o melhor contraste ajustado pela estabilidade.")
    elif best_stable_contrast["module"] == 2310:
        lines.append("`Q2310` permanece como melhor dominio-base por equilibrio: `Q210` comprime o fundo, `Q30030` amplia o contraste, e `Q2310` maximiza contraste ajustado pela estabilidade.")
    elif best_background["module"] == 2310:
        lines.append("`Q2310` permanece como melhor dominio-base pelo fundo mais regular, mesmo quando outro dominio amplia contraste bruto ou ajustado.")
    else:
        lines.append(f"`Q{best_background['module']}` aparece como fundo mais regular nesta medicao, exigindo revisao da prioridade natural anterior.")
    lines.append("A proxima frente deve cruzar o dominio-base escolhido com controles mistos `SPF/cofactor`, mantendo squarefree/nao-squarefree como separador de fundo.")
    lines.append("")
    lines.append("## Detalhe por bloco")
    lines.append("")
    for result in results:
        lines.append(f"### Q{result['module']}")
        lines.append("")
        lines.append("| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq all vs esperado |")
        lines.append("|---|---:|---:|---:|---:|---:|---:|---:|")
        for row in result["rows"]:
            lines.append(
                f"| {row['label']} | {row['prime']} | {row['sq_comp']} | {row['non_sq']} | "
                f"{row['squarefree_density']:.9f} | {row['prime_vs_sq_comp']:.6f} | "
                f"{row['prime_vs_expected']:.6f} | {row['sq_all_vs_expected']:.6f} |"
            )
        lines.append("")
    return "\n".join(lines)


def main() -> int:
    is_prime, is_squarefree = sieve(LIMIT)
    results = [collect_module(module, is_prime, is_squarefree) for module in MODULES]
    report = build_report(results)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
