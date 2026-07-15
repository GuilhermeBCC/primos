#!/usr/bin/env python3
"""
exp01_crossover_analysis.py — Lab 21, Experimento 01
=====================================================
Análise teórica + empírica do crossover IC vs Kangaroo.

Para cada nível de bits (32..128), calcula:
- Steps do Kangaroo: O(√R) onde R = range
- Steps do IC S4:    O(p^{2/3})
- Steps do IC S5:    O(p^{1/2})

E mede empiricamente (curvas pequenas) os tempos reais.

Uso: python exp01_crossover_analysis.py
"""
import math
import time
import random
from dataclasses import dataclass

# ===================================================================
# PARTE 1: ANÁLISE TEÓRICA
# ===================================================================

@dataclass
class Estimate:
    bits: int
    kangaroo_steps: float    # para range = 2^(bits-1)
    ic_s3_steps: float       # O(p) ≈ 2^bits
    ic_s4_steps: float       # O(p^{2/3})
    ic_s5_steps: float       # O(p^{1/2})
    winner: str

def theoretical_analysis():
    """Compara complexidade teórica IC vs Kangaroo para vários tamanhos."""
    print("=" * 72)
    print(" ANÁLISE TEÓRICA: IC vs Kangaroo")
    print(" Kangaroo usa RANGE (Puzzle: bits-1), IC usa GROUP ORDER (≈ p)")
    print("=" * 72)
    print()
    
    results = []
    
    # Cenário 1: Curva com p ≈ range (como nos labs)
    print("CENÁRIO A: Curva com p ≈ 2^bits (como Labs 13-20)")
    print(f"{'bits':>6} | {'Kangaroo √p':>14} | {'IC S₃ (p)':>14} | {'IC S₄ p^⅔':>14} | {'IC S₅ √p':>14} | {'Melhor':>10}")
    print("-" * 85)
    
    for bits in [17, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 80, 96, 128]:
        p_bits = bits
        range_bits = bits - 1
        
        kang = 2 ** (range_bits / 2)      # O(√R)
        s3   = 2 ** p_bits                 # O(p)
        s4   = 2 ** (p_bits * 2 / 3)      # O(p^{2/3})
        s5   = 2 ** (p_bits / 2)          # O(p^{1/2})
        
        # Para IC, o crossover real inclui constantes grandes
        # Factor Base B ≈ p^{1/3} para S₄
        B_s4 = 2 ** (p_bits / 3)
        # Bitmap: B × B²/2 = B³/2 operações
        bitmap_s4 = B_s4 ** 3 / 2
        # Coleta: p / (B³/p) = p²/B³ pontos
        coleta_s4 = (2 ** p_bits) ** 2 / (B_s4 ** 3)
        # Gauss: B³ (denso) ou B·W (esparso)
        gauss_s4 = B_s4 ** 3
        
        # Total IC S₄ realístico
        ic_s4_real = bitmap_s4 + coleta_s4 + gauss_s4
        
        best_steps = min(kang, s4, s5)
        if best_steps == kang: winner = "Kangaroo"
        elif best_steps == s5: winner = "IC S₅"
        else: winner = "IC S₄"
        
        e = Estimate(bits, kang, s3, s4, s5, winner)
        results.append(e)
        
        print(f"{bits:>6} | {kang:>14.2e} | {s3:>14.2e} | {s4:>14.2e} | {s5:>14.2e} | {winner:>10}")
    
    print()
    
    # Cenário 2: secp256k1 (p ≈ 2^256) com Puzzle range
    print("CENÁRIO B: secp256k1 (p ≈ 2^256) com range = 2^134 (Puzzle 135)")
    print("-" * 72)
    
    p_bits = 256
    range_bits = 134
    
    kang = 2 ** (range_bits / 2)      # O(√R) = 2^67
    s3   = 2 ** p_bits                 # O(p) = 2^256
    s4   = 2 ** (p_bits * 2 / 3)      # O(p^{2/3}) = 2^170.7
    s5   = 2 ** (p_bits / 2)          # O(p^{1/2}) = 2^128
    
    print(f"  Kangaroo (range √R):  2^{range_bits/2:.1f} = {kang:.2e} steps")
    print(f"  IC S₃ (p):            2^{p_bits} = {s3:.2e} steps")
    print(f"  IC S₄ (p^{{2/3}}):      2^{p_bits*2/3:.1f} = {s4:.2e} steps")
    print(f"  IC S₅ (p^{{1/2}}):      2^{p_bits/2:.1f} = {s5:.2e} steps")
    print(f"  ")
    print(f"  Kangaroo é 2^{p_bits/2 - range_bits/2:.0f} = {2**(p_bits/2 - range_bits/2):.0e}× MELHOR que IC S₅")
    print(f"  IC S₅ requer 2^128 operações — PIOR que Kangaroo 2^67")
    print()
    
    # Cenário 3: E se usássemos uma curva menor?
    print("CENÁRIO C: E se transferíssemos para uma curva com p ≈ 2^135?")
    print("-" * 72)
    
    p_bits = 135
    range_bits = 134
    
    kang = 2 ** (range_bits / 2)      # O(√R)
    s4   = 2 ** (p_bits * 2 / 3)
    s5   = 2 ** (p_bits / 2)
    
    print(f"  Kangaroo:  2^{range_bits/2:.1f} = {kang:.2e}")
    print(f"  IC S₄:     2^{p_bits*2/3:.1f} = {s4:.2e}")
    print(f"  IC S₅:     2^{p_bits/2:.1f} = {s5:.2e}")
    print(f"  ")
    if p_bits / 2 < range_bits / 2:
        print(f"  ⚡ IC S₅ seria MELHOR! (2^{p_bits/2:.1f} vs 2^{range_bits/2:.1f})")
    else:
        print(f"  IC S₅ EMPATA com Kangaroo (ambos ≈ 2^{p_bits/2:.1f})")
    print(f"  Mas: não existe transferência conhecida secp256k1 → curva de 135 bits")
    print()
    
    return results

