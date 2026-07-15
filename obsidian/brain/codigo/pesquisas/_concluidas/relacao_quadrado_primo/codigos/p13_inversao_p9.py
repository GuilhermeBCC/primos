#!/usr/bin/env python3
"""
P13: Inversao de P9-deep — Zonas de contaminacao quadratica predizem primos?

P9-deep mostrou: primos proximos CAUSAM menos squarefree entre eles.
P13 inverte: regioes com muitos nao-squarefree consecutivos tem primos nas bordas?

Metodo:
  1. Encontrar "blocos nao-sqfree": sequencias consecutivas de nao-squarefree
  2. Medir a densidade de primos nas bordas desses blocos
  3. Comparar com a densidade media de primos
  4. Se primos se concentram nas bordas, ha uma conexao inversa

Tambem investiga:
  - Runs de nao-squarefree (quantos consecutivos?)
  - Primos adjacentes a runs longos vs curtos
  - A constante C2 (twin primes) contem 3/pi^2?
"""

from __future__ import annotations
import time
from math import pi, sqrt, log
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 5_000_000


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


# =============================================
# Parte 1: Runs de nao-squarefree
# =============================================

def find_nonsq_runs(is_squarefree, limit, min_start=100):
    """Encontra sequencias consecutivas de nao-squarefree."""
    runs = []
    start = None
    for n in range(min_start, limit + 1):
        if not is_squarefree[n]:
            if start is None:
                start = n
        else:
            if start is not None:
                length = n - start
                runs.append((start, n - 1, length))  # (inicio, fim, comprimento)
                start = None
    if start is not None:
        runs.append((start, limit, limit - start + 1))
    return runs


# =============================================
# Parte 2: Primos nas bordas dos runs
# =============================================

def analyze_borders(runs, is_prime, is_squarefree, limit, window=5):
    """
    Para cada run de nao-sqfree, verifica se ha primos nas bordas.
    Borda = os 'window' numeros imediatamente antes e depois do run.
    """
    stats_by_length = {}  # run_length -> {total, primes_before, primes_after, ...}

    for start, end, length in runs:
        if start < window + 2 or end + window >= limit:
            continue

        key = min(length, 10)  # agrupar runs >= 10

        if key not in stats_by_length:
            stats_by_length[key] = {
                "count": 0,
                "prime_before_1": 0,  # primo imediatamente antes
                "prime_after_1": 0,   # primo imediatamente depois
                "prime_before_w": 0,  # primo em janela antes
                "prime_after_w": 0,   # primo em janela depois
                "total_before_w": 0,
                "total_after_w": 0,
            }

        s = stats_by_length[key]
        s["count"] += 1

        # Primo imediatamente antes/depois
        if is_prime[start - 1]:
            s["prime_before_1"] += 1
        if end + 1 <= limit and is_prime[end + 1]:
            s["prime_after_1"] += 1

        # Primos na janela
        for k in range(1, window + 1):
            if start - k >= 2:
                s["total_before_w"] += 1
                if is_prime[start - k]:
                    s["prime_before_w"] += 1
            if end + k <= limit:
                s["total_after_w"] += 1
                if is_prime[end + k]:
                    s["prime_after_w"] += 1

    return stats_by_length


# =============================================
# Parte 3: Tipo de vizinho nao-sqfree dos primos
# =============================================

def analyze_prime_neighbors(is_prime, is_squarefree, limit):
    """
    FATO MATEMATICO: todo primo p > 2 esta a distancia 1 de um nao-sqfree.
    Motivo: p e impar, entao p-1 ou p+1 e divisivel por 4 = 2^2.

    Em vez de distancia (trivial), analisamos o TIPO de vizinho nao-sqfree:
    qual p^2 contamina o vizinho mais proximo?
    """
    # Para cada nao-sqfree, determinar o menor p^2 que o divide
    smallest_sq_factor = [0] * (limit + 1)
    for p in range(2, int(sqrt(limit)) + 1):
        p2 = p * p
        for m in range(p2, limit + 1, p2):
            if smallest_sq_factor[m] == 0:
                smallest_sq_factor[m] = p

    # Para cada primo, ver que tipo de nao-sqfree esta adjacente
    neighbor_type = Counter()  # p^2 type -> count
    n_primes = 0
    n_sqfree_total = 0

    for n in range(100, limit + 1):
        if is_squarefree[n]:
            n_sqfree_total += 1
        if not is_prime[n]:
            continue
        n_primes += 1

        # Check neighbors
        for delta in [-1, 1]:
            nb = n + delta
            if 0 < nb <= limit and not is_squarefree[nb]:
                p_sq = smallest_sq_factor[nb]
                if p_sq > 0:
                    neighbor_type[(delta, p_sq)] += 1

    return {
        "neighbor_type": dict(neighbor_type),
        "n_primes": n_primes,
        "n_sqfree_total": n_sqfree_total,
        "density_prime_in_sqfree": n_primes / n_sqfree_total if n_sqfree_total > 0 else 0,
    }


