#!/usr/bin/env python3
"""
Analise das fibras quadraticas por tipo aritmetico.

Separa, dentro dos candidatos coprimos a M:
- primos;
- semiprimos (Omega(n)=2, com multiplicidade);
- compostos com 3+ fatores primos;

e mede a distribuicao desses tipos nas classes q = r^2 mod M.

Uso:
  python3 analise_fibras_quadraticas.py [N]

Padrao: N=1000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_N = 1_000_000
MODULES = [30, 210, 2310]


def sieve_spf(limit: int) -> tuple[list[int], list[bool]]:
    spf = list(range(limit + 1))
    is_prime = [False, False] + [True] * (limit - 1)
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, limit + 1, i):
                is_prime[j] = False
                if spf[j] == j:
                    spf[j] = i
    return spf, is_prime


def omega_with_multiplicity(n: int, spf: list[int]) -> int:
    count = 0
    while n > 1:
        p = spf[n]
        count += 1
        n //= p
    return count


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def quadratic_fibers(m: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[(r * r) % m].append(r)
    return dict(fibers)


def imbalance(counter: Counter[int], classes: list[int]) -> tuple[int, int, float]:
    values = [counter.get(c, 0) for c in classes]
    mn = min(values) if values else 0
    mx = max(values) if values else 0
    if mn == 0:
        ratio = float("inf") if mx else 1.0
    else:
        ratio = mx / mn
    return mn, mx, ratio


def fmt_ratio(value: float) -> str:
    if value == float("inf"):
        return "inf"
    return f"{value:.4f}"


def chi_square_uniform(counter: Counter[int], classes: list[int]) -> float:
    total = sum(counter.get(c, 0) for c in classes)
    if not classes or total == 0:
        return 0.0
    expected = total / len(classes)
    return sum(((counter.get(c, 0) - expected) ** 2) / expected for c in classes)


def analyze_module(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    fibers = quadratic_fibers(m)
    classes = sorted(fibers)
    unit_set = set(units(m))

    counters = {
        "prime": Counter(),
        "semiprime": Counter(),
        "composite_3plus": Counter(),
        "all_composite": Counter(),
    }
    examples: dict[str, dict[int, list[int]]] = {
        "prime": defaultdict(list),
        "semiprime": defaultdict(list),
        "composite_3plus": defaultdict(list),
    }

    totals = Counter()
    omega_hist = Counter()
    for n in range(2, limit + 1):
        r = n % m
        if r not in unit_set:
            continue
        q = (r * r) % m
        if is_prime[n]:
            kind = "prime"
        else:
            omega = omega_with_multiplicity(n, spf)
            omega_hist[omega] += 1
            if omega == 2:
                kind = "semiprime"
            else:
                kind = "composite_3plus"
            counters["all_composite"][q] += 1
        counters[kind][q] += 1
        totals[kind] += 1
        if len(examples.get(kind, {}).get(q, [])) < 3:
            examples[kind][q].append(n)

    stats = {}
    for kind, counter in counters.items():
        mn, mx, ratio = imbalance(counter, classes)
        stats[kind] = {
            "total": sum(counter.values()),
            "min": mn,
            "max": mx,
            "ratio": ratio,
            "chi2": chi_square_uniform(counter, classes),
            "top": counter.most_common(8),
            "bottom": sorted((c, counter.get(c, 0)) for c in classes)[:8],
        }

    semiprime_share = {
        q: counters["semiprime"].get(q, 0) / counters["all_composite"].get(q, 1)
        for q in classes
        if counters["all_composite"].get(q, 0)
    }
    share_min = min(semiprime_share.values()) if semiprime_share else 0.0
    share_max = max(semiprime_share.values()) if semiprime_share else 0.0
    share_spread = share_max - share_min

    return {
        "m": m,
        "classes": classes,
        "fiber_hist": sorted(Counter(len(v) for v in fibers.values()).items()),
        "stats": stats,
        "omega_hist": omega_hist.most_common(10),
        "semiprime_share_min": share_min,
        "semiprime_share_max": share_max,
        "semiprime_share_spread": share_spread,
        "semiprime_share_top": sorted(semiprime_share.items(), key=lambda kv: kv[1], reverse=True)[:8],
        "semiprime_share_bottom": sorted(semiprime_share.items(), key=lambda kv: kv[1])[:8],
    }


def markdown_report(limit: int, analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Análise das Fibras Quadráticas por Tipo")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Script: `../codigos/analise_fibras_quadraticas.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite analisado: `{limit}`")
    lines.append(f"- Módulos: `{', '.join(str(m) for m in MODULES)}`")
    lines.append("- Tipos separados: primos, semiprimos e compostos com 3+ fatores primos, contando multiplicidade.")
    lines.append("")
    lines.append("---")
    lines.append("")

    lines.append("## Resumo")
    lines.append("")
    lines.append("| M | classes quadráticas | fibras | primos viés | semiprimos viés | 3+ fatores viés | share semiprimo min/max/spread |")
    lines.append("|---:|---:|---|---:|---:|---:|---|")
    for a in analyses:
        stats = a["stats"]  # type: ignore[assignment]
        lines.append(
            f"| {a['m']} | {len(a['classes'])} | {a['fiber_hist']} | "
            f"{fmt_ratio(stats['prime']['ratio'])} | {fmt_ratio(stats['semiprime']['ratio'])} | "
            f"{fmt_ratio(stats['composite_3plus']['ratio'])} | "
            f"{a['semiprime_share_min']:.4f}/{a['semiprime_share_max']:.4f}/{a['semiprime_share_spread']:.4f} |"
        )
    lines.append("")

    for a in analyses:
        stats = a["stats"]  # type: ignore[assignment]
        lines.append(f"## M = {a['m']}")
        lines.append("")
        lines.append("### Distribuição por tipo")
        lines.append("")
        lines.append("| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |")
        lines.append("|---|---:|---:|---:|---:|---:|---|")
        for kind in ["prime", "semiprime", "composite_3plus", "all_composite"]:
            s = stats[kind]
            lines.append(
                f"| {kind} | {s['total']} | {s['min']} | {s['max']} | {fmt_ratio(s['ratio'])} | "
                f"{s['chi2']:.4f} | {s['top']} |"
            )
        lines.append("")
        lines.append("### Share de semiprimos dentro dos compostos")
        lines.append("")
        lines.append(f"- Menores shares: `{a['semiprime_share_bottom']}`")
        lines.append(f"- Maiores shares: `{a['semiprime_share_top']}`")
        lines.append("")
        lines.append("### Histograma de quantidade de fatores dos compostos")
        lines.append("")
        lines.append(f"`{a['omega_hist']}`")
        lines.append("")

    lines.append("## Leituras iniciais")
    lines.append("")
    lines.append("- Se o viés de semiprimos for maior que o viés de primos na mesma fibra, o quadrático pode ser útil para fatoração.")
    lines.append("- Se o share de semiprimos varia pouco entre fibras, a elevação quadrática comprime mas não separa semiprimos.")
    lines.append("- Se o share varia muito em módulos maiores, as fibras podem virar regiões especiais para busca de fatores.")
    lines.append("")
    lines.append("## Próximos passos")
    lines.append("")
    lines.append("1. Repetir em `N=10_000_000` para estabilidade.")
    lines.append("2. Cruzar fibra quadrática com portal de produto `(SPF mod M, cofactor mod M)`.")
    lines.append("3. Medir classes quadráticas de semiprimos reais gerados por pares de primos controlados.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_N
    spf, is_prime = sieve_spf(limit)
    analyses = [analyze_module(m, limit, spf, is_prime) for m in MODULES]
    report = markdown_report(limit, analyses)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"fibras_quadraticas_tipos_N{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
