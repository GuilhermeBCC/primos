#!/usr/bin/env python3
"""
Reavalia M2310 quadratico_spf e q2 cofactor com separacao de fundo.

Camadas:
  - primos;
  - squarefree compostos;
  - nao-squarefree.

Dominios:
  - quadratico_spf = (n^2 mod 2310, SPF(n) mod 2310)
  - q2_cofactor = (n/SPF(n))^2 mod 2310

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_dominios_m2310_com_fundo.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
LIMIT = 10_000_000
CUTOFF = 24_000
WINDOW = 500_000
LAYERS = ("prime", "squarefree_composite", "non_squarefree")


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


def squarefree_flags(limit: int, spf: list[int]) -> bytearray:
    flags = bytearray(b"\x01") * (limit + 1)
    flags[0] = 0
    for p in range(2, int(limit**0.5) + 1):
        if spf[p] == p:
            sq = p * p
            flags[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return flags


def q_classes() -> tuple[int, ...]:
    return tuple(sorted({pow(r, 2, M) for r in range(M) if gcd(r, M) == 1}))


def layer_of(n: int, spf: list[int], is_squarefree: bytearray) -> str:
    if spf[n] == n:
        return "prime"
    if is_squarefree[n]:
        return "squarefree_composite"
    return "non_squarefree"


def key_quadratico_spf(n: int, spf: list[int]) -> tuple[int, int]:
    return (pow(n % M, 2, M), spf[n] % M)


def key_q2_cofactor(n: int, spf: list[int]) -> int:
    p_mod = spf[n] % M
    inv_p = pow(p_mod, -1, M)
    return (pow(n % M, 2, M) * pow(inv_p, 2, M)) % M


def empty_counts() -> dict[str, dict[str, Counter]]:
    return {
        "quadratico_spf": {layer: Counter() for layer in LAYERS},
        "q2_cofactor": {layer: Counter() for layer in LAYERS},
    }


def update_counts(counts: dict[str, dict[str, Counter]], n: int, spf: list[int], is_squarefree: bytearray) -> None:
    if gcd(n, M) != 1:
        return
    layer = layer_of(n, spf, is_squarefree)
    counts["quadratico_spf"][layer][key_quadratico_spf(n, spf)] += 1
    counts["q2_cofactor"][layer][key_q2_cofactor(n, spf)] += 1


def windows() -> list[tuple[int, int, str]]:
    out: list[tuple[int, int, str]] = [(2, CUTOFF, "pre_24000")]
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + WINDOW, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def collect(spf: list[int], is_squarefree: bytearray) -> tuple[list[dict[str, object]], dict[str, dict[str, Counter]]]:
    rows: list[dict[str, object]] = []
    totals = empty_counts()
    for lo, hi, label in windows():
        counts = empty_counts()
        for n in range(lo, hi):
            update_counts(counts, n, spf, is_squarefree)
        for domain in counts:
            for layer in LAYERS:
                totals[domain][layer].update(counts[domain][layer])
        rows.append({"label": label, "lo": lo, "hi": hi, "counts": counts})
    return rows, totals


def all_cells(counts_by_layer: dict[str, Counter]) -> tuple[object, ...]:
    cells = set()
    for counter in counts_by_layer.values():
        cells.update(counter.keys())
    return tuple(sorted(cells))


def distribution(counter: Counter, cells: tuple[object, ...]) -> dict[object, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def tv(a: dict[object, float], b: dict[object, float]) -> float:
    return 0.5 * sum(abs(a[cell] - b[cell]) for cell in a)


def tv_layers(counts_by_layer: dict[str, Counter], fixed_cells: tuple[object, ...] | None = None) -> dict[str, float]:
    cells = fixed_cells or all_cells(counts_by_layer)
    dist = {layer: distribution(counts_by_layer[layer], cells) for layer in LAYERS}
    return {
        "prime_vs_sq_comp": tv(dist["prime"], dist["squarefree_composite"]),
        "prime_vs_non_sq": tv(dist["prime"], dist["non_squarefree"]),
        "sq_comp_vs_non_sq": tv(dist["squarefree_composite"], dist["non_squarefree"]),
    }


def q2_boundary(counts_by_layer: dict[str, Counter]) -> dict[str, object]:
    rows: dict[str, object] = {}
    for layer in LAYERS:
        counter = counts_by_layer[layer]
        total = sum(counter.values())
        anchor = counter[1]
        rows[f"{layer}_total"] = total
        rows[f"{layer}_class1"] = anchor
        rows[f"{layer}_class1_share"] = anchor / total if total else 0.0
        rows[f"{layer}_outside_share"] = 1.0 - rows[f"{layer}_class1_share"] if total else 0.0
    return rows


def q2_support(counts_by_layer: dict[str, Counter]) -> dict[str, object]:
    cells = q_classes()
    rows = []
    for cell in cells:
        total = sum(counts_by_layer[layer][cell] for layer in LAYERS)
        rows.append(total)
    rows.sort()
    return {
        "classes": len(cells),
        "min": rows[0],
        "median": rows[len(rows) // 2],
        "mean": sum(rows) / len(rows),
        "max": rows[-1],
    }


def residual_rows(counts_by_layer: dict[str, Counter], limit: int = 8) -> tuple[list[dict[str, object]], list[dict[str, object]]]:
    cells = all_cells({"prime": counts_by_layer["prime"], "squarefree_composite": counts_by_layer["squarefree_composite"]})
    prime = distribution(counts_by_layer["prime"], cells)
    sq_comp = distribution(counts_by_layer["squarefree_composite"], cells)
    rows = [
        {
            "cell": cell,
            "prime_share": prime[cell],
            "sq_comp_share": sq_comp[cell],
            "residual": prime[cell] - sq_comp[cell],
            "prime_count": counts_by_layer["prime"][cell],
            "sq_comp_count": counts_by_layer["squarefree_composite"][cell],
        }
        for cell in cells
    ]
    return (
        sorted(rows, key=lambda row: float(row["residual"]), reverse=True)[:limit],
        sorted(rows, key=lambda row: float(row["residual"]))[:limit],
    )


def post_window_summary(rows: list[dict[str, object]], domain: str) -> dict[str, float]:
    post = [row for row in rows if int(row["lo"]) >= CUTOFF]
    values = []
    for row in post:
        counts = row["counts"][domain]  # type: ignore[index]
        values.append(tv_layers(counts))
    keys = ("prime_vs_sq_comp", "prime_vs_non_sq", "sq_comp_vs_non_sq")
    summary = {f"mean_{key}": sum(item[key] for item in values) / len(values) for key in keys}
    summary.update({f"max_{key}": max(item[key] for item in values) for key in keys})
    return summary


def format_cell(cell: object) -> str:
    if isinstance(cell, tuple):
        return f"({cell[0]}, {cell[1]})"
    return str(cell)


def build_report(rows: list[dict[str, object]], totals: dict[str, dict[str, Counter]]) -> str:
    quad_summary = post_window_summary(rows, "quadratico_spf")
    q2_summary = post_window_summary(rows, "q2_cofactor")
    quad_total_tv = tv_layers(totals["quadratico_spf"])
    q2_total_tv = tv_layers(totals["q2_cofactor"], q_classes())
    q2_bound = q2_boundary(totals["q2_cofactor"])
    q2_sup = q2_support(totals["q2_cofactor"])
    q2_top, q2_bottom = residual_rows(totals["q2_cofactor"])
    quad_top, quad_bottom = residual_rows(totals["quadratico_spf"])

    lines: list[str] = []
    lines.append("# Reavaliacao M2310 com Fundo Squarefree")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/reavaliar_dominios_m2310_com_fundo.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte de estabilidade: `{CUTOFF}`.")
    lines.append(f"- Janela: `{WINDOW}`.")
    lines.append("- Universo: `gcd(n, 2310)=1`.")
    lines.append("- Dominios: `M2310 quadratico_spf` e `M2310 q2 cofactor`.")
    lines.append("- Camadas: `primos`, `squarefree compostos`, `nao-squarefree`.")
    lines.append("")
    lines.append("## Distancia media por janela pos-24000")
    lines.append("")
    lines.append("| dominio | TV primo vs sq comp | max | TV primo vs nao-sq | max | TV sq comp vs nao-sq | max |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    lines.append(
        f"| M2310 quadratico_spf | {quad_summary['mean_prime_vs_sq_comp']:.6f} | "
        f"{quad_summary['max_prime_vs_sq_comp']:.6f} | {quad_summary['mean_prime_vs_non_sq']:.6f} | "
        f"{quad_summary['max_prime_vs_non_sq']:.6f} | {quad_summary['mean_sq_comp_vs_non_sq']:.6f} | "
        f"{quad_summary['max_sq_comp_vs_non_sq']:.6f} |"
    )
    lines.append(
        f"| M2310 q2 cofactor | {q2_summary['mean_prime_vs_sq_comp']:.6f} | "
        f"{q2_summary['max_prime_vs_sq_comp']:.6f} | {q2_summary['mean_prime_vs_non_sq']:.6f} | "
        f"{q2_summary['max_prime_vs_non_sq']:.6f} | {q2_summary['mean_sq_comp_vs_non_sq']:.6f} | "
        f"{q2_summary['max_sq_comp_vs_non_sq']:.6f} |"
    )
    lines.append("")
    lines.append("## Distancia acumulada")
    lines.append("")
    lines.append("| dominio | TV primo vs sq comp | TV primo vs nao-sq | TV sq comp vs nao-sq |")
    lines.append("|---|---:|---:|---:|")
    lines.append(
        f"| M2310 quadratico_spf | {quad_total_tv['prime_vs_sq_comp']:.6f} | "
        f"{quad_total_tv['prime_vs_non_sq']:.6f} | {quad_total_tv['sq_comp_vs_non_sq']:.6f} |"
    )
    lines.append(
        f"| M2310 q2 cofactor | {q2_total_tv['prime_vs_sq_comp']:.6f} | "
        f"{q2_total_tv['prime_vs_non_sq']:.6f} | {q2_total_tv['sq_comp_vs_non_sq']:.6f} |"
    )
    lines.append("")
    lines.append("## Fronteira classe 1 em q2 cofactor")
    lines.append("")
    lines.append("| camada | total | classe 1 | share classe 1 | share fora classe 1 |")
    lines.append("|---|---:|---:|---:|---:|")
    layer_labels = {
        "prime": "primos",
        "squarefree_composite": "squarefree compostos",
        "non_squarefree": "nao-squarefree",
    }
    for layer in LAYERS:
        lines.append(
            f"| {layer_labels[layer]} | {q2_bound[f'{layer}_total']} | {q2_bound[f'{layer}_class1']} | "
            f"{q2_bound[f'{layer}_class1_share']:.6f} | {q2_bound[f'{layer}_outside_share']:.6f} |"
        )
    lines.append("")
    lines.append("## Suporte q2 cofactor")
    lines.append("")
    lines.append("| classes | suporte min | mediana | media | max |")
    lines.append("|---:|---:|---:|---:|---:|")
    lines.append(f"| {q2_sup['classes']} | {q2_sup['min']} | {q2_sup['median']} | {q2_sup['mean']:.2f} | {q2_sup['max']} |")
    lines.append("")
    lines.append("## Maiores residuos em q2 cofactor")
    lines.append("")
    lines.append("| classe | residual | share primos | share sq comps | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in q2_top:
        lines.append(
            f"| {format_cell(row['cell'])} | {row['residual']:.6f} | {row['prime_share']:.6f} | "
            f"{row['sq_comp_share']:.6f} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Menores residuos em q2 cofactor")
    lines.append("")
    lines.append("| classe | residual | share primos | share sq comps | primos | sq comps |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in q2_bottom:
        lines.append(
            f"| {format_cell(row['cell'])} | {row['residual']:.6f} | {row['prime_share']:.6f} | "
            f"{row['sq_comp_share']:.6f} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Amostra de residuos extremos em quadratico_spf")
    lines.append("")
    lines.append("| sinal | celula | residual | share primos | share sq comps | primos | sq comps |")
    lines.append("|---|---|---:|---:|---:|---:|---:|")
    for row in quad_top[:5]:
        lines.append(
            f"| positivo | `{format_cell(row['cell'])}` | {row['residual']:.6f} | {row['prime_share']:.6f} | "
            f"{row['sq_comp_share']:.6f} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    for row in quad_bottom[:5]:
        lines.append(
            f"| negativo | `{format_cell(row['cell'])}` | {row['residual']:.6f} | {row['prime_share']:.6f} | "
            f"{row['sq_comp_share']:.6f} | {row['prime_count']} | {row['sq_comp_count']} |"
        )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    lines.append("- `q2 cofactor` separa primos de compostos porque primos herdados ficam em `cofactor=1`.")
    lines.append("- `quadratico_spf` amplia a separacao por codificar simultaneamente a classe quadratica de `n` e o residue do menor fator.")
    lines.append("- A separacao entre primos e `squarefree compostos` fica muito maior nos dominios mistos do que em `Q2310` puro.")
    lines.append("- Isso indica que o ganho operacional de `M2310 quadratico_spf` vem de informacao de composicao, nao apenas do fundo squarefree.")
    lines.append("- A camada `nao-squarefree` continua util como controle de contaminacao quadratica.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(LIMIT)
    is_squarefree = squarefree_flags(LIMIT, spf)
    rows, totals = collect(spf, is_squarefree)
    report = build_report(rows, totals)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "reavaliacao_m2310_fundo_squarefree_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