# =============================================
# Parte 4: C2 e 3/pi^2
# =============================================

def twin_prime_constant():
    """
    C2 = 2 * prod_{p>=3} p(p-2)/(p-1)^2

    Decompor para ver se 3/pi^2 ou 6/pi^2 aparece como fator.
    """
    # C2 via produto parcial
    primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
              53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107,
              109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167,
              173, 179, 181, 191, 193, 197, 199]

    C2 = 2.0
    for p in primes:
        C2 *= p * (p - 2) / ((p - 1) ** 2)

    # Tentar decompor: C2 = A * (6/pi^2)^alpha ?
    target = 6.0 / (pi * pi)
    # C2 / target
    ratio_1 = C2 / target
    # C2 * target
    ratio_2 = C2 * target

    # Produto alternativo: prod p(p-2)/(p-1)^2 = prod (1 - 1/(p-1)^2)
    # (p-1)^2 = p^2 - 2p + 1
    # 1/(p-1)^2 vs 1/p^2
    # Diferenca: 1/(p-1)^2 - 1/p^2 = (2p-1)/(p^2(p-1)^2) ~ 2/p^3

    # prod (1 - 1/(p-1)^2) vs prod (1 - 1/p^2) = 6/pi^2
    prod_pm1 = 1.0
    prod_p = 1.0
    for p in primes:
        prod_pm1 *= (1 - 1.0 / ((p - 1) ** 2))
        prod_p *= (1 - 1.0 / (p * p))

    return {
        "C2": C2,
        "6_pi2": target,
        "C2_over_6pi2": ratio_1,
        "C2_times_6pi2": ratio_2,
        "prod_1_over_pm1_sq": prod_pm1,
        "prod_1_over_p_sq": prod_p,
        "ratio_products": prod_pm1 / prod_p,
    }


# =============================================
# Relatorio
# =============================================

