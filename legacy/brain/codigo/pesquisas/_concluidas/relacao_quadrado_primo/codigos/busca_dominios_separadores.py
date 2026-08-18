#!/usr/bin/env python3
"""
Busca sistematica: dominios que separam primos de squarefree compostos.

Testa ~30 dominios candidatos e rankeia por TV distance.
Se um dominio separa melhor que o efeito de crivo previsto,
ele contem assinatura intrinseca de primalidade.
"""

from __future__ import annotations
import time
from collections import Counter
from math import gcd, sqrt, pi, isqrt
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 2_000_000
CUTOFF = 30_000


def sieve_all(limit):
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


def tv_dist(a, b):
    keys = set(a) | set(b)
    return 0.5 * sum(abs(a.get(k, 0.0) - b.get(k, 0.0)) for k in keys)


def get_dist(values):
    c = Counter(values)
    t = sum(c.values())
    if t == 0:
        return {}
    return {k: v / t for k, v in c.items()}


# ===== Domain definitions =====

def dom_mod(n, m):
    return n % m

def dom_mod_unit(n, m):
    r = n % m
    return r if gcd(r, m) == 1 else None

def dom_qres(n, m):
    r = n % m
    if gcd(r, m) != 1:
        return None
    return pow(r, 2, m)

def dom_dist_square(n, _):
    s = isqrt(n)
    return n - s * s

def dom_dist_square_bin(n, _):
    s = isqrt(n)
    d = n - s * s
    if d == 0: return 0
    elif d <= 3: return 1
    elif d <= 10: return 2
    elif d <= 30: return 3
    else: return 4

def dom_mod_p2(n, p):
    return n % (p * p)

def dom_digit_sum(n, base):
    s = 0
    while n > 0:
        s += n % base
        n //= base
    return s % base

def dom_cross_mod(n, pq):
    p, q = pq
    return (n % p, n % q)


def build_domains():
    """Returns list of (name, func, param, description)."""
    domains = []

    # Simple moduli (primes beyond base 30)
    for p in [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]:
        domains.append((f"mod_{p}", dom_mod, p, f"n mod {p}"))

    # Unit moduli (coprime residues)
    for m in [30, 210, 2310]:
        domains.append((f"U{m}", dom_mod_unit, m, f"Unidades mod {m}"))

    # Quadratic residues
    for m in [30, 210, 2310]:
        domains.append((f"Q{m}", dom_qres, m, f"Res. quadraticos mod {m}"))

    # Moduli with p^2 (the QUADRATIC layer!)
    for p in [7, 11, 13]:
        domains.append((f"mod_p2_{p}", dom_mod_p2, p, f"n mod {p}^2={p*p}"))

    # Product moduli (cross-prime)
    for m in [77, 91, 143, 1001]:
        domains.append((f"mod_{m}", dom_mod, m, f"n mod {m}"))

    # Cross-modular (joint residues)
    domains.append(("cross_7x11", dom_cross_mod, (7, 11), "(n%7, n%11)"))
    domains.append(("cross_7x13", dom_cross_mod, (7, 13), "(n%7, n%13)"))
    domains.append(("cross_11x13", dom_cross_mod, (11, 13), "(n%11, n%13)"))

    # Distance to nearest square
    domains.append(("dist_sq", dom_dist_square, None, "n - floor(sqrt(n))^2"))
    domains.append(("dist_sq_bin", dom_dist_square_bin, None, "Dist to sq (binned)"))

    # Digit sums
    for b in [7, 10, 11, 13]:
        domains.append((f"digsum_{b}", dom_digit_sum, b, f"Soma digitos base {b} mod {b}"))

    return domains


