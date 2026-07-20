"""
Exp 10B: Foco nas FRACOES CONTINUADAS — o rastro do GCD

Descoberta do Exp 10:
  q_wrap_k / lambda_k = lambda_k / p  (EXATO!)
  
  Isso significa: o rastro do mod eh lambda/p — a posicao
  normalizada no campo. E essa posicao eh codificada nos
  QUOCIENTES DA FRACAO CONTINUADA de (Gx - x_k) em relacao a p.

  A fracao continuada de a/p decompoe a RELACAO GEOMETRICA
  entre o denominador da secante e o primo p.
  Cada quociente eh um "giro" nessa decomposicao.
"""
from math import gcd, log2
from collections import Counter

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

def cf_quotients(a, b, max_terms=100):
    """Continued fraction of a/b"""
    qs = []
    while b > 0 and len(qs) < max_terms:
        q, r = divmod(a, b)
        qs.append(q)
        a, b = b, r
    return qs

print("=" * 70)
print("EXP 10B: FRACOES CONTINUADAS — O DNA DE CADA GIRO")
print("=" * 70)

p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

# Compute orbit + continued fractions at each step
NUM = 300
P = G
cf_data = []
all_quotients = []

for k in range(1, NUM + 1):
    x_k, y_k = P
    
    # The key value: diff = (Gx - x_k) mod p
    diff = (Gx - x_k) % p
    
    if diff == 0:
        P = ec_add(P, G, p)
        continue
    
    # Continued fraction of diff / p
    cf = cf_quotients(diff, p)
    cf_data.append((k, diff, cf))
    all_quotients.extend(cf[1:])  # skip first (always 0)
    
    P = ec_add(P, G, p)

# =================================================================
# PART 1: Statistics of CF quotients
# =================================================================
print(f"\n[1] ESTATISTICAS DOS QUOCIENTES CF")
print("-" * 50)

print(f"  Total CFs computed: {len(cf_data)}")
print(f"  Total quotients: {len(all_quotients)}")

# CF length distribution
cf_lengths = [len(cf) for _, _, cf in cf_data]
print(f"\n  CF lengths: min={min(cf_lengths)}, max={max(cf_lengths)}, "
      f"avg={sum(cf_lengths)/len(cf_lengths):.1f}")
print(f"  (For random 256-bit numbers, expected ~177 terms)")

# Quotient distribution — Gauss-Kuzmin law
# For random CF, P(q_i = k) = log2(1 - 1/(k+1)^2)
print(f"\n  Quotient distribution (Gauss-Kuzmin law):")
q_counts = Counter(all_quotients)
total_q = len(all_quotients)

print(f"  {'q':>5s} | {'count':>6s} | {'observed':>8s} | {'Gauss-Kuzmin':>12s} | {'ratio':>6s}")
print(f"  {'---':>5s} | {'---':>6s} | {'---':>8s} | {'---':>12s} | {'---':>6s}")
for q_val in range(1, 20):
    obs = q_counts.get(q_val, 0)
    obs_frac = obs / total_q
    # Gauss-Kuzmin: P(q=k) = -log2(1 - 1/(k+1)^2) = log2((k+1)^2 / ((k+1)^2 - 1))
    gk = log2((q_val+1)**2 / ((q_val+1)**2 - 1))
    ratio = obs_frac / gk if gk > 0 else 0
    print(f"  {q_val:5d} | {obs:6d} | {obs_frac:8.4f} | {gk:12.4f} | {ratio:6.3f}")

# =================================================================
# PART 2: Does the CF pattern correlate with k?
# =================================================================
print(f"\n\n[2] CORRELACAO CF vs POSICAO k NA ORBITA")
print("-" * 50)

# First quotient q_1 (= floor(diff/p), always 0 since diff < p)
# Second quotient q_1 (first non-trivial)
first_qs = [cf[1] if len(cf) > 1 else 0 for _, _, cf in cf_data]
print(f"  First non-trivial quotient q_1:")
print(f"    {first_qs[:50]}")

# Is q_1 correlated with k?
print(f"\n  q_1 vs k mod 2:")
for r in [0, 1]:
    vals = [first_qs[i] for i in range(len(first_qs)) if (i+1) % 2 == r]
    avg = sum(vals) / len(vals) if vals else 0
    print(f"    k mod 2 = {r}: avg q_1 = {avg:.2f}")

print(f"\n  q_1 vs k mod 3:")
for r in [0, 1, 2]:
    vals = [first_qs[i] for i in range(len(first_qs)) if (i+1) % 3 == r]
    avg = sum(vals) / len(vals) if vals else 0
    print(f"    k mod 3 = {r}: avg q_1 = {avg:.2f}")

# Sum of first 3 quotients
print(f"\n  Sum of first 3 CF quotients:")
cf_sums = [sum(cf[1:4]) if len(cf) >= 4 else sum(cf[1:]) for _, _, cf in cf_data]
print(f"    {cf_sums[:50]}")

