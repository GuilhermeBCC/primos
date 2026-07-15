#!/usr/bin/env python3
"""
Testa estabilidade e projecao do residual primos - squarefree compostos.

Objetivo:
  medir se o residual permanece estavel em janelas maiores e se a informacao
  projeta de modo coerente em Q30 <- Q210 <- Q2310 <- Q30030.

Uso:
  python3 nova_pesquisa/pesquisas/relacao_quadrado_primo/codigos/testar_residual_projecoes_qprimorial.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 20_000_000
CUTOFF = 24_000
WINDOW = 2_000_000
MODULI = (30, 210, 2310, 30030)
COMMON_MODULUS = 30030


def sieve(limit: int) -> tuple[bytearray, bytearray]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            start = p * p
            is_prime[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return is_prime, is_squarefree


def q_lookup(modulus: int) -> list[int]:
    lookup = [-1] * modulus
    for r in range(modulus):
        if gcd(r, modulus) == 1:
            lookup[r] = (r * r) % modulus
    return lookup


def q_cells(lookup: list[int]) -> tuple[int, ...]:
    return tuple(sorted({cell for cell in lookup if cell >= 0}))


def empty_layer_counts(moduli: tuple[int, ...]) -> dict[int, dict[str, Counter]]:
    return {m: {"prime": Counter(), "sq_comp": Counter()} for m in moduli}


def windows() -> list[tuple[int, int, str]]:
    out: list[tuple[int, int, str]] = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + WINDOW, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def residual(counts: dict[str, Counter], cells: tuple[int, ...]) -> dict[int, float]:
    prime = distribution(counts["prime"], cells)
    sq_comp = distribution(counts["sq_comp"], cells)
    return {cell: prime[cell] - sq_comp[cell] for cell in cells}


def tv_from_residual(vector: dict[int, float]) -> float:
    return 0.5 * sum(abs(value) for value in vector.values())


def residual_distance(a: dict[int, float], b: dict[int, float]) -> float:
    return 0.5 * sum(abs(a[cell] - b[cell]) for cell in a)


def cosine(a: dict[int, float], b: dict[int, float]) -> float:
    dot = sum(a[cell] * b[cell] for cell in a)
    na = sqrt(sum(value * value for value in a.values()))
    nb = sqrt(sum(value * value for value in b.values()))
    if na == 0.0 or nb == 0.0:
        return 0.0
    return dot / (na * nb)


def collect_intrinsic(
    is_prime: bytearray, is_squarefree: bytearray, lookups: dict[int, list[int]]
) -> tuple[list[dict[str, object]], dict[int, dict[str, Counter]]]:
    rows: list[dict[str, object]] = []
    totals = empty_layer_counts(MODULI)

    for lo, hi, label in windows():
        counts = empty_layer_counts(MODULI)
        for n in range(lo, hi):
            layer = "prime" if is_prime[n] else "sq_comp" if is_squarefree[n] else ""
            if not layer:
                continue
            for m in MODULI:
                cell = lookups[m][n % m]
                if cell >= 0:
                    counts[m][layer][cell] += 1

        for m in MODULI:
            totals[m]["prime"].update(counts[m]["prime"])
            totals[m]["sq_comp"].update(counts[m]["sq_comp"])
            rows.append({"mode": "intrinsic", "label": label, "lo": lo, "hi": hi, "modulus": m, "counts": counts[m]})
    return rows, totals


def collect_common_u30030(
    is_prime: bytearray, is_squarefree: bytearray, lookups: dict[int, list[int]]
) -> tuple[list[dict[str, object]], dict[int, dict[str, Counter]]]:
    rows: list[dict[str, object]] = []
    totals = empty_layer_counts(MODULI)
    common_lookup = lookups[COMMON_MODULUS]

    for lo, hi, label in windows():
        counts = empty_layer_counts(MODULI)
        for n in range(lo, hi):
            common_cell = common_lookup[n % COMMON_MODULUS]
            if common_cell < 0:
                continue
            layer = "prime" if is_prime[n] else "sq_comp" if is_squarefree[n] else ""
            if not layer:
                continue
            for m in MODULI:
                counts[m][layer][common_cell % m] += 1

        for m in MODULI:
            totals[m]["prime"].update(counts[m]["prime"])
            totals[m]["sq_comp"].update(counts[m]["sq_comp"])
            rows.append({"mode": "common_u30030", "label": label, "lo": lo, "hi": hi, "modulus": m, "counts": counts[m]})
    return rows, totals


def stability_table(
    rows: list[dict[str, object]], totals: dict[int, dict[str, Counter]], cells_by_m: dict[int, tuple[int, ...]]
) -> list[dict[str, object]]:
    out: list[dict[str, object]] = []
    total_residuals = {m: residual(totals[m], cells_by_m[m]) for m in MODULI}
    for m in MODULI:
        per_m = [row for row in rows if int(row["modulus"]) == m]
        total_r = total_residuals[m]
        tv_values = []
        distance_values = []
        cosine_values = []
        prime_total = sum(totals[m]["prime"].values())
        sq_comp_total = sum(totals[m]["sq_comp"].values())
        for row in per_m:
            r = residual(row["counts"], cells_by_m[m])
            tv_values.append(tv_from_residual(r))
            distance_values.append(residual_distance(r, total_r))
            cosine_values.append(cosine(r, total_r))
        out.append(
            {
                "modulus": m,
                "cells": len(cells_by_m[m]),
                "prime_total": prime_total,
                "sq_comp_total": sq_comp_total,
                "total_tv": tv_from_residual(total_r),
                "mean_window_tv": sum(tv_values) / len(tv_values),
                "max_window_tv": max(tv_values),
                "mean_distance_to_total": sum(distance_values) / len(distance_values),
                "max_distance_to_total": max(distance_values),
                "mean_cosine": sum(cosine_values) / len(cosine_values),
                "min_cosine": min(cosine_values),
            }
        )
    return out


def project_counts(counts: dict[str, Counter], source_m: int, target_m: int) -> dict[str, Counter]:
    projected = {"prime": Counter(), "sq_comp": Counter()}
    for layer in ("prime", "sq_comp"):
        for cell, count in counts[layer].items():
            projected[layer][cell % target_m] += count
    return projected


def projection_table(
    common_totals: dict[int, dict[str, Counter]], cells_by_m: dict[int, tuple[int, ...]]
) -> list[dict[str, object]]:
    out: list[dict[str, object]] = []
    pairs = ((30030, 2310), (2310, 210), (210, 30), (30030, 210), (30030, 30))
    total_tv = {m: tv_from_residual(residual(common_totals[m], cells_by_m[m])) for m in MODULI}
    for source_m, target_m in pairs:
        projected = project_counts(common_totals[source_m], source_m, target_m)
        projected_r = residual(projected, cells_by_m[target_m])
        direct_r = residual(common_totals[target_m], cells_by_m[target_m])
        out.append(
            {
                "source": source_m,
                "target": target_m,
                "projected_tv": tv_from_residual(projected_r),
                "direct_tv": tv_from_residual(direct_r),
                "projection_error": residual_distance(projected_r, direct_r),
                "retention_vs_source": total_tv[target_m] / total_tv[source_m] if total_tv[source_m] else 0.0,
            }
        )
    return out


def top_residual_rows(counts: dict[str, Counter], cells: tuple[int, ...], limit: int = 6) -> tuple[list[dict[str, object]], list[dict[str, object]]]:
    r = residual(counts, cells)
    prime_dist = distribution(counts["prime"], cells)
    sq_dist = distribution(counts["sq_comp"], cells)
    rows = [
        {
            "cell": cell,
            "residual": r[cell],
            "prime_share": prime_dist[cell],
            "sq_comp_share": sq_dist[cell],
            "prime_count": counts["prime"][cell],
            "sq_comp_count": counts["sq_comp"][cell],
        }
        for cell in cells
    ]
    return (
        sorted(rows, key=lambda row: float(row["residual"]), reverse=True)[:limit],
        sorted(rows, key=lambda row: float(row["residual"]))[:limit],
    )


def fmt(value: float) -> str:
    return f"{value:.6f}"


def build_report(
    intrinsic_rows: list[dict[str, object]],
    intrinsic_totals: dict[int, dict[str, Counter]],
    common_rows: list[dict[str, object]],
    common_totals: dict[int, dict[str, Counter]],
    cells_by_m: dict[int, tuple[int, ...]],
) -> str:
    intrinsic_stability = stability_table(intrinsic_rows, intrinsic_totals, cells_by_m)
    common_stability = stability_table(common_rows, common_totals, cells_by_m)
    projections = projection_table(common_totals, cells_by_m)
    top_q30030, bottom_q30030 = top_residual_rows(common_totals[30030], cells_by_m[30030])

    lines: list[str] = []
    lines.append("# Residual Primo menos Squarefree Composto em Q Primorial")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/testar_residual_projecoes_qprimorial.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte de estabilidade: `{CUTOFF}`.")
    lines.append(f"- Janela: `{WINDOW}`.")
    lines.append("- Residual medido: `distribuicao(primos) - distribuicao(squarefree compostos)`.")
    lines.append("- Dominios: `Q30`, `Q210`, `Q2310`, `Q30030`.")
    lines.append("- Teste intrinseco: cada `Q_M` usa `gcd(n,M)=1`.")
    lines.append("- Teste de projecao: todos os dominios usam o mesmo universo `U30030`.")
    lines.append("")
    lines.append("## Estabilidade intrinseca por dominio")
    lines.append("")
    lines.append("| dominio | celulas | primos | sq comps | TV total | TV media janela | distancia media ao total | cos media | cos min |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in intrinsic_stability:
        lines.append(
            f"| Q{row['modulus']} | {row['cells']} | {row['prime_total']} | {row['sq_comp_total']} | "
            f"{fmt(float(row['total_tv']))} | {fmt(float(row['mean_window_tv']))} | "
            f"{fmt(float(row['mean_distance_to_total']))} | {fmt(float(row['mean_cosine']))} | "
            f"{fmt(float(row['min_cosine']))} |"
        )
    lines.append("")
    lines.append("## Estabilidade no universo comum U30030")
    lines.append("")
    lines.append("| dominio | celulas | primos | sq comps | TV total | TV media janela | distancia media ao total | cos media | cos min |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in common_stability:
        lines.append(
            f"| Q{row['modulus']} | {row['cells']} | {row['prime_total']} | {row['sq_comp_total']} | "
            f"{fmt(float(row['total_tv']))} | {fmt(float(row['mean_window_tv']))} | "
            f"{fmt(float(row['mean_distance_to_total']))} | {fmt(float(row['mean_cosine']))} | "
            f"{fmt(float(row['min_cosine']))} |"
        )
    lines.append("")
    lines.append("## Coerencia de projecao em U30030")
    lines.append("")
    lines.append("| projecao | TV projetado | TV direto | erro de projecao | retencao de sinal |")
    lines.append("|---|---:|---:|---:|---:|")
    for row in projections:
        lines.append(
            f"| Q{row['source']} -> Q{row['target']} | {fmt(float(row['projected_tv']))} | "
            f"{fmt(float(row['direct_tv']))} | {float(row['projection_error']):.12f} | "
            f"{fmt(float(row['retention_vs_source']))} |"
        )
    lines.append("")
    lines.append("## Maiores residuos em Q30030 usando U30030")
    lines.append("")
    lines.append("| classe Q30030 | residual | share primos | share sq comps | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in top_q30030:
        lines.append(
            f"| {row['cell']} | {fmt(float(row['residual']))} | {fmt(float(row['prime_share']))} | "
            f"{fmt(float(row['sq_comp_share']))} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Menores residuos em Q30030 usando U30030")
    lines.append("")
    lines.append("| classe Q30030 | residual | share primos | share sq comps | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in bottom_q30030:
        lines.append(
            f"| {row['cell']} | {fmt(float(row['residual']))} | {fmt(float(row['prime_share']))} | "
            f"{fmt(float(row['sq_comp_share']))} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    lines.append("- O residual foi medido em todos os dominios testados, mas sua amplitude total cresce com a resolucao do modulo.")
    lines.append("- A projecao algebraica no universo comum `U30030` fecha com erro numerico zero dentro da precisao impressa.")
    lines.append("- A maior parte do residual fino de `Q30030` se cancela ao projetar para dominios menores.")
    lines.append("- A diferenca observada e mensuravel no intervalo testado, mas ainda e fraca para ser tratada como estrutura estavel de alta resolucao.")
    lines.append("- Para os dominios primoriais, este resultado favorece usar `Q2310` como dominio de fundo e tratar `Q30030` como lupa local, nao como base primaria.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    lookups = {m: q_lookup(m) for m in MODULI}
    cells_by_m = {m: q_cells(lookups[m]) for m in MODULI}
    is_prime, is_squarefree = sieve(LIMIT)
    intrinsic_rows, intrinsic_totals = collect_intrinsic(is_prime, is_squarefree, lookups)
    common_rows, common_totals = collect_common_u30030(is_prime, is_squarefree, lookups)
    report = build_report(intrinsic_rows, intrinsic_totals, common_rows, common_totals, cells_by_m)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "residual_projecoes_qprimorial_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