def main():
    t0 = time.time()
    print(f"Crivo ate {LIMIT:,}...")
    is_prime, is_squarefree = sieve_all(LIMIT)

    # Separate populations
    primes_vals = {}      # domain_name -> list of cell values
    sqfree_vals = {}
    nonsq_vals = {}

    domains = build_domains()
    print(f"Testando {len(domains)} dominios...\n")

    results = []

    for name, func, param, desc in domains:
        pv, sv, nv = [], [], []
        for n in range(CUTOFF, LIMIT + 1):
            cell = func(n, param)
            if cell is None:
                continue
            if is_prime[n]:
                pv.append(cell)
            elif is_squarefree[n]:
                sv.append(cell)
            else:
                nv.append(cell)

        dp = get_dist(pv)
        ds = get_dist(sv)
        dn = get_dist(nv)

        tv_ps = tv_dist(dp, ds)
        tv_pn = tv_dist(dp, dn)
        tv_sn = tv_dist(ds, dn)
        n_cells = len(set(dp) | set(ds))

        results.append({
            "name": name,
            "desc": desc,
            "n_cells": n_cells,
            "n_primo": len(pv),
            "n_sqfree": len(sv),
            "tv_primo_sqfree": tv_ps,
            "tv_primo_nonsq": tv_pn,
            "tv_sqfree_nonsq": tv_sn,
        })

        tag = "***" if tv_ps > 0.01 else "   "
        print(f"  {tag} {name:20s} TV(p,sq)={tv_ps:.6f}  "
              f"TV(p,nsq)={tv_pn:.6f}  cells={n_cells}")

    # Sort by TV primo vs sqfree (best separators first)
    results.sort(key=lambda r: r["tv_primo_sqfree"], reverse=True)

    # Build report
    lines = [
        "# Busca: Dominios que Separam Primos de Squarefree Compostos",
        "",
        f"> Limite: `{LIMIT:,}` | Cutoff: `{CUTOFF:,}`",
        f"> Dominios testados: {len(results)}",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## Ranking por TV(primos, squarefree compostos)",
        "",
        "| Rank | Dominio | Descricao | Celulas | TV(p,sq) | TV(p,nsq) | TV(sq,nsq) |",
        "|---:|---|---|---:|---:|---:|---:|",
    ]

    for i, r in enumerate(results, 1):
        marker = " **" if r["tv_primo_sqfree"] > 0.01 else ""
        lines.append(
            f"| {i} | `{r['name']}` | {r['desc']} | {r['n_cells']} | "
            f"**{r['tv_primo_sqfree']:.6f}**{marker} | "
            f"{r['tv_primo_nonsq']:.6f} | {r['tv_sqfree_nonsq']:.6f} |"
        )

    # Analysis
    top = results[0]
    bottom = results[-1]

    lines.extend([
        "",
        "---",
        "",
        "## Analise",
        "",
        f"### Melhor separador: `{top['name']}`",
        f"- TV(primos vs sqfree comp.) = **{top['tv_primo_sqfree']:.6f}**",
        f"- {top['n_cells']} celulas",
        "",
        f"### Pior separador: `{bottom['name']}`",
        f"- TV = **{bottom['tv_primo_sqfree']:.6f}**",
        "",
        "### Tipos de dominio por faixa de TV",
        "",
    ])

    high = [r for r in results if r["tv_primo_sqfree"] > 0.01]
    med = [r for r in results if 0.003 < r["tv_primo_sqfree"] <= 0.01]
    low = [r for r in results if r["tv_primo_sqfree"] <= 0.003]

    lines.append(f"- **TV > 0.01** (separam bem): {len(high)} dominios")
    for r in high:
        lines.append(f"  - `{r['name']}` ({r['desc']}): {r['tv_primo_sqfree']:.6f}")

    lines.append(f"- **0.003 < TV <= 0.01** (separam moderadamente): {len(med)} dominios")
    for r in med:
        lines.append(f"  - `{r['name']}` ({r['desc']}): {r['tv_primo_sqfree']:.6f}")

    lines.append(f"- **TV <= 0.003** (nao separam): {len(low)} dominios")
    for r in low[:5]:
        lines.append(f"  - `{r['name']}` ({r['desc']}): {r['tv_primo_sqfree']:.6f}")
    if len(low) > 5:
        lines.append(f"  - ... e mais {len(low)-5} dominios")

    lines.extend([
        "",
        "### Interpretacao",
        "",
        "```",
        "Dominios que SEPARAM primos de sqfree compostos:",
        "  -> Contem informacao de divisibilidade por primos alem da base.",
        "  -> Essencialmente re-fazem parte do crivo.",
        "",
        "Dominios que NAO separam:",
        "  -> Capturam apenas o fundo squarefree (6/pi^2).",
        "  -> Primos e compostos sqfree sao indistinguiveis.",
        "",
        "A questao central:",
        "  Existe algum dominio que separe primos de sqfree compostos",
        "  SEM usar informacao de divisibilidade direta?",
        "  Se sim, contem assinatura intrinseca de primalidade.",
        "  Se nao, primalidade = sobrevivencia ao crivo, ponto final.",
        "```",
        "",
    ])

    report = "\n".join(lines)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"busca_dominios_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"\nRelatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
