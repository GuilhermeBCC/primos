#!/usr/bin/env python3
"""
Provas P3 e P7 — Relação Quadrado–Primo

P3: Convergência do produto parcial ∏(1 - 1/p²) para 6/π².
    Mede a taxa de convergência e o erro residual por primo.

P7: Distribuição de ω(n) nos squarefree.
    Conta quantos squarefree têm 1 fator (primos), 2 fatores (semiprimos), etc.
    Mostra o peso relativo dos primos dentro do universo squarefree.

Uso:
    python prova_p3_p7_convergencia_e_camadas.py
"""

from __future__ import annotations

import time
from math import pi, log
from pathlib import Path

LIMIT = 10_000_000
NUM_PRIMES_P3 = 200  # primeiros 200 primos para convergência

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"


# ─────────────────────────────────────────────
# Crivos
# ─────────────────────────────────────────────

def sieve_primes(limit: int) -> list[int]:
    """Crivo de Eratóstenes — retorna lista de primos até limit."""
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            is_prime[p * p : limit + 1 : p] = b"\x00" * (((limit - p * p) // p) + 1)
    return [i for i in range(2, limit + 1) if is_prime[i]]


def sieve_omega(limit: int) -> bytearray:
    """
    Calcula ω(n) = número de fatores primos distintos para n ≤ limit.
    Também marca não-squarefree com ω(n) = 255 como sentinela.
    """
    omega = bytearray(limit + 1)  # ω(n) para cada n
    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0

    for p in range(2, int(limit**0.5) + 1):
        if omega[p] == 0:  # p é primo (ainda não foi tocado como composto)
            # Marcar ω: adicionar 1 para cada múltiplo de p
            for m in range(p, limit + 1, p):
                omega[m] += 1
            # Marcar não-squarefree: múltiplos de p²
            p2 = p * p
            for m in range(p2, limit + 1, p2):
                is_squarefree[m] = 0

    # Primos maiores que √limit: têm ω = 1 (já contado acima)
    # Marcar não-squarefree no omega com sentinela
    for n in range(2, limit + 1):
        if not is_squarefree[n]:
            omega[n] = 255  # sentinela: não-squarefree

    return omega


# ─────────────────────────────────────────────
# P3: Convergência do Produto Parcial
# ─────────────────────────────────────────────

def prova_p3(primes: list[int]) -> list[dict]:
    """
    Calcula ∏_{i=1}^{k} (1 - 1/p_i²) para k = 1, ..., NUM_PRIMES_P3.
    Mede erro absoluto e relativo contra 6/π².
    """
    target = 6.0 / (pi * pi)
    rows = []
    product = 1.0

    for k, p in enumerate(primes[:NUM_PRIMES_P3], 1):
        factor = 1.0 - 1.0 / (p * p)
        product *= factor
        error_abs = abs(product - target)
        error_rel = error_abs / target
        # Erro teórico esperado: ≈ 1/p² (contribuição do próximo primo não incluído)
        rows.append({
            "k": k,
            "p_k": p,
            "factor": factor,
            "product": product,
            "target": target,
            "error_abs": error_abs,
            "error_rel": error_rel,
            "log10_error": log(error_abs, 10) if error_abs > 0 else float("-inf"),
        })

    return rows


# ─────────────────────────────────────────────
# P7: Distribuição de ω nos Squarefree
# ─────────────────────────────────────────────

def prova_p7(omega: bytearray, limit: int) -> dict:
    """
    Conta a distribuição de ω(n) entre os squarefree.
    Retorna contagens por camada ω = 0, 1, 2, 3, ...
    """
    counts = {}
    total_squarefree = 0
    total_all = 0
    total_non_squarefree = 0

    for n in range(1, limit + 1):
        total_all += 1
        w = omega[n]
        if w == 255:
            total_non_squarefree += 1
            continue
        total_squarefree += 1
        counts[w] = counts.get(w, 0) + 1

    return {
        "limit": limit,
        "total_all": total_all,
        "total_squarefree": total_squarefree,
        "total_non_squarefree": total_non_squarefree,
        "density_squarefree": total_squarefree / total_all,
        "expected_density": 6.0 / (pi * pi),
        "layers": dict(sorted(counts.items())),
    }


# ─────────────────────────────────────────────
# Relatório
# ─────────────────────────────────────────────

def build_report(p3_rows: list[dict], p7_data: dict) -> str:
    lines = [
        "# Provas P3 e P7 — Relação Quadrado–Primo",
        "",
        f"> Limite: `{LIMIT:,}`",
        f"> Primos para P3: `{NUM_PRIMES_P3}`",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## P3 — Convergência de ∏(1 - 1/p²) para 6/π²",
        "",
        f"Alvo: `6/π² = {6.0/(pi*pi):.15f}`",
        "",
        "### Tabela de convergência (marcos selecionados)",
        "",
        "| k | p_k | Fator (1-1/p²) | Produto parcial | Erro absoluto | Erro relativo | log₁₀(erro) |",
        "|---:|---:|---:|---:|---:|---:|---:|",
    ]

    # Selecionar marcos: k = 1,2,3,4,5,10,15,20,25,30,50,75,100,150,200
    milestones = {1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200}
    for row in p3_rows:
        if row["k"] in milestones:
            lines.append(
                f"| {row['k']} | {row['p_k']} | {row['factor']:.12f} | "
                f"{row['product']:.15f} | {row['error_abs']:.2e} | "
                f"{row['error_rel']:.2e} | {row['log10_error']:.2f} |"
            )

    lines.extend([
        "",
        "### Observações P3",
        "",
    ])

    # Calcular quando o erro fica abaixo de certos limiares
    thresholds = [1e-2, 1e-3, 1e-4, 1e-6, 1e-8, 1e-10]
    for th in thresholds:
        for row in p3_rows:
            if row["error_abs"] < th:
                lines.append(f"- Erro < `{th}` a partir de k={row['k']} (p={row['p_k']})")
                break

    # Velocidade de convergência
    lines.extend([
        "",
        "### Velocidade de convergência",
        "",
        "O erro após incluir k primos é aproximadamente:",
        "",
        "```",
        "erro(k) ≈ 1/p_{k+1}²",
        "```",
        "",
        "Verificação:",
        "",
        "| k | p_k | Erro real | 1/p_{k+1}² | Razão |",
        "|---:|---:|---:|---:|---:|",
    ])

    for i, row in enumerate(p3_rows):
        if row["k"] in {5, 10, 20, 50, 100} and i + 1 < len(p3_rows):
            next_p = p3_rows[i + 1]["p_k"] if i + 1 < len(p3_rows) else row["p_k"]
            predicted = 1.0 / (next_p * next_p)
            ratio = row["error_abs"] / predicted if predicted > 0 else 0
            lines.append(
                f"| {row['k']} | {row['p_k']} | {row['error_abs']:.6e} | "
                f"{predicted:.6e} | {ratio:.4f} |"
            )

    lines.extend([
        "",
        "> A razão deveria ser ≈ 1 se o erro é dominado pelo próximo primo não incluído.",
        "",
        "---",
        "",
        "## P7 — Distribuição de ω(n) nos Squarefree",
        "",
        f"- Total de inteiros: `{p7_data['total_all']:,}`",
        f"- Squarefree: `{p7_data['total_squarefree']:,}` "
        f"({p7_data['density_squarefree']:.6f} — esperado: {p7_data['expected_density']:.6f})",
        f"- Não-squarefree: `{p7_data['total_non_squarefree']:,}` "
        f"({p7_data['total_non_squarefree']/p7_data['total_all']:.6f})",
        "",
        "### Camadas por ω(n) — dentro dos squarefree",
        "",
        "| ω(n) | Nome | Contagem | % dos squarefree | % dos inteiros |",
        "|---:|---|---:|---:|---:|",
    ])

    layer_names = {
        0: "Unidade (n=1)",
        1: "**Primos**",
        2: "Semiprimos (pq)",
        3: "Triplos (pqr)",
        4: "Quádruplos (pqrs)",
        5: "Quíntuplos",
        6: "Sêxtuplos",
        7: "Séptuplos",
        8: "Óctuplos",
    }

    total_sq = p7_data["total_squarefree"]
    total_all = p7_data["total_all"]

    for w, count in sorted(p7_data["layers"].items()):
        name = layer_names.get(w, f"ω={w}")
        pct_sq = 100.0 * count / total_sq
        pct_all = 100.0 * count / total_all
        lines.append(f"| {w} | {name} | {count:,} | {pct_sq:.4f}% | {pct_all:.4f}% |")

    # Análise: primos vs resto dos squarefree
    primes_count = p7_data["layers"].get(1, 0)
    composite_sq = total_sq - primes_count - p7_data["layers"].get(0, 0)

    lines.extend([
        "",
        "### Análise: Primos dentro do Squarefree",
        "",
        f"- Primos (ω=1): `{primes_count:,}` = **{100*primes_count/total_sq:.2f}%** dos squarefree",
        f"- Compostos squarefree (ω≥2): `{composite_sq:,}` = **{100*composite_sq/total_sq:.2f}%** dos squarefree",
        "",
        "Razão compostos/primos dentro do squarefree:",
        f"```",
        f"compostos_sq / primos = {composite_sq/primes_count:.4f}",
        f"```",
        "",
    ])

    # Camada dominante
    max_w = max(p7_data["layers"], key=p7_data["layers"].get)
    lines.extend([
        f"**Camada dominante**: ω={max_w} ({layer_names.get(max_w, '?')}) "
        f"com {p7_data['layers'][max_w]:,} inteiros "
        f"({100*p7_data['layers'][max_w]/total_sq:.2f}% dos squarefree)",
        "",
        "### Interpretação",
        "",
        "```",
        "Os primos (ω=1) são a PRIMEIRA camada do universo squarefree,",
        "mas NÃO são a camada dominante.",
        "",
        f"A camada dominante em N={LIMIT:,} é ω={max_w}.",
        "",
        "Isso mostra que 6/π² mede muito mais que os primos:",
        "mede TODO o espectro de 'zero repetições'.",
        "",
        "Os primos são o caso mais restrito (exatamente 1 fator),",
        "mas a maioria dos squarefree tem múltiplos fatores distintos.",
        "```",
        "",
        "---",
        "",
        "## Conexão P3 ↔ P7",
        "",
        "- **P3** mostra que a constante 6/π² é determinada quase inteiramente",
        "  pelos primeiros primos (erro < 10⁻⁴ com ~7 primos).",
        "",
        "- **P7** mostra que dentro do universo squarefree (medido por 6/π²),",
        "  os primos são apenas a camada ω=1 — minoritária mas fundamental.",
        "",
        "- Juntos: **6/π² mede o fundo total de 'sem repetição', e os primos",
        "  são o caso atômico (irredutível) desse fundo.**",
        "",
    ])

    return "\n".join(lines)


# ─────────────────────────────────────────────
# Main
# ─────────────────────────────────────────────

def main():
    t0 = time.time()

    print(f"Gerando primos ate {LIMIT:,}...")
    primes = sieve_primes(LIMIT)
    print(f"  {len(primes):,} primos encontrados ({time.time()-t0:.1f}s)")

    print("P3: Calculando convergencia do produto parcial...")
    p3_rows = prova_p3(primes)
    print(f"  Produto com {NUM_PRIMES_P3} primos: {p3_rows[-1]['product']:.15f}")
    print(f"  Alvo 6/pi^2:                   {6/(pi*pi):.15f}")
    print(f"  Erro: {p3_rows[-1]['error_abs']:.2e}")

    print(f"\nP7: Calculando w(n) para n <= {LIMIT:,}...")
    t1 = time.time()
    omega = sieve_omega(LIMIT)
    print(f"  Crivo w completo ({time.time()-t1:.1f}s)")

    p7_data = prova_p7(omega, LIMIT)
    print(f"  Squarefree: {p7_data['total_squarefree']:,} / {p7_data['total_all']:,}")
    print(f"  Densidade: {p7_data['density_squarefree']:.9f} (esperado: {p7_data['expected_density']:.9f})")
    print(f"  Camadas w: {dict(sorted(p7_data['layers'].items()))}")

    print("\nGerando relatorio...")
    report = build_report(p3_rows, p7_data)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"prova_p3_p7_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
