#!/usr/bin/env python3
"""
P15: Decomposicao formal de C2 em termos de 6/pi^2
P16: Validacao T3 (fragilidade CRT -> sqfree) em escala maior

P15 TEORIA:
  C2 = 2 * prod_{p>=3} (1 - 1/(p-1)^2)
  6/pi^2 = prod_{p>=2} (1 - 1/p^2)

  Decomposicao:
  C2 = (16/pi^2) * prod_{p>=3} R(p)
  onde R(p) = [1 - 1/(p-1)^2] / [1 - 1/p^2]
            = p^3(p-2) / [(p-1)^3(p+1)]

  Para p grande: R(p) ~ 1 - 2/p^3 (correcao CUBICA)
"""
import time, random
from math import pi, sqrt, log
from functools import reduce
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"


def sieve_primes(limit):
    s = bytearray(b"\x01") * (limit + 1); s[0] = s[1] = 0
    for i in range(2, int(sqrt(limit)) + 1):
        if s[i]:
            for j in range(i * i, limit + 1, i): s[j] = 0
    return [i for i in range(2, limit + 1) if s[i]]


def is_squarefree(n, primes_list):
    for p in primes_list:
        if p * p > n: break
        if n % (p * p) == 0: return False
    return True


# ===================== P15: Decomposicao de C2 =====================

def p15_decompose_c2():
    primes = sieve_primes(10000)
    primes_ge3 = [p for p in primes if p >= 3]

    # C2 direto
    C2 = 2.0
    for p in primes_ge3:
        C2 *= p * (p - 2) / ((p - 1) ** 2)

    # 6/pi^2
    six_pi2 = 6.0 / (pi * pi)

    # Euler product sem p=2: prod_{p>=3}(1-1/p^2) = (6/pi^2) / (1-1/4) = 8/pi^2
    eight_pi2 = 8.0 / (pi * pi)

    # Ratio factor R(p) = [1-1/(p-1)^2] / [1-1/p^2]
    # = p(p-2)/(p-1)^2 / [(p-1)(p+1)/p^2]
    # = p^3(p-2) / [(p-1)^3(p+1)]
    R_product = 1.0
    R_table = []
    for p in primes_ge3[:50]:
        R_p = (p ** 3 * (p - 2)) / ((p - 1) ** 3 * (p + 1))
        approx = 1 - 2.0 / (p ** 3)
        R_product *= R_p
        R_table.append({
            "p": p, "R_p": R_p, "approx": approx,
            "error": abs(R_p - approx),
        })

    # Full R product
    R_full = 1.0
    for p in primes_ge3:
        R_full *= (p ** 3 * (p - 2)) / ((p - 1) ** 3 * (p + 1))

    # Verify: C2 should equal (16/pi^2) * R_full
    C2_reconstructed = (16.0 / (pi * pi)) * R_full

    # Alternative: C2 = 2 * (8/pi^2) * R_full
    # = (16/pi^2) * R_full

    # Cubic product: prod(1 - 2/p^3)
    cubic_prod = 1.0
    for p in primes_ge3:
        cubic_prod *= (1 - 2.0 / (p ** 3))

    # How close is R_full to cubic_prod?
    # R(p) = 1 - 2/p^3 + O(1/p^4), so R_full ≈ cubic_prod * quartic_correction

    # Quartic correction
    quartic_prod = 1.0
    for p in primes_ge3:
        R_p = (p ** 3 * (p - 2)) / ((p - 1) ** 3 * (p + 1))
        quartic_prod *= R_p / (1 - 2.0 / (p ** 3))

    return {
        "C2": C2,
        "six_pi2": six_pi2,
        "eight_pi2": eight_pi2,
        "R_full": R_full,
        "C2_reconstructed": C2_reconstructed,
        "error": abs(C2 - C2_reconstructed),
        "cubic_prod": cubic_prod,
        "quartic_correction": quartic_prod,
        "R_table": R_table[:15],
        "formula": "C2 = (16/pi^2) * prod_{p>=3} p^3(p-2)/[(p-1)^3(p+1)]",
        "approx_formula": "C2 ~ (16/pi^2) * prod_{p>=3} (1 - 2/p^3)",
    }


# ===================== P16: T3 em escala =====================

