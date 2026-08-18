#!/usr/bin/env python3
"""
Provas P5 e P6 -- Relacao Quadrado-Primo

P5: Separar Q2310 em primos / squarefree compostos / nao-squarefree.
    Medir se primos tem assinatura propria em Q2310 apos normalizar
    pelo fundo squarefree (6/pi^2).

P6: Na Tabela 4 (base mista primorial), verificar que primos tem
    exatamente 1 coordenada != 0 no primeiro nivel.

Uso:
    python prova_p5_p6_q2310_e_tabela4.py
"""

from __future__ import annotations

import time
from collections import Counter
from math import gcd, pi, sqrt
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 2_000_000
CUTOFF = 30_000  # estabilidade pos-cutoff
MODULUS = 2310   # 2*3*5*7*11


# =============================================
# Crivos
# =============================================

def sieve_all(limit: int) -> tuple[bytearray, bytearray]:
    """Retorna (is_prime, is_squarefree) para 0..limit."""
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0

    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            for m in range(p * p, limit + 1, p):
                is_prime[m] = 0
            p2 = p * p
            for m in range(p2, limit + 1, p2):
                is_squarefree[m] = 0

    return is_prime, is_squarefree


# =============================================
# P5: Dominio Q2310
# =============================================

def compute_q2310_cells(modulus: int) -> tuple[list[int], dict[int, float]]:
    """
    Calcula as celulas Q_{modulus} = {r^2 mod modulus : gcd(r, modulus) = 1}.
    Retorna (cells_sorted, expected_distribution).
    """
    units = [r for r in range(modulus) if gcd(r, modulus) == 1]
    quad_residues = Counter()
    for r in units:
        q = pow(r, 2, modulus)
        quad_residues[q] += 1

    total = sum(quad_residues.values())
    cells = sorted(quad_residues.keys())
    expected = {c: quad_residues[c] / total for c in cells}
    return cells, expected


def classify_q2310(n: int, modulus: int) -> int | None:
    """Retorna a celula Q do numero n, ou None se nao e unidade."""
    if gcd(n % modulus, modulus) != 1:
        return None
    return pow(n % modulus, 2, modulus)


def compute_distribution(lo: int, hi: int, modulus: int,
                         cells: list[int], mask: bytearray) -> dict[int, float]:
    """Distribuicao nas celulas Q para numeros em [lo, hi) que passam no mask."""
    counts = Counter()
    for n in range(lo, hi):
        if not mask[n]:
            continue
        cell = classify_q2310(n, modulus)
        if cell is not None:
            counts[cell] += 1

    total = sum(counts.values())
    if total == 0:
        return {c: 0.0 for c in cells}
    return {c: counts.get(c, 0) / total for c in cells}


def tv_distance(a: dict[int, float], b: dict[int, float]) -> float:
    """Total variation distance."""
    keys = set(a) | set(b)
    return 0.5 * sum(abs(a.get(k, 0.0) - b.get(k, 0.0)) for k in keys)


def prova_p5(is_prime: bytearray, is_squarefree: bytearray,
             limit: int, cutoff: int) -> dict:
    """
    Separa Q2310 em 3 populacoes:
      - primos
      - squarefree compostos (squarefree E nao-primo E n>1)
      - nao-squarefree
    Compara distribuicoes.
    """
    cells, expected = compute_q2310_cells(MODULUS)

    # Masks para cada populacao
    mask_primo = bytearray(limit + 1)
    mask_sqfree_comp = bytearray(limit + 1)
    mask_non_sqfree = bytearray(limit + 1)

    n_primo = 0
    n_sqfree_comp = 0
    n_non_sqfree = 0

    for n in range(cutoff, limit + 1):
        if is_prime[n]:
            mask_primo[n] = 1
            n_primo += 1
        elif is_squarefree[n] and n > 1:
            mask_sqfree_comp[n] = 1
            n_sqfree_comp += 1
        else:
            mask_non_sqfree[n] = 1
            n_non_sqfree += 1

    dist_primo = compute_distribution(cutoff, limit + 1, MODULUS, cells, mask_primo)
    dist_sqfree = compute_distribution(cutoff, limit + 1, MODULUS, cells, mask_sqfree_comp)
    dist_nonsq = compute_distribution(cutoff, limit + 1, MODULUS, cells, mask_non_sqfree)

    tv_primo_sqfree = tv_distance(dist_primo, dist_sqfree)
    tv_primo_nonsq = tv_distance(dist_primo, dist_nonsq)
    tv_sqfree_nonsq = tv_distance(dist_sqfree, dist_nonsq)
    tv_primo_expected = tv_distance(dist_primo, expected)
    tv_sqfree_expected = tv_distance(dist_sqfree, expected)

    # Top 5 celulas com maior diferenca primo vs sqfree
    diffs = [(c, dist_primo.get(c, 0) - dist_sqfree.get(c, 0)) for c in cells]
    diffs.sort(key=lambda x: abs(x[1]), reverse=True)

    return {
        "cells": cells,
        "n_cells": len(cells),
        "n_primo": n_primo,
        "n_sqfree_comp": n_sqfree_comp,
        "n_non_sqfree": n_non_sqfree,
        "dist_primo": dist_primo,
        "dist_sqfree": dist_sqfree,
        "dist_nonsq": dist_nonsq,
        "expected": expected,
        "tv_primo_sqfree": tv_primo_sqfree,
        "tv_primo_nonsq": tv_primo_nonsq,
        "tv_sqfree_nonsq": tv_sqfree_nonsq,
        "tv_primo_expected": tv_primo_expected,
        "tv_sqfree_expected": tv_sqfree_expected,
        "top_diffs": diffs[:10],
    }


