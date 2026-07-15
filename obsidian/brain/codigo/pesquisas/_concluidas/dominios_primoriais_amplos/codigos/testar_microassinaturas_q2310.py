#!/usr/bin/env python3
"""
Testa micro-assinaturas em Q2310 apos remover o fundo squarefree.

Residual:
  distribuicao_Q2310(primos) - distribuicao_Q2310(squarefree compostos)

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_microassinaturas_q2310.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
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


def q_lookup() -> list[int]:
    lookup = [-1] * M
    for r in range(M):
        if gcd(r, M) == 1:
            lookup[r] = (r * r) % M
    return lookup


def q_cells(lookup: list[int]) -> tuple[int, ...]:
    return tuple(sorted({cell for cell in lookup if cell >= 0}))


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


def collect_counts(is_prime: bytearray, is_squarefree: bytearray, lookup: list[int]) -> tuple[list[dict[str, object]], dict[str, Counter]]:
    rows: list[dict[str, object]] = []
    totals = {"prime": Counter(), "sq_comp": Counter(), "non_sq": Counter()}
    for lo, hi, label in windows():
        counts = {"prime": Counter(), "sq_comp": Counter(), "non_sq": Counter()}
        for n in range(lo, hi):
            cell = lookup[n % M]
            if cell < 0:
                continue
            if is_prime[n]:
                counts["prime"][cell] += 1
            elif is_squarefree[n]:
                counts["sq_comp"][cell] += 1
            else:
                counts["non_sq"][cell] += 1
        for layer in totals:
            totals[layer].update(counts[layer])
        rows.append({"label": label, "lo": lo, "hi": hi, "counts": counts})
    return rows, totals


def analyze(rows: list[dict[str, object]], totals: dict[str, Counter], cells: tuple[int, ...]) -> dict[str, object]:
    total_res = residual(totals["prime"], totals["sq_comp"], cells)
    block_vectors = []
    block_metrics = []
    for row in rows:
        counts = row["counts"]  # type: ignore[assignment]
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

    cell_rows = []
    for cell in cells:
        values = [vector[cell] for vector in block_vectors]
        mean = sum(values) / len(values)
        variance = sum((value - mean) ** 2 for value in values) / len(values)
        std = sqrt(variance)
        total_value = total_res[cell]
        total_sign = sign(total_value)
        sign_hits = sum(1 for value in values if sign(value) == total_sign and total_sign != 0)
        cell_rows.append(
            {
                "cell": cell,
                "total_residual": total_value,
                "mean_block_residual": mean,
                "std_block_residual": std,
                "stability_ratio": abs(mean) / std if std else 0.0,
                "sign_hits": sign_hits,
                "blocks": len(values),
                "prime_count": totals["prime"][cell],
                "sq_comp_count": totals["sq_comp"][cell],
                "non_sq_count": totals["non_sq"][cell],
            }
        )

    top_abs = sorted(cell_rows, key=lambda row: abs(float(row["total_residual"])), reverse=True)
    stable = sorted(
        cell_rows,
        key=lambda row: (int(row["sign_hits"]), float(row["stability_ratio"]), abs(float(row["total_residual"]))),
        reverse=True,
    )
    return {
        "total_residual": total_res,
        "total_tv": tv_from_residual(total_res),
        "block_metrics": block_metrics,
        "top_abs": top_abs[:10],
        "stable": stable[:10],
        "cell_rows": cell_rows,
    }


def build_report(rows: list[dict[str, object]], totals: dict[str, Counter], cells: tuple[int, ...], analysis: dict[str, object]) -> str:
    block_metrics = analysis["block_metrics"]  # type: ignore[assignment]
    top_abs = analysis["top_abs"]  # type: ignore[assignment]
    stable = analysis["stable"]  # type: ignore[assignment]
    mean_distance = sum(float(row["distance_to_total"]) for row in block_metrics) / len(block_metrics)
    mean_cosine = sum(float(row["cosine_to_total"]) for row in block_metrics) / len(block_metrics)
    min_cosine = min(float(row["cosine_to_total"]) for row in block_metrics)
    max_distance = max(float(row["distance_to_total"]) for row in block_metrics)

    lines: list[str] = []
    lines.append("# Micro-assinaturas Q2310 apos Fundo Squarefree")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/testar_microassinaturas_q2310.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append("- Dominio: `Q2310 = r^2 mod 2310`, restrito a `gcd(n,2310)=1`.")
    lines.append("- Residual: `distribuicao(primos) - distribuicao(squarefree compostos)`.")
    lines.append("- Objetivo: testar se ha micro-assinatura estavel apos remover o fundo squarefree.")
    lines.append("")
    lines.append("## Acumulado")
    lines.append("")
    lines.append("| classes | primos | sq compostos | nao-squarefree | TV residual |")
    lines.append("|---:|---:|---:|---:|---:|")
    lines.append(
        f"| {len(cells)} | {sum(totals['prime'].values())} | {sum(totals['sq_comp'].values())} | "
        f"{sum(totals['non_sq'].values())} | {analysis['total_tv']:.6f} |"
    )
    lines.append("")
    lines.append("## Estabilidade por bloco")
    lines.append("")
    lines.append("| bloco | primos | sq comps | nao-sq | TV bloco | distancia ao total | cos total |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for row in block_metrics:
        lines.append(
            f"| {row['label']} | {row['prime']} | {row['sq_comp']} | {row['non_sq']} | "
            f"{row['tv']:.6f} | {row['distance_to_total']:.6f} | {row['cosine_to_total']:.6f} |"
        )
    lines.append("")
    lines.append("Resumo:")
    lines.append("")
    lines.append("| metrica | valor |")
    lines.append("|---|---:|")
    lines.append(f"| distancia media ao total | {mean_distance:.6f} |")
    lines.append(f"| distancia maxima ao total | {max_distance:.6f} |")
    lines.append(f"| cosseno medio com total | {mean_cosine:.6f} |")
    lines.append(f"| cosseno minimo com total | {min_cosine:.6f} |")
    lines.append("")
    lines.append("## Maiores residuos acumulados")
    lines.append("")
    lines.append("| classe Q2310 | residual total | media bloco | desvio bloco | sinais iguais | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for row in top_abs:
        lines.append(
            f"| {row['cell']} | {row['total_residual']:.9f} | {row['mean_block_residual']:.9f} | "
            f"{row['std_block_residual']:.9f} | {row['sign_hits']}/{row['blocks']} | "
            f"{row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Classes mais consistentes por sinal")
    lines.append("")
    lines.append("| classe Q2310 | residual total | media bloco | desvio bloco | razao estabilidade | sinais iguais |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in stable:
        lines.append(
            f"| {row['cell']} | {row['total_residual']:.9f} | {row['mean_block_residual']:.9f} | "
            f"{row['std_block_residual']:.9f} | {row['stability_ratio']:.6f} | {row['sign_hits']}/{row['blocks']} |"
        )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    if mean_cosine >= 0.70 and min_cosine > 0.0:
        lines.append("- O residual mostra alinhamento positivo entre blocos e vetor total.")
        lines.append("- Ainda deve ser testado em escala maior antes de virar assinatura principal.")
    else:
        lines.append("- O residual acumulado existe, mas o alinhamento entre blocos ainda e fraco.")
        lines.append("- A leitura mais sustentada continua sendo: `Q2310` revela o fundo squarefree, e o residual primo e camada secundaria.")
    lines.append("- Classes com sinal consistente devem ser tratadas como candidatas para lupa `Q30030`, nao como conclusao isolada.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    lookup = q_lookup()
    cells = q_cells(lookup)
    is_prime, is_squarefree = sieve(LIMIT)
    rows, totals = collect_counts(is_prime, is_squarefree, lookup)
    analysis = analyze(rows, totals, cells)
    report = build_report(rows, totals, cells, analysis)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "microassinaturas_q2310_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
