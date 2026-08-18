"""
Exp 11: SERIE TELESCOPICA — O Rastro Acumulado

Descoberta do Exp 10B:
  lambda_{k+1} = c_k - lambda_k
  onde c_k = 2*Gy / (Gx - x_{k+1}) = lambda_k + lambda_{k+1}

  lambda_n = (-1)^n * lambda_0 + SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i

INSIGHT CHAVE:
  Se conhecemos Q = k*G, entao conhecemos lambda_k:
    lambda_k = (Gy - Qy) / (Gx - Qx)
  
  E lambda_0 eh conhecido (slope de G para 2G).
  
  Entao: SUM alternada dos c_i = lambda_k - (-1)^k * lambda_0
  
  Temos o VALOR da soma, mas nao os termos individuais.
  Se os c_i tiverem estrutura, podemos inverter a soma!
"""
from math import gcd, log2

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

print("=" * 70)
print("EXP 11: SERIE TELESCOPICA DOS TERMOS DE CORRECAO c_k")
print("=" * 70)

p = 2**256 - 2**32 - 977
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

NUM = 300

# =================================================================
# PART 1: Compute c_k sequence and verify telescopic identity
# =================================================================
print("\n[1] SEQUENCIA c_k E VERIFICACAO TELESCOPICA")
print("-" * 50)

P = G
lambdas = []
c_values = []
x_values = []

for k in range(NUM):
    x_k, y_k = P
    x_values.append(x_k)
    
    diff = (Gx - x_k) % p
    if diff == 0:
        P = ec_add(P, G, p)
        continue
    
    lam = ((Gy - y_k) * modinv(diff, p)) % p
    lambdas.append(lam)
    
    P_next = ec_add(P, G, p)
    
    # c_k = lambda_k + lambda_{k+1} = 2*Gy / (Gx - x_{k+1})
    x_next = P_next[0]
    diff_next = (Gx - x_next) % p
    if diff_next != 0:
        c_k = (2 * Gy * modinv(diff_next, p)) % p
        c_values.append(c_k)
        
        # Verify: c_k = lambda_k + lambda_{k+1}
        y_next = P_next[1]
        lam_next = ((Gy - y_next) * modinv(diff_next, p)) % p
        c_check = (lam + lam_next) % p
        if k < 10:
            print(f"  k={k+1}: c_k = lam_k + lam_{{k+1}}? {c_k == c_check}")
    
    P = P_next

# Verify telescopic sum
print(f"\n  Verificando soma telescopica:")
print(f"  lambda_n = (-1)^n * lambda_0 + SUM (-1)^{{n-1-i}} * c_i\n")

for n_test in [5, 10, 20, 50, 100, 200]:
    if n_test >= len(lambdas): continue
    
    # Compute alternating sum
    alt_sum = 0
    for i in range(n_test):
        sign = 1 if (n_test - 1 - i) % 2 == 0 else -1
        alt_sum = (alt_sum + sign * c_values[i]) % p
    
    # Predicted lambda_n
    sign_0 = 1 if n_test % 2 == 0 else -1
    pred = (sign_0 * lambdas[0] + alt_sum) % p
    
    actual = lambdas[n_test]
    ok = pred == actual
    print(f"  n={n_test:3d}: predicted == actual? {ok}")

# =================================================================
# PART 2: Structure in c_k
# =================================================================
print(f"\n\n[2] ESTRUTURA NOS TERMOS DE CORRECAO c_k")
print("-" * 50)

# c_k = 2*Gy / (Gx - x_{k+1})
# Since Gx - x_{k+1} varies, c_k depends inversely on the "distance"
# from the next orbit point to the generator

print(f"  c_k bit lengths:")
c_bits = [c.bit_length() for c in c_values]
print(f"    min={min(c_bits)}, max={max(c_bits)}, avg={sum(c_bits)/len(c_bits):.1f}")

print(f"\n  c_k mod small primes:")
for q in [2, 3, 5, 7]:
    seq = [c % q for c in c_values[:60]]
    counts = [seq.count(i) for i in range(q)]
    print(f"    mod {q}: {seq[:40]}")
    print(f"            distribution: {counts}")

