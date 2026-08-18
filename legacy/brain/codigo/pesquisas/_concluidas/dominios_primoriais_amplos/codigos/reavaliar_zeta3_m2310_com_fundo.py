#!/usr/bin/env python3
"""
Reavalia zeta(3) em M2310 com separacao de fundo.

Camadas:
  - Omega=1 herdado;
  - Omega=2 proprio;
  - Omega=2 squarefree;
  - Omega=2 nao-squarefree.

Dominios:
  - q2_cofactor = (n/SPF(n))^2 mod 2310
  - quadratico_spf = (n^2 mod 2310, SPF(n) mod 2310)

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_zeta3_m2310_com_fundo.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
TRAIN_X = 200
SHELLS = ((200, 220), (220, 240), (240, 250))
MAX_TOP = SHELLS[-1][1] ** 3
LAYERS = ("inherited", "proper", "proper_squarefree", "proper_non_squarefree")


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


def omega(n: int, spf: list[int]) -> int:
    total = 0
    while n > 1:
        p = spf[n]
        total += 1
        n //= p
    return total


def records_for_bubble(x: int, spf: list[int], is_squarefree: bytearray) -> list[tuple[int, str]]:
    top = x**3
    return records_for_range(x + 1, top + 1, x, spf, is_squarefree)


def records_for_shell(lo_x: int, hi_x: int, spf: list[int], is_squarefree: bytearray) -> list[tuple[int, str]]:
    lo = lo_x**3
    hi = hi_x**3
    return records_for_range(lo + 1, hi + 1, hi_x, spf, is_squarefree)


def records_for_range(lo: int, hi: int, factor_cut: int, spf: list[int], is_squarefree: bytearray) -> list[tuple[int, str]]:
    records: list[tuple[int, str]] = []
    for n in range(lo, hi):
        if spf[n] <= factor_cut:
            continue
        om = omega(n, spf)
        if om == 1:
            records.append((n, "inherited"))
        elif om == 2:
            layer = "proper_squarefree" if is_squarefree[n] else "proper_non_squarefree"
            records.append((n, layer))
    return records


def key_q2_cofactor(n: int, spf: list[int]) -> int:
    p_mod = spf[n] % M
    inv_p = pow(p_mod, -1, M)
    return (pow(n % M, 2, M) * pow(inv_p, 2, M)) % M


def key_quadratico_spf(n: int, spf: list[int]) -> tuple[int, int]:
    return (pow(n % M, 2, M), spf[n] % M)


def q_classes() -> tuple[int, ...]:
    return tuple(sorted({pow(r, 2, M) for r in range(M) if gcd(r, M) == 1}))


def empty_domain_counts() -> dict[str, dict[str, Counter]]:
    return {
        "q2_cofactor": {layer: Counter() for layer in LAYERS},
        "quadratico_spf": {layer: Counter() for layer in LAYERS},
    }


def count_records(records: list[tuple[int, str]], spf: list[int]) -> dict[str, dict[str, Counter]]:
    counts = empty_domain_counts()
    for n, layer in records:
        counts["q2_cofactor"][layer][key_q2_cofactor(n, spf)] += 1
        counts["quadratico_spf"][layer][key_quadratico_spf(n, spf)] += 1
        if layer.startswith("proper_"):
            counts["q2_cofactor"]["proper"][key_q2_cofactor(n, spf)] += 1
            counts["quadratico_spf"]["proper"][key_quadratico_spf(n, spf)] += 1
    return counts


def merge_totals(rows: list[dict[str, object]]) -> dict[str, dict[str, Counter]]:
    totals = empty_domain_counts()
    for row in rows:
        counts = row["counts"]  # type: ignore[assignment]
        for domain in totals:
            for layer in LAYERS:
                totals[domain][layer].update(counts[domain][layer])
    return totals


def all_cells(counts_by_layer: dict[str, Counter], layers: tuple[str, ...]) -> tuple[object, ...]:
    cells = set()
    for layer in layers:
        cells.update(counts_by_layer[layer].keys())
    return tuple(sorted(cells))


def distribution(counter: Counter, cells: tuple[object, ...]) -> dict[object, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def tv(a: dict[object, float], b: dict[object, float]) -> float:
    return 0.5 * sum(abs(a[cell] - b[cell]) for cell in a)


def tv_pair(counts_by_layer: dict[str, Counter], a: str, b: str, cells: tuple[object, ...] | None = None) -> float:
    used_cells = cells or all_cells(counts_by_layer, (a, b))
    return tv(distribution(counts_by_layer[a], used_cells), distribution(counts_by_layer[b], used_cells))


def layer_totals(records: list[tuple[int, str]]) -> Counter:
    totals = Counter(layer for _, layer in records)
    totals["proper"] = totals["proper_squarefree"] + totals["proper_non_squarefree"]
    return totals


def class1_summary(counts_by_layer: dict[str, Counter]) -> list[dict[str, object]]:
    rows = []
    for layer in LAYERS:
        total = sum(counts_by_layer[layer].values())
        cls1 = counts_by_layer[layer][1]
        rows.append(
            {
                "layer": layer,
                "total": total,
                "class1": cls1,
                "class1_share": cls1 / total if total else 0.0,
                "outside_share": 1.0 - cls1 / total if total else 0.0,
            }
        )
    return rows


def summarize_dataset(name: str, records: list[tuple[int, str]], counts: dict[str, dict[str, Counter]]) -> dict[str, object]:
    q_cells = q_classes()
    totals = layer_totals(records)
    return {
        "name": name,
        "records": len(records),
        "inherited": totals["inherited"],
        "proper": totals["proper"],
        "proper_squarefree": totals["proper_squarefree"],
        "proper_non_squarefree": totals["proper_non_squarefree"],
        "proper_share": totals["proper"] / len(records) if records else 0.0,
        "proper_non_sq_share": totals["proper_non_squarefree"] / totals["proper"] if totals["proper"] else 0.0,
        "q2_inherited_vs_proper": tv_pair(counts["q2_cofactor"], "inherited", "proper", q_cells),
        "q2_sq_vs_non_sq": tv_pair(counts["q2_cofactor"], "proper_squarefree", "proper_non_squarefree", q_cells),
        "quad_inherited_vs_proper": tv_pair(counts["quadratico_spf"], "inherited", "proper"),
        "quad_sq_vs_non_sq": tv_pair(counts["quadratico_spf"], "proper_squarefree", "proper_non_squarefree"),
    }


def residual_rows(counts_by_layer: dict[str, Counter], a: str, b: str, limit: int = 6) -> tuple[list[dict[str, object]], list[dict[str, object]]]:
    cells = all_cells(counts_by_layer, (a, b))
    da = distribution(counts_by_layer[a], cells)
    db = distribution(counts_by_layer[b], cells)
    rows = [
        {
            "cell": cell,
            "residual": da[cell] - db[cell],
            "a_share": da[cell],
            "b_share": db[cell],
            "a_count": counts_by_layer[a][cell],
            "b_count": counts_by_layer[b][cell],
        }
        for cell in cells
    ]
    return (
        sorted(rows, key=lambda row: float(row["residual"]), reverse=True)[:limit],
        sorted(rows, key=lambda row: float(row["residual"]))[:limit],
    )


def fmt_cell(cell: object) -> str:
    if isinstance(cell, tuple):
        return f"({cell[0]}, {cell[1]})"
    return str(cell)


def build_report(dataset_rows: list[dict[str, object]], totals: dict[str, dict[str, Counter]]) -> str:
    q_cells = q_classes()
    class1_rows = class1_summary(totals["q2_cofactor"])
    q2_top, q2_bottom = residual_rows(totals["q2_cofactor"], "inherited", "proper")
    quad_top, quad_bottom = residual_rows(totals["quadratico_spf"], "inherited", "proper")

    total_summary = {
        "q2_inherited_vs_proper": tv_pair(totals["q2_cofactor"], "inherited", "proper", q_cells),
        "q2_sq_vs_non_sq": tv_pair(totals["q2_cofactor"], "proper_squarefree", "proper_non_squarefree", q_cells),
        "quad_inherited_vs_proper": tv_pair(totals["quadratico_spf"], "inherited", "proper"),
        "quad_sq_vs_non_sq": tv_pair(totals["quadratico_spf"], "proper_squarefree", "proper_non_squarefree"),
    }

    lines: list[str] = []
    lines.append("# Reavaliacao zeta(3) M2310 com Fundo Squarefree")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/reavaliar_zeta3_m2310_com_fundo.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Treino: `X={TRAIN_X}`, intervalo `(X, X^3]`.")
    lines.append(f"- Janelas externas: `{SHELLS}`.")
    lines.append("- Filtro de camada: `SPF(n) > X` no treino e `SPF(n) > hi_X` na janela externa.")
    lines.append("- Registros medidos: `Omega(n) <= 2`.")
    lines.append("- Dominios: `M2310 q2 cofactor` e `M2310 quadratico_spf`.")
    lines.append("- Separacao de fundo: `Omega=2 squarefree` contra `Omega=2 nao-squarefree`.")
    lines.append("")
    lines.append("## Resumo por janela")
    lines.append("")
    lines.append("| janela | registros | Omega=1 | Omega=2 | Omega=2 squarefree | Omega=2 nao-sq | share nao-sq em Omega=2 |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for row in dataset_rows:
        lines.append(
            f"| {row['name']} | {row['records']} | {row['inherited']} | {row['proper']} | "
            f"{row['proper_squarefree']} | {row['proper_non_squarefree']} | {row['proper_non_sq_share']:.6f} |"
        )
    lines.append("")
    lines.append("## Distancias por janela")
    lines.append("")
    lines.append("| janela | q2 herdado vs proprio | q2 sq vs nao-sq | quad_spf herdado vs proprio | quad_spf sq vs nao-sq |")
    lines.append("|---|---:|---:|---:|---:|")
    for row in dataset_rows:
        lines.append(
            f"| {row['name']} | {row['q2_inherited_vs_proper']:.6f} | {row['q2_sq_vs_non_sq']:.6f} | "
            f"{row['quad_inherited_vs_proper']:.6f} | {row['quad_sq_vs_non_sq']:.6f} |"
        )
    lines.append("")
    lines.append("## Distancias acumuladas")
    lines.append("")
    lines.append("| dominio | herdado vs proprio | Omega=2 sq vs nao-sq |")
    lines.append("|---|---:|---:|")
    lines.append(f"| M2310 q2 cofactor | {total_summary['q2_inherited_vs_proper']:.6f} | {total_summary['q2_sq_vs_non_sq']:.6f} |")
    lines.append(f"| M2310 quadratico_spf | {total_summary['quad_inherited_vs_proper']:.6f} | {total_summary['quad_sq_vs_non_sq']:.6f} |")
    lines.append("")
    lines.append("## Classe 1 em q2 cofactor")
    lines.append("")
    lines.append("| camada | total | classe 1 | share classe 1 | share fora classe 1 |")
    lines.append("|---|---:|---:|---:|---:|")
    names = {
        "inherited": "Omega=1 herdado",
        "proper": "Omega=2 proprio",
        "proper_squarefree": "Omega=2 squarefree",
        "proper_non_squarefree": "Omega=2 nao-squarefree",
    }
    for row in class1_rows:
        lines.append(
            f"| {names[str(row['layer'])]} | {row['total']} | {row['class1']} | "
            f"{row['class1_share']:.6f} | {row['outside_share']:.6f} |"
        )
    lines.append("")
    lines.append("## Extremos herdado - proprio em q2 cofactor")
    lines.append("")
    lines.append("| grupo | classe | residual | share herdado | share proprio | herdados | proprios |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for row in q2_top:
        lines.append(
            f"| maior | {fmt_cell(row['cell'])} | {row['residual']:.6f} | {row['a_share']:.6f} | "
            f"{row['b_share']:.6f} | {row['a_count']} | {row['b_count']} |"
        )
    for row in q2_bottom:
        lines.append(
            f"| menor | {fmt_cell(row['cell'])} | {row['residual']:.6f} | {row['a_share']:.6f} | "
            f"{row['b_share']:.6f} | {row['a_count']} | {row['b_count']} |"
        )
    lines.append("")
    lines.append("## Amostra de extremos herdado - proprio em quadratico_spf")
    lines.append("")
    lines.append("| grupo | celula | residual | share herdado | share proprio | herdados | proprios |")
    lines.append("|---|---|---:|---:|---:|---:|---:|")
    for row in quad_top[:5]:
        lines.append(
            f"| maior | `{fmt_cell(row['cell'])}` | {row['residual']:.6f} | {row['a_share']:.6f} | "
            f"{row['b_share']:.6f} | {row['a_count']} | {row['b_count']} |"
        )
    for row in quad_bottom[:5]:
        lines.append(
            f"| menor | `{fmt_cell(row['cell'])}` | {row['residual']:.6f} | {row['a_share']:.6f} | "
            f"{row['b_share']:.6f} | {row['a_count']} | {row['b_count']} |"
        )
    lines.append("")
    lines.append("## Conclusao computacional")
    lines.append("")
    lines.append("- A fronteira `Omega=1` contra `Omega=2` continua dominada por `cofactor=1` contra `cofactor!=1`.")
    lines.append("- Dentro de `Omega=2`, a divisao `squarefree` contra `nao-squarefree` e pequena em `q2 cofactor` e maior em `quadratico_spf`.")
    lines.append("- O fundo squarefree nao explica sozinho a separacao herdado/proprio; a separacao forte vem da geometria do cofactor apos usar `SPF`.")
    lines.append("- `quadratico_spf` permanece controle operacional, mas sua leitura correta e composicional.")
    lines.append("- Para voltar aos dominios naturais dos primos, `Q2310` continua sendo a base; para camada `zeta(3)`, `q2 cofactor` explica a fronteira.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(MAX_TOP)
    is_squarefree = squarefree_flags(MAX_TOP, spf)
    datasets: list[tuple[str, list[tuple[int, str]], dict[str, dict[str, Counter]]]] = []
    train_records = records_for_bubble(TRAIN_X, spf, is_squarefree)
    datasets.append((f"X={TRAIN_X}", train_records, count_records(train_records, spf)))
    for lo_x, hi_x in SHELLS:
        records = records_for_shell(lo_x, hi_x, spf, is_squarefree)
        datasets.append((f"{lo_x}^3..{hi_x}^3", records, count_records(records, spf)))
    dataset_rows = [summarize_dataset(name, records, counts) for name, records, counts in datasets]
    totals = merge_totals([{"counts": counts} for _, _, counts in datasets])
    report = build_report(dataset_rows, totals)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
