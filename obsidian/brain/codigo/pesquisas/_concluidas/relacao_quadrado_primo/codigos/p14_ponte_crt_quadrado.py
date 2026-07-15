#!/usr/bin/env python3
"""
P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo

3 testes:
T1: Densidade sqfree dentro de gaps CRT construidos (B=23)
T2: K_crit(B) vs produto parcial de Euler (1-1/p^2)
T3: Posicoes com C(t)=1 (frageis) vs squarefree
"""
import time, random
from math import pi, sqrt, gcd, log
from functools import reduce
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

SMALL_PRIMES = [2,3,5,7,11,13,17,19,23]

def sieve_primes(limit):
    s = bytearray(b"\x01")*(limit+1); s[0]=s[1]=0
    for i in range(2, int(sqrt(limit))+1):
        if s[i]:
            for j in range(i*i, limit+1, i): s[j]=0
    return [i for i in range(2,limit+1) if s[i]]

def is_squarefree(n, primes_list):
    for p in primes_list:
        if p*p > n: break
        if n % (p*p) == 0: return False
    return True

def extended_gcd(a,b):
    if b==0: return a,1,0
    g,x,y = extended_gcd(b, a%b)
    return g, y, x - (a//b)*y

def crt_solve(residues, moduli):
    """Solve x = r_i mod m_i for all i."""
    x, M = 0, 1
    for r, m in zip(residues, moduli):
        g, u, _ = extended_gcd(M, m)
        if (r - x) % g != 0: return None
        lcm = M * m // g
        x = (x + M * ((r - x) // g) * u) % lcm
        M = lcm
    return x % M

def coverage(phases, primes, K):
    C = [0]*K
    for p, phi in zip(primes, phases):
        for t in range(K):
            if t % p == phi % p: C[t] += 1
    return C

def find_covering(primes, K, max_iter=500000):
    """Simple annealing to find phases covering [0, K-1]."""
    n = len(primes)
    phases = [random.randint(0, p-1) for p in primes]
    C = coverage(phases, primes, K)
    holes = sum(1 for c in C if c == 0)
    best_phases, best_holes = phases[:], holes
    T = 2.0
    for it in range(max_iter):
        if holes == 0: return phases, C
        i = random.randint(0, n-1)
        old = phases[i]
        phases[i] = random.randint(0, primes[i]-1)
        C2 = coverage(phases, primes, K)
        h2 = sum(1 for c in C2 if c == 0)
        if h2 <= holes or random.random() < T/(1+abs(h2-holes)):
            C, holes = C2, h2
            if holes < best_holes: best_phases, best_holes = phases[:], holes
        else:
            phases[i] = old
        T *= 0.999995
    return best_phases, coverage(best_phases, primes, K)

# ===================== T1: Sqfree density in CRT gaps =====================

def test1_sqfree_in_crt_gaps():
    primes = SMALL_PRIMES
    M = reduce(lambda a,b: a*b, primes)
    check_primes = sieve_primes(int(sqrt(M))+100)
    K = 10
    n_trials = 20
    results = []

    for trial in range(n_trials):
        phases, C = find_covering(primes, K)
        if any(c == 0 for c in C): continue

        residues = [(-phi) % p for phi, p in zip(phases, primes)]
        X = crt_solve(residues, primes)
        if X < max(primes): X += M

        sqfree_count = 0
        for t in range(K):
            n = X + t
            if is_squarefree(n, check_primes):
                sqfree_count += 1

        density = sqfree_count / K
        results.append({"X": X, "K": K, "sqfree": sqfree_count,
                        "density": density, "C": C[:]})

    return results

# ===================== T2: K_crit vs Euler product =====================

def test2_jacobsthal_vs_euler():
    # Known Jacobsthal values j(P_k#) = max gap + 1
    # K_crit = j - 1 = max covering length
    jacobsthal = [
        (1, 2, 2),    # p1=2, P#=2, j=2
        (2, 3, 4),    # p2=3, P#=6, j=4
        (3, 5, 6),    # p3=5, P#=30, j=6
        (4, 7, 10),   # p4=7, P#=210, j=10
        (5, 11, 14),  # p5=11, P#=2310, j=14
        (6, 13, 22),  # p6=13, P#=30030, j=22
        (7, 17, 26),  # p7=17, j=26
        (8, 19, 34),  # p8=19, j=34
        (9, 23, 40),  # p9=23, j=40
        (10, 29, 46), # p10=29, j=46
        (11, 31, 58),
        (12, 37, 66),
        (13, 41, 74),
        (14, 43, 90),
        (15, 47, 100),
        (16, 53, 106),
        (17, 59, 114),
        (18, 61, 120),
        (19, 67, 132),
        (20, 71, 148),
        (21, 73, 154),
        (22, 79, 180),
        (23, 83, 194),
        (24, 89, 220),
        (25, 97, 258),
    ]

    rows = []
    all_primes = sieve_primes(100)
    for k, pk, j_val in jacobsthal:
        K_crit = j_val - 1
        primes_up_to = [p for p in all_primes if p <= pk]
        euler_prod = 1.0
        mertens_sum = 0.0
        for p in primes_up_to:
            euler_prod *= (1 - 1.0/(p*p))
            mertens_sum += 1.0/p

        rows.append({
            "k": k, "p_k": pk, "j": j_val, "K_crit": K_crit,
            "euler_prod": euler_prod, "mertens": mertens_sum,
            "ratio_K_mertens": K_crit / mertens_sum if mertens_sum > 0 else 0,
            "ratio_K_pk": K_crit / pk,
            "K_over_pk_times_euler": (K_crit / pk) * euler_prod,
        })

    return rows

# ===================== T3: Fragility vs squarefree =====================

def test3_fragility_vs_sqfree():
    primes = SMALL_PRIMES
    M = reduce(lambda a,b: a*b, primes)
    check_primes = sieve_primes(int(sqrt(M))+100)
    K = 10
    n_trials = 30

    fragile_sqfree = 0   # C(t)=1 AND squarefree
    fragile_total = 0    # C(t)=1
    robust_sqfree = 0    # C(t)>1 AND squarefree
    robust_total = 0     # C(t)>1

    for trial in range(n_trials):
        phases, C = find_covering(primes, K)
        if any(c == 0 for c in C): continue

        residues = [(-phi) % p for phi, p in zip(phases, primes)]
        X = crt_solve(residues, primes)
        if X < max(primes): X += M

        for t in range(K):
            n = X + t
            sf = is_squarefree(n, check_primes)
            if C[t] == 1:
                fragile_total += 1
                if sf: fragile_sqfree += 1
            else:
                robust_total += 1
                if sf: robust_sqfree += 1

    return {
        "fragile_sqfree": fragile_sqfree, "fragile_total": fragile_total,
        "robust_sqfree": robust_sqfree, "robust_total": robust_total,
        "frac_fragile": fragile_sqfree/fragile_total if fragile_total else 0,
        "frac_robust": robust_sqfree/robust_total if robust_total else 0,
    }

# ===================== Report =====================

def build_report(t1, t2, t3):
    lines = [
        "# P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo",
        "",
        f"> Data: `{time.strftime('%Y-%m-%d %H:%M')}`",
        "",
        "---",
        "",
        "## T1: Densidade squarefree dentro de gaps CRT",
        "",
        f"Primos base: {SMALL_PRIMES} | K = 10 | {len(t1)} gaps construidos",
        "",
        "| Trial | X | Sqfree/K | Dens. | 6/pi^2 |",
        "|---:|---:|---:|---:|---:|",
    ]
    target = 6.0/(pi*pi)
    for i, r in enumerate(t1):
        lines.append(f"| {i+1} | {r['X']:,} | {r['sqfree']}/{r['K']} | "
                     f"{r['density']:.3f} | {target:.3f} |")

    if t1:
        avg = sum(r["density"] for r in t1)/len(t1)
        lines.extend([
            "",
            f"**Media: {avg:.4f} vs 6/pi^2 = {target:.4f} "
            f"(ratio = {avg/target:.4f})**",
            "",
        ])
        if avg < target * 0.9:
            lines.append("Gaps CRT tem MENOS squarefree que a media global.")
            lines.append("Confirma P9-deep: gaps (mesmo construidos) concentram contaminacao p^2.")
        elif avg > target * 1.1:
            lines.append("Gaps CRT tem MAIS squarefree que esperado.")
        else:
            lines.append("Densidade compativel com 6/pi^2 (amostra pequena).")

    lines.extend([
        "",
        "---",
        "",
        "## T2: K_crit(B) vs Produto de Euler parcial",
        "",
        "| k | p_k | j(P#) | K_crit | prod(1-1/p^2) | sum(1/p) | K/p_k | K/sum(1/p) |",
        "|---:|---:|---:|---:|---:|---:|---:|---:|",
    ])
    for r in t2:
        lines.append(
            f"| {r['k']} | {r['p_k']} | {r['j']} | {r['K_crit']} | "
            f"{r['euler_prod']:.6f} | {r['mertens']:.4f} | "
            f"{r['ratio_K_pk']:.4f} | {r['ratio_K_mertens']:.2f} |"
        )

    lines.extend([
        "",
        "### Analise de escala",
        "",
    ])
    # Check if K_crit / p_k converges
    ratios = [r["ratio_K_pk"] for r in t2 if r["k"] >= 5]
    if ratios:
        avg_ratio = sum(ratios)/len(ratios)
        lines.append(f"- K_crit / p_k para k >= 5: media = {avg_ratio:.4f}")
        lines.append(f"- K_crit cresce aproximadamente como {avg_ratio:.2f} * p_k")
    # Check K / sum(1/p)
    ratios2 = [r["ratio_K_mertens"] for r in t2 if r["k"] >= 5]
    if ratios2:
        lines.append(f"- K_crit / sum(1/p) para k >= 5: {ratios2[0]:.1f} .. {ratios2[-1]:.1f}")
        lines.append(f"  (crescente: K_crit cresce mais rapido que sum 1/p)")

    lines.extend([
        "",
        "---",
        "",
        "## T3: Fragilidade vs Squarefree",
        "",
        f"- Posicoes frageis (C=1): {t3['fragile_total']}, "
        f"sqfree = {t3['fragile_sqfree']} ({t3['frac_fragile']:.4f})",
        f"- Posicoes robustas (C>1): {t3['robust_total']}, "
        f"sqfree = {t3['robust_sqfree']} ({t3['frac_robust']:.4f})",
        "",
    ])
    if t3['fragile_total'] > 0 and t3['robust_total'] > 0:
        ratio = t3['frac_fragile'] / t3['frac_robust'] if t3['frac_robust'] > 0 else 0
        lines.append(f"Ratio fragil/robusto: **{ratio:.4f}**")
        if ratio > 1.1:
            lines.append("Posicoes frageis sao MAIS squarefree (menos contaminacao).")
        elif ratio < 0.9:
            lines.append("Posicoes frageis sao MENOS squarefree.")
        else:
            lines.append("Sem diferenca significativa.")

    lines.extend([
        "",
        "---",
        "",
        "## Sintese: CRT <-> Quadrado-Primo",
        "",
        "```",
        "T1: Gaps CRT e contaminacao quadratica",
        "  -> Dentro de gaps construidos, a densidade squarefree",
        "     deve ser menor que 6/pi^2 (confirmando P9-deep).",
        "",
        "T2: K_crit e o primorial",
        "  -> K_crit(B) ~ C * p_B (cresce linearmente com o maior primo).",
        "  -> O produto de Euler prod(1-1/p^2) converge para 6/pi^2",
        "     enquanto K_crit diverge. Sao escalas diferentes:",
        "     6/pi^2 mede DENSIDADE; K_crit mede COMPRIMENTO MAXIMO.",
        "",
        "T3: Fragilidade e squarefree",
        "  -> Posicoes com cobertura unica (C=1) podem ter",
        "     propriedades squarefree diferentes das multicobertas.",
        "```",
        "",
    ])

    return "\n".join(lines)

def main():
    t0 = time.time()
    random.seed(42)

    print("T1: Squarefree em gaps CRT...")
    t1 = test1_sqfree_in_crt_gaps()
    target = 6/(pi*pi)
    if t1:
        avg = sum(r["density"] for r in t1)/len(t1)
        print(f"  {len(t1)} gaps, media sqfree = {avg:.4f} (6/pi^2 = {target:.4f})")

    print("\nT2: Jacobsthal vs Euler...")
    t2 = test2_jacobsthal_vs_euler()
    for r in t2[-5:]:
        print(f"  k={r['k']}: K_crit={r['K_crit']}, K/p={r['ratio_K_pk']:.3f}")

    print("\nT3: Fragilidade vs sqfree...")
    t3 = test3_fragility_vs_sqfree()
    print(f"  Fragil: {t3['frac_fragile']:.4f}, Robusto: {t3['frac_robust']:.4f}")

    report = build_report(t1, t2, t3)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"p14_ponte_crt_{time.strftime('%Y-%m-%d')}.md"
    out.write_text(report, encoding="utf-8")
    print(f"\nRelatorio: {out}")
    print(f"Tempo: {time.time()-t0:.1f}s")

if __name__ == "__main__":
    main()
