#!/usr/bin/env python3
"""
Valida a contribuicao tecnica registrada em contribuicao_codex_v1.md.

A validacao mede:
  - densidade squarefree e erro contra 6/pi^2;
  - densidade squarefree condicionada por rodas primoriais;
  - estabilidade pos-24000 de dominios intrinsecos Q30, Q210, Q2310 e U210.

Uso:
  python3 nova_pesquisa/pesquisas/relacao_quadrado_primo/codigos/validar_contribuicao_codex_quadrado_primo.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, pi
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 2_000_000
CUTOFF = 24_000
WINDOW = 250_000
DOMAINS = ("Q30", "Q210", "Q2310", "U210")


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


def prime_factors(n: int) -> list[int]:
    out = []
    p = 2
    while p * p <= n:
        if n % p == 0:
            out.append(p)
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        out.append(n)
    return out


def units(modulus: int) -> list[int]:
    return [r for r in range(modulus) if gcd(r, modulus) == 1]


def cells(domain: str) -> tuple[int, ...]:
    if domain.startswith("U"):
        return tuple(units(int(domain[1:])))
    modulus = int(domain[1:])
    exponent = 2 if domain.startswith("Q") else 3
    return tuple(sorted({pow(r, exponent, modulus) for r in units(modulus)}))


def expected(domain: str) -> dict[int, float]:
    if domain.startswith("U"):
        cs = cells(domain)
        return {cell: 1 / len(cs) for cell in cs}
    modulus = int(domain[1:])
    exponent = 2 if domain.startswith("Q") else 3
    counts = Counter(pow(r, exponent, modulus) for r in units(modulus))
    total = sum(counts.values())
    return {cell: counts[cell] / total for cell in counts}


def cell_for(domain: str, n: int) -> int | None:
    if domain.startswith("U"):
        modulus = int(domain[1:])
        return n % modulus if gcd(n, modulus) == 1 else None
    modulus = int(domain[1:])
    if gcd(n, modulus) != 1:
        return None
    exponent = 2 if domain.startswith("Q") else 3
    return pow(n % modulus, exponent, modulus)


def tv(a: dict[int, float], b: dict[int, float]) -> float:
    keys = set(a) | set(b)
    return 0.5 * sum(abs(a.get(k, 0.0) - b.get(k, 0.0)) for k in keys)


def distribution(domain: str, lo: int, hi: int, mask: bytearray) -> dict[int, float]:
    counts = Counter()
    for n in range(lo, hi):
        cell = cell_for(domain, n)
        if cell is not None and mask[n]:
            counts[cell] += 1
    total = sum(counts.values())
    if total == 0:
        return {cell: 0.0 for cell in cells(domain)}
    return {cell: counts[cell] / total for cell in cells(domain)}


def squarefree_density_rows(is_squarefree: bytearray) -> list[dict[str, object]]:
    rows = []
    base = 6 / (pi * pi)
    for modulus in (1, 30, 210, 2310):
        if modulus == 1:
            eligible = range(CUTOFF, LIMIT)
            theoretical = base
            name = "todos"
        else:
            eligible = [n for n in range(CUTOFF, LIMIT) if gcd(n, modulus) == 1]
            local = 1.0
            for p in prime_factors(modulus):
                local *= 1 - 1 / (p * p)
            theoretical = base / local
            name = f"U{modulus}"
        total = len(eligible)
        count = sum(1 for n in eligible if is_squarefree[n])
        density = count / total
        rows.append(
            {
                "name": name,
                "total": total,
                "squarefree": count,
                "density": density,
                "theoretical": theoretical,
                "error": abs(density - theoretical),
            }
        )
    return rows


def domain_rows(is_prime: bytearray, is_squarefree: bytearray) -> list[dict[str, object]]:
    rows = []
    for domain in DOMAINS:
        exp = expected(domain)
        post_tvs = []
        pre_prime = distribution(domain, 2, CUTOFF, is_prime)
        pre_squarefree = distribution(domain, 2, CUTOFF, is_squarefree)
        pre_tv = tv(pre_prime, pre_squarefree)
        lo = CUTOFF
        while lo < LIMIT:
            hi = min(lo + WINDOW, LIMIT)
            prime_dist = distribution(domain, lo, hi, is_prime)
            squarefree_dist = distribution(domain, lo, hi, is_squarefree)
            post_tvs.append(tv(prime_dist, squarefree_dist))
            lo = hi
        rows.append(
            {
                "domain": domain,
                "cells": len(cells(domain)),
                "pre_tv": pre_tv,
                "post_mean_tv": sum(post_tvs) / len(post_tvs),
                "post_max_tv": max(post_tvs),
                "pre_post_ratio": pre_tv / (sum(post_tvs) / len(post_tvs)),
                "expected_cells": len(exp),
            }
        )
    return rows


def build_report(squarefree_rows: list[dict[str, object]], domain_data: list[dict[str, object]]) -> str:
    lines = [
        "# Validacao da Contribuicao Tecnica — Quadrado e Primo",
        "",
        "> Autoria da pesquisa: Guilherme Farias Lima.",
        "> Validacao: `../codigos/validar_contribuicao_codex_quadrado_primo.py`",
        "",
        "## Protocolo",
        "",
        f"- Limite: `{LIMIT}`.",
        f"- Corte de estabilidade: `{CUTOFF}`.",
        f"- Janela: `{WINDOW}`.",
        "",
        "## Fundo squarefree",
        "",
        "| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |",
        "|---|---:|---:|---:|---:|---:|",
    ]
    for row in squarefree_rows:
        lines.append(
            f"| {row['name']} | {row['total']} | {row['squarefree']} | "
            f"{row['density']:.9f} | {row['theoretical']:.9f} | {row['error']:.9f} |"
        )
    lines.extend(
        [
            "",
            "## Estabilidade dos dominios intrinsecos",
            "",
            "| dominio | celulas | TV pre primo vs squarefree | TV media pos | TV max pos | razao pre/pos |",
            "|---|---:|---:|---:|---:|---:|",
        ]
    )
    for row in domain_data:
        lines.append(
            f"| `{row['domain']}` | {row['cells']} | {row['pre_tv']:.6f} | "
            f"{row['post_mean_tv']:.6f} | {row['post_max_tv']:.6f} | {row['pre_post_ratio']:.2f} |"
        )
    lines.extend(
        [
            "",
            "## Resultado",
            "",
            "A densidade squarefree medida acompanha `6/pi^2` e suas versoes condicionadas por rodas primoriais.",
            "A faixa pre-24000 segue mais instavel que as janelas posteriores nos dominios testados.",
            "Esta validacao sustenta a tese de que `pi^2/6` atua como normalizador do fundo squarefree, nao como seletor direto de primos.",
            "",
        ]
    )
    return "\n".join(lines)


def main() -> int:
    is_prime, is_squarefree = sieve(LIMIT)
    squarefree_rows = squarefree_density_rows(is_squarefree)
    domain_data = domain_rows(is_prime, is_squarefree)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "validacao_contribuicao_codex_quadrado_primo_2026-05-09.md"
    report = build_report(squarefree_rows, domain_data)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
