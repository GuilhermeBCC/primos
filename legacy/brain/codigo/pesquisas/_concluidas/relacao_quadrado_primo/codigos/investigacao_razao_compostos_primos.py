#!/usr/bin/env python3
"""
Investigacao: Razao compostos squarefree / primos

Contexto:
  P7 original tinha bug no crivo de omega (nao contava primos > sqrt(N)).
  Este script corrige o bug e investiga a estrutura real das camadas.

Perguntas:
  1. Qual a razao real compostos_sq / primos?
  2. Como essa razao muda com N?
  3. Qual a distribuicao correta de omega nos squarefree?
  4. Que fracao do universo squarefree sao primos?

Uso:
    python investigacao_razao_compostos_primos.py
"""

from __future__ import annotations

import time
from math import pi, log, log2
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMITS = [10_000, 100_000, 1_000_000, 10_000_000]


def sieve_all(limit: int) -> tuple[bytearray, bytearray, bytearray]:
    """
    Retorna (is_prime, is_squarefree, omega) para n = 0..limit.

    omega[n] = numero de fatores primos distintos de n.
    Para nao-squarefree, omega[n] = 255 (sentinela).

    CORRECAO: o loop externo vai ate limit (nao sqrt),
    garantindo que primos grandes tenham omega = 1.
    """
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    omega = bytearray(limit + 1)
    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0

    for p in range(2, limit + 1):
        if is_prime[p]:
            # omega: +1 para todos os multiplos de p
            for m in range(p, limit + 1, p):
                omega[m] += 1
            # Crivo de Eratostenes: eliminar compostos
            if p * p <= limit:
                for m in range(p * p, limit + 1, p):
                    is_prime[m] = 0
                # Squarefree: marcar multiplos de p^2
                p2 = p * p
                for m in range(p2, limit + 1, p2):
                    is_squarefree[m] = 0

    # Sentinela para nao-squarefree
    for n in range(2, limit + 1):
        if not is_squarefree[n]:
            omega[n] = 255

    return is_prime, is_squarefree, omega


def analyze_layers(is_prime: bytearray, is_squarefree: bytearray,
                   omega: bytearray, limit: int) -> dict:
    """Analisa distribuicao de omega nos squarefree."""
    layers = {}
    total_sq = 0
    n_primes = 0
    n_non_sq = 0

    for n in range(1, limit + 1):
        if omega[n] == 255:
            n_non_sq += 1
            continue
        w = omega[n]
        total_sq += 1
        layers[w] = layers.get(w, 0) + 1
        if is_prime[n]:
            n_primes += 1

    # Sanity check: primes should equal omega=1 squarefree
    # Actually no: omega=1 squarefree includes n with omega=1 and squarefree,
    # but all primes have omega=1 and are squarefree, so primes ⊆ omega=1.
    # However omega=1 could also include prime powers p^1 = p, which is just primes.
    # So for squarefree, omega=1 == primes (since p^k with k>1 is not squarefree).

    composite_sq = total_sq - n_primes - 1  # -1 for n=1

    return {
        "limit": limit,
        "total": limit,
        "n_primes": n_primes,
        "total_sq": total_sq,
        "n_non_sq": n_non_sq,
        "composite_sq": composite_sq,
        "density_sq": total_sq / limit,
        "density_primes": n_primes / limit,
        "ratio_comp_to_prime": composite_sq / n_primes if n_primes > 0 else 0,
        "theoretical_ratio": (6.0 / (pi * pi)) * log(limit) - 1,
        "prime_pct_of_sq": 100.0 * n_primes / total_sq if total_sq > 0 else 0,
        "layers": dict(sorted(layers.items())),
    }


