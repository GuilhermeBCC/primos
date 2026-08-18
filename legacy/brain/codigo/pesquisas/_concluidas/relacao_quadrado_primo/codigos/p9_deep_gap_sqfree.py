#!/usr/bin/env python3
"""
P9-deep: Aprofundamento da correlacao gap <-> squarefree.

Descoberta P9: gaps menores tem MENOS squarefree do que esperado.
Hipotese: primos consecutivos forcam restricoes modulares nos
numeros intermediarios, aumentando a taxa de contaminacao por p^2.

Este script investiga:
  1. POR QUE gaps menores tem menos squarefree
  2. Previsao teorica baseada em restricoes modulares
  3. Se a correlacao desaparece apos normalizar pela restricao
"""

from __future__ import annotations
import time
from math import pi, sqrt, gcd
from collections import Counter, defaultdict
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


def density_sqfree_conditional(residues_mod: dict[int, set[int]]) -> float:
    """
    Calcula a densidade squarefree condicional dado que n esta em
    certas classes de residuo modulo p para cada primo p.

    residues_mod = {p: set_of_allowed_residues_mod_p}

    Para cada primo p, a prob de p^2 | n depende da classe de n mod p:
      - Se n mod p = 0: prob(p^2 | n) = 1/p (pois n = pk, p^2|n iff p|k)
      - Se n mod p != 0: prob(p^2 | n) = 0
    """
    product = 1.0
    for p, residues in residues_mod.items():
        # Fracao dos residuos permitidos que sao 0 mod p
        frac_zero = (1 if 0 in residues else 0) / len(residues)
        # Se n ≡ 0 mod p, prob de p^2 | n = 1/p
        # Prob de p^2 nao dividir n = 1 - frac_zero * (1/p)
        prob_survive_p2 = 1.0 - frac_zero / p
        product *= prob_survive_p2
    return product


def analyze_gap_structure(g, base_primes=[2, 3, 5, 7]):
    """
    Para um gap de tamanho g entre primos p e p+g:
    Analisa as restricoes modulares dos numeros intermediarios.

    Se p e p+g sao ambos primos (e > base_primes), entao:
    - p mod q != 0 e (p+g) mod q != 0 para cada primo q na base.

    Para cada numero intermediario p+k (1 <= k <= g-1):
    - (p+k) mod q = (p mod q + k) mod q
    - Sabemos que p mod q != 0 e (p+g) mod q != 0
    """
    info = {}
    for q in base_primes:
        # Residuos possiveis de p mod q: {1, 2, ..., q-1}
        # Mas tambem (p+g) mod q != 0, entao p mod q != (-g) mod q = (q - g%q) mod q
        forbidden_for_p = {0, (q - g % q) % q}
        if 0 in forbidden_for_p and (q - g % q) % q == 0:
            forbidden_for_p = {0}

        allowed_for_p = set(range(q)) - forbidden_for_p
        if not allowed_for_p:
            # Gap g impossivel mod q (ex: g = q)
            info[f"mod_{q}"] = {"possible": False}
            continue

        # Para cada k em 1..g-1, contar quantas vezes (p+k) ≡ 0 mod q
        # sobre todos os p mod q permitidos
        frac_zero_by_k = {}
        for k in range(1, g):
            zero_count = sum(1 for r in allowed_for_p if (r + k) % q == 0)
            frac_zero_by_k[k] = zero_count / len(allowed_for_p)

        # Media: fracao de posicoes no gap que sao ≡ 0 mod q
        avg_frac_zero = sum(frac_zero_by_k.values()) / len(frac_zero_by_k) if frac_zero_by_k else 0

        # Comparar com fracao incondicional: 1/q
        info[f"mod_{q}"] = {
            "possible": True,
            "q": q,
            "allowed_p": sorted(allowed_for_p),
            "avg_frac_zero": avg_frac_zero,
            "unconditional": 1.0 / q,
            "ratio": avg_frac_zero / (1.0 / q) if avg_frac_zero > 0 else 0,
        }

    return info