# ===================================================================
# PARTE 2: ANÁLISE DE VIABILIDADE IC PARA PUZZLE 135
# ===================================================================

def viability_analysis():
    """Análise detalhada de viabilidade do IC para Puzzle 135."""
    print("=" * 72)
    print(" VIABILIDADE: Index Calculus para Puzzle 135 em secp256k1")
    print("=" * 72)
    print()
    
    # Parâmetros secp256k1
    p_bits = 256
    n_bits = 256
    range_bits = 134
    
    # IC S₄ com factor base B
    print("IC S₄ (3-term decomposition):")
    print(f"  B ótimo ≈ p^{{1/3}} = 2^{p_bits/3:.1f}")
    B_bits = p_bits / 3  # ≈ 85.3
    B = 2 ** B_bits
    print(f"  Factor Base: B ≈ 2^{B_bits:.1f} ≈ {B:.2e} pontos")
    print(f"  Pair-Sums:   B²/2 ≈ 2^{2*B_bits-1:.1f} ≈ {B**2/2:.2e}")
    print(f"  Bitmap:      B³/2 ≈ 2^{3*B_bits-1:.1f} adições EC — IMPOSSÍVEL")
    print(f"  RAM:         B³ × 32 bytes ≈ 2^{3*B_bits+5:.1f} bytes — IMPOSSÍVEL")
    print()
    
    # IC S₅ com factor base B
    print("IC S₅ (4-term decomposition):")
    B_bits = p_bits / 4  # = 64
    B = 2 ** B_bits
    print(f"  B ótimo ≈ p^{{1/4}} = 2^{B_bits:.1f}")
    print(f"  Factor Base: B ≈ 2^{B_bits:.1f} ≈ {B:.2e} pontos")
    print(f"  Relações necessárias: ≈ B = 2^{B_bits:.1f}")
    print(f"  Prob/ponto: B⁴/p = 2^{4*B_bits - p_bits:.1f}")
    print(f"  Pontos testados: p/B⁴ = 2^{p_bits - 4*B_bits:.1f} = 1 ponto!")
    print(f"  Gauss esparso: B² = 2^{2*B_bits:.1f} operações")
    print(f"  TOTAL: ≈ B² = 2^{2*B_bits:.1f} = 2^128 operações")
    print(f"  ")
    print(f"  Kangaroo com range 2^134: 2^67 operações")
    print(f"  IC S₅ em secp256k1:       2^128 operações")
    print(f"  RATIO: IC é 2^{2*B_bits - range_bits/2:.0f} = {2**(2*B_bits - range_bits/2):.0e}× PIOR")
    print()
    
    # A pergunta certa
    print("═" * 72)
    print(" A PERGUNTA CERTA:")
    print("═" * 72)
    print()
    print(" O IC não compete com Kangaroo para Puzzle 135 em secp256k1 porque:")
    print(" - IC ataca a CURVA INTEIRA (p ≈ 2^256)")
    print(" - Kangaroo ataca apenas o RANGE (R = 2^134)")
    print()
    print(" Caminhos que AINDA podem ajudar:")
    print()
    print(" 1. GLV 2D Kangaroo:")
    print("    Decompor k = k₁ + k₂·λ (68+68 bits)")
    print("    Kangaroo em lattice 2D pode dar speedup √2-√3")
    print("    ESTIMATIVA: 2^67 → 2^{66} (modesto mas GRÁTIS)")
    print()
    print(" 2. Multi-Kangaroo com compartilhamento de DPs:")
    print("    Pool distribuído com V58, N GPUs → speedup linear")
    print("    ESTIMATIVA: 600 GPUs × 1 mês (JÁ CALCULADO)")
    print()
    print(" 3. Otimização de constantes no Kangaroo:")
    print("    Jump table tuning, DP bits optimization")
    print("    ESTIMATIVA: 10-20% melhoria")
    print()
    print(" 4. IC em curvas MENORES (publicação acadêmica):")
    print("    Lab 20 Cayley Sieve → GPU → 64 bits em segundos")
    print("    VALOR: paper + credencial, NÃO resolve Puzzle 135")
    print()

