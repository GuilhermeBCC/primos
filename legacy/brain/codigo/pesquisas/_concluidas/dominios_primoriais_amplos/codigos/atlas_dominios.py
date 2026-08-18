#!/usr/bin/env python3
"""
Atlas inicial dos dominios primoriais amplos.

Mede o comportamento de primos e compostos intra-roda em:
- dominios de potencia;
- elevacao quadratica;
- produto via SPF x cofactor;
- gaps entre primos;
- matriz Giro x Casa.

Uso:
  python3 atlas_dominios.py [N]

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
EXPONENTS = [2, 3, 4, 5]


def sieve_spf(limit: int) -> tuple[list[int], list[bool]]:
    spf = list(range(limit + 1))
    is_prime = [False, False] + [True] * (limit - 1)
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if is_prime[i]:
            step = i
            start = i * i
            for j in range(start, limit + 1, step):
                if is_prime[j]:
                    is_prime[j] = False
                if spf[j] == j:
                    spf[j] = i
    return spf, is_prime


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def domain_classes(m: int, exponent: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[pow(r, exponent, m)].append(r)
    return dict(fibers)


def imbalance(counter: Counter[int], classes: list[int]) -> tuple[int, int, float]:
    values = [counter.get(c, 0) for c in classes]
    mn = min(values) if values else 0
    mx = max(values) if values else 0
    ratio = (mx / mn) if mn else float("inf") if mx else 1.0
    return mn, mx, ratio


def fmt_ratio(value: float) -> str:
    if value == float("inf"):
        return "inf"
    return f"{value:.4f}"


def top_items(counter: Counter, n: int = 8) -> str:
    if not counter:
        return "-"
    return ", ".join(f"{k}:{v}" for k, v in counter.most_common(n))


def analyze_module(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    u = units(m)
    u_set = set(u)
    candidates = [n for n in range(2, limit + 1) if (n % m) in u_set]
    primes = [n for n in candidates if is_prime[n]]
    composites = [n for n in candidates if not is_prime[n]]

    residue_prime = Counter(n % m for n in primes)
    residue_comp = Counter(n % m for n in composites)
    residue_prime_min, residue_prime_max, residue_prime_ratio = imbalance(residue_prime, u)
    residue_comp_min, residue_comp_max, residue_comp_ratio = imbalance(residue_comp, u)

    powers = {}
    for exponent in EXPONENTS:
        fibers = domain_classes(m, exponent)
        classes = sorted(fibers)
        prime_counts = Counter(pow(n % m, exponent, m) for n in primes)
        comp_counts = Counter(pow(n % m, exponent, m) for n in composites)
        p_min, p_max, p_ratio = imbalance(prime_counts, classes)
        c_min, c_max, c_ratio = imbalance(comp_counts, classes)
        powers[exponent] = {
            "classes": len(classes),
            "fiber_hist": sorted(Counter(len(v) for v in fibers.values()).items()),
            "prime_min": p_min,
            "prime_max": p_max,
            "prime_ratio": p_ratio,
            "comp_min": c_min,
            "comp_max": c_max,
            "comp_ratio": c_ratio,
            "prime_top": prime_counts.most_common(5),
            "comp_top": comp_counts.most_common(5),
        }

    spf_counts = Counter()
    spf_residue_counts = Counter()
    product_pair_counts = Counter()
    product_target_counts = Counter()
    for n in composites:
        p = spf[n]
        q = n // p
        spf_counts[p] += 1
        spf_residue_counts[p % m] += 1
        pair = tuple(sorted((p % m, q % m)))
        product_pair_counts[pair] += 1
        product_target_counts[n % m] += 1

    top_spf = spf_counts.most_common(12)
    top_spf_coverage = (sum(v for _, v in top_spf) / len(composites)) if composites else 0.0

    prime_gaps = Counter()
    residue_transitions = Counter()
    for a, b in zip(primes, primes[1:]):
        prime_gaps[b - a] += 1
        residue_transitions[(a % m, b % m)] += 1

    block_prime_counts = Counter()
    block_comp_counts = Counter()
    max_block = limit // m
    for n in primes:
        block_prime_counts[n // m] += 1
    for n in composites:
        block_comp_counts[n // m] += 1
    block_values = [block_prime_counts[i] for i in range(max_block + 1)]
    block_nonzero = sum(1 for v in block_values if v)
    block_min = min(block_values) if block_values else 0
    block_max = max(block_values) if block_values else 0
    block_mean = sum(block_values) / len(block_values) if block_values else 0.0
    block_var = sum((v - block_mean) ** 2 for v in block_values) / len(block_values) if block_values else 0.0

    return {
        "m": m,
        "phi": len(u),
        "candidates": len(candidates),
        "primes": len(primes),
        "composites": len(composites),
        "prime_density_candidates": len(primes) / len(candidates) if candidates else 0.0,
        "residue_prime_min": residue_prime_min,
        "residue_prime_max": residue_prime_max,
        "residue_prime_ratio": residue_prime_ratio,
        "residue_comp_min": residue_comp_min,
        "residue_comp_max": residue_comp_max,
        "residue_comp_ratio": residue_comp_ratio,
        "powers": powers,
        "top_spf": top_spf,
        "top_spf_coverage": top_spf_coverage,
        "top_spf_residues": spf_residue_counts.most_common(10),
        "top_product_pairs": product_pair_counts.most_common(12),
        "product_target_top": product_target_counts.most_common(8),
        "top_gaps": prime_gaps.most_common(12),
        "top_transitions": residue_transitions.most_common(12),
        "blocks": {
            "count": len(block_values),
            "nonzero": block_nonzero,
            "min": block_min,
            "max": block_max,
            "mean": block_mean,
            "variance": block_var,
        },
    }


def markdown_report(limit: int, analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Atlas Inicial dos Domínios Primoriais Amplos")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Script: `../codigos/atlas_dominios.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite analisado: `{limit}`")
    lines.append(f"- Módulos: `{', '.join(str(m) for m in MODULES)}`")
    lines.append("- Domínios medidos: potência, quadrático, produto por SPF, gaps e Giro × Casa.")
    lines.append("- Esta medição é exploratória: detecta viés e compressão, mas não afirma utilidade algorítmica final.")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Resumo por módulo")
    lines.append("")
    lines.append("| M | phi | candidatos | primos | compostos | densidade primo/candidato | viés residues primos | viés residues compostos |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|")
    for a in analyses:
        lines.append(
            f"| {a['m']} | {a['phi']} | {a['candidates']} | {a['primes']} | {a['composites']} | "
            f"{a['prime_density_candidates']:.6f} | {fmt_ratio(a['residue_prime_ratio'])} | {fmt_ratio(a['residue_comp_ratio'])} |"
        )
    lines.append("")

    lines.append("## Domínios de potência")
    lines.append("")
    for a in analyses:
        lines.append(f"### M = {a['m']}")
        lines.append("")
        lines.append("| expoente | classes | histograma fibras | primos min/max/viés | compostos min/max/viés |")
        lines.append("|---:|---:|---|---|---|")
        powers: dict[int, dict[str, object]] = a["powers"]  # type: ignore[assignment]
        for exponent, p in powers.items():
            lines.append(
                f"| {exponent} | {p['classes']} | {p['fiber_hist']} | "
                f"{p['prime_min']}/{p['prime_max']}/{fmt_ratio(p['prime_ratio'])} | "
                f"{p['comp_min']}/{p['comp_max']}/{fmt_ratio(p['comp_ratio'])} |"
            )
        lines.append("")

    lines.append("## Domínio SPF dos compostos intra-vazio")
    lines.append("")
    lines.append("| M | cobertura dos 12 SPF mais frequentes | SPF mais frequentes | residues SPF mais frequentes |")
    lines.append("|---:|---:|---|---|")
    for a in analyses:
        lines.append(
            f"| {a['m']} | {a['top_spf_coverage']:.4f} | {a['top_spf']} | {a['top_spf_residues']} |"
        )
    lines.append("")

    lines.append("## Domínio de produto via SPF × cofactor")
    lines.append("")
    for a in analyses:
        lines.append(f"### M = {a['m']}")
        lines.append("")
        lines.append(f"- Pares mais frequentes `(SPF mod M, cofactor mod M)`: `{a['top_product_pairs']}`")
        lines.append(f"- Targets de produto mais frequentes: `{a['product_target_top']}`")
        lines.append("")

    lines.append("## Gaps e transições entre residues primos")
    lines.append("")
    for a in analyses:
        lines.append(f"### M = {a['m']}")
        lines.append("")
        lines.append(f"- Gaps mais frequentes: `{a['top_gaps']}`")
        lines.append(f"- Transições de residues mais frequentes: `{a['top_transitions']}`")
        lines.append("")

    lines.append("## Matriz Giro × Casa")
    lines.append("")
    lines.append("| M | blocos | blocos com primo | min primos/bloco | max primos/bloco | média | variância |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    for a in analyses:
        b = a["blocks"]  # type: ignore[assignment]
        lines.append(
            f"| {a['m']} | {b['count']} | {b['nonzero']} | {b['min']} | {b['max']} | {b['mean']:.4f} | {b['variance']:.4f} |"
        )
    lines.append("")

    lines.append("## Leituras iniciais")
    lines.append("")
    lines.append("- O domínio quadrático deve ser priorizado porque comprime fortemente as classes sem sair dos units.")
    lines.append("- O domínio SPF mede diretamente compostos intra-vazio; alta cobertura por poucos SPF indica previsibilidade local.")
    lines.append("- O domínio de produto liga a pesquisa de domínios à fatoração: ele mostra quais pares de caudas aparecem com maior frequência.")
    lines.append("- Giro × Casa transforma a pergunta em variação por bloco: blocos com baixa ou alta contagem de primos podem virar regiões especiais.")
    lines.append("")
    lines.append("## Próximas medições")
    lines.append("")
    lines.append("1. Aumentar `N` para `10_000_000` e comparar estabilidade dos vieses.")
    lines.append("2. Medir fibras quadráticas por classe de composto, separando semiprimos de compostos com 3+ fatores.")
    lines.append("3. Criar atlas específico de produto para targets selecionados, como `1`, `-1`, residues de semiprimos reais e residues de `P# + 1`.")
    lines.append("4. Medir diagonais da matriz Giro × Casa para os primeiros intrusos.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_N
    spf, is_prime = sieve_spf(limit)
    analyses = [analyze_module(m, limit, spf, is_prime) for m in MODULES]
    report = markdown_report(limit, analyses)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"atlas_inicial_N{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Atlas gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
