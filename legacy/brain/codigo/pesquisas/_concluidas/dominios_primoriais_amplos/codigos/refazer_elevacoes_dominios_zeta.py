#!/usr/bin/env python3
"""
Refaz a analise de Elevacao Quadratica e Elevacao Cubica para dominios,
usando a leitura corrigida:

  - zeta(2): topo X^2, fundo proprio Omega=1;
  - zeta(3): topo X^3, camada herdada Omega=1, fundo proprio Omega=2.

A analise anterior media classes q=r^2 e c=r^3 no intervalo inteiro.
Esta validacao mede bolhas elevadas apos crivar por todos os primos p <= X.

Uso:
  python3 refazer_elevacoes_dominios_zeta.py [MAX_TOP]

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


def update_layer(counter: Counter, om: int, proper_layer: int) -> None:
    counter["total"] += 1
    if om < proper_layer:
        counter["inherited"] += 1
    elif om == proper_layer:
        counter["proper"] += 1
    else:
        counter["forbidden"] += 1


def share(counter: Counter, key: str) -> float:
    return counter[key] / counter["total"] if counter["total"] else 0.0


def min_total_for(m: int, x: int, exponent: int) -> int:
    if exponent == 2:
        return 1
    if m == 30:
        return max(3, x // 10)
    if m == 210:
        return max(2, x // 25)
    return 1


def summarize_classes(by_class: dict[int, Counter], proper_layer: int, min_total: int) -> dict[str, object]:
    rows = []
    for key, counter in by_class.items():
        if counter["total"] >= min_total:
            rows.append((key, counter["total"], share(counter, "proper"), counter["proper"]))

    if not rows:
        return {
            "classes": 0,
            "min_share": 0.0,
            "max_share": 0.0,
            "share_spread": 0.0,
            "proper_min": 0,
            "proper_max": 0,
            "proper_ratio": 0.0,
            "top": [],
            "bottom": [],
        }

    ordered_share = sorted(rows, key=lambda row: row[2])
    proper_counts = [row[3] for row in rows]
    positive_counts = [value for value in proper_counts if value > 0]
    proper_min = min(positive_counts) if positive_counts else 0
    proper_max = max(proper_counts) if proper_counts else 0
    proper_ratio = proper_max / proper_min if proper_min else 0.0

    return {
        "classes": len(rows),
        "min_share": ordered_share[0][2],
        "max_share": ordered_share[-1][2],
        "share_spread": ordered_share[-1][2] - ordered_share[0][2],
        "proper_min": proper_min,
        "proper_max": proper_max,
        "proper_ratio": proper_ratio,
        "top": list(reversed(ordered_share[-5:])),
        "bottom": ordered_share[:5],
        "proper_layer": proper_layer,
    }


def analyze_bubble(x: int, exponent: int, m: int, spf: list[int]) -> dict[str, object]:
    top = x**exponent
    proper_layer = exponent - 1
    domain_power = 2 if exponent == 2 else 3
    domain_name = "quadratico" if exponent == 2 else "cubico"
    global_counts: Counter = Counter()
    by_class: dict[int, Counter] = defaultdict(Counter)

    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        r = n % m
        if gcd(r, m) != 1:
            continue
        om = omega(n, spf)
        key = pow(r, domain_power, m)
        update_layer(global_counts, om, proper_layer)
        update_layer(by_class[key], om, proper_layer)

    min_total = min_total_for(m, x, exponent)
    class_stats = summarize_classes(by_class, proper_layer, min_total)
    return {
        "x": x,
        "exponent": exponent,
        "top": top,
        "m": m,
        "domain": domain_name,
        "domain_power": domain_power,
        "proper_layer": proper_layer,
        "possible_classes": len(power_classes(m, domain_power)),
        "classes_hit": len(by_class),
        "min_total": min_total,
        "total": global_counts["total"],
        "inherited": global_counts["inherited"],
        "proper": global_counts["proper"],
        "forbidden": global_counts["forbidden"],
        "proper_share": share(global_counts, "proper"),
        "class_stats": class_stats,
    }


def fmt_ratio(value: float) -> str:
    return f"{value:.3f}" if value else "0.000"


def build_report(rows: list[dict[str, object]], max_top: int) -> str:
    lines: list[str] = []
    lines.append("# Reanalise das Elevacoes por Camadas zeta")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/refazer_elevacoes_dominios_zeta.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Por que refazer")
    lines.append("")
    lines.append("A analise anterior comparava `r^2 mod M` e `r^3 mod M` no intervalo inteiro.")
    lines.append("Essa leitura e util para mapas modulares, mas nao separa a Elevacao como bolha `X^k`.")
    lines.append("")
    lines.append("A leitura corrigida e:")
    lines.append("")
    lines.append("- `zeta(2)`: topo `X^2`, fundo proprio `Omega=1`.")
    lines.append("- `zeta(3)`: topo `X^3`, heranca `Omega=1`, fundo proprio `Omega=2`.")
    lines.append("")
    lines.append(f"- Topo maximo analisado: `{max_top}`")
    lines.append("")

    lines.append("## Resumo por dominio")
    lines.append("")
    lines.append("| X | M | elevacao | topo | dominio | classes possiveis | classes atingidas | herdados | proprios | proibidos | share propria | spread share por classe | razao contagem propria |")
    lines.append("|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in rows:
        stats = row["class_stats"]
        lines.append(
            f"| {row['x']} | {row['m']} | {row['exponent']} | {row['top']} | "
            f"{row['domain']} | {row['possible_classes']} | {row['classes_hit']} | "
            f"{row['inherited']} | {row['proper']} | {row['forbidden']} | "
            f"{row['proper_share']:.6f} | {stats['share_spread']:.6f} | "
            f"{fmt_ratio(stats['proper_ratio'])} |"
        )

    lines.append("")
    lines.append("## Leitura de zeta(2)")
    lines.append("")
    lines.append("Na Elevação Quadrática, depois de crivar por `p <= X`, os sobreviventes em `(X, X^2]` ficaram todos na camada `Omega=1` nos casos medidos.")
    lines.append("Isso significa que a Quadrática como Elevação e um mecanismo de pureza da camada prima; o domínio `r^2 mod M` mede como esses fundos se distribuem, nao se eles sao primos.")
    lines.append("")
    lines.append("## Leitura de zeta(3)")
    lines.append("")
    lines.append("Na Elevação Cúbica, a bolha total se divide em:")
    lines.append("")
    lines.append("```text")
    lines.append("cubica_total = cubica_herdada Omega=1 + cubica_propria Omega=2")
    lines.append("```")
    lines.append("")
    lines.append("Em todos os casos medidos, a camada `Omega>=3` foi zero.")
    lines.append("Assim, a Cúbica total ainda contem primos herdados, mas a Cúbica propria de `zeta(3)` e a camada de semiprimos.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("- A analise antiga nao deve ser apagada; ela responde a pergunta modular sobre `r^2` e `r^3` no intervalo inteiro.")
    lines.append("- Para Elevacao, a analise precisa usar bolhas `X^2` e `X^3` apos crivar por `p <= X`.")
    lines.append("- A Quadrática deve ser lida como pureza de `Omega=1` no topo `X^2`.")
    lines.append("- A Cúbica deve ser lida como decomposicao `Omega=1` herdado + `Omega=2` proprio no topo `X^3`.")
    lines.append("- A proxima etapa e comparar `cubica_propria` contra `quadratico_spf` e `cubico_spf` para descobrir qual dominio revela melhor os semiprimos dentro de `zeta(3)`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    max_top = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_MAX_TOP
    spf = sieve_spf(max_top)
    rows: list[dict[str, object]] = []
    for x in BASE_XS:
        for exponent in (2, 3):
            if x**exponent > max_top:
                continue
            for m in MODULES:
                rows.append(analyze_bubble(x, exponent, m, spf))

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"reanalise_elevacoes_dominios_zeta_MAX{max_top}_2026-05-08.md"
    report = build_report(rows, max_top)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