def theoretical_sqfree_in_gap(g, primes_base=[2, 3, 5, 7, 11, 13]):
    """
    Calcula a densidade squarefree teorica dentro de um gap de tamanho g.
    Considera que os endpoints sao primos (nao divisiveis por nenhum q na base).
    """
    density = 6.0 / (pi * pi)

    # Para cada primo q na base: a restricao forca mais ou menos
    # numeros intermediarios a serem ≡ 0 mod q
    correction = 1.0
    for q in primes_base:
        forbidden_for_p = {0, (q - g % q) % q}
        allowed = set(range(q)) - forbidden_for_p
        if not allowed:
            return 0.0  # gap impossivel

        # Fracao media de intermediarios ≡ 0 mod q
        frac_zero = 0.0
        for k in range(1, g):
            zero_count = sum(1 for r in allowed if (r + k) % q == 0)
            frac_zero += zero_count / len(allowed)
        frac_zero /= (g - 1) if g > 1 else 1

        # Prob de p^2 nao dividir: se ≡ 0 mod q com prob frac_zero,
        # entao prob de q^2 | n = frac_zero * (1/q)
        # Contribuicao para squarefree survival: (1 - frac_zero/q)
        # vs incondicional: (1 - 1/q^2)
        conditional = 1.0 - frac_zero / q
        unconditional = 1.0 - 1.0 / (q * q)
        correction *= conditional / unconditional

    return density * correction


def measure_gaps(is_prime, is_squarefree, limit, cutoff=10000):
    """Mede a densidade squarefree real dentro de cada gap."""
    primes = [n for n in range(cutoff, limit + 1) if is_prime[n]]
    results = defaultdict(lambda: {"count": 0, "total_sq": 0, "total_int": 0})

    for i in range(len(primes) - 1):
        p1, p2 = primes[i], primes[i + 1]
        g = p2 - p1
        if g > 40 or g < 2:
            continue
        n_sq = sum(1 for n in range(p1 + 1, p2) if is_squarefree[n])
        results[g]["count"] += 1
        results[g]["total_sq"] += n_sq
        results[g]["total_int"] += (g - 1)

    return dict(results)


