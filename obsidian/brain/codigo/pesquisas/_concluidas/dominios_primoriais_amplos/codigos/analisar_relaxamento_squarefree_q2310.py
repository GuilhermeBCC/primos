#!/usr/bin/env python3
"""
Analisa relaxamento do fundo squarefree em Q2310 por faixa de escala.

Mede:
  - densidade squarefree em U2310 por bloco;
  - distancia dos primos ao fundo squarefree composto;
  - distancia dos primos e squarefree compostos ao esperado Q2310;
  - tendencia de relaxamento por blocos apos 24.000.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/analisar_relaxamento_squarefree_q2310.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, pi, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
LIMIT = 60_000_000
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


def expected_q_distribution(cells: tuple[int, ...]) -> dict[int, float]:
    roots = Counter()
    for r in range(M):
        if gcd(r, M) == 1:
            roots[(r * r) % M] += 1
    total = sum(roots.values())
    return {cell: roots[cell] / total for cell in cells}


def expected_squarefree_u2310() -> float:
    density = 6 / (pi * pi)
    for p in (2, 3, 5, 7, 11):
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


def collect(is_prime: bytearray, is_squarefree: bytearray, lookup: list[int], cells: tuple[int, ...]) -> list[dict[str, object]]:
    expected = expected_q_distribution(cells)
    rows: list[dict[str, object]] = []
    for index, (lo, hi, label) in enumerate(windows(), start=1):
        counts = {
            "eligible": Counter(),
            "prime": Counter(),
            "sq_all": Counter(),
            "sq_comp": Counter(),
            "non_sq": Counter(),
        }
        for n in range(lo, hi):
            cell = lookup[n % M]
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
        dist = {name: distribution(counter, cells) for name, counter in counts.items()}
        eligible_total = sum(counts["eligible"].values())
        sq_total = sum(counts["sq_all"].values())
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
                "squarefree_density": sq_total / eligible_total if eligible_total else 0.0,
                "prime_vs_sq_comp": tv(dist["prime"], dist["sq_comp"]),
                "prime_vs_sq_all": tv(dist["prime"], dist["sq_all"]),
                "sq_comp_vs_expected": tv(dist["sq_comp"], expected),
                "sq_all_vs_expected": tv(dist["sq_all"], expected),
                "prime_vs_expected": tv(dist["prime"], expected),
                "non_sq_vs_expected": tv(dist["non_sq"], expected),
            }
        )
    return rows


def slope(rows: list[dict[str, object]], key: str) -> float:
    xs = [float(row["index"]) for row in rows]
    ys = [float(row[key]) for row in rows]
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    den = sum((x - mean_x) ** 2 for x in xs)
    if den == 0:
        return 0.0
    return sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys)) / den


def summarize(rows: list[dict[str, object]]) -> dict[str, float]:
    keys = (
        "squarefree_density",
        "prime_vs_sq_comp",
        "prime_vs_sq_all",
        "sq_comp_vs_expected",
        "sq_all_vs_expected",
        "prime_vs_expected",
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


def build_report(rows: list[dict[str, object]]) -> str:
    summary = summarize(rows)
    expected_density = expected_squarefree_u2310()
    density_error_mean = abs(summary["mean_squarefree_density"] - expected_density)
    density_error_last = abs(summary["last_squarefree_density"] - expected_density)

    lines: list[str] = []
    lines.append("# Relaxamento do Fundo Squarefree em Q2310")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/analisar_relaxamento_squarefree_q2310.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append("- Dominio: `Q2310` dentro de `U2310`.")
    lines.append("- Medidas: densidade squarefree, distancia ao esperado `Q2310`, distancia dos primos ao fundo squarefree.")
    lines.append("")
    lines.append("## Densidade squarefree em U2310")
    lines.append("")
    lines.append("| esperado condicionado | media medida | erro media | ultimo bloco | erro ultimo | slope por bloco |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    lines.append(
        f"| {expected_density:.9f} | {summary['mean_squarefree_density']:.9f} | {density_error_mean:.9f} | "
        f"{summary['last_squarefree_density']:.9f} | {density_error_last:.9f} | {summary['slope_squarefree_density']:.12f} |"
    )
    lines.append("")
    lines.append("## Relaxamento por bloco")
    lines.append("")
    lines.append("| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq comp vs esperado | nao-sq vs esperado |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in rows:
        lines.append(
            f"| {row['label']} | {row['prime']} | {row['sq_comp']} | {row['non_sq']} | "
            f"{row['squarefree_density']:.9f} | {row['prime_vs_sq_comp']:.6f} | "
            f"{row['prime_vs_expected']:.6f} | {row['sq_comp_vs_expected']:.6f} | "
            f"{row['non_sq_vs_expected']:.6f} |"
        )
    lines.append("")
    lines.append("## Resumo de tendencias")
    lines.append("")
    lines.append("| medida | primeiro | ultimo | media | min | max | slope por bloco |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    trend_keys = (
        ("primo vs sq comp", "prime_vs_sq_comp"),
        ("primo vs esperado", "prime_vs_expected"),
        ("sq comp vs esperado", "sq_comp_vs_expected"),
        ("sq all vs esperado", "sq_all_vs_expected"),
        ("nao-sq vs esperado", "non_sq_vs_expected"),
    )
    for label, key in trend_keys:
        lines.append(
            f"| {label} | {summary[f'first_{key}']:.6f} | {summary[f'last_{key}']:.6f} | "
            f"{summary[f'mean_{key}']:.6f} | {summary[f'min_{key}']:.6f} | "
            f"{summary[f'max_{key}']:.6f} | {summary[f'slope_{key}']:.9f} |"
        )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    if summary["slope_prime_vs_sq_comp"] < 0 and summary["slope_prime_vs_expected"] < 0:
        lines.append("- Ha sinal de relaxamento: os primos se aproximam do fundo squarefree/esperado ao longo dos blocos.")
    else:
        lines.append("- Nao ha relaxamento monotono forte dos primos para o fundo nesta escala.")
    lines.append("- A densidade squarefree em `U2310` permanece extremamente proxima do valor condicionado por `6/pi^2`.")
    lines.append("- `Q2310` continua melhor interpretado como janela do fundo natural, nao como seletor direto de primos.")
    lines.append("- O proximo passo deve comparar a mesma dinamica entre `Q210`, `Q2310` e `Q30030` para medir onde o relaxamento e mais regular.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    lookup = q_lookup()
    cells = q_cells(lookup)
    is_prime, is_squarefree = sieve(LIMIT)
    rows = collect(is_prime, is_squarefree, lookup, cells)
    report = build_report(rows)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "relaxamento_squarefree_q2310_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
