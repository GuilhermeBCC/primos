#!/usr/bin/env python3
"""
P11: Convolucao Squarefree — Goldbach Quadratico

R_sq(n) = #{(a,b) : a+b=n, a>=1, b>=1, mu^2(a)=1, mu^2(b)=1}

Perguntas:
  1. R_sq(n) ~ n * (6/pi^2)^2 ?
  2. R_sq(n) depende de n ser primo, composto sqfree, ou nao-sqfree?
  3. Ha padroes modulares (oscilacoes com p pequeno)?
  4. Conexao com o Binomio Primorial?
  5. R_sq(n) / n converge? Para que constante?

Teoria: Se a,b independentes, P(ambos sqfree) = (6/pi^2)^2.
Mas ha correlacao: se p^2 | a, entao p^2 nao divide n-a
(a menos que p^2 | n). Isso cria correcoes multiplicativas.

Formula esperada:
  R_sq(n) ~ n * prod_p (1 - 2/p^2) * prod_{p^2|n} [correcao]
"""
import time
from math import pi, sqrt
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 50000


def compute_all(limit):
    """Compute is_prime, is_squarefree, mu^2 for all n <= limit."""
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0] = is_prime[1] = 0
    is_sqfree = bytearray(b"\x01") * (limit + 1)
    is_sqfree[0] = 0

    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            for m in range(p * p, limit + 1, p):
                is_prime[m] = 0
            p2 = p * p
            for m in range(p2, limit + 1, p2):
                is_sqfree[m] = 0

    return is_prime, is_sqfree


def compute_r_sq(is_sqfree, limit):
    """Compute R_sq(n) for all n up to limit."""
    R = [0] * (limit + 1)
    for n in range(2, limit + 1):
        count = 0
        for a in range(1, n):
            if is_sqfree[a] and is_sqfree[n - a]:
                count += 1
        R[n] = count
    return R


def compute_r_sq_fft(is_sqfree, limit):
    """Compute R_sq(n) efficiently via convolution."""
    # R_sq(n) = sum_{a=1}^{n-1} mu^2(a) * mu^2(n-a)
    # This is the additive convolution of mu^2 with itself.
    R = [0] * (limit + 1)

    # Direct computation for moderate limit
    # Optimization: for each squarefree a, mark a + b for squarefree b
    sqfree_list = [i for i in range(1, limit + 1) if is_sqfree[i]]

    # Use prefix sums for fast counting
    # R_sq(n) = sum_{a=1}^{n-1} mu^2(a) * mu^2(n-a)
    # Build array and convolve
    mu2 = [0] * (limit + 1)
    for i in range(1, limit + 1):
        mu2[i] = 1 if is_sqfree[i] else 0

    # Direct O(N^2/2) but with early termination
    for a in range(1, limit + 1):
        if not mu2[a]:
            continue
        for b in range(1, limit + 1 - a):
            if mu2[b]:
                R[a + b] += 1

    return R


def theoretical_r_sq(n, small_primes):
    """
    Theoretical prediction for R_sq(n).

    R_sq(n) ~ n * prod_p (1 - 2/p^2) * prod_{p: p^2|n} (p^2-1)/(p^2-2)

    The base product prod_p(1-2/p^2) is the "two-point squarefree density".
    When p^2 | n, both a and n-a can be in the same residue class mod p^2,
    so the exclusion is weaker.
    """
    base = 1.0
    for p in small_primes:
        base *= (1 - 2.0 / (p * p))

    correction = 1.0
    for p in small_primes:
        if n % (p * p) == 0:
            correction *= (p * p - 1) / (p * p - 2)

    return n * base * correction


def analyze_by_type(R, is_prime, is_sqfree, limit):
    """Analyze R_sq(n)/n by type of n."""
    types = {
        "primo": [], "sqfree_comp": [],
        "non_sqfree": [], "par": [], "impar": [],
    }

    for n in range(10, limit + 1):
        ratio = R[n] / n if n > 0 else 0
        if is_prime[n]:
            types["primo"].append(ratio)
        elif is_sqfree[n] and not is_prime[n]:
            types["sqfree_comp"].append(ratio)
        else:
            types["non_sqfree"].append(ratio)

        if n % 2 == 0:
            types["par"].append(ratio)
        else:
            types["impar"].append(ratio)

    stats = {}
    for key, vals in types.items():
        if vals:
            stats[key] = {
                "mean": sum(vals) / len(vals),
                "count": len(vals),
                "min": min(vals),
                "max": max(vals),
            }
    return stats


def analyze_mod_pattern(R, limit):
    """Check R_sq(n) mod small numbers for oscillation."""
    patterns = {}
    for mod in [2, 3, 4, 6, 12]:
        buckets = defaultdict(list)
        for n in range(100, limit + 1):
            r = n % mod
            buckets[r].append(R[n] / n)
        avgs = {}
        for r in sorted(buckets.keys()):
            avgs[r] = sum(buckets[r]) / len(buckets[r])
        patterns[mod] = avgs
    return patterns


