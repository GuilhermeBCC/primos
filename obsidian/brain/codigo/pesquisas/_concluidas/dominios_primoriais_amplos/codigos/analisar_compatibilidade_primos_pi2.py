#!/usr/bin/env python3
"""
Analisa qual dominio intrinseco e mais compativel com a estrutura natural
dos primos apos 24000, e mede como 6/pi^2 aparece no fundo squarefree.

Nao usa SPF/cofactor como atributo de classificacao. SPF aparece apenas no
crivo interno para gerar primalidade e squarefree.

Uso:
  python3 analisar_compatibilidade_primos_pi2.py
"""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass
from math import gcd, pi
from pathlib import Path
from statistics import mean, pstdev


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 10_000_000
CUTOFF = 24_000
WINDOW = 500_000
MODULI = (30, 210, 2310, 30030)


@dataclass(frozen=True)
class Domain:
    name: str
    modulus: int
    kind: str
    cells: tuple[int, ...]
    expected: tuple[float, ...]


def sieve(limit: int) -> tuple[list[bool], list[bool]]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    if limit >= 0:
        is_prime[0] = 0
    if limit >= 1:
        is_prime[1] = 0
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            start = p * p
            step = p
            is_prime[start : limit + 1 : step] = b"\x00" * (((limit - start) // step) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return list(map(bool, is_prime)), list(map(bool, is_squarefree))


def units(modulus: int) -> list[int]:
    return [r for r in range(modulus) if gcd(r, modulus) == 1]


def pushforward_domain(name: str, modulus: int, exponent: int) -> Domain:
    roots = units(modulus)
    counts = Counter(pow(r, exponent, modulus) for r in roots)
    cells = tuple(sorted(counts))
    total = len(roots)
    expected = tuple(counts[cell] / total for cell in cells)
    return Domain(name=name, modulus=modulus, kind=f"potencia_{exponent}", cells=cells, expected=expected)


def residue_domain(modulus: int) -> Domain:
    cells = tuple(units(modulus))
    expected = tuple(1 / len(cells) for _ in cells)
    return Domain(name=f"U{modulus}", modulus=modulus, kind="roda", cells=cells, expected=expected)


def two_adic_domain(modulus: int = 32) -> Domain:
    cells = tuple(r for r in range(modulus) if r % 2 == 1)
    expected = tuple(1 / len(cells) for _ in cells)
    return Domain(name=f"2adico{modulus}", modulus=modulus, kind="2adico", cells=cells, expected=expected)


def build_domains() -> list[Domain]:
    domains: list[Domain] = [two_adic_domain()]
    for modulus in MODULI:
        domains.append(residue_domain(modulus))
        domains.append(pushforward_domain(f"Q{modulus}", modulus, 2))
        domains.append(pushforward_domain(f"C{modulus}", modulus, 3))
    return domains


def cell_for(domain: Domain, n: int) -> int | None:
    if domain.kind == "2adico":
        return n % domain.modulus if n % 2 == 1 else None
    if gcd(n, domain.modulus) != 1:
        return None
    if domain.kind == "roda":
        return n % domain.modulus
    if domain.kind == "potencia_2":
        return pow(n % domain.modulus, 2, domain.modulus)
    if domain.kind == "potencia_3":
        return pow(n % domain.modulus, 3, domain.modulus)
    raise ValueError(domain.kind)


def vector_from_counts(domain: Domain, counts: Counter) -> tuple[float, ...]:
    total = sum(counts.values())
    if total == 0:
        return tuple(0.0 for _ in domain.cells)
    return tuple(counts[cell] / total for cell in domain.cells)


def total_variation(a: tuple[float, ...], b: tuple[float, ...]) -> float:
    return 0.5 * sum(abs(x - y) for x, y in zip(a, b))


def l2(a: tuple[float, ...], b: tuple[float, ...]) -> float:
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def windows() -> list[tuple[int, int, str]]:
    out = [(2, CUTOFF, "pre_24000")]
    start = CUTOFF
    while start < LIMIT:
        end = min(start + WINDOW, LIMIT)
        out.append((start, end, f"{start}_{end}"))
        start = end
    return out


def counts_for_window(domain: Domain, lo: int, hi: int, is_prime: list[bool], is_squarefree: list[bool]) -> tuple[Counter, Counter]:
    prime_counts: Counter = Counter()
    squarefree_counts: Counter = Counter()
    for n in range(lo, hi):
        cell = cell_for(domain, n)
        if cell is None:
            continue
        if is_prime[n]:
            prime_counts[cell] += 1
        if is_squarefree[n]:
            squarefree_counts[cell] += 1
    return prime_counts, squarefree_counts


def summarize_domain(domain: Domain, is_prime: list[bool], is_squarefree: list[bool]) -> dict[str, object]:
    rows = []
    post_prime_vectors = []
    post_squarefree_vectors = []
    for lo, hi, label in windows():
        prime_counts, squarefree_counts = counts_for_window(domain, lo, hi, is_prime, is_squarefree)
        prime_vec = vector_from_counts(domain, prime_counts)
        squarefree_vec = vector_from_counts(domain, squarefree_counts)
        prime_total = sum(prime_counts.values())
        squarefree_total = sum(squarefree_counts.values())
        row = {
            "label": label,
            "lo": lo,
            "hi": hi,
            "prime_total": prime_total,
            "squarefree_total": squarefree_total,
            "prime_expected_tv": total_variation(prime_vec, domain.expected),
            "prime_squarefree_tv": total_variation(prime_vec, squarefree_vec),
            "prime_expected_l2": l2(prime_vec, domain.expected),
            "min_prime_cell": min(prime_counts.get(cell, 0) for cell in domain.cells),
            "median_prime_cell": sorted(prime_counts.get(cell, 0) for cell in domain.cells)[len(domain.cells) // 2],
        }
        rows.append(row)
        if lo >= CUTOFF:
            post_prime_vectors.append(prime_vec)
            post_squarefree_vectors.append(squarefree_vec)

    post_rows = [row for row in rows if row["lo"] >= CUTOFF]
    successive = [
        total_variation(post_prime_vectors[i], post_prime_vectors[i - 1])
        for i in range(1, len(post_prime_vectors))
    ]
    return {
        "domain": domain,
        "rows": rows,
        "post_mean_prime_expected_tv": mean(row["prime_expected_tv"] for row in post_rows),
        "post_max_prime_expected_tv": max(row["prime_expected_tv"] for row in post_rows),
        "post_mean_prime_squarefree_tv": mean(row["prime_squarefree_tv"] for row in post_rows),
        "post_max_prime_squarefree_tv": max(row["prime_squarefree_tv"] for row in post_rows),
        "post_mean_successive_tv": mean(successive),
        "post_std_prime_expected_tv": pstdev(row["prime_expected_tv"] for row in post_rows),
        "post_min_prime_cell": min(row["min_prime_cell"] for row in post_rows),
        "post_median_prime_cell": mean(row["median_prime_cell"] for row in post_rows),
    }


def squarefree_density(is_squarefree: list[bool]) -> list[dict[str, object]]:
    rows = []
    zeta2_inv = 6 / (pi * pi)
    for modulus in (1,) + MODULI:
        if modulus == 1:
            eligible = [n for n in range(CUTOFF, LIMIT) if n >= 1]
            theoretical = zeta2_inv
            name = "todos"
        else:
            eligible = [n for n in range(CUTOFF, LIMIT) if gcd(n, modulus) == 1]
            local = 1.0
            for p in prime_factors(modulus):
                local *= 1 - 1 / (p * p)
            theoretical = zeta2_inv / local
            name = f"U{modulus}"
        squarefree = sum(1 for n in eligible if is_squarefree[n])
        density = squarefree / len(eligible)
        rows.append(
            {
                "name": name,
                "eligible": len(eligible),
                "squarefree": squarefree,
                "density": density,
                "theoretical": theoretical,
                "abs_error": abs(density - theoretical),
            }
        )
    return rows


def prime_factors(n: int) -> list[int]:
    factors = []
    p = 2
    while p * p <= n:
        if n % p == 0:
            factors.append(p)
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        factors.append(n)
    return factors


def score(summary: dict[str, object]) -> float:
    domain: Domain = summary["domain"]  # type: ignore[assignment]
    tv = float(summary["post_mean_prime_squarefree_tv"])
    volatility = float(summary["post_mean_successive_tv"])
    support = float(summary["post_min_prime_cell"])
    resolution_bonus = min(1.0, len(domain.cells) / 30)
    support_factor = min(1.0, support / 20)
    return (1 - min(1.0, tv * 10)) * (1 - min(1.0, volatility * 10)) * support_factor * (0.75 + 0.25 * resolution_bonus)


def build_report(summaries: list[dict[str, object]], density_rows: list[dict[str, object]]) -> str:
    ranked = sorted(summaries, key=score, reverse=True)
    lines: list[str] = []
    lines.append("# Compatibilidade Natural dos Dominios com Primos e pi^2/6")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/analisar_compatibilidade_primos_pi2.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte de estabilidade testado: `{CUTOFF}`.")
    lines.append(f"- Janela pos-corte: `{WINDOW}`.")
    lines.append("- Dominios testados sem `SPF`/cofactor: rodas, classes quadraticas, classes cubicas e `2adico32`.")
    lines.append("- Compatibilidade mede proximidade entre distribuicao dos primos e fundo squarefree, alem de estabilidade entre janelas.")
    lines.append("")
    lines.append("## Fundo squarefree e 6/pi^2")
    lines.append("")
    lines.append("| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for row in density_rows:
        lines.append(
            f"| {row['name']} | {row['eligible']} | {row['squarefree']} | "
            f"{row['density']:.9f} | {row['theoretical']:.9f} | {row['abs_error']:.9f} |"
        )
    lines.append("")
    lines.append("## Ranking pos-24000")
    lines.append("")
    lines.append("| rank | dominio | tipo | celulas | TV primo vs esperado | TV primo vs squarefree | volatilidade | min suporte | score |")
    lines.append("|---:|---|---|---:|---:|---:|---:|---:|---:|")
    for idx, summary in enumerate(ranked, 1):
        domain: Domain = summary["domain"]  # type: ignore[assignment]
        lines.append(
            f"| {idx} | `{domain.name}` | {domain.kind} | {len(domain.cells)} | "
            f"{summary['post_mean_prime_expected_tv']:.6f} | "
            f"{summary['post_mean_prime_squarefree_tv']:.6f} | "
            f"{summary['post_mean_successive_tv']:.6f} | "
            f"{summary['post_min_prime_cell']} | {score(summary):.6f} |"
        )
    lines.append("")
    lines.append("## Instabilidade antes de 24000")
    lines.append("")
    lines.append("| dominio | primos pre | TV pre primo vs squarefree | TV media pos | volatilidade pos | razao pre/pos |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for summary in ranked:
        domain: Domain = summary["domain"]  # type: ignore[assignment]
        pre = next(row for row in summary["rows"] if row["label"] == "pre_24000")  # type: ignore[index]
        post_tv = float(summary["post_mean_prime_squarefree_tv"])
        ratio = pre["prime_squarefree_tv"] / post_tv if post_tv else 0.0
        lines.append(
            f"| `{domain.name}` | {pre['prime_total']} | {pre['prime_squarefree_tv']:.6f} | "
            f"{post_tv:.6f} | {summary['post_mean_successive_tv']:.6f} | {ratio:.2f} |"
        )
    lines.append("")
    lines.append("## Top 5 por compatibilidade com squarefree")
    lines.append("")
    lines.append("| dominio | TV primo vs squarefree | TV max | celulas | min suporte |")
    lines.append("|---|---:|---:|---:|---:|")
    for summary in sorted(summaries, key=lambda item: item["post_mean_prime_squarefree_tv"])[:5]:
        domain: Domain = summary["domain"]  # type: ignore[assignment]
        lines.append(
            f"| `{domain.name}` | {summary['post_mean_prime_squarefree_tv']:.6f} | "
            f"{summary['post_max_prime_squarefree_tv']:.6f} | {len(domain.cells)} | "
            f"{summary['post_min_prime_cell']} |"
        )
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- `6/pi^2` aparece como densidade global do fundo squarefree.")
    lines.append("- Ao condicionar por rodas primoriais, a densidade squarefree sobe porque os quadrados dos primos da roda ja foram removidos.")
    lines.append("- Para primos naturais, os dominios mais compativeis sao os que preservam equidistribuicao e baixa volatilidade pos-24000.")
    lines.append("- Classes quadraticas comprimem a roda e tendem a estabilizar mais cedo, mas podem esconder resolucao.")
    lines.append("- Rodas maiores aumentam resolucao, mas perdem suporte por celula.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    best = ranked[0]["domain"]  # type: ignore[index]
    assert isinstance(best, Domain)
    lines.append(f"O dominio mais equilibrado pelo score desta validacao foi `{best.name}`.")
    lines.append("")
    lines.append("A constante `pi^2/6` nao aparece como seletor direto de primos; ela aparece como normalizador do fundo squarefree sobre o qual os primos se distribuem.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    is_prime, is_squarefree = sieve(LIMIT)
    domains = build_domains()
    summaries = [summarize_domain(domain, is_prime, is_squarefree) for domain in domains]
    densities = squarefree_density(is_squarefree)
    report = build_report(summaries, densities)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "compatibilidade_primos_pi2_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