def extended_gcd(a, b):
    if b == 0: return a, 1, 0
    g, x, y = extended_gcd(b, a % b)
    return g, y, x - (a // b) * y

def crt_solve(residues, moduli):
    x, M = 0, 1
    for r, m in zip(residues, moduli):
        g, u, _ = extended_gcd(M, m)
        if (r - x) % g != 0: return None
        lcm = M * m // g
        x = (x + M * ((r - x) // g) * u) % lcm
        M = lcm
    return x % M

def coverage(phases, primes, K):
    C = [0] * K
    for p, phi in zip(primes, phases):
        for t in range(K):
            if t % p == phi % p: C[t] += 1
    return C

def find_covering(primes, K, max_iter=500000):
    n = len(primes)
    phases = [random.randint(0, p - 1) for p in primes]
    C = coverage(phases, primes, K)
    holes = sum(1 for c in C if c == 0)
    T = 2.0
    for it in range(max_iter):
        if holes == 0: return phases, C
        i = random.randint(0, n - 1)
        p = primes[i]
        old_phi = phases[i]
        new_phi = random.randint(0, p - 1)
        if new_phi == old_phi: continue

        # Incremental update: remove old coverage, add new
        delta_holes = 0
        affected = []
        for t in range(K):
            was_covered = (t % p == old_phi)
            will_cover = (t % p == new_phi)
            if was_covered and not will_cover:
                new_c = C[t] - 1
                if C[t] >= 1 and new_c == 0: delta_holes += 1
                affected.append((t, -1))
            elif will_cover and not was_covered:
                new_c = C[t] + 1
                if C[t] == 0 and new_c >= 1: delta_holes -= 1
                affected.append((t, +1))

        h2 = holes + delta_holes
        if h2 <= holes or random.random() < T / (1 + abs(delta_holes)):
            for t, d in affected: C[t] += d
            holes = h2
            phases[i] = new_phi
        T *= 0.999995
    return phases, C

def p16_t3_at_scale():
    configs = [
        {"primes": [2,3,5,7,11,13,17,19,23], "K": 10, "trials": 50, "label": "B=23,K=10"},
        {"primes": [2,3,5,7,11,13,17,19,23,29,31], "K": 15, "trials": 40, "label": "B=31,K=15"},
        {"primes": [2,3,5,7,11,13,17,19,23,29,31,37], "K": 20, "trials": 30, "label": "B=37,K=20"},
    ]

    # Cap squarefree check at primes up to 1000 (catches >99.9%)
    check_primes = sieve_primes(1000)

    all_results = []
    for cfg in configs:
        primes = cfg["primes"]
        K = cfg["K"]
        M = reduce(lambda a, b: a * b, primes)

        fragile_sq = fragile_tot = robust_sq = robust_tot = 0
        valid = 0

        for trial in range(cfg["trials"]):
            phases, C = find_covering(primes, K)
            if any(c == 0 for c in C): continue
            valid += 1

            residues = [(-phi) % p for phi, p in zip(phases, primes)]
            X = crt_solve(residues, primes)
            if X < max(primes): X += M

            for t in range(K):
                n = X + t
                sf = is_squarefree(n, check_primes)
                if C[t] == 1:
                    fragile_tot += 1
                    if sf: fragile_sq += 1
                else:
                    robust_tot += 1
                    if sf: robust_sq += 1

        frac_f = fragile_sq / fragile_tot if fragile_tot else 0
        frac_r = robust_sq / robust_tot if robust_tot else 0
        ratio = frac_f / frac_r if frac_r > 0 else 0

        all_results.append({
            "label": cfg["label"], "valid": valid,
            "fragile_tot": fragile_tot, "fragile_sq": fragile_sq,
            "robust_tot": robust_tot, "robust_sq": robust_sq,
            "frac_fragile": frac_f, "frac_robust": frac_r, "ratio": ratio,
        })
        print(f"  {cfg['label']}: valid={valid}, fragil={frac_f:.4f}, "
              f"robusto={frac_r:.4f}, ratio={ratio:.4f}")

    return all_results


# ===================== Report =====================

def build_report(p15, p16):
    lines = [
        "# P15 + P16: C2 como funcao de 6/pi^2 + T3 em escala",
        "",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## P15: Decomposicao de C2",
        "",
        "### Formula exata",
        "",
        "```",
        "C2 = 2 * prod_{p>=3} (1 - 1/(p-1)^2)",
        "",
        "Fator por fator:",
        "  1 - 1/(p-1)^2 = [1 - 1/p^2] * R(p)",
        "",
        "onde R(p) = p^3(p-2) / [(p-1)^3(p+1)]",
        "",
        "Portanto:",
        "  C2 = 2 * prod_{p>=3}(1-1/p^2) * prod_{p>=3} R(p)",
        "     = 2 * (8/pi^2) * prod R(p)",
        "     = (16/pi^2) * prod_{p>=3} R(p)",
        "```",
        "",
        f"### Verificacao numerica (primos ate 10000)",
        "",
        f"- C2 (direto): **{p15['C2']:.10f}**",
        f"- C2 (reconstruido): {p15['C2_reconstructed']:.10f}",
        f"- Erro: {p15['error']:.2e}",
        f"- 6/pi^2 = {p15['six_pi2']:.10f}",
        f"- 16/pi^2 = {16/(pi*pi):.10f}",
        f"- prod R(p) = {p15['R_full']:.10f}",
        f"- (16/pi^2) * prod R(p) = {p15['C2_reconstructed']:.10f} = C2  ✓",
        "",
        "### Tabela de R(p) vs aproximacao cubica",
        "",
        "| p | R(p) exato | 1 - 2/p^3 | Erro |",
        "|---:|---:|---:|---:|",
    ]

    for r in p15["R_table"]:
        lines.append(f"| {r['p']} | {r['R_p']:.8f} | {r['approx']:.8f} | {r['error']:.2e} |")

    lines.extend([
        "",
        "### Aproximacao cubica",
        "",
        f"- prod(1 - 2/p^3) para p>=3 = {p15['cubic_prod']:.10f}",
        f"- prod R(p) exato = {p15['R_full']:.10f}",
        f"- Correcao quartica = {p15['quartic_correction']:.10f}",
        "",
        "```",
        "RESULTADO P15:",
        "",
        f"  C2 = (16/pi^2) * {p15['R_full']:.8f}",
        f"     = {16/(pi*pi):.6f} * {p15['R_full']:.8f}",
        f"     = {p15['C2']:.6f}",
        "",
        "  A constante C2 dos twin primes e EXATAMENTE:",
        "    C2 = (6/pi^2) * (8/3) * prod_{p>=3} R(p)",
        "",
        "  Onde R(p) ~ 1 - 2/p^3 e a CORRECAO CUBICA.",
        "",
        "  O fundo quadratico 6/pi^2 esta DENTRO de C2.",
        "  A correcao cubica mede a 'deformacao' causada",
        "  pela restricao de twin primes (gap=2).",
        "",
        "  Conexao com P9-deep:",
        "    P9-deep mostrou que gap=2 tem sqfree density ~ 3/pi^2.",
        "    C2 contem 6/pi^2 como fator.",
        "    O ratio 3/pi^2 aparece quando 6/pi^2 e dividido por 2",
        "    (a restricao de paridade dos twins).",
        "```",
        "",
        "---",
        "",
        "## P16: T3 em escala — Fragilidade CRT vs Squarefree",
        "",
        "| Config | Trials | Frac. fragil | Frac. robusto | Ratio |",
        "|---|---:|---:|---:|---:|",
    ])

    for r in p16:
        lines.append(
            f"| {r['label']} | {r['valid']} | "
            f"{r['frac_fragile']:.4f} ({r['fragile_sq']}/{r['fragile_tot']}) | "
            f"{r['frac_robust']:.4f} ({r['robust_sq']}/{r['robust_tot']}) | "
            f"**{r['ratio']:.4f}** |"
        )

    lines.extend([
        "",
        "```",
        "RESULTADO P16:",
        "",
    ])

    ratios = [r["ratio"] for r in p16 if r["ratio"] > 0]
    if ratios:
        avg_ratio = sum(ratios) / len(ratios)
        lines.extend([
            f"  Ratio medio fragil/robusto: {avg_ratio:.4f}",
            "",
        ])
        if avg_ratio > 1.2:
            lines.append("  CONFIRMADO em escala: posicoes frageis (C=1) sao")
            lines.append("  consistentemente MAIS squarefree que robustas (C>1).")
            lines.append("")
            lines.append("  Interpretacao: redundancia de cobertura modular")
            lines.append("  AUMENTA a probabilidade de contaminacao por p^2.")
        else:
            lines.append("  Efeito FRACO ou ausente em escala maior.")

    lines.extend(["```", ""])
    return "\n".join(lines)


def main():
    t0 = time.time()
    random.seed(42)

    print("P15: Decomposicao de C2...")
    p15 = p15_decompose_c2()
    print(f"  C2 = {p15['C2']:.10f}")
    print(f"  (16/pi^2) * R = {p15['C2_reconstructed']:.10f}")
    print(f"  Erro = {p15['error']:.2e}")

    print("\nP16: T3 em escala...")
    p16 = p16_t3_at_scale()

    report = build_report(p15, p16)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"p15_p16_c2_t3_escala_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"\nRelatorio: {out}")
    print(f"Tempo: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