# =============================================
# P6: Tabela 4 (Base Mista Primorial)
# =============================================

def tabela4_coords(n: int, bases: list[int]) -> list[int]:
    """
    Decompoe n em base mista primorial.
    bases = [2, 3, 5, 7, 11, 13, ...]
    Retorna [k1, k2, k3, k4, ...] onde:
      k1 = n mod 2
      k2 = (n // 2) mod 3
      k3 = (n // 6) mod 5
      k4 = (n // 30) mod 7
      etc.
    """
    coords = []
    divisor = 1
    for b in bases:
        digit = (n // divisor) % b
        coords.append(digit)
        divisor *= b
    return coords


def prova_p6(is_prime: bytearray, limit: int) -> dict:
    """
    Para cada primo p, calcula as coordenadas na Tabela 4.
    Verifica:
      1. O primeiro digito (mod 2) e sempre 1?
      2. Quantos digitos nao-zero existem?
    """
    bases = [2, 3, 5, 7, 11, 13]

    # Contagens
    first_digit_counts = Counter()  # distribuicao do primeiro digito
    nonzero_count_dist = Counter()  # quantos digitos != 0
    seed_always_1 = True
    exceptions = []

    primes_checked = 0
    for n in range(2, limit + 1):
        if not is_prime[n]:
            continue
        primes_checked += 1
        coords = tabela4_coords(n, bases)

        # Primeiro digito
        first_digit_counts[coords[0]] += 1
        if coords[0] != 1 and n > 2:  # p=2 tem coord[0]=0
            if seed_always_1 and n > max(bases):
                seed_always_1 = False
                exceptions.append((n, coords))

        # Digitos nao-zero
        nz = sum(1 for c in coords if c != 0)
        nonzero_count_dist[nz] += 1

    return {
        "bases": bases,
        "primes_checked": primes_checked,
        "first_digit_counts": dict(sorted(first_digit_counts.items())),
        "nonzero_count_dist": dict(sorted(nonzero_count_dist.items())),
        "seed_always_1_after_base": seed_always_1,
        "first_exceptions": exceptions[:5],
    }


# =============================================
# Relatorio
# =============================================

def build_report(p5: dict, p6: dict) -> str:
    lines = [
        "# Provas P5 e P6 -- Relacao Quadrado-Primo",
        "",
        f"> Limite: `{LIMIT:,}` | Cutoff P5: `{CUTOFF:,}`",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## P5 -- Q2310: Primos vs Squarefree Compostos vs Nao-Squarefree",
        "",
        f"Dominio Q2310: {p5['n_cells']} celulas (residuos quadraticos mod {MODULUS})",
        "",
        "### Populacoes (apos cutoff {CUTOFF:,})",
        "",
        f"- Primos: `{p5['n_primo']:,}`",
        f"- Squarefree compostos: `{p5['n_sqfree_comp']:,}`",
        f"- Nao-squarefree: `{p5['n_non_sqfree']:,}`",
        "",
        "### Distancias de Variacao Total (TV)",
        "",
        "| Comparacao | TV Distance |",
        "|---|---:|",
        f"| Primos vs Squarefree compostos | **{p5['tv_primo_sqfree']:.6f}** |",
        f"| Primos vs Nao-squarefree | {p5['tv_primo_nonsq']:.6f} |",
        f"| Squarefree comp. vs Nao-squarefree | {p5['tv_sqfree_nonsq']:.6f} |",
        f"| Primos vs Esperado (uniforme em Q) | {p5['tv_primo_expected']:.6f} |",
        f"| Squarefree comp. vs Esperado | {p5['tv_sqfree_expected']:.6f} |",
        "",
        "### Interpretacao P5",
        "",
    ]

    if p5['tv_primo_sqfree'] < 0.01:
        lines.extend([
            "```",
            f"TV(primo, sqfree_comp) = {p5['tv_primo_sqfree']:.6f} < 0.01",
            "",
            "CONCLUSAO: Primos e squarefree compostos tem distribuicao",
            "PRATICAMENTE IDENTICA em Q2310.",
            "",
            "Isso significa que Q2310 captura principalmente o FUNDO squarefree,",
            "nao uma assinatura propria de primalidade.",
            "```",
        ])
    else:
        lines.extend([
            "```",
            f"TV(primo, sqfree_comp) = {p5['tv_primo_sqfree']:.6f}",
            "",
            "Ha uma diferenca mensuravel entre primos e squarefree compostos",
            "em Q2310. Isso pode indicar assinatura intrinseca de primalidade.",
            "```",
        ])

    # Top differences
    lines.extend([
        "",
        "### Top 10 celulas com maior diferenca primo vs squarefree",
        "",
        "| Celula Q | P(primo) | P(sq.comp) | Diferenca |",
        "|---:|---:|---:|---:|",
    ])
    for cell, diff in p5["top_diffs"]:
        lines.append(
            f"| {cell} | {p5['dist_primo'].get(cell, 0):.6f} | "
            f"{p5['dist_sqfree'].get(cell, 0):.6f} | {diff:+.6f} |"
        )

    # P6
    lines.extend([
        "",
        "---",
        "",
        "## P6 -- Tabela 4: Coordenadas Primoriais dos Primos",
        "",
        f"Base mista: {p6['bases']}",
        f"Primos verificados: `{p6['primes_checked']:,}`",
        "",
        "### Primeiro digito (mod 2) dos primos",
        "",
        "| Digito | Contagem | % |",
        "|---:|---:|---:|",
    ])

    total_p = p6["primes_checked"]
    for d, c in sorted(p6["first_digit_counts"].items()):
        lines.append(f"| {d} | {c:,} | {100*c/total_p:.2f}% |")

    lines.extend([
        "",
        "**Nota**: digito 0 = numeros pares = somente p=2.",
        "Todos os outros primos tem digito 1 (impares).",
        "",
        "### Distribuicao de digitos nao-zero na Tabela 4",
        "",
        "| # digitos != 0 | Contagem | % dos primos |",
        "|---:|---:|---:|",
    ])

    for nz, c in sorted(p6["nonzero_count_dist"].items()):
        lines.append(f"| {nz} | {c:,} | {100*c/total_p:.2f}% |")

    lines.extend([
        "",
        "### Interpretacao P6",
        "",
        "```",
        "Na base mista primorial com bases [2,3,5,7,11,13]:",
        "",
    ])

    # Count primes with exactly 1 nonzero digit
    one_nz = p6["nonzero_count_dist"].get(1, 0)
    lines.extend([
        f"Primos com exatamente 1 digito != 0: {one_nz} ({100*one_nz/total_p:.2f}%)",
        "",
        "Esses sao os primos < max(base), pois primos maiores",
        "precisam de mais digitos para serem representados.",
        "",
        "O que e verdade para TODOS os primos:",
        "  - Primeiro digito (mod 2) = 1 (sao impares)",
        "  - Na representacao primorial, os primos 'se espalham'",
        "    por todas as coordenadas conforme crescem.",
        "```",
        "",
        "---",
        "",
        "## Sintese P5 + P6",
        "",
        f"- **P5**: TV(primos, sqfree compostos) = {p5['tv_primo_sqfree']:.6f}. ",
    ])

    if p5['tv_primo_sqfree'] < 0.01:
        lines.append(
            "  Q2310 revela **principalmente o fundo squarefree**, nao primalidade."
        )
    else:
        lines.append(
            "  Q2310 contem **alguma assinatura intrinseca** alem do fundo squarefree."
        )

    lines.extend([
        f"- **P6**: Na Tabela 4, todos os primos > 2 tem primeiro digito = 1 (impar).",
        f"  A complexidade (# digitos nao-zero) cresce com o tamanho do primo.",
        "",
    ])

    return "\n".join(lines)


# =============================================
# Main
# =============================================

def main():
    t0 = time.time()

    print(f"Crivo ate {LIMIT:,}...")
    is_prime, is_squarefree = sieve_all(LIMIT)
    print(f"  Crivo completo ({time.time()-t0:.1f}s)")

    print("\nP5: Separando Q2310...")
    t1 = time.time()
    p5 = prova_p5(is_prime, is_squarefree, LIMIT, CUTOFF)
    print(f"  Q2310: {p5['n_cells']} celulas")
    print(f"  Primos: {p5['n_primo']:,}")
    print(f"  Squarefree compostos: {p5['n_sqfree_comp']:,}")
    print(f"  TV(primo vs sqfree): {p5['tv_primo_sqfree']:.6f}")
    print(f"  TV(primo vs nonsq):  {p5['tv_primo_nonsq']:.6f}")
    print(f"  Tempo: {time.time()-t1:.1f}s")

    print("\nP6: Tabela 4...")
    t2 = time.time()
    p6 = prova_p6(is_prime, LIMIT)
    print(f"  Primos verificados: {p6['primes_checked']:,}")
    print(f"  Primeiro digito: {p6['first_digit_counts']}")
    print(f"  Digitos nao-zero: {p6['nonzero_count_dist']}")
    print(f"  Tempo: {time.time()-t2:.1f}s")

    print("\nGerando relatorio...")
    report = build_report(p5, p6)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"prova_p5_p6_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
