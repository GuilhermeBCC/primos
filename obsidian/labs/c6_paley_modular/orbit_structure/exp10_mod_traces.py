"""
Experiment 10: O RASTRO DO MOD EM CADA GIRO

Na roda primorial, o conceito chave eh:
  - O mod NAO embaralha, ele traça uma curva
  - A cada giro, o valor deixa um RASTRO
  - O rastro acumula e revela estrutura

Aplicando o CONCEITO (nao a roda diretamente):
  
Cada iteracao P + G computa:
  lambda = (Gy - y) * (Gx - x)^{-1} mod p
  x' = lambda^2 - x - Gx  (mod p)
  y' = lambda*(x - x') - y (mod p)

Os RASTROS de cada giro sao:
  1. lambda_k: o "slope" da reta secante
  2. delta_x_k = x_{k+1} - x_k (mod p): o deslocamento em x
  3. q_k = floor(lambda_k^2 / p): quantas voltas o quadrado deu
  4. Os quocientes do GCD estendido (fracao continuada de (Gx-x_k)/p)
"""
import os
from math import gcd, log2

def modinv(a, p): return pow(a, p-2, p)

def ec_add_full(P, Q, p):
    """Addition returning all intermediate values"""
    if P is None: return Q, {}
    if Q is None: return P, {}
    
    info = {}
    
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None, {}
            diff = (2 * P[1]) % p
            num = (3 * P[0] * P[0]) % p
        else:
            return None, {}
    else:
        diff = (Q[0] - P[0]) % p
        num = (Q[1] - P[1]) % p
    
    info['diff'] = diff  # Gx - x (or 2y for doubling)
    info['num'] = num    # Gy - y (or 3x^2 for doubling)
    
    # Modular inverse
    diff_inv = modinv(diff, p)
    info['diff_inv'] = diff_inv
    
    # Lambda
    lam = (num * diff_inv) % p
    info['lambda'] = lam
    
    # Lambda^2 before and after mod
    lam_sq = lam * lam  # This is the FULL value before mod p
    lam_sq_mod = lam_sq % p
    q_wrap = lam_sq // p  # Number of wraps
    info['lam_sq_full'] = lam_sq
    info['lam_sq_mod'] = lam_sq_mod
    info['q_wrap'] = q_wrap
    
    # x' before mod
    x_new_raw = lam_sq_mod - P[0] - Q[0]  # Could be negative
    x_new = x_new_raw % p
    info['x_new_raw'] = x_new_raw
    info['x_new'] = x_new
    
    # Displacement
    info['delta_x'] = (x_new - P[0]) % p
    
    # y'
    y_new = (lam * (P[0] - x_new) - P[1]) % p
    
    return (x_new, y_new), info

print("=" * 70)
print("EXP 10: O RASTRO DO MOD EM CADA GIRO")
print("=" * 70)

p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

# =================================================================
# PART 1: Track ALL intermediate values for first 200 steps
# =================================================================
print("\n[1] RASTROS DE CADA GIRO (primeiros 200 passos)")
print("-" * 50)

NUM = 200
P = G
lambdas = []
q_wraps = []
delta_xs = []
diffs = []

for k in range(1, NUM + 1):
    P_new, info = ec_add_full(P, G, p)
    if P_new is None:
        break
    
    lambdas.append(info['lambda'])
    q_wraps.append(info['q_wrap'])
    delta_xs.append(info['delta_x'])
    diffs.append(info['diff'])
    
    if k <= 10:
        print(f"  k={k:3d}:")
        print(f"    lambda  = 0x{info['lambda']:064X}")
        print(f"    q_wrap  = 0x{info['q_wrap']:064X}  ({info['q_wrap'].bit_length()} bits)")
        print(f"    delta_x = 0x{info['delta_x']:064X}")
    
    P = P_new

# =================================================================
# PART 2: Structure in LAMBDA sequence
# =================================================================
print(f"\n\n[2] ESTRUTURA NA SEQUENCIA DE LAMBDAS")
print("-" * 50)

# Lambda is the slope. Does it have patterns?
print(f"  Bit lengths of lambda_k:")
lam_bits = [l.bit_length() for l in lambdas]
print(f"    min={min(lam_bits)}, max={max(lam_bits)}, avg={sum(lam_bits)/len(lam_bits):.1f}")
print(f"    (p has {p.bit_length()} bits)")

# Lambda mod small primes
print(f"\n  lambda_k mod small primes:")
for q in [2, 3, 5, 7]:
    seq = [l % q for l in lambdas[:50]]
    print(f"    mod {q}: {seq}")