# Consecutive differences of c_k
print(f"\n  c_{{k+1}} - c_k (consecutive differences):")
c_diffs = [(c_values[i+1] - c_values[i]) % p for i in range(len(c_values)-1)]
c_diff_bits = [d.bit_length() for d in c_diffs[:100]]
print(f"    bit lengths: min={min(c_diff_bits)}, max={max(c_diff_bits)}")

# Ratios c_{k+1} / c_k
print(f"\n  c_{{k+1}} / c_k:")
c_ratios = [(c_values[i+1] * modinv(c_values[i], p)) % p for i in range(20)]
for i in range(5):
    print(f"    k={i+1}: 0x{c_ratios[i]:064X}")

# =================================================================
# PART 3: The PARTIAL SUMS — do they converge?
# =================================================================
print(f"\n\n[3] SOMAS PARCIAIS ALTERNADAS")
print("-" * 50)
print(f"  S_n = SUM_{{i=0}}^{{n-1}} (-1)^i * c_i\n")

partial_sums = []
S = 0
for i in range(len(c_values)):
    sign = 1 if i % 2 == 0 else -1
    S = (S + sign * c_values[i]) % p
    partial_sums.append(S)

# Normalized position S_n / p
print(f"  S_n / p (normalized position on the field circle):")
for n in range(20):
    pos = partial_sums[n] / p
    bar = '#' * int(pos * 60)
    print(f"    n={n+1:3d}: {pos:.6f} |{bar}")

# Does S_n have any drift or pattern?
print(f"\n  S_n bit lengths:")
s_bits = [s.bit_length() for s in partial_sums]
print(f"    min={min(s_bits)}, max={max(s_bits)}, avg={sum(s_bits)/len(s_bits):.1f}")

# =================================================================
# PART 4: PRODUCT of c_k — multiplicative structure
# =================================================================
print(f"\n\n[4] PRODUTO DOS c_k — ESTRUTURA MULTIPLICATIVA")
print("-" * 50)

# c_k = 2*Gy / (Gx - x_{k+1})
# Product: PROD c_k = (2*Gy)^n / PROD(Gx - x_{k+1})
# The denominator is related to a RESULTANT!

print(f"  PROD_{{k=0}}^{{n-1}} c_k = (2*Gy)^n / PROD(Gx - x_{{k+1}})")
print(f"  The denominator PROD(Gx - x_j) is related to division polynomials!\n")

partial_prod = 1
partial_denom = 1
two_gy = (2 * Gy) % p

for n in [5, 10, 20, 50, 100]:
    if n >= len(c_values): continue
    
    prod = 1
    for i in range(n):
        prod = (prod * c_values[i]) % p
    
    # Verify: should equal (2*Gy)^n / PROD(Gx - x_{i+1})
    num_pred = pow(two_gy, n, p)
    denom_prod = 1
    for i in range(n):
        denom_prod = (denom_prod * ((Gx - x_values[i+1]) % p)) % p
    pred = (num_pred * modinv(denom_prod, p)) % p
    
    print(f"  n={n:3d}: PROD(c_k) == (2Gy)^n/PROD(Gx-x_j)? {prod == pred}")

# =================================================================
# PART 5: The TELESCOPIC CONSTRAINT from known endpoint
# =================================================================
print(f"\n\n[5] A RESTRICAO TELESCOPICA DO PONTO FINAL")
print("-" * 50)

# If Q = k*G is known, then lambda_k is known:
# lambda_k = (Gy - Qy) / (Gx - Qx)
# And: lambda_k = (-1)^k * lambda_0 + alternating sum of c_i

# lambda_0 is the slope from G to 2G
P2G = ec_add(G, G, p)
# Actually lambda_0 is the slope of the secant from P=G to G (doubling)
# Wait: lambda_k for the ADDITION P_k + G, where P_k = (k+1)*G
# At k=0: P_0 = G, so lambda_0 = slope of G+G = doubling formula
lam_0 = lambdas[0]
print(f"  lambda_0 (slope for G+G doubling) = 0x{lam_0:064X}")

# For a target Q = k*G:
# lambda_{k-1} = (Gy - Qy) / (Gx - Qx)  [slope of secant Q to G]
# ... but actually this is the slope for computing Q + G = (k+1)*G

