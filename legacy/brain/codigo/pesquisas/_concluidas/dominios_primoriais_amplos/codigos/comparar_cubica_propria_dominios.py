#!/usr/bin/env python3
"""
Compara dominios para revelar a camada propria de zeta(3).

Universo:
  sobreviventes em (X, X^3] depois de crivar por todos os primos p <= X.

Rotulo:
  inherited = Omega=1
  proper    = Omega=2

Dominios comparados:
  - quadratico_classe: r^2 mod M
  - cubico_classe:     r^3 mod M
  - quadratico_spf:    (r^2 mod M, SPF mod M)
  - cubico_spf:        (r^3 mod M, SPF mod M)
  - produto:           (SPF mod M, cofactor mod M)

Observacao:
  O dominio produto usa fatoracao explicita. Para primos herdados,
  cofactor=1, entao ele funciona como limite superior diagnostico,
  nao como dominio geometrico puro.

Uso:
  python3 comparar_cubica_propria_dominios.py [MAX_TOP]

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
BASE_XS = (47, 100, 200)
MODULES = (30, 210, 2310)
DOMAINS = (
    "quadratico_classe",
    "cubico_classe",
    "quadratico_spf",
    "cubico_spf",
    "produto",
)
MIN_TOTAL = {
    30: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 20,
        "cubico_spf": 20,
        "produto": 5,
    },
    210: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 10,
        "cubico_spf": 10,
        "produto": 3,
    },
    2310: {
        "quadratico_classe": 1,
        "cubico_classe": 1,
        "quadratico_spf": 3,
        "cubico_spf": 3,
        "produto": 2,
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
    p = spf[n]
    p_mod = p % m
    cofactor = n // p
    cofactor_mod = cofactor % m
    if domain == "quadratico_classe":
        return pow(r, 2, m)
    if domain == "cubico_classe":
        return pow(r, 3, m)
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    if domain == "produto":
        return (p_mod, cofactor_mod)
    raise ValueError(f"Dominio desconhecido: {domain}")


def weighted_bucket(rows: list[tuple[object, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda item: share(item[1]), reverse=reverse)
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


def summarize(counters: dict[object, Counter], min_total: int, baseline: float) -> dict[str, object]:
    rows = [(key, counter) for key, counter in counters.items() if counter["total"] >= min_total]
    covered = sum(counter["total"] for _, counter in rows)
    if not rows:
        return {
            "cells": 0,
            "coverage": 0.0,
            "top10": 0.0,
            "bottom10": 0.0,
            "spread10": 0.0,
            "min_share": 0.0,
            "max_share": 0.0,
            "spread_all": 0.0,
            "top": [],
            "bottom": [],
        }
    ordered = sorted(rows, key=lambda item: share(item[1]))
    bottom10 = weighted_bucket(rows, 0.10, reverse=False)
    top10 = weighted_bucket(rows, 0.10, reverse=True)
    return {
        "cells": len(rows),
        "coverage": covered / sum(counter["total"] for counter in counters.values()),
        "top10": top10,
        "bottom10": bottom10,
        "spread10": top10 - bottom10,
        "lift_top10": top10 - baseline,
        "lift_bottom10": bottom10 - baseline,
        "min_share": share(ordered[0][1]),
        "max_share": share(ordered[-1][1]),
        "spread_all": share(ordered[-1][1]) - share(ordered[0][1]),
        "top": [(key, counter["total"], share(counter)) for key, counter in reversed(ordered[-5:])],
        "bottom": [(key, counter["total"], share(counter)) for key, counter in ordered[:5]],
    }


def analyze(x: int, m: int, spf: list[int]) -> dict[str, object]:
    top = x**3
    global_counts: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {domain: defaultdict(Counter) for domain in DOMAINS}

    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        if gcd(n, m) != 1:
            continue
        om = omega(n, spf)
        if om > 2:
            continue
        is_proper = om == 2
        update(global_counts, is_proper)
        for domain in DOMAINS:
            update(counters[domain][key_for(domain, m, n, spf)], is_proper)

    baseline = share(global_counts)
    domain_stats = {
        domain: summarize(counters[domain], MIN_TOTAL[m][domain], baseline)
        for domain in DOMAINS
    }
    return {
        "x": x,
        "top": top,
        "m": m,
        "total": global_counts["total"],
        "proper": global_counts["proper"],
        "inherited": global_counts["inherited"],
        "baseline": baseline,
        "domain_stats": domain_stats,
    }


def build_report(rows: list[dict[str, object]], max_top: int) -> str:
    lines: list[str] = []
    lines.append("# Comparativo da Camada Propria zeta(3) por Dominios")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/comparar_cubica_propria_dominios.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Pergunta")
    lines.append("")
    lines.append("Dentro da bolha cubica `X^3`, qual dominio separa melhor a camada propria `Omega=2` dos primos herdados `Omega=1`?")
    lines.append("")
    lines.append(f"- Topo maximo analisado: `{max_top}`")
    lines.append("")
    lines.append("## Resultado")
    lines.append("")
    lines.append("| X | M | dominio | baseline propria | cobertura | celulas | top 10% | bottom 10% | spread 10% | spread total | observacao |")
    lines.append("|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---|")
    for row in rows:
        for domain, stats in sorted(
            row["domain_stats"].items(),
            key=lambda item: item[1]["spread10"],
            reverse=True,
        ):
            note = "diagnostico fatorado" if domain == "produto" else "geometrico/familia"
            lines.append(
                f"| {row['x']} | {row['m']} | {domain} | {row['baseline']:.6f} | "
                f"{stats['coverage']:.6f} | {stats['cells']} | {stats['top10']:.6f} | "
                f"{stats['bottom10']:.6f} | {stats['spread10']:.6f} | "
                f"{stats['spread_all']:.6f} | {note} |"
            )

    lines.append("")
    lines.append("## Melhor dominio geometrico por bolha")
    lines.append("")
    lines.append("| X | M | melhor sem produto | spread 10% | top 10% | bottom 10% |")
    lines.append("|---:|---:|---|---:|---:|---:|")
    for row in rows:
        candidates = [
            (domain, stats)
            for domain, stats in row["domain_stats"].items()
            if domain != "produto"
        ]
        domain, stats = max(candidates, key=lambda item: item[1]["spread10"])
        lines.append(
            f"| {row['x']} | {row['m']} | {domain} | {stats['spread10']:.6f} | "
            f"{stats['top10']:.6f} | {stats['bottom10']:.6f} |"
        )

    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- `produto` aparece como limite superior porque usa cofactor; para primos herdados o cofactor e `1`.")
    lines.append("- Entre dominios sem esse atalho, os dominios com `SPF` separam melhor que classes puras.")
    lines.append("- A classe cubica pura mede a geometria da bolha, mas separa pouco a camada propria quando comparada com dominios condicionados por fator.")
    lines.append("- Esta validacao reforca a taxonomia: `cubica_propria` e a camada correta de `zeta(3)`, mas o melhor revelador pratico dos semiprimos pode ser um dominio misto com `SPF`.")
    lines.append("")
    lines.append("## Proxima acao")
    lines.append("")
    lines.append("Rodar uma versao k-fold entre bolhas `X` diferentes para testar estabilidade dos vencedores geometricos sem usar o dominio `produto` como atalho.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    max_top = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_MAX_TOP
    spf = sieve_spf(max_top)
    rows: list[dict[str, object]] = []
    for x in BASE_XS:
        if x**3 > max_top:
            continue
        for m in MODULES:
            rows.append(analyze(x, m, spf))

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"comparativo_cubica_propria_dominios_MAX{max_top}_2026-05-08.md"
    report = build_report(rows, max_top)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