# =================================================================
# PART 3: CF of LAMBDA itself
# =================================================================
print(f"\n\n[3] FRACAO CONTINUADA DO PROPRIO LAMBDA")
print("-" * 50)

P = G
lambda_cf_data = []
for k in range(1, 101):
    x_k, y_k = P
    diff = (Gx - x_k) % p
    if diff == 0:
        P = ec_add(P, G, p)
        continue
    
    num = (Gy - y_k) % p
    lam = (num * modinv(diff, p)) % p
    
    # CF of lambda / p (normalized position)
    cf_lam = cf_quotients(lam, p)
    lambda_cf_data.append((k, lam, cf_lam))
    
    P = ec_add(P, G, p)

print(f"  CF(lambda_k / p) for first 10 steps:")
for k, lam, cf in lambda_cf_data[:10]:
    cf_str = '[' + ', '.join(str(q) for q in cf[:15]) + ('...' if len(cf) > 15 else '') + ']'
    print(f"    k={k:3d}: {cf_str} ({len(cf)} terms)")

# =================================================================
# PART 4: THE ADDITIVE STRUCTURE OF LAMBDA
# =================================================================
print(f"\n\n[4] ESTRUTURA ADITIVA: lambda_{k+1} = f(lambda_k, x_k)")
print("-" * 50)
print(f"  At each step: lambda_k = (Gy - y_k) / (Gx - x_k)")
print(f"  Next step:     lambda_{{k+1}} = (Gy - y_{{k+1}}) / (Gx - x_{{k+1}})")
print(f"  where y_{{k+1}} = lambda_k * (x_k - x_{{k+1}}) - y_k")
print(f"  and   x_{{k+1}} = lambda_k^2 - x_k - Gx\n")

P = G
for k in range(1, 16):
    x_k, y_k = P
    P_next = ec_add(P, G, p)
    x_next, y_next = P_next
    
    # Compute lambda_k
    diff_k = (Gx - x_k) % p
    lam_k = ((Gy - y_k) * modinv(diff_k, p)) % p
    
    # Compute lambda_{k+1}
    diff_k1 = (Gx - x_next) % p
    lam_k1 = ((Gy - y_next) * modinv(diff_k1, p)) % p
    
    # THE KEY RELATION:
    # lambda_{k+1} = (Gy + y_k - lambda_k*(x_k - x_{k+1})) / (Gx - x_{k+1})
    # = (Gy + y_k - lambda_k*(x_k - lam_k^2 + x_k + Gx)) / (Gx - lam_k^2 + x_k + Gx)
    # = (Gy + y_k - lambda_k*(2*x_k + Gx - lam_k^2)) / (2*Gx + x_k - lam_k^2)
    
    # Simplify: let xn = lam_k^2 - x_k - Gx (= x_{k+1})
    # lambda_{k+1} = (Gy + y_k - lam_k*(x_k - xn)) / (Gx - xn)
    # But y_k = lam_k * (x_k - xn) - y_{k+1}... circular
    
    # Instead: express lambda_{k+1} in terms of lam_k alone
    # lambda_{k+1} = -(lam_k + (Gy + y_next)/(Gx - x_next))
    # Hmm, not directly useful
    
    # What's the RATIO?
    if lam_k > 0:
        ratio = (lam_k1 * modinv(lam_k, p)) % p
        # The SUM lam_k + lam_{k+1}?  
        lam_sum = (lam_k + lam_k1) % p
        # Check: is lam_sum related to something simple?
        # lam_k + lam_{k+1} = (Gy-y_k)/(Gx-x_k) + (Gy-y_{k+1})/(Gx-x_{k+1})
        
        print(f"  k={k:3d}: lam_k+lam_{{k+1}} = 0x{lam_sum:064X}")
    
    P = P_next

# =================================================================
# PART 5: THE RECURRENCE for lambda
# =================================================================
print(f"\n\n[5] RECORRENCIA PARA LAMBDA")
print("-" * 50)

# We know: x_{k+1} = lam_k^2 - x_k - Gx
# And: y_{k+1} = lam_k*(x_k - x_{k+1}) - y_k
# And: lam_{k+1} = (Gy - y_{k+1}) / (Gx - x_{k+1})
# Substituting y_{k+1}:
# lam_{k+1} = (Gy - lam_k*(x_k - x_{k+1}) + y_k) / (Gx - x_{k+1})
# And y_k = lam_{k-1}*(x_{k-1} - x_k) - y_{k-1} (from previous step)
# Or: y_k = Gy - lam_k * (Gx - x_k) (from definition of lam_k)
# Wait: lam_k = (Gy - y_k)/(Gx - x_k) => y_k = Gy - lam_k*(Gx - x_k)

# So: lam_{k+1} = (Gy - lam_k*(x_k - x_{k+1}) + Gy - lam_k*(Gx - x_k)) / (Gx - x_{k+1})
#               = (2*Gy - lam_k*(x_k - x_{k+1} + Gx - x_k)) / (Gx - x_{k+1})
#               = (2*Gy - lam_k*(Gx - x_{k+1})) / (Gx - x_{k+1})
#               = 2*Gy/(Gx - x_{k+1}) - lam_k

