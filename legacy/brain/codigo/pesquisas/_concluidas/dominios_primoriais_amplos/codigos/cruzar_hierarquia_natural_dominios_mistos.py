#!/usr/bin/env python3
"""
Cruza a hierarquia natural Q210/Q2310/Q30030 com dominios mistos SPF/cofactor.

Objetivo:
  - usar Q210 como controle de fundo;
  - manter Q2310 natural como referencia de equilibrio;
  - medir M2310 quadratico_spf e M2310 q2 cofactor com separacao de fundo;
  - medir M30030 q2 cofactor como lupa composicional.

Camadas:
  - primos;
  - squarefree compostos;
  - nao-squarefree.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/cruzar_hierarquia_natural_dominios_mistos.py
"""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 10_000_000
CUTOFF = 24_000
WINDOW = 1_000_000
LAYERS = ("prime", "squarefree_composite", "non_squarefree")


@dataclass(frozen=True)
class Domain:
    name: str
    module: int
    kind: str


DOMAINS = (
    Domain("Q210 natural", 210, "natural_q"),
    Domain("Q2310 natural", 2310, "natural_q"),
    Domain("M2310 quadratico_spf", 2310, "quadratico_spf"),
    Domain("M2310 q2 cofactor", 2310, "q2_cofactor"),
    Domain("M30030 q2 cofactor", 30030, "q2_cofactor"),
)


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(sqrt(limit)) + 1):
        if spf[i] == i:
            for j in range(i * i, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def squarefree_flags(limit: int, spf: list[int]) -> bytearray:
    flags = bytearray(b"\x01") * (limit + 1)
    flags[0] = 0
    for p in range(2, int(sqrt(limit)) + 1):
        if spf[p] == p:
            sq = p * p
            flags[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return flags


def q_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            lookup[r] = (r * r) % module
    return lookup


def inv_square_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            inv = pow(r, -1, module)
            lookup[r] = (inv * inv) % module
    return lookup


def layer_of(n: int, spf: list[int], is_squarefree: bytearray) -> str:
    if spf[n] == n:
        return "prime"
    if is_squarefree[n]:
        return "squarefree_composite"
    return "non_squarefree"


def windows() -> list[tuple[int, int, str]]:
    out: list[tuple[int, int, str]] = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + WINDOW, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def empty_domain_counts() -> dict[str, Counter]:
    return {layer: Counter() for layer in LAYERS}


def domain_key(domain: Domain, n: int, p: int, q_maps: dict[int, list[int]], inv2_maps: dict[int, list[int]]) -> object | None:
    qn = q_maps[domain.module][n % domain.module]
    if qn < 0:
        return None
    if domain.kind == "natural_q":
        return qn
    if domain.kind == "quadratico_spf":
        return (qn, p % domain.module)
    if domain.kind == "q2_cofactor":
        p_mod = p % domain.module
        inv2 = inv2_maps[domain.module][p_mod]
        if inv2 < 0:
            return None
        return (qn * inv2) % domain.module
    raise ValueError(f"Dominio desconhecido: {domain.kind}")


def collect(spf: list[int], is_squarefree: bytearray) -> tuple[list[dict[str, object]], dict[str, dict[str, Counter]]]:
    q_maps = {module: q_lookup(module) for module in {domain.module for domain in DOMAINS}}
    inv2_maps = {module: inv_square_lookup(module) for module in {domain.module for domain in DOMAINS}}
    totals = {domain.name: empty_domain_counts() for domain in DOMAINS}
    rows: list[dict[str, object]] = []

    for lo, hi, label in windows():
        row_counts = {domain.name: empty_domain_counts() for domain in DOMAINS}
        for n in range(lo, hi):
            p = spf[n]
            layer = layer_of(n, spf, is_squarefree)
            for domain in DOMAINS:
                key = domain_key(domain, n, p, q_maps, inv2_maps)
                if key is None:
                    continue
                row_counts[domain.name][layer][key] += 1
        for name, by_layer in row_counts.items():
            for layer in LAYERS:
                totals[name][layer].update(by_layer[layer])
        rows.append({"label": label, "lo": lo, "hi": hi, "counts": row_counts})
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


def subtract(a: dict[object, float], b: dict[object, float]) -> dict[object, float]:
    return {cell: a[cell] - b[cell] for cell in a}


def cosine(a: dict[object, float], b: dict[object, float]) -> float:
    dot = sum(a[cell] * b[cell] for cell in a)
    na = sqrt(sum(value * value for value in a.values()))
    nb = sqrt(sum(value * value for value in b.values()))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)


def layer_metrics(counts_by_layer: dict[str, Counter]) -> dict[str, object]:
    cells = all_cells(counts_by_layer)
    dist = {layer: distribution(counts_by_layer[layer], cells) for layer in LAYERS}
    residual = subtract(dist["prime"], dist["squarefree_composite"])
    totals = {layer: sum(counts_by_layer[layer].values()) for layer in LAYERS}
    cell_totals = sorted(sum(counts_by_layer[layer][cell] for layer in LAYERS) for cell in cells)
    return {
        "cells": len(cells),
        "totals": totals,
        "dist": dist,
        "residual": residual,
        "prime_vs_sq_comp": tv(dist["prime"], dist["squarefree_composite"]),
        "prime_vs_non_sq": tv(dist["prime"], dist["non_squarefree"]),
        "sq_comp_vs_non_sq": tv(dist["squarefree_composite"], dist["non_squarefree"]),
        "cell_min": cell_totals[0] if cell_totals else 0,
        "cell_median": cell_totals[len(cell_totals) // 2] if cell_totals else 0,
        "cell_mean": sum(cell_totals) / len(cell_totals) if cell_totals else 0.0,
        "cell_max": cell_totals[-1] if cell_totals else 0,
        "cells_ge100": sum(1 for value in cell_totals if value >= 100),
        "cells_ge1000": sum(1 for value in cell_totals if value >= 1000),
    }


def stability(rows: list[dict[str, object]], domain_name: str, total_residual: dict[object, float]) -> dict[str, float]:
    distances = []
    cosines = []
    tvs = []
    cells = tuple(sorted(total_residual))
    for row in rows:
        counts = row["counts"][domain_name]  # type: ignore[index]
        dist = {
            layer: distribution(counts[layer], cells)
            for layer in LAYERS
        }
        residual = subtract(dist["prime"], dist["squarefree_composite"])
        distances.append(0.5 * sum(abs(residual[cell] - total_residual[cell]) for cell in cells))
        cosines.append(cosine(residual, total_residual))
        tvs.append(0.5 * sum(abs(residual[cell]) for cell in cells))
    return {
        "window_tv_mean": sum(tvs) / len(tvs),
        "window_tv_max": max(tvs),
        "residual_distance_mean": sum(distances) / len(distances),
        "residual_distance_max": max(distances),
        "residual_cosine_mean": sum(cosines) / len(cosines),
        "residual_cosine_min": min(cosines),
    }


def anchor_share(counts_by_layer: dict[str, Counter]) -> dict[str, float]:
    out: dict[str, float] = {}
    for layer in LAYERS:
        total = sum(counts_by_layer[layer].values())
        out[layer] = counts_by_layer[layer][1] / total if total else 0.0
    return out


def summarize(rows: list[dict[str, object]], totals: dict[str, dict[str, Counter]]) -> dict[str, dict[str, object]]:
    summaries: dict[str, dict[str, object]] = {}
    for domain in DOMAINS:
        metrics = layer_metrics(totals[domain.name])
        stable = stability(rows, domain.name, metrics["residual"])  # type: ignore[arg-type]
        residual_tv = 0.5 * sum(abs(value) for value in metrics["residual"].values())  # type: ignore[union-attr]
        score = residual_tv / stable["residual_distance_mean"] if stable["residual_distance_mean"] else 0.0
        contamination_ratio = (
            float(metrics["sq_comp_vs_non_sq"]) / float(metrics["prime_vs_sq_comp"])
            if metrics["prime_vs_sq_comp"]
            else 0.0
        )
        summaries[domain.name] = {
            **metrics,
            **stable,
            "module": domain.module,
            "kind": domain.kind,
            "residual_tv": residual_tv,
            "stable_score": score,
            "contamination_ratio": contamination_ratio,
            "anchor_share": anchor_share(totals[domain.name]) if domain.kind == "q2_cofactor" else None,
        }
    return summaries


def format_domain_name(name: str) -> str:
    return name.replace("_", " ")


def build_report(summaries: dict[str, dict[str, object]]) -> str:
    best_natural = min(
        [name for name in summaries if summaries[name]["kind"] == "natural_q"],
        key=lambda name: float(summaries[name]["prime_vs_sq_comp"]),
    )
    best_mixed_stable = max(
        [name for name in summaries if summaries[name]["kind"] != "natural_q"],
        key=lambda name: float(summaries[name]["stable_score"]),
    )
    best_mixed_contrast = max(
        [name for name in summaries if summaries[name]["kind"] != "natural_q"],
        key=lambda name: float(summaries[name]["prime_vs_sq_comp"]),
    )

    lines: list[str] = []
    lines.append("# Hierarquia Natural Cruzada com Dominios Mistos")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/cruzar_hierarquia_natural_dominios_mistos.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Janela: `{WINDOW}`.")
    lines.append("- Camadas: `primos`, `squarefree compostos`, `nao-squarefree`.")
    lines.append("- Dominios naturais: `Q210`, `Q2310`.")
    lines.append("- Dominios mistos: `M2310 quadratico_spf`, `M2310 q2 cofactor`, `M30030 q2 cofactor`.")
    lines.append("")
    lines.append("## Comparativo")
    lines.append("")
    lines.append("| dominio | tipo | modulo | celulas | primos | sq comps | nao-sq | TV primo/sq | TV primo/nao-sq | TV sq/nao-sq | residual TV | dist residual | cos medio | score estavel | contaminacao | mediana suporte |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for domain in DOMAINS:
        s = summaries[domain.name]
        totals = s["totals"]
        lines.append(
            f"| {format_domain_name(domain.name)} | {domain.kind} | {domain.module} | {s['cells']} | "
            f"{totals['prime']} | {totals['squarefree_composite']} | {totals['non_squarefree']} | "
            f"{s['prime_vs_sq_comp']:.6f} | {s['prime_vs_non_sq']:.6f} | {s['sq_comp_vs_non_sq']:.6f} | "
            f"{s['residual_tv']:.6f} | {s['residual_distance_mean']:.6f} | {s['residual_cosine_mean']:.6f} | "
            f"{s['stable_score']:.6f} | {s['contamination_ratio']:.6f} | {s['cell_median']} |"
        )
    lines.append("")
    lines.append("## Classe 1 nos dominios q2 cofactor")
    lines.append("")
    lines.append("| dominio | primos na classe 1 | sq comps na classe 1 | nao-sq na classe 1 | leitura |")
    lines.append("|---|---:|---:|---:|---|")
    for domain in DOMAINS:
        s = summaries[domain.name]
        if domain.kind != "q2_cofactor":
            continue
        anchor = s["anchor_share"]
        lines.append(
            f"| {format_domain_name(domain.name)} | {anchor['prime']:.6f} | "
            f"{anchor['squarefree_composite']:.6f} | {anchor['non_squarefree']:.6f} | "
            "primos ficam ancorados porque `SPF(n)=n` para primo |"
        )
    lines.append("")
    lines.append("## Decisoes computacionais")
    lines.append("")
    lines.append(f"- Controle natural mais comprimido: `{best_natural}`.")
    lines.append(f"- Maior contraste misto bruto: `{best_mixed_contrast}`.")
    lines.append(f"- Melhor contraste misto ajustado pela estabilidade: `{best_mixed_stable}`.")
    lines.append("- `q2 cofactor` separa muito bem primos porque usa `SPF`; essa leitura pertence a composicao/fatoracao, nao ao dominio natural puro.")
    lines.append("- `quadratico_spf` tem suporte mais fragmentado e deve ser avaliado por estabilidade, nao apenas por TV acumulada.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("A hierarquia natural continua necessaria para controlar o fundo:")
    lines.append("")
    lines.append("```text")
    lines.append("Q210  -> controle de fundo")
    lines.append("Q2310 -> dominio-base natural")
    lines.append("Q30030 -> lupa local")
    lines.append("```")
    lines.append("")
    lines.append("Nos dominios mistos, o ganho mais forte vem de `q2 cofactor`, mas esse ganho nasce da informacao de `SPF`. Portanto, ele deve ser tratado como frente de composicao/fatoracao e nao como prova de que a estrutura natural pura dos primos foi isolada.")
    lines.append("")
    lines.append("## Proxima acao")
    lines.append("")
    lines.append("Treinar um classificador simples por celulas de `M2310 q2 cofactor` em uma janela e testar em janelas externas, mantendo `Q210` e `Q2310 natural` como controles de fundo.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(LIMIT)
    is_squarefree = squarefree_flags(LIMIT, spf)
    rows, totals = collect(spf, is_squarefree)
    summaries = summarize(rows, totals)
    report = build_report(summaries)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "hierarquia_natural_dominios_mistos_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
