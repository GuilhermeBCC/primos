#!/usr/bin/env python3
"""
Abre classes candidatas de Q2310 em Q30030.

Classes candidatas Q2310:
  2209, 841, 1549, 379

Pergunta:
  A lupa Q30030 estabiliza o residual primos - squarefree compostos
  dentro dessas classes, ou apenas aumenta variancia?

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_lupa_q30030_candidatas.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M_PARENT = 2310
M_CHILD = 30030
CANDIDATES = (2209, 841, 1549, 379)
LIMIT = 30_000_000
CUTOFF = 24_000
BLOCK = 3_000_000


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


def child_cells_by_parent(lookup_child: list[int]) -> dict[int, tuple[int, ...]]:
    cells: dict[int, set[int]] = {parent: set() for parent in CANDIDATES}
    for child in lookup_child:
        if child < 0:
            continue
        parent = child % M_PARENT
        if parent in cells:
            cells[parent].add(child)
    return {parent: tuple(sorted(values)) for parent, values in cells.items()}


def windows() -> list[tuple[int, int, str]]:
    out: list[tuple[int, int, str]] = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + BLOCK, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def empty_counts() -> dict[int, dict[str, Counter]]:
    return {
        parent: {
            "prime": Counter(),
            "sq_comp": Counter(),
            "non_sq": Counter(),
        }
        for parent in CANDIDATES
    }


def collect_counts(is_prime: bytearray, is_squarefree: bytearray, lookup_child: list[int]) -> tuple[list[dict[str, object]], dict[int, dict[str, Counter]]]:
    rows: list[dict[str, object]] = []
    totals = empty_counts()
    candidate_set = set(CANDIDATES)
    for lo, hi, label in windows():
        counts = empty_counts()
        for n in range(lo, hi):
            child = lookup_child[n % M_CHILD]
            if child < 0:
                continue
            parent = child % M_PARENT
            if parent not in candidate_set:
                continue
            if is_prime[n]:
                counts[parent]["prime"][child] += 1
            elif is_squarefree[n]:
                counts[parent]["sq_comp"][child] += 1
            else:
                counts[parent]["non_sq"][child] += 1
        for parent in CANDIDATES:
            for layer in ("prime", "sq_comp", "non_sq"):
                totals[parent][layer].update(counts[parent][layer])
        rows.append({"label": label, "lo": lo, "hi": hi, "counts": counts})
    return rows, totals


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def residual(prime: Counter, sq_comp: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    p = distribution(prime, cells)
    s = distribution(sq_comp, cells)
    return {cell: p[cell] - s[cell] for cell in cells}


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


def sign(value: float) -> int:
    if value > 0.0:
        return 1
    if value < 0.0:
        return -1
    return 0


def analyze_parent(
    parent: int,
    rows: list[dict[str, object]],
    totals: dict[int, dict[str, Counter]],
    cells: tuple[int, ...],
) -> dict[str, object]:
    total_res = residual(totals[parent]["prime"], totals[parent]["sq_comp"], cells)
    block_metrics = []
    block_vectors = []
    for row in rows:
        counts = row["counts"][parent]  # type: ignore[index]
        vector = residual(counts["prime"], counts["sq_comp"], cells)
        block_vectors.append(vector)
        block_metrics.append(
            {
                "label": row["label"],
                "prime": sum(counts["prime"].values()),
                "sq_comp": sum(counts["sq_comp"].values()),
                "non_sq": sum(counts["non_sq"].values()),
                "tv": tv_from_residual(vector),
                "distance_to_total": residual_distance(vector, total_res),
                "cosine_to_total": cosine(vector, total_res),
            }
        )

    child_rows = []
    for child in cells:
        values = [vector[child] for vector in block_vectors]
        mean = sum(values) / len(values)
        variance = sum((value - mean) ** 2 for value in values) / len(values)
        std = sqrt(variance)
        total_value = total_res[child]
        total_sign = sign(total_value)
        sign_hits = sum(1 for value in values if total_sign != 0 and sign(value) == total_sign)
        child_rows.append(
            {
                "child": child,
                "total_residual": total_value,
                "mean_block_residual": mean,
                "std_block_residual": std,
                "stability_ratio": abs(mean) / std if std else 0.0,
                "sign_hits": sign_hits,
                "blocks": len(values),
                "prime_count": totals[parent]["prime"][child],
                "sq_comp_count": totals[parent]["sq_comp"][child],
                "non_sq_count": totals[parent]["non_sq"][child],
            }
        )

    mean_distance = sum(float(row["distance_to_total"]) for row in block_metrics) / len(block_metrics)
    mean_cosine = sum(float(row["cosine_to_total"]) for row in block_metrics) / len(block_metrics)
    min_cosine = min(float(row["cosine_to_total"]) for row in block_metrics)
    max_distance = max(float(row["distance_to_total"]) for row in block_metrics)
    stable = sorted(
        child_rows,
        key=lambda row: (int(row["sign_hits"]), float(row["stability_ratio"]), abs(float(row["total_residual"]))),
        reverse=True,
    )
    top_abs = sorted(child_rows, key=lambda row: abs(float(row["total_residual"])), reverse=True)
    return {
        "parent": parent,
        "cells": cells,
        "prime": sum(totals[parent]["prime"].values()),
        "sq_comp": sum(totals[parent]["sq_comp"].values()),
        "non_sq": sum(totals[parent]["non_sq"].values()),
        "total_tv": tv_from_residual(total_res),
        "mean_distance": mean_distance,
        "max_distance": max_distance,
        "mean_cosine": mean_cosine,
        "min_cosine": min_cosine,
        "stable": stable[:5],
        "top_abs": top_abs[:5],
        "block_metrics": block_metrics,
    }


def build_report(analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Lupa Q30030 nas Classes Candidatas de Q2310")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/testar_lupa_q30030_candidatas.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append(f"- Classes-pai `Q2310`: `{', '.join(str(x) for x in CANDIDATES)}`.")
    lines.append("- Universo da lupa: `U30030`.")
    lines.append("- Residual: `distribuicao(primos) - distribuicao(squarefree compostos)` dentro de cada classe-pai.")
    lines.append("")
    lines.append("## Resumo por classe-pai")
    lines.append("")
    lines.append("| Q2310 pai | filhos Q30030 | primos | sq comps | nao-sq | TV residual | dist media | cos medio | cos min |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for item in analyses:
        lines.append(
            f"| {item['parent']} | {len(item['cells'])} | {item['prime']} | {item['sq_comp']} | {item['non_sq']} | "
            f"{item['total_tv']:.6f} | {item['mean_distance']:.6f} | {item['mean_cosine']:.6f} | {item['min_cosine']:.6f} |"
        )
    lines.append("")
    lines.append("## Filhos mais consistentes por classe-pai")
    lines.append("")
    lines.append("| Q2310 pai | Q30030 filho | residual | sinais iguais | razao estabilidade | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for item in analyses:
        for row in item["stable"]:  # type: ignore[index]
            lines.append(
                f"| {item['parent']} | {row['child']} | {row['total_residual']:.9f} | "
                f"{row['sign_hits']}/{row['blocks']} | {row['stability_ratio']:.6f} | "
                f"{row['prime_count']} | {row['sq_comp_count']} |"
            )
    lines.append("")
    lines.append("## Maiores residuos absolutos por classe-pai")
    lines.append("")
    lines.append("| Q2310 pai | Q30030 filho | residual | media bloco | desvio bloco | sinais iguais |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for item in analyses:
        for row in item["top_abs"]:  # type: ignore[index]
            lines.append(
                f"| {item['parent']} | {row['child']} | {row['total_residual']:.9f} | "
                f"{row['mean_block_residual']:.9f} | {row['std_block_residual']:.9f} | "
                f"{row['sign_hits']}/{row['blocks']} |"
            )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    strong = [
        item for item in analyses
        if float(item["mean_cosine"]) >= 0.50 and float(item["min_cosine"]) > 0.0
    ]
    if strong:
        lines.append("- Pelo menos uma classe-pai ganhou alinhamento positivo ao abrir em `Q30030`.")
        lines.append("- Essas classes devem ser reavaliadas em escala maior antes de qualquer promocao.")
    else:
        lines.append("- A lupa `Q30030` aumentou a resolucao, mas nao confirmou estabilidade forte nas classes candidatas.")
        lines.append("- O residual continua mais compativel com flutuacao local do que com assinatura primaria dos primos.")
    lines.append("- `Q2310` permanece como dominio-base natural; `Q30030` permanece lupa local.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    lookup_child = q_lookup(M_CHILD)
    cells_by_parent = child_cells_by_parent(lookup_child)
    is_prime, is_squarefree = sieve(LIMIT)
    rows, totals = collect_counts(is_prime, is_squarefree, lookup_child)
    analyses = [
        analyze_parent(parent, rows, totals, cells_by_parent[parent])
        for parent in CANDIDATES
    ]
    report = build_report(analyses)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "lupa_q30030_candidatas_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