def build_report(R, is_prime, is_sqfree, limit, type_stats, mod_patterns, small_primes):
    target = (6.0 / (pi * pi)) ** 2
    base_prod = 1.0
    for p in small_primes:
        base_prod *= (1 - 2.0 / (p * p))

    lines = [
        "# P11: Convolucao Squarefree — Goldbach Quadratico",
        "",
        f"> Limite: `{limit:,}` | Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## 1. O que e R_sq(n)?",
        "",
        "R_sq(n) = #{(a,b) : a+b=n, a,b >= 1, mu^2(a)=mu^2(b)=1}",
        "",
        "Numero de formas de escrever n como soma de dois squarefree.",
        f"Analogo do Goldbach para a camada quadratica.",
        "",
        "## 2. Primeiros valores",
        "",
        "| n | R_sq(n) | R_sq(n)/n | Teorico/n | Tipo |",
        "|---:|---:|---:|---:|---|",
    ]

    for n in range(2, 31):
        teo = theoretical_r_sq(n, small_primes)
        tipo = "P" if is_prime[n] else ("S" if is_sqfree[n] else "N")
        lines.append(f"| {n} | {R[n]} | {R[n]/n:.4f} | {teo/n:.4f} | {tipo} |")

    lines.extend([
        "",
        "## 3. R_sq(n)/n por tipo de n",
        "",
        f"Constante esperada (naive): (6/pi^2)^2 = {target:.6f}",
        f"Constante corrigida: prod_p(1-2/p^2) = {base_prod:.6f}",
        "",
        "| Tipo | N | Media R_sq/n | Min | Max |",
        "|---|---:|---:|---:|---:|",
    ])

    for key in ["primo", "sqfree_comp", "non_sqfree", "par", "impar"]:
        s = type_stats.get(key, {})
        if s:
            lines.append(
                f"| {key} | {s['count']:,} | **{s['mean']:.6f}** | "
                f"{s['min']:.4f} | {s['max']:.4f} |")

    lines.extend([
        "",
        "## 4. Oscilacao modular",
        "",
    ])

    for mod in [2, 4, 6, 12]:
        avgs = mod_patterns.get(mod, {})
        if avgs:
            lines.append(f"### mod {mod}")
            lines.append("| r | Media R_sq/n |")
            lines.append("|---:|---:|")
            for r in sorted(avgs.keys()):
                lines.append(f"| {r} | {avgs[r]:.6f} |")
            lines.append("")

    # Theoretical check
    lines.extend([
        "## 5. Verificacao do modelo teorico",
        "",
        "| n | R_sq medido | R_sq teorico | Ratio |",
        "|---:|---:|---:|---:|",
    ])

    sample_ns = [100, 500, 1000, 2000, 5000, 10000, 20000, 50000]
    for n in sample_ns:
        if n > limit: break
        teo = theoretical_r_sq(n, small_primes)
        ratio = R[n] / teo if teo > 0 else 0
        lines.append(f"| {n:,} | {R[n]:,} | {teo:.0f} | {ratio:.4f} |")

    lines.extend([
        "",
        "## 6. Conexao com a pesquisa Quadrado-Primo",
        "",
        "```",
        f"A constante base de R_sq(n)/n NAO e (6/pi^2)^2 = {target:.6f}.",
        f"E sim prod_p(1 - 2/p^2) = {base_prod:.6f}.",
        "",
        "Diferenca:",
        f"  (6/pi^2)^2 = prod_p (1-1/p^2)^2 = prod_p (1 - 2/p^2 + 1/p^4)",
        f"  prod(1-2/p^2) = prod_p (1 - 2/p^2)",
        "",
        "  A diferenca e prod_p 1/(1 + 1/p^4 / (1-2/p^2))",
        "  ~ prod_p (1 - 1/p^4) (correcao QUARTICA).",
        "",
        "  Ou seja: R_sq(n)/n ~ (6/pi^2)^2 * prod_p 1/(1 + 1/(p^4-2p^2))",
        "",
        "  A convolucao squarefree REMOVE a independencia:",
        "  se a e contaminado por p^2, n-a NAO pode ser contaminado",
        "  pelo mesmo p^2 (a menos que p^2 | n).",
        "",
        "  Essa ANTI-CORRELACAO e a assinatura da camada quadratica",
        "  na estrutura aditiva dos inteiros.",
        "```",
        "",
    ])

    return "\n".join(lines)


def main():
    t0 = time.time()

    print(f"Crivo ate {LIMIT:,}...")
    is_prime, is_sqfree = compute_all(LIMIT)
    print(f"  Pronto ({time.time()-t0:.1f}s)")

    print("Computando R_sq(n)...")
    R = compute_r_sq_fft(is_sqfree, LIMIT)
    print(f"  Pronto ({time.time()-t0:.1f}s)")
    print(f"  R_sq(100) = {R[100]}, R_sq(1000) = {R[1000]}")

    print("Analisando por tipo...")
    type_stats = analyze_by_type(R, is_prime, is_sqfree, LIMIT)
    for key, s in type_stats.items():
        print(f"  {key}: mean R/n = {s['mean']:.6f}")

    print("Padroes modulares...")
    mod_patterns = analyze_mod_pattern(R, LIMIT)

    small_primes = [p for p in range(2, 200) if is_prime[p]]

    print("\nGerando relatorio...")
    report = build_report(R, is_prime, is_sqfree, LIMIT, type_stats,
                          mod_patterns, small_primes)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"p11_goldbach_quadratico_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