# Consecutive lambda differences
print(f"\n  Consecutive lambda differences (lambda_{k+1} - lambda_k) mod p:")
lam_diffs = [(lambdas[i+1] - lambdas[i]) % p for i in range(len(lambdas)-1)]
lam_diff_bits = [d.bit_length() for d in lam_diffs]
print(f"    bit lengths: min={min(lam_diff_bits)}, max={max(lam_diff_bits)}")

# Lambda ratios
print(f"\n  Lambda ratios (lambda_{k+1} / lambda_k) mod p:")
lam_ratios = [(lambdas[i+1] * modinv(lambdas[i], p)) % p for i in range(20)]
for i, r in enumerate(lam_ratios[:10]):
    print(f"    k={i+1}: ratio = 0x{r:064X}")

# =================================================================
# PART 3: Structure in Q_WRAP (revolution count)
# =================================================================
print(f"\n\n[3] ESTRUTURA NOS QUOCIENTES DE ENVOLVIMENTO (q_wrap)")
print("-" * 50)
print(f"  q_wrap = floor(lambda^2 / p)")
print(f"  This is HOW MANY TIMES lambda^2 wraps around the field.\n")

# q_wrap is approximately lambda (since lambda^2/p ~ lambda * lambda/p ~ lambda when lambda ~ p)
print(f"  q_wrap bit lengths:")
qw_bits = [q.bit_length() for q in q_wraps]
print(f"    min={min(qw_bits)}, max={max(qw_bits)}, avg={sum(qw_bits)/len(qw_bits):.1f}")

# Is q_wrap related to lambda?
print(f"\n  q_wrap vs lambda (first 10):")
for i in range(10):
    ratio = q_wraps[i] / lambdas[i] if lambdas[i] > 0 else 0
    print(f"    k={i+1}: q={q_wraps[i].bit_length():3d}b, "
          f"lam={lambdas[i].bit_length():3d}b, "
          f"q/lam={ratio:.8f}, "
          f"lam/p={lambdas[i]/p:.8f}")

# q_wrap is essentially lambda * lambda / p ~ lambda * (lambda/p)
# If lambda is "uniform" in [0,p), then lambda/p is uniform in [0,1)
# So q_wrap = lambda * u where u ~ lambda/p ~ uniform in [0,1)
# Actually: q = floor(lam^2/p). Since lam ~ uniform in [0,p):
# q = floor(lam^2/p) ~ lam * lam/p which is approximately lam * (lam/p)
# For lam ~ p/2: q ~ p/4

print(f"\n  q_wrap / lambda:")
q_over_lam = [q_wraps[i] / lambdas[i] if lambdas[i] > 0 else 0 for i in range(NUM-1)]
print(f"    min = {min(q_over_lam):.10f}")
print(f"    max = {max(q_over_lam):.10f}")
print(f"    avg = {sum(q_over_lam)/len(q_over_lam):.10f}")
print(f"    (Expected: lambda/p which averages to ~0.5)")

# =================================================================
# PART 4: The CONTINUED FRACTION of (Gx - x_k) / p
# =================================================================
print(f"\n\n[4] FRACAO CONTINUADA: O RASTRO DO GCD")
print("-" * 50)
print(f"  The modular inverse via extended GCD produces quotients")
print(f"  that form the continued fraction of diff/p.")
print(f"  These quotients are the 'DNA' of each step.\n")

def continued_fraction_quotients(a, b, max_terms=30):
    """Compute continued fraction of a/b"""
    quotients = []
    while b > 0 and len(quotients) < max_terms:
        q, r = divmod(a, b)
        quotients.append(q)
        a, b = b, r
    return quotients

for k in range(min(15, len(diffs))):
    diff_k = diffs[k]
    cf = continued_fraction_quotients(diff_k, p, max_terms=20)
    cf_str = '[' + ', '.join(str(q) for q in cf[:12]) + ('...' if len(cf) > 12 else '') + ']'
    print(f"  k={k+1:3d}: CF(diff/p) = {cf_str}")
    print(f"         |CF| = {len(cf)} terms, max_q = {max(cf)}")

# =================================================================
# PART 5: DISPLACEMENT PATTERN (delta_x)
# =================================================================
print(f"\n\n[5] PADRAO DE DESLOCAMENTO (delta_x)")
print("-" * 50)
print(f"  delta_x_k = x_{{k+1}} - x_k mod p: the 'step size' on each turn\n")

print(f"  delta_x bit lengths:")
dx_bits = [d.bit_length() for d in delta_xs]
print(f"    min={min(dx_bits)}, max={max(dx_bits)}, avg={sum(dx_bits)/len(dx_bits):.1f}")

# Is delta_x related to lambda?
# We know: x' = lam^2 - x - Gx, so delta_x = x' - x = lam^2 - 2x - Gx (mod p)
# Since lam^2 mod p is the key...
print(f"\n  delta_x = lambda^2 - 2*x_k - Gx (mod p)")
print(f"  Verification (first 5):")

