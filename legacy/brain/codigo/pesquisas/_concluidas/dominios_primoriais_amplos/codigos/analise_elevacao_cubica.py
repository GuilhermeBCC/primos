#!/usr/bin/env python3
"""
Analise do espaco da Elevacao Cubica.

Para cada modulo M:
  c = r^3 mod M, com r em U_M

Mede:
  - estrutura do mapa cubico em U_M;
  - relacao com a elevacao quadratica;
  - projecao entre dominios proximos;
  - distribuicao de primos, semiprimos e compostos 3+ nas classes cubicas;
  - comportamento das familias (classe cubica, SPF mod M).

Uso:
  python3 analise_elevacao_cubica.py [N]

Padrao: N=10000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd, log2
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_N = 10_000_000
BEHAVIOR_MODULES = [30, 210, 2310]
STRUCTURAL_MODULES = [30, 210, 2310, 30030]
MIN_SPF_TOTAL = {
    30: 5_000,
    210: 1_000,
    2310: 200,
}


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


def power_fibers(m: int, exponent: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[pow(r, exponent, m)].append(r)
    return dict(fibers)


def histogram(values: list[int]) -> list[tuple[int, int]]:
    return sorted(Counter(values).items())


def entropy(counter: Counter) -> float:
    total = sum(counter.values())
    if total == 0:
        return 0.0
    value = 0.0
    for count in counter.values():
        p = count / total
        value -= p * log2(p)
    return value


def ratio_min_max(counter: Counter, classes: list[int]) -> tuple[int, int, float]:
    values = [counter.get(c, 0) for c in classes]
    if not values:
        return 0, 0, 0.0
    mn = min(values)
    mx = max(values)
    if mn == 0:
        return mn, mx, float("inf") if mx else 1.0
    return mn, mx, mx / mn


def fmt_float(value: float) -> str:
    if value == float("inf"):
        return "inf"
    return f"{value:.6f}"


def chi_square_uniform(counter: Counter, classes: list[int]) -> float:
    total = sum(counter.get(c, 0) for c in classes)
    if total == 0 or not classes:
        return 0.0
    expected = total / len(classes)
    return sum(((counter.get(c, 0) - expected) ** 2) / expected for c in classes)


def update(counter: Counter, is_semiprime: bool) -> None:
    counter["total"] += 1
    if is_semiprime:
        counter["semiprime"] += 1
    else:
        counter["composite_3plus"] += 1


def share(counter: Counter) -> float:
    return counter["semiprime"] / counter["total"] if counter["total"] else 0.0


def structural_analysis() -> dict[int, dict[str, object]]:
    result: dict[int, dict[str, object]] = {}
    for m in STRUCTURAL_MODULES:
        u = units(m)
        cubic = power_fibers(m, 3)
        quadratic = power_fibers(m, 2)
        cube_to_square: dict[int, set[int]] = defaultdict(set)
        square_to_cube: dict[int, set[int]] = defaultdict(set)
        for r in u:
            c = pow(r, 3, m)
            q = pow(r, 2, m)
            cube_to_square[c].add(q)
            square_to_cube[q].add(c)
        result[m] = {
            "units": len(u),
            "cubic_classes": len(cubic),
            "quadratic_classes": len(quadratic),
            "cubic_fiber_hist": histogram([len(v) for v in cubic.values()]),
            "cube_to_square_hist": histogram([len(v) for v in cube_to_square.values()]),
            "square_to_cube_hist": histogram([len(v) for v in square_to_cube.values()]),
            "sample_cubic_classes": sorted(cubic)[:16],
        }

    for old_m, new_m in zip(STRUCTURAL_MODULES, STRUCTURAL_MODULES[1:]):
        old_classes = set(power_fibers(old_m, 3))
        projection: dict[int, list[int]] = defaultdict(list)
        for c in sorted(power_fibers(new_m, 3)):
            projected = c % old_m
            if projected in old_classes:
                projection[projected].append(c)
        result[new_m]["projection_from_previous"] = {
            "previous_m": old_m,
            "old_classes_hit": len(projection),
            "fiber_hist": histogram([len(v) for v in projection.values()]),
        }
    return result


def analyze_behavior(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    unit_set = set(units(m))
    cubic_classes = sorted(power_fibers(m, 3))
    counters = {
        "prime": Counter(),
        "semiprime": Counter(),
        "composite_3plus": Counter(),
        "all_composite": Counter(),
    }
    spf_family: dict[tuple[int, int], Counter] = defaultdict(Counter)
    global_composites: Counter = Counter()
    examples: dict[tuple[int, int], list[int]] = defaultdict(list)

    for n in range(2, limit + 1):
        r = n % m
        if r not in unit_set:
            continue
        c = pow(r, 3, m)
        if is_prime[n]:
            counters["prime"][c] += 1
            continue
        omega = omega_with_multiplicity(n, spf)
        is_semiprime = omega == 2
        kind = "semiprime" if is_semiprime else "composite_3plus"
        counters[kind][c] += 1
        counters["all_composite"][c] += 1
        update(global_composites, is_semiprime)

        p_mod = spf[n] % m
        key = (c, p_mod)
        update(spf_family[key], is_semiprime)
        if len(examples[key]) < 4:
            examples[key].append(n)

    stats = {}
    for kind, counter in counters.items():
        mn, mx, ratio = ratio_min_max(counter, cubic_classes)
        stats[kind] = {
            "total": sum(counter.values()),
            "min": mn,
            "max": mx,
            "ratio": ratio,
            "chi2": chi_square_uniform(counter, cubic_classes),
            "top": counter.most_common(8),
            "bottom": sorted((c, counter.get(c, 0)) for c in cubic_classes)[:8],
        }

    semiprime_share = {
        c: counters["semiprime"].get(c, 0) / counters["all_composite"].get(c, 1)
        for c in cubic_classes
        if counters["all_composite"].get(c, 0)
    }
    spf_rows = []
    min_total = MIN_SPF_TOTAL[m]
    baseline = share(global_composites)
    for key, counter in spf_family.items():
        if counter["total"] < min_total:
            continue
        row_share = share(counter)
        spf_rows.append(
            {
                "key": key,
                "total": counter["total"],
                "share": row_share,
                "lift": row_share - baseline,
                "examples": examples[key],
            }
        )

    high_spf = sorted(spf_rows, key=lambda row: (row["share"], row["total"]), reverse=True)[:12]
    low_spf = sorted(spf_rows, key=lambda row: (row["share"], -row["total"]))[:12]

    return {
        "m": m,
        "classes": cubic_classes,
        "stats": stats,
        "baseline": baseline,
        "semiprime_share_min": min(semiprime_share.values()) if semiprime_share else 0.0,
        "semiprime_share_max": max(semiprime_share.values()) if semiprime_share else 0.0,
        "semiprime_share_spread": (max(semiprime_share.values()) - min(semiprime_share.values())) if semiprime_share else 0.0,
        "semiprime_share_top": sorted(semiprime_share.items(), key=lambda kv: kv[1], reverse=True)[:8],
        "semiprime_share_bottom": sorted(semiprime_share.items(), key=lambda kv: kv[1])[:8],
        "spf_min_total": min_total,
        "high_spf": high_spf,
        "low_spf": low_spf,
        "spf_entropy": entropy(Counter({key: counter["total"] for key, counter in spf_family.items()})),
    }


def markdown_report(limit: int, structural: dict[int, dict[str, object]], behavior: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Análise da Elevação Cúbica")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/analise_elevacao_cubica.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite comportamental analisado: `{limit}`")
    lines.append(f"- Módulos com comportamento medido: `{', '.join(str(m) for m in BEHAVIOR_MODULES)}`")
    lines.append(f"- Módulos estruturais medidos: `{', '.join(str(m) for m in STRUCTURAL_MODULES)}`")
    lines.append("- Classe cúbica: `c = r^3 mod M`, com `r` coprimo a `M`.")
    lines.append("- Tipos aritméticos: primos, semiprimos e compostos com 3+ fatores primos, contando multiplicidade.")
    lines.append("")

    lines.append("## Estrutura do espaço cúbico")
    lines.append("")
    lines.append("| M | phi(M) | classes cúbicas | classes quadráticas | fibras cúbicas | c -> q | q -> c | projeção do domínio anterior |")
    lines.append("|---:|---:|---:|---:|---|---|---|---|")
    for m in STRUCTURAL_MODULES:
        s = structural[m]
        projection = s.get("projection_from_previous", "-")
        lines.append(
            f"| {m} | {s['units']} | {s['cubic_classes']} | {s['quadratic_classes']} | "
            f"{s['cubic_fiber_hist']} | {s['cube_to_square_hist']} | {s['square_to_cube_hist']} | {projection} |"
        )
    lines.append("")

    lines.append("## Comportamento por tipo")
    lines.append("")
    lines.append("| M | classes cúbicas | baseline semiprimo | share semiprimo min/max/spread | viés primos | viés semiprimos | viés 3+ |")
    lines.append("|---:|---:|---:|---|---:|---:|---:|")
    for a in behavior:
        stats = a["stats"]  # type: ignore[assignment]
        lines.append(
            f"| {a['m']} | {len(a['classes'])} | {a['baseline']:.6f} | "
            f"{a['semiprime_share_min']:.6f}/{a['semiprime_share_max']:.6f}/{a['semiprime_share_spread']:.6f} | "
            f"{fmt_float(stats['prime']['ratio'])} | {fmt_float(stats['semiprime']['ratio'])} | "
            f"{fmt_float(stats['composite_3plus']['ratio'])} |"
        )
    lines.append("")

    for a in behavior:
        stats = a["stats"]  # type: ignore[assignment]
        lines.append(f"## M = {a['m']}")
        lines.append("")
        lines.append("### Distribuição cúbica por tipo")
        lines.append("")
        lines.append("| tipo | total | min | max | viés max/min | qui-quadrado uniforme | classes mais ocupadas |")
        lines.append("|---|---:|---:|---:|---:|---:|---|")
        for kind in ["prime", "semiprime", "composite_3plus", "all_composite"]:
            s = stats[kind]
            lines.append(
                f"| {kind} | {s['total']} | {s['min']} | {s['max']} | {fmt_float(s['ratio'])} | "
                f"{s['chi2']:.4f} | {s['top']} |"
            )
        lines.append("")
        lines.append("### Share de semiprimos por classe cúbica")
        lines.append("")
        lines.append(f"- Menores shares: `{a['semiprime_share_bottom']}`")
        lines.append(f"- Maiores shares: `{a['semiprime_share_top']}`")
        lines.append("")
        lines.append("### Famílias classe cúbica × SPF")
        lines.append("")
        lines.append(f"- Threshold mínimo por célula: `{a['spf_min_total']}`")
        lines.append(f"- Entropia das células SPF: `{a['spf_entropy']:.6f}`")
        lines.append("")
        lines.append("| grupo | chave `(c, SPF mod M)` | total | share semiprimo | lift vs base | exemplos |")
        lines.append("|---|---|---:|---:|---:|---|")
        for row in a["high_spf"]:  # type: ignore[index]
            lines.append(
                f"| maior share | {row['key']} | {row['total']} | {row['share']:.6f} | "
                f"{row['lift']:.6f} | {row['examples']} |"
            )
        for row in a["low_spf"]:  # type: ignore[index]
            lines.append(
                f"| menor share | {row['key']} | {row['total']} | {row['share']:.6f} | "
                f"{row['lift']:.6f} | {row['examples']} |"
            )
        lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- Em `M=30`, a elevação cúbica não comprime `U_M`; ela reordena os residues e funciona como leitura por casa cúbica.")
    lines.append("- Em `M=210`, o cubo comprime `48` residues em `16` classes com fibras uniformes de tamanho `3`.")
    lines.append("- Em `M=2310`, o cubo comprime `480` residues em `160` classes; a fibra continua de tamanho `3`, porque o novo primo `11` não adiciona colapso cúbico.")
    lines.append("- A passagem estrutural `2310 -> 30030` indica novo colapso cúbico quando entra o primo `13`: as fibras passam de tamanho `3` para `9`.")
    lines.append("- A classe cúbica isolada deve ser comparada com a classe cúbica condicionada por SPF; se o sinal principal aparecer só com SPF, ela entra como componente de produto, não como separador isolado.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Comparar a Elevação Cúbica contra a Quadrática no mesmo holdout e testar um score `beta_cubico` com `(c, SPF mod M)`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_N
    spf, is_prime = sieve_spf(limit)
    structural = structural_analysis()
    behavior = [analyze_behavior(m, limit, spf, is_prime) for m in BEHAVIOR_MODULES]
    report = markdown_report(limit, structural, behavior)
    out = RESULTS / f"elevacao_cubica_N{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