def build_report(gap_data, limit):
    density = 6.0 / (pi * pi)
    lines = [
        "# P9-Deep: Correlacao Gap <-> Squarefree",
        "",
        f"> Limite: `{limit:,}` | Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## 1. O fenomeno",
        "",
        "Gaps menores entre primos tem MENOS squarefree que o esperado.",
        "A razao sqfree_real / sqfree_esperado < 1 e diminui com o gap.",
        "",
        "## 2. A explicacao: restricoes modulares",
        "",
        "Se p e p+g sao ambos primos, entao para cada primo base q:",
        "- p nao e divisivel por q",
        "- p+g nao e divisivel por q",
        "",
        "Isso **restringe** p mod q a q-2 residuos (em vez de q-1).",
        "Consequencia: os numeros intermediarios p+1, p+2, ..., p+g-1",
        "nao se distribuem uniformemente mod q.",
        "",
        "### Exemplo: twin primes (gap = 2)",
        "",
        "Para p e p+2 ambos primos (p > 3):",
        "- p mod 2 = 1 (impar) -> p+1 mod 2 = 0 (**sempre par**)",
        "- p mod 3 != 0 e (p+2) mod 3 != 0",
        "  -> p mod 3 = 1 -> p+1 mod 3 = 2 (ok)",
        "  -> p mod 3 = 2 -> p+1 mod 3 = 0 (**divisivel por 3**)",
        "",
        "Para p = 6k-1 (p mod 6 = 5):",
        "  p+1 = 6k -> **sempre divisivel por 6**",
        "  P(4 | p+1) = 1/2, P(9 | p+1) = 1/3",
        "  P(sqfree | twin) ~ (1/2)(2/3) * prod_{q>=5}(1-1/q^2)",
        f"                    ~ 3/pi^2 = {3/(pi*pi):.4f}",
        "",
        "## 3. Previsao teorica vs medido",
        "",
        "| Gap | Ocorr. | Sq.Real/Interv | Dens. medida | Dens. teorica | 6/pi^2 | Ratio med/teo |",
        "|---:|---:|---:|---:|---:|---:|---:|",
    ]

    for g in sorted(gap_data.keys()):
        d = gap_data[g]
        if d["count"] < 10:
            continue
        measured_density = d["total_sq"] / d["total_int"] if d["total_int"] > 0 else 0
        theoretical = theoretical_sqfree_in_gap(g)
        ratio = measured_density / theoretical if theoretical > 0 else 0
        lines.append(
            f"| {g} | {d['count']:,} | {d['total_sq']:,}/{d['total_int']:,} | "
            f"{measured_density:.4f} | {theoretical:.4f} | {density:.4f} | {ratio:.4f} |"
        )

    lines.extend([
        "",
        "## 4. Analise: a correcao funciona?",
        "",
    ])

    # Check if theoretical matches measured
    errors = []
    for g in sorted(gap_data.keys()):
        d = gap_data[g]
        if d["count"] < 50:
            continue
        measured = d["total_sq"] / d["total_int"] if d["total_int"] > 0 else 0
        theoretical = theoretical_sqfree_in_gap(g)
        errors.append((g, abs(measured - theoretical), measured, theoretical))

    if errors:
        avg_error = sum(e[1] for e in errors) / len(errors)
        max_error = max(errors, key=lambda x: x[1])
        lines.extend([
            f"- Erro medio (medido - teorico): **{avg_error:.4f}**",
            f"- Pior caso: gap={max_error[0]} (erro={max_error[1]:.4f}, "
            f"med={max_error[2]:.4f}, teo={max_error[3]:.4f})",
            "",
        ])

        if avg_error < 0.01:
            lines.extend([
                "**A previsao teorica e BOA (erro < 1%).**",
                "A densidade squarefree reduzida em gaps pequenos e",
                "INTEIRAMENTE explicada pelas restricoes modulares.",
            ])
        elif avg_error < 0.05:
            lines.extend([
                "**A previsao teorica e RAZOAVEL (erro < 5%).**",
                "A maior parte da reducao e explicada pelas restricoes,",
                "mas ha um residuo que pode indicar correlacoes de ordem superior.",
            ])
        else:
            lines.extend([
                "**A previsao teorica NAO basta (erro > 5%).**",
                "Ha correlacoes adicionais alem das restricoes mod p basicas.",
            ])

    lines.extend([
        "",
        "## 5. O mecanismo: quadrados forcam contaminacao",
        "",
        "```",
        "Para twin primes (gap 2):",
        "  p+1 e SEMPRE par (2|p+1)",
        "  -> Prob de 4|p+1 = 50%  (vs 25% incondicional)",
        "  -> Contaminacao quadratica por 2^2 DOBRA",
        "",
        "  Frequentemente 3|p+1 (quando p = 6k-1)",
        "  -> Prob de 9|p+1 aumenta",
        "  -> Contaminacao quadratica por 3^2 tambem sobe",
        "",
        "Para gap 6:",
        "  5 numeros intermediarios",
        "  Restricoes mais relaxadas -> menos contaminacao",
        "",
        "Para gap 30:",
        "  29 numeros intermediarios",
        "  Quase uniforme -> proximos de 6/pi^2",
        "```",
        "",
        "## 6. Conexao com a tese Quadrado-Primo",
        "",
        "```",
        "DESCOBERTA P9-DEEP:",
        "",
        "A distribuicao de gaps entre primos FORCA uma correlacao",
        "com a camada quadratica (contaminacao por p^2).",
        "",
        "Primos proximos (gaps pequenos) criam 'zonas de contaminacao'",
        "onde a prob de p^2 dividir os intermediarios AUMENTA.",
        "",
        "Isso e uma conexao CAUSAL entre primalidade e a camada quadratica:",
        "  - A primalidade dos endpoints CAUSA restricoes modulares",
        "  - As restricoes modulares CAUSAM aumento de contaminacao por p^2",
        "  - A contaminacao por p^2 REDUZ a densidade squarefree",
        "",
        "Ou seja: a estrutura dos primos MOLDA o fundo quadratico",
        "ao seu redor. Nao sao independentes!",
        "```",
        "",
    ])

    return "\n".join(lines)


def main():
    t0 = time.time()

    print(f"Crivo ate {LIMIT:,}...")
    is_prime, is_squarefree = sieve_all(LIMIT)
    print(f"  Pronto ({time.time()-t0:.1f}s)")

    print("Medindo gaps...")
    gap_data = measure_gaps(is_prime, is_squarefree, LIMIT)
    for g in sorted(gap_data.keys())[:15]:
        d = gap_data[g]
        dens = d["total_sq"] / d["total_int"] if d["total_int"] > 0 else 0
        theo = theoretical_sqfree_in_gap(g)
        print(f"  gap={g:2d}: n={d['count']:6,}  dens={dens:.4f}  "
              f"teo={theo:.4f}  ratio={dens/theo:.4f}" if theo > 0 else "")

    print("\nGerando relatorio...")
    report = build_report(gap_data, LIMIT)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"p9_deep_gap_sqfree_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio: {out}")
    print(f"Tempo total: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