# Let's say we know Q = target. Then:
# We need to figure out which k gives us Q.
# lambda_{k-1} is computable from Q.
# The constraint: lambda_{k-1} - (-1)^{k-1} * lambda_0 = SUM_alt(c_i, i=0..k-2)

# Let's verify with a known k
for k_target in [10, 50, 100, 200]:
    if k_target >= len(lambdas): continue
    
    lam_target = lambdas[k_target]
    
    # The alternating sum we KNOW
    target_sum = (lam_target - ((-1)**k_target * lam_0 % p)) % p
    
    # The alternating sum we'd COMPUTE step by step
    computed_sum = 0
    for i in range(k_target):
        sign = 1 if (k_target - 1 - i) % 2 == 0 else -1
        computed_sum = (computed_sum + sign * c_values[i]) % p
    
    print(f"  k={k_target:3d}: target_sum == computed_sum? {target_sum == computed_sum}")
    print(f"    target_sum  = 0x{target_sum:064X}")

# =================================================================
# PART 6: c_k in terms of PREVIOUS c's — a recurrence?
# =================================================================
print(f"\n\n[6] RECORRENCIA PARA c_k")
print("-" * 50)
print(f"  c_k = 2*Gy / (Gx - x_{{k+1}})")
print(f"  x_{{k+1}} = lambda_k^2 - x_k - Gx")
print(f"  lambda_k = c_{{k-1}} - lambda_{{k-1}}")
print(f"  And lambda_{{k-1}} = c_{{k-2}} - lambda_{{k-2}} = c_{{k-2}} - c_{{k-3}} + ...")
print(f"")
print(f"  So c_k depends on ALL previous c values through lambda_k!")
print(f"  This is a NONLINEAR recurrence: c involves 1/(Gx - f(c's))\n")

# But let's see if c_k can be expressed purely in terms of c_{k-1} and c_{k-2}
# lambda_k = c_{k-1} - lambda_{k-1} = c_{k-1} - c_{k-2} + lambda_{k-2}
# x_{k+1} = lambda_k^2 - x_k - Gx
# x_k = lambda_{k-1}^2 - x_{k-1} - Gx
# So x_{k+1} = lambda_k^2 - lambda_{k-1}^2 + x_{k-1}
# And c_k = 2*Gy / (Gx - x_{k+1})
#         = 2*Gy / (Gx - lambda_k^2 + lambda_{k-1}^2 - x_{k-1})
# x_{k-1} = Gx - 2*Gy/c_{k-2}  (from c_{k-2} = 2Gy/(Gx - x_{k-1}))
# So c_k = 2*Gy / (Gx - lam_k^2 + lam_{k-1}^2 - Gx + 2*Gy/c_{k-2})
#        = 2*Gy / (-lam_k^2 + lam_{k-1}^2 + 2*Gy/c_{k-2})

# And lam_k = c_{k-1} - lam_{k-1}
# lam_k^2 = c_{k-1}^2 - 2*c_{k-1}*lam_{k-1} + lam_{k-1}^2

# So: lam_k^2 - lam_{k-1}^2 = c_{k-1}^2 - 2*c_{k-1}*lam_{k-1}
#                             = c_{k-1}*(c_{k-1} - 2*lam_{k-1})
#                             = c_{k-1}*(c_{k-1} - 2*(c_{k-2} - lam_{k-2}))
#   ... this keeps expanding. The nonlinearity (squaring) prevents closure.

# BUT: let's check if there's a pattern in c_k ratios
print(f"  Checking: c_k * c_{{k-1}} (product of consecutive c's):")
for k in range(1, 15):
    prod_cc = (c_values[k] * c_values[k-1]) % p
    # This is (2Gy)^2 / ((Gx-x_{k+1})*(Gx-x_k))
    # Does this simplify?
    print(f"    k={k:3d}: c_k*c_{{k-1}} mod p = 0x{prod_cc:08X}... ({prod_cc.bit_length()} bits)")