def build_report(results: list[dict]) -> str:
    target = 6.0 / (pi * pi)
    lines = [
        "# Investigacao: Razao Compostos Squarefree / Primos",
        "",
        "> Correcao do bug P7: omega agora calculado corretamente para todos os primos.",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## 1. Razao Compostos Squarefree / Primos por Escala",
        "",
        "A razao teorica e:",
        "",
        "```",
        "R(N) = Q(N) / pi(N) - 1 = (6/pi^2) * ln(N) - 1",
        "```",
        "",
        "onde Q(N) = squarefree ate N, pi(N) = primos ate N.",
        "",
        "| N | Primos | Squarefree | Comp. SqFree | Razao medida | Razao teorica | Erro |",
        "|---:|---:|---:|---:|---:|---:|---:|",
    ]

    for r in results:
        err = abs(r["ratio_comp_to_prime"] - r["theoretical_ratio"])
        lines.append(
            f"| {r['limit']:,} | {r['n_primes']:,} | {r['total_sq']:,} | "
            f"{r['composite_sq']:,} | {r['ratio_comp_to_prime']:.4f} | "
            f"{r['theoretical_ratio']:.4f} | {err:.4f} |"
        )

    lines.extend([
        "",
        "### Observacao",
        "",
        "A razao **cresce como ln(N)**. Isso significa que, em escalas maiores,",
        "os primos se tornam uma fracao cada vez menor do universo squarefree.",
        "",
        "Isso e consistente com o PNT: pi(N) ~ N/ln(N), enquanto Q(N) ~ (6/pi^2)*N.",
        "",
        "```",
        "primos / squarefree ~ (N/ln(N)) / ((6/pi^2)*N) = pi^2 / (6*ln(N))",
        "```",
        "",
        "Para N = 10^7:  primos ~ {:.2f}% dos squarefree".format(results[-1]["prime_pct_of_sq"]),
        "Para N = 10^10: primos ~ {:.2f}% dos squarefree (estimado)".format(
            100 * pi*pi / (6 * log(1e10))
        ),
        "Para N = 10^20: primos ~ {:.2f}% dos squarefree (estimado)".format(
            100 * pi*pi / (6 * log(1e20))
        ),
        "",
        "---",
        "",
        "## 2. Distribuicao de omega(n) nos Squarefree (N = {:,})".format(results[-1]["limit"]),
        "",
    ])

    # Detailed layer table for largest N
    r = results[-1]
    total_sq = r["total_sq"]
    total_all = r["limit"]

    layer_names = {
        0: "Unidade (n=1)",
        1: "**Primos** (p)",
        2: "Semiprimos (pq)",
        3: "Triplos (pqr)",
        4: "Quadruplos (pqrs)",
        5: "Quintuplos",
        6: "Sextuplos",
        7: "Septuplos",
        8: "Octuplos",
        9: "Nonuplos",
    }

    lines.extend([
        "| omega | Nome | Contagem | % dos squarefree | % dos inteiros |",
        "|---:|---|---:|---:|---:|",
    ])

    for w, count in sorted(r["layers"].items()):
        name = layer_names.get(w, f"omega={w}")
        pct_sq = 100.0 * count / total_sq
        pct_all = 100.0 * count / total_all
        lines.append(f"| {w} | {name} | {count:,} | {pct_sq:.4f}% | {pct_all:.4f}% |")

    # Analysis
    lines.extend([
        "",
        "### Camada dominante",
        "",
    ])

    # Find dominant layer (excluding omega=0)
    layers_no_zero = {w: c for w, c in r["layers"].items() if w > 0}
    max_w = max(layers_no_zero, key=layers_no_zero.get)
    lines.append(
        f"A camada com mais inteiros e **omega={max_w}** "
        f"({layer_names.get(max_w, '?')}) com {layers_no_zero[max_w]:,} inteiros "
        f"({100*layers_no_zero[max_w]/total_sq:.2f}% dos squarefree)."
    )

    # Erdos-Kac connection
    mean_lnln = log(log(r["limit"]))
    lines.extend([
        "",
        "### Conexao com Erdos-Kac",
        "",
        "O teorema de Erdos-Kac diz que omega(n) e aproximadamente normal",
        f"com media ln(ln(N)) = {mean_lnln:.4f} e variancia ln(ln(N)).",
        "",
        "Valores medidos dos squarefree:",
        "",
    ])

    # Compute mean and variance of omega for squarefree
    total_w = 0
    total_w2 = 0
    count_sq_no_unit = 0
    for w, c in r["layers"].items():
        if w > 0:  # exclude n=1
            total_w += w * c
            total_w2 += w * w * c
            count_sq_no_unit += c

    mean_w = total_w / count_sq_no_unit
    var_w = total_w2 / count_sq_no_unit - mean_w * mean_w

    lines.extend([
        f"- Media de omega: **{mean_w:.4f}** (Erdos-Kac prediz: {mean_lnln:.4f})",
        f"- Variancia de omega: **{var_w:.4f}** (Erdos-Kac prediz: {mean_lnln:.4f})",
        "",
    ])

    # Section 3: The key finding about repetitions
    lines.extend([
        "---",
        "",
        "## 3. Primos como Fracao do Squarefree — Evolucao com N",
        "",
        "| N | Primos | % dos squarefree | Predicao pi^2/(6*ln(N)) |",
        "|---:|---:|---:|---:|",
    ])

    for r in results:
        pred = 100 * pi * pi / (6 * log(r["limit"]))
        lines.append(
            f"| {r['limit']:,} | {r['n_primes']:,} | "
            f"{r['prime_pct_of_sq']:.4f}% | {pred:.4f}% |"
        )

    lines.extend([
        "",
        "### Interpretacao",
        "",
        "```",
        "Os primos sao a camada omega=1 do universo squarefree.",
        "Sua fracao DIMINUI com N como 1/ln(N).",
        "",
        "Isso significa:",
        "  - Em escalas pequenas, primos dominam os squarefree.",
        "  - Em escalas grandes, compostos squarefree (pq, pqr, ...) dominam.",
        "  - 6/pi^2 mede o universo TOTAL sem repeticoes,",
        "    do qual os primos sao apenas a ponta visivel.",
        "```",
        "",
        "---",
        "",
        "## 4. Conexao com a Tese Quadrado-Primo",
        "",
        "### O que estes dados mostram",
        "",
        "1. **Primos = atomos do squarefree**: todo squarefree e produto de primos",
        "   distintos. Os primos sao os atomos irredutiveis.",
        "",
        "2. **A razao cresce como ln(N)**: a cada escala, mais compostos squarefree",
        "   aparecem. Os primos sao diluidos pela combinatoria de pq, pqr, etc.",
        "",
        "3. **6/pi^2 mede o fundo completo**: nao so os primos, mas todas as",
        "   combinacoes sem repeticao. Os primos sao a primeira camada (omega=1)",
        "   de um espectro que vai ate omega ~ ln(ln(N)).",
        "",
        "4. **Sem repeticao e o principio unificador**: o que une primos, semiprimos",
        "   squarefree, triplos squarefree etc. e a ausencia de repeticao na",
        "   fatoracao. O detector e mu(n)^2.",
        "",
        "### Correcao da leitura anterior",
        "",
        "O resultado P7 original mostrava razao ~ 2 (compostos/primos).",
        "Isso era ARTEFATO de um bug: primos > sqrt(N) tinham omega=0.",
        "",
        f"A razao real em N={results[-1]['limit']:,} e "
        f"**{results[-1]['ratio_comp_to_prime']:.2f}** (nao 2).",
        "",
        "A razao teorica e (6/pi^2)*ln(N) - 1 e cresce sem limite.",
        "",
    ])

    return "\n".join(lines)


def main():
    t0 = time.time()
    results = []

    for limit in LIMITS:
        t1 = time.time()
        print(f"\n=== N = {limit:,} ===")
        is_prime, is_squarefree, omega = sieve_all(limit)
        dt_sieve = time.time() - t1
        print(f"  Crivo: {dt_sieve:.1f}s")

        r = analyze_layers(is_prime, is_squarefree, omega, limit)
        results.append(r)

        print(f"  Primos: {r['n_primes']:,}")
        print(f"  Squarefree: {r['total_sq']:,} ({r['density_sq']:.6f})")
        print(f"  Compostos SqFree: {r['composite_sq']:,}")
        print(f"  Razao comp/primo: {r['ratio_comp_to_prime']:.4f} "
              f"(teorico: {r['theoretical_ratio']:.4f})")
        print(f"  Primos = {r['prime_pct_of_sq']:.2f}% dos squarefree")
        print(f"  Camadas: {r['layers']}")

    print("\nGerando relatorio...")
    report = build_report(results)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"investigacao_razao_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