P_check = G
for k in range(5):
    P_next, info = ec_add_full(P_check, G, p)
    predicted_dx = (info['lam_sq_mod'] - 2*P_check[0] - Gx) % p
    actual_dx = info['delta_x']
    print(f"    k={k+1}: predicted={predicted_dx == actual_dx}")
    P_check = P_next

# The sequence of delta_x mod small primes
print(f"\n  delta_x mod small primes:")
for q in [2, 3, 5, 7, 11]:
    seq = [d % q for d in delta_xs[:60]]
    print(f"    mod {q:2d}: {seq}")

# =================================================================
# PART 6: THE KEY: RATIO lambda_{k+1}/lambda_k and its structure
# =================================================================
print(f"\n\n[6] RATIO CONSECUTIVO lambda_{{k+1}}/lambda_k")
print("-" * 50)
print(f"  If this ratio has structure, it reveals how the 'slope'")
print(f"  evolves at each giro.\n")

# Compute lambda_{k+1} in terms of lambda_k
# At step k: P_k = (x_k, y_k), lambda_k = (Gy - y_k)/(Gx - x_k)
# At step k+1: lambda_{k+1} = (Gy - y_{k+1})/(Gx - x_{k+1})
# where x_{k+1} = lambda_k^2 - x_k - Gx and y_{k+1} = lambda_k(x_k - x_{k+1}) - y_k

# So lambda_{k+1} = (Gy - [lambda_k(x_k - x_{k+1}) - y_k]) / (Gx - x_{k+1})
#                  = (Gy + y_k - lambda_k(x_k - x_{k+1})) / (Gx - x_{k+1})

# This is a RATIONAL FUNCTION of (x_k, y_k, lambda_k, x_{k+1})
# It connects consecutive lambdas!

ratios_mod = {}
for q in [2, 3, 5, 7, 11, 13]:
    r_seq = [(lambdas[i+1] * modinv(lambdas[i], p)) % p % q for i in range(len(lambdas)-1)]
    ratios_mod[q] = r_seq
    print(f"  lambda ratio mod {q:2d}: {r_seq[:40]}")

# Autocorrelation of lambda mod q
print(f"\n  Autocorrelation of lambda_k mod q:")
for q in [3, 5, 7]:
    seq = [l % q for l in lambdas]
    N = len(seq)
    mean = sum(seq) / N
    var = sum((s-mean)**2 for s in seq) / N
    if var > 0:
        ac1 = sum((seq[i]-mean)*(seq[i+1]-mean) for i in range(N-1)) / ((N-1)*var)
        print(f"    mod {q}: ac(1) = {ac1:.4f}")

# =================================================================
# PART 7: ACCUMULATED TRACE — sum of q_wraps
# =================================================================
print(f"\n\n[7] RASTRO ACUMULADO: soma dos quocientes")
print("-" * 50)
print(f"  Sum_k = sum(q_wrap[1..k]): the accumulated winding number\n")

cum_q = []
running = 0
for q in q_wraps:
    running += q
    cum_q.append(running)

# The accumulated winding: does it grow linearly? Sub-linearly?
print(f"  Growth of accumulated q_wrap:")
for k_check in [1, 5, 10, 20, 50, 100, 199]:
    if k_check < len(cum_q):
        avg_q = cum_q[k_check] / (k_check + 1)
        print(f"    k={k_check+1:4d}: sum={cum_q[k_check].bit_length():4d} bits, "
              f"avg q per step = {avg_q.bit_length()} bits")

# What fraction of p is the average q_wrap?
avg_ratio = sum(q/p for q in q_wraps) / len(q_wraps)
print(f"\n  Average q_wrap / p = {avg_ratio:.6f}")
print(f"  (Expected for uniform lambda: ~0.333 = E[U^2] where U~Uniform[0,1))")
print(f"  (Since q = floor(lam^2/p) and lam ~ Uniform[0,p):")
print(f"   E[q/p] = E[lam^2/p^2] = E[U^2] = 1/3)")

# =================================================================
# PART 8: THE WINDING PATTERN mod small numbers
# =================================================================
print(f"\n\n[8] PADRAO DE ENVOLVIMENTO: q_wrap mod pequenos")
print("-" * 50)

for q in [2, 3, 5, 7, 11]:
    seq = [w % q for w in q_wraps[:80]]
    counts = [seq.count(i) for i in range(q)]
    print(f"  q_wrap mod {q:2d}: {seq[:40]}")
    print(f"    distribution: {counts}")
    print()

print(f"\n{'='*70}")
print("CONCLUSOES DO EXP 10")
print(f"{'='*70}")