# =================================================================
# PART 7: c_k as a FUNCTION OF k — the key question
# =================================================================
print(f"\n\n[7] c_k COMO FUNCAO DE k")
print("-" * 50)
print(f"  c_k = 2*Gy / (Gx - x((k+2)*G))")
print(f"  So c_k is determined by x((k+2)*G).")
print(f"  The question: does c_k have any PERIODICITY or PATTERN in k?\n")

# Check c_k mod small values
for q in [2, 3, 5, 7, 11, 13]:
    seq = [c % q for c in c_values[:100]]
    # Check period
    found_per = None
    for per in range(1, 51):
        is_per = True
        for i in range(per, min(per + 40, len(seq))):
            if seq[i] != seq[i - per]:
                is_per = False
                break
        if is_per:
            found_per = per
            break
    
    if found_per:
        print(f"  c_k mod {q:2d}: PERIOD = {found_per}!")
    else:
        print(f"  c_k mod {q:2d}: no period <= 50")

# =================================================================
# PART 8: SMALL CURVE — full analysis
# =================================================================
print(f"\n\n[8] CURVA PEQUENA: ANALISE COMPLETA DA SERIE")
print("-" * 50)

def find_gen(p_small):
    pts = []
    for x in range(p_small):
        rhs = (x*x*x + 7) % p_small
        for y in range(p_small):
            if (y*y) % p_small == rhs: pts.append((x,y))
    n = len(pts) + 1
    for pt in pts:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p_small); order += 1
            if order > n: break
        if order == n: return pt, n
    return None, 0

p_small = 97
G_s, n_s = find_gen(p_small)
if G_s:
    Gx_s, Gy_s = G_s
    print(f"  p={p_small}, G={G_s}, n={n_s}")
    
    # Full orbit
    P = G_s
    lams = []
    cs = []
    xs = [Gx_s]
    
    for k in range(n_s - 2):
        x_k, y_k = P
        diff = (Gx_s - x_k) % p_small
        if diff == 0: break
        
        lam = ((Gy_s - y_k) * pow(diff, p_small-2, p_small)) % p_small
        lams.append(lam)
        
        P_next = ec_add(P, G_s, p_small)
        if P_next is None: break
        
        xs.append(P_next[0])
        
        diff_next = (Gx_s - P_next[0]) % p_small
        if diff_next != 0:
            c = (2 * Gy_s * pow(diff_next, p_small-2, p_small)) % p_small
            cs.append(c)
        
        P = P_next
    
    print(f"  lambda sequence: {lams[:30]}")
    print(f"  c_k sequence:    {cs[:30]}")
    
    # The alternating sum
    print(f"\n  Alternating partial sums:")
    S = 0
    for i in range(min(len(cs), 30)):
        sign = 1 if i % 2 == 0 else -1
        S = (S + sign * cs[i]) % p_small
        # This should equal lambda_{i+1} - (-1)^{i+1} * lambda_0
        if i + 1 < len(lams):
            expected = (lams[i+1] - ((-1)**(i+1) * lams[0])) % p_small
            ok = S == expected
            print(f"    S_{i+1:2d} = {S:3d} (expected={expected:3d}) {'' if ok else 'MISMATCH!'}")
    
    # Is c_k periodic?
    print(f"\n  c_k sequence periodicity:")
    for per in range(1, len(cs)//2):
        is_per = True
        for i in range(per, min(per*3, len(cs))):
            if cs[i] != cs[i % per]:
                is_per = False
                break
        if is_per:
            print(f"    PERIOD = {per}!")
            print(f"    c_k = {cs[:per]}")
            break
    else:
        print(f"    No period found (full sequence length = {len(cs)})")
    
    # c_k distribution
    from collections import Counter
    c_counts = Counter(cs)
    print(f"\n  c_k value distribution ({len(c_counts)} distinct values):")
    for val, count in c_counts.most_common(10):
        print(f"    c={val:3d}: appears {count} times")
    
    # The c_k values are 2*Gy/(Gx - x_{k+1})
    # Since x_{k+1} takes ~(n-1)/2 distinct values and c is 1-to-1 with x,
    # c should take ~(n-1)/2 values
    print(f"    (n-1)/2 = {(n_s-1)//2}, distinct c = {len(c_counts)}")

print(f"\n\n{'='*70}")
print("CONCLUSOES DO EXP 11")
print(f"{'='*70}")