# ===================================================================
# PARTE 3: BENCHMARK EMPÍRICO (curvas pequenas)
# ===================================================================

def modpow(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = (result * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return result

def modinv(a, m):
    if a < 0: a = m + a
    g, x, _ = extended_gcd(a, m)
    if g != 1: return 0
    return x % m

def extended_gcd(a, b):
    if a == 0: return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

def ec_add(P, Q, a, p):
    """Point addition on y² = x³ + ax + b over F_p."""
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0] and P[1] != Q[1]: return None
    if P == Q:
        if P[1] == 0: return None
        lam = ((3 * P[0] * P[0] + a) * modinv(2 * P[1], p)) % p
    else:
        lam = ((Q[1] - P[1]) * modinv(Q[0] - P[0], p)) % p
    x = (lam * lam - P[0] - Q[0]) % p
    y = (lam * (P[0] - x) - P[1]) % p
    return (x, y)

def ec_mul(k, P, a, p):
    R = None
    Q = P
    while k > 0:
        if k & 1:
            R = ec_add(R, Q, a, p)
        Q = ec_add(Q, Q, a, p)
        k >>= 1
    return R

def kangaroo_solve(Q, G, a, p, n, range_bits):
    """Simplified Kangaroo to measure step count."""
    import hashlib
    R = 2 ** range_bits
    # Jump table: 32 jumps of varying sizes
    NJ = 32
    jumps = [(2 ** (range_bits // 2 - 4 + (i * 8) // NJ)) % R for i in range(NJ)]
    jump_pts = [ec_mul(j, G, a, p) for j in jumps]
    
    # Mean jump
    mean_jump = sum(jumps) // NJ
    
    # Tame kangaroo
    tame_start = R * 3 // 4
    tame_pos = ec_mul(tame_start, G, a, p)
    tame_dist = tame_start
    
    # Wild kangaroo  
    wild_pos = Q
    wild_dist = 0
    
    dp_mask = (1 << max(1, range_bits // 4)) - 1
    tame_dps = {}
    wild_dps = {}
    
    steps = 0
    max_steps = int(4 * (2 ** (range_bits / 2)))
    
    while steps < max_steps:
        # Tame step
        j = tame_pos[0] % NJ if tame_pos else 0
        tame_pos = ec_add(tame_pos, jump_pts[j], a, p)
        tame_dist += jumps[j]
        steps += 1
        
        if tame_pos and (tame_pos[0] & dp_mask) == 0:
            key = tame_pos[0]
            if key in wild_dps:
                k_found = (tame_dist - wild_dps[key]) % n
                check = ec_mul(k_found, G, a, p)
                if check == Q:
                    return k_found, steps
            tame_dps[key] = tame_dist
        
        # Wild step
        j = wild_pos[0] % NJ if wild_pos else 0
        wild_pos = ec_add(wild_pos, jump_pts[j], a, p)
        wild_dist += jumps[j]
        steps += 1
        
        if wild_pos and (wild_pos[0] & dp_mask) == 0:
            key = wild_pos[0]
            if key in tame_dps:
                k_found = (tame_dps[key] - wild_dist) % n
                check = ec_mul(k_found, G, a, p)
                if check == Q:
                    return k_found, steps
            wild_dps[key] = wild_dist
    
    return None, steps

def benchmark():
    """Benchmark empírico Kangaroo vs esperado."""
    print("=" * 72)
    print(" BENCHMARK EMPÍRICO: Kangaroo em curvas y²=x³+7 (a=0, b=7)")
    print("=" * 72)
    print()
    
    # Primes for different bit sizes (p ≡ 3 mod 4 for easy sqrt)
    test_cases = [
        (17, 131071 - 20),   # ~17 bits
        (20, 1048571),        # ~20 bits
        (24, 16777199),       # ~24 bits
        (28, 268435367),      # ~28 bits
    ]
    
    print(f"{'bits':>6} | {'p':>12} | {'k':>12} | {'Steps':>10} | {'√R':>10} | {'Ratio':>6} | {'Time':>8}")
    print("-" * 78)
    
    for bits, p in test_cases:
        # Find a generator on y² = x³ + 7
        a_coeff = 0
        b_coeff = 7
        G = None
        n = p + 1  # supersingular approximation
        
        # Find actual group order and generator
        for x in range(1, 1000):
            rhs = (x * x * x + 7) % p
            if modpow(rhs, (p - 1) // 2, p) == 1:
                y = modpow(rhs, (p + 1) // 4, p)
                if (y * y) % p == rhs:
                    G = (x, y)
                    # Find order
                    for test_n in range(p - int(2 * p**0.5), p + int(2 * p**0.5) + 1):
                        if ec_mul(test_n, G, a_coeff, p) is None:
                            n = test_n
                            break
                    break
        
        if G is None:
            print(f"{bits:>6} | SKIP — no generator found")
            continue
        
        range_bits = bits - 1
        R = 2 ** range_bits
        expected = 2 ** (range_bits / 2)
        
        # Random key in range
        k = random.randint(1, min(R, n - 1))
        Q = ec_mul(k, G, a_coeff, p)
        
        t0 = time.time()
        found, steps = kangaroo_solve(Q, G, a_coeff, p, n, range_bits)
        elapsed = time.time() - t0
        
        ratio = steps / expected if expected > 0 else float('inf')
        status = "✅" if found == k else "❌"
        
        print(f"{bits:>6} | {p:>12} | {k:>12} | {steps:>10} | {expected:>10.0f} | {ratio:>5.2f}× | {elapsed:>7.3f}s {status}")
    
    print()

# ===================================================================
# MAIN
# ===================================================================

if __name__ == "__main__":
    print()
    print("╔══════════════════════════════════════════════════════════════════╗")
    print("║  Lab 21 — Experimento 01: Crossover IC vs Kangaroo             ║")
    print("║  Análise teórica + benchmark empírico                          ║")
    print("╚══════════════════════════════════════════════════════════════════╝")
    print()
    
    results = theoretical_analysis()
    viability_analysis()
    benchmark()
    
    print()
    print("═" * 72)
    print(" CONCLUSÃO DO EXPERIMENTO 01")
    print("═" * 72)
    print()
    print(" 1. IC NÃO compete com Kangaroo para Puzzle 135 em secp256k1")
    print("    (IC ataca p≈2^256, Kangaroo ataca range 2^134)")
    print()
    print(" 2. Caminhos viáveis para REDUZIR o custo do Puzzle 135:")
    print("    a) GLV 2D Kangaroo (Track D) — speedup √2-√3")
    print("    b) Pool distribuído V58 — custo linear")
    print("    c) Otimização de constantes — 10-20%")
    print()
    print(" 3. IC GPU tem valor ACADÊMICO (paper publicável):")
    print("    Cayley Sieve GPU para 48-64 bits seria NOVO na literatura")
    print()
    print(" PRÓXIMO: exp02 — implementar GLV 2D Kangaroo (Track D)")
    print()