# WHOA!! lambda_{k+1} = 2*Gy/(Gx - x_{k+1}) - lambda_k !!!

print(f"  DISCOVERED: lambda_{{k+1}} = 2*Gy / (Gx - x_{{k+1}}) - lambda_k")
print(f"  Verifying...\n")

P = G
for k in range(1, 21):
    x_k, y_k = P
    P_next = ec_add(P, G, p)
    x_next, y_next = P_next
    
    diff_k = (Gx - x_k) % p
    lam_k = ((Gy - y_k) * modinv(diff_k, p)) % p
    
    diff_k1 = (Gx - x_next) % p
    lam_k1_actual = ((Gy - y_next) * modinv(diff_k1, p)) % p
    
    # Predicted
    lam_k1_pred = (2 * Gy * modinv(diff_k1, p) - lam_k) % p
    
    ok = lam_k1_actual == lam_k1_pred
    print(f"  k={k:3d}: {'OK' if ok else 'FAIL'}")
    
    P = P_next

print(f"""
  CONFIRMED: lambda_{{k+1}} = 2*Gy/(Gx - x_{{k+1}}) - lambda_k

  This is a RECURRENCE RELATION for lambda!
  Combined with x_{{k+1}} = lambda_k^2 - x_k - Gx:

  SYSTEM:
    x_{{k+1}} = lambda_k^2 - x_k - Gx          (mod p)
    lambda_{{k+1}} = 2*Gy/(Gx - x_{{k+1}}) - lambda_k  (mod p)

  This is a 2D DYNAMICAL SYSTEM in (x_k, lambda_k)!
  The 'giro' at each step is:
    1. Square lambda and subtract to get new x
    2. Reflect lambda around 2*Gy/(Gx - x_new)

  The TRACE of each giro is the sequence of lambda values.
  And lambda_k oscillates: each step NEGATES lambda and adds a correction.
""")

# =================================================================
# PART 6: The SIGN ALTERNATION in lambda
# =================================================================
print(f"\n\n[6] ALTERNANCIA DE SINAL EM LAMBDA")
print("-" * 50)
print(f"  lambda_{{k+1}} = -lambda_k + 2*Gy/(Gx - x_{{k+1}})")
print(f"  The -lambda_k means lambda ALTERNATES in some sense.")
print(f"  Let's look at lambda_k mod 2:\n")

P = G
lam_even_odd = []
for k in range(1, 101):
    x_k, y_k = P
    diff = (Gx - x_k) % p
    if diff == 0:
        P = ec_add(P, G, p)
        continue
    lam = ((Gy - y_k) * modinv(diff, p)) % p
    lam_even_odd.append(lam % 2)
    P = ec_add(P, G, p)

print(f"  lambda_k mod 2: {lam_even_odd[:60]}")

# Count transitions
transitions = sum(1 for i in range(len(lam_even_odd)-1) if lam_even_odd[i] != lam_even_odd[i+1])
print(f"  Transitions (changes): {transitions}/{len(lam_even_odd)-1} = {transitions/(len(lam_even_odd)-1):.3f}")
print(f"  (Expected for random: 0.500)")

# Two-step pattern
print(f"\n  Two-step pattern lambda_k mod 2:")
for start_parity in [0, 1]:
    vals = [lam_even_odd[i+1] for i in range(len(lam_even_odd)-1) if lam_even_odd[i] == start_parity]
    if vals:
        avg = sum(vals) / len(vals)
        print(f"    After {start_parity}: P(next=1) = {avg:.3f}")

print(f"\n{'='*70}")
print("CONCLUSAO DO EXP 10B")
print(f"{'='*70}")
print(f"""
DESCOBERTA PRINCIPAL:

  lambda_{{k+1}} = -lambda_k + 2*Gy/(Gx - x_{{k+1}})    (mod p)
  x_{{k+1}} = lambda_k^2 - x_k - Gx                    (mod p)

  O sistema dinamico (x, lambda) tem a propriedade de que
  lambda OSCILA: a cada giro, eh negado e corrigido.

  O RASTRO de cada giro eh o termo de correcao:
    c_k = 2*Gy / (Gx - x_{{k+1}})
  
  E: lambda_{{k+1}} = c_k - lambda_k
  Portanto: lambda_{{k+2}} = c_{{k+1}} - lambda_{{k+1}} = c_{{k+1}} - c_k + lambda_k
  E: lambda_{{k+3}} = c_{{k+2}} - c_{{k+1}} + c_k - lambda_k
  
  O lambda eh uma SOMA ALTERNADA dos termos de correcao!
  lambda_n = (-1)^n * lambda_0 + sum_{{i=0}}^{{n-1}} (-1)^{{n-1-i}} * c_i
  
  Isso eh uma SERIE TELESCOPICA sobre os c_k.
""")