def build_report(run_lengths, border_stats, neighbor_data, c2_data):
    density_prime_sqfree = neighbor_data["density_prime_in_sqfree"]

    lines = [
        "# P13: Inversao de P9-deep (v2 — corrigido)",
        "",
        f"> Limite: `{LIMIT:,}` | Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## 1. Runs de nao-squarefree",
        "",
        "Sequencias consecutivas de numeros nao-squarefree.",
        "FATO: max run = 3, porque entre 4 consecutivos sempre ha um multiplo de 4.",
        "",
        "| Comprimento | Ocorrencias |",
        "|---:|---:|",
    ]

    for length in sorted(run_lengths.keys()):
        lines.append(f"| {length} | {run_lengths[length]:,} |")

    lines.extend([
        "",
        "## 2. Primos nas bordas dos runs",
        "",
        "Para cada run, medimos P(primo) imediatamente antes/depois.",
        "",
        f"Baseline correta: P(primo | squarefree) = **{density_prime_sqfree:.6f}** "
        f"(~{density_prime_sqfree*100:.2f}%)",
        "",
        "| Run | Ocorr. | P(primo antes) | P(primo depois) | Ratio antes/base | Ratio depois/base |",
        "|---:|---:|---:|---:|---:|---:|",
    ])

    for length in sorted(border_stats.keys()):
        s = border_stats[length]
        pb = s["prime_before_1"] / s["count"] if s["count"] > 0 else 0
        pa = s["prime_after_1"] / s["count"] if s["count"] > 0 else 0
        rb = pb / density_prime_sqfree if density_prime_sqfree > 0 else 0
        ra = pa / density_prime_sqfree if density_prime_sqfree > 0 else 0
        label = f"{length}+" if length == 10 else str(length)
        lines.append(
            f"| {label} | {s['count']:,} | {pb:.4f} | {pa:.4f} | "
            f"{rb:.4f} | {ra:.4f} |"
        )

    # Section 3: Why all primes are at distance 1
    lines.extend([
        "",
        "## 3. Por que todo primo esta a distancia 1 de um nao-sqfree",
        "",
        "```",
        "Todo primo p > 2 e impar.",
        "p-1 e p+1 sao pares.",
        "Se p = 1 mod 4: p-1 = 0 mod 4, entao 4 | (p-1) -> p-1 nao-sqfree.",
        "Se p = 3 mod 4: p+1 = 0 mod 4, entao 4 | (p+1) -> p+1 nao-sqfree.",
        "",
        "Conclusao: TODO primo > 2 tem um vizinho nao-squarefree a dist 1.",
        "A metrica de distancia e TRIVIAL para primos.",
        "```",
        "",
    ])

    # Section 3b: Type of neighbor
    lines.extend([
        "## 4. Tipo de vizinho nao-sqfree dos primos",
        "",
        "Qual p^2 contamina os vizinhos dos primos?",
        "",
        "| Lado | p^2 que contamina | Contagem | % dos primos |",
        "|---|---:|---:|---:|",
    ])

    total_p = neighbor_data["n_primes"]
    type_agg = Counter()  # aggregate by p regardless of side
    for (delta, p_sq), count in sorted(neighbor_data["neighbor_type"].items()):
        side = "p-1" if delta == -1 else "p+1"
        lines.append(f"| {side} | {p_sq}^2={p_sq*p_sq} | {count:,} | {100*count/total_p:.2f}% |")
        type_agg[p_sq] += count

    lines.extend([
        "",
        "### Agregado por tipo de contaminacao",
        "",
        "| p | p^2 | Vezes vizinho de primo | % |",
        "|---:|---:|---:|---:|",
    ])
    for p_sq in sorted(type_agg.keys()):
        c = type_agg[p_sq]
        lines.append(f"| {p_sq} | {p_sq*p_sq} | {c:,} | {100*c/total_p:.2f}% |")

    # C2 section
    lines.extend([
        "",
        "## 5. C2 (twin primes) e 6/pi^2",
        "",
        f"- C2 = **{c2_data['C2']:.6f}**",
        f"- 6/pi^2 = {c2_data['6_pi2']:.6f}",
        f"- C2 / (6/pi^2) = {c2_data['C2_over_6pi2']:.6f}",
        "",
        "```",
        "C2 = 2 * prod_{p>=3} (1 - 1/(p-1)^2)",
        "6/pi^2 = prod_{p>=2} (1 - 1/p^2)",
        "",
        "C2 e uma DEFORMACAO de 6/pi^2:",
        "  substitui 1/p^2 por 1/(p-1)^2",
        "  diferenca ~ 2/p^3 (correcao cubica)",
        "",
        "O fundo quadratico esta DENTRO de C2.",
        "```",
        "",
        "---",
        "",
        "## 6. Sintese P13",
        "",
        "```",
        "1. Todo primo > 2 e vizinho de um multiplo de 4 (dist=1, trivial).",
        "   A metrica de distancia ao nao-sqfree NAO distingue primos.",
        "",
    ])

    # Check if border density exceeds baseline
    if border_stats.get(1):
        s = border_stats[1]
        pb = s["prime_before_1"] / s["count"]
        ratio = pb / density_prime_sqfree
        lines.extend([
            f"2. Nas bordas de runs de nao-sqfree:",
            f"   P(primo na borda) = {pb:.4f}",
            f"   P(primo | sqfree) = {density_prime_sqfree:.4f}",
            f"   Ratio = {ratio:.4f}",
            "",
        ])
        if ratio > 1.2:
            lines.append("   ELEVADO: primos se concentram nas bordas!")
        elif ratio < 0.8:
            lines.append("   REDUZIDO: primos evitam as bordas.")
        else:
            lines.append("   NEUTRO: compativel com distribuicao squarefree.")

    lines.extend([
        "",
        "3. C2 contem 6/pi^2 como fundo, deformado por correcao cubica.",
        "```",
        "",
    ])

    return "\n".join(lines)


def main():
    t0 = time.time()

    print(f"Crivo ate {LIMIT:,}...")
    is_prime, is_squarefree = sieve_all(LIMIT)
    print(f"  Pronto ({time.time()-t0:.1f}s)")

    print("Encontrando runs de nao-sqfree...")
    runs = find_nonsq_runs(is_squarefree, LIMIT)
    run_lengths = Counter(r[2] for r in runs)
    print(f"  {len(runs):,} runs encontrados")

    print("Analisando bordas...")
    border_stats = analyze_borders(runs, is_prime, is_squarefree, LIMIT)
    for k in sorted(border_stats.keys()):
        s = border_stats[k]
        pb = s["prime_before_1"] / s["count"] if s["count"] > 0 else 0
        pa = s["prime_after_1"] / s["count"] if s["count"] > 0 else 0
        print(f"  run={k}: n={s['count']:,} P(primo antes)={pb:.4f} P(depois)={pa:.4f}")

    print("Analisando vizinhos dos primos...")
    neighbor_data = analyze_prime_neighbors(is_prime, is_squarefree, LIMIT)
    print(f"  P(primo|sqfree) = {neighbor_data['density_prime_in_sqfree']:.6f}")
    for (delta, p_sq), cnt in sorted(neighbor_data["neighbor_type"].items())[:6]:
        side = "p-1" if delta == -1 else "p+1"
        print(f"  {side} contam. por {p_sq}^2: {cnt:,}")

    print("Constante C2...")
    c2_data = twin_prime_constant()
    print(f"  C2 = {c2_data['C2']:.6f}")

    print("\nGerando relatorio...")
    report = build_report(run_lengths, border_stats, neighbor_data, c2_data)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"p13_inversao_p9_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
