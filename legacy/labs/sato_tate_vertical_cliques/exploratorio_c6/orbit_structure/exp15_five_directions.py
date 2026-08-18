"""
Exp 15: AS 5 DIRECOES INEXPLORADAS

Voltando para aprofundar o que encontramos mas nao exploramos:

1. L_k * L_{k+1}, L_k * L_{k+2} — produtos cruzados de slopes
2. PROD(c_k) e polinomios de divisao
3. Vies q1 par/impar — com 2000+ pontos
4. Serie telescopica como MITM alternativo
5. Integral discreta de Abel: SUM c_k = SUM Delta(a)/Delta(L)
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

def cf_quotients(a, b, max_terms=40):
    qs = []
    while b > 0 and len(qs) < max_terms:
        q, r = divmod(a, b)
        qs.append(q)
        a, b = b, r
    return qs

print("=" * 70)
print("EXP 15: AS 5 DIRECOES INEXPLORADAS")
print("=" * 70)

p = 2**256 - 2**32 - 977
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

# Compute a large orbit: 500 steps
NUM = 500
P2G = ec_add(G, G, p)
P = P2G

lams = []  # lambda_k = (Gy - y_k) / (Gx - x_k) for P_k = (k+2)*G
xs = [P2G[0]]
ys = [P2G[1]]
cs = []
diffs = []  # Gx - x_k

for k in range(NUM):
    x_k, y_k = P
    diff = (Gx - x_k) % p
    diffs.append(diff)
    
    lam = ((Gy - y_k) * modinv(diff, p)) % p
    lams.append(lam)
    
    P_next = ec_add(P, G, p)
    xs.append(P_next[0])
    ys.append(P_next[1])
    
    diff_next = (Gx - P_next[0]) % p
    c = (2 * Gy * modinv(diff_next, p)) % p
    cs.append(c)
    
    P = P_next

print(f"  Computed {len(lams)} lambdas, {len(cs)} corrections, {len(xs)} x-coords")

# =================================================================
# DIRECTION 1: L_k * L_{k+1}, L_k * L_{k+2}, etc.
# =================================================================
print(f"\n\n{'='*70}")
print("DIRECAO 1: PRODUTOS CRUZADOS DE SLOPES")
print(f"{'='*70}")

# L_k * L_{k+1} — is this related to something known?
# We know: c_k = L_k + L_{k+1}
# And: x_{k+1} = L_k^2 - x_k - Gx
# Also: L_k^2 = x_{k+1} + x_k + Gx

# What about L_k * L_{k+1}?
# L_{k+1} = c_k - L_k
# So L_k * L_{k+1} = L_k * (c_k - L_k) = c_k * L_k - L_k^2
#                   = c_k * L_k - (x_{k+1} + x_k + Gx)

print(f"\n[1a] L_k * L_{{k+1}} = c_k * L_k - (x_{{k+1}} + x_k + Gx)")
print("-" * 50)

for k in range(10):
    prod = (lams[k] * lams[k+1]) % p
    predicted = (cs[k] * lams[k] - xs[k+1] - xs[k] - Gx) % p
    print(f"  k={k}: L_k*L_{{k+1}} == c_k*L_k - L_k^2? {prod == predicted}")

# But c_k * L_k has a simpler form?
# c_k = 2Gy / (Gx - x_{k+1})
# L_k = (Gy - y_k) / (Gx - x_k)
# c_k * L_k = 2Gy*(Gy - y_k) / ((Gx - x_{k+1})*(Gx - x_k))

# The DENOMINATOR is (Gx - x_{k+1})*(Gx - x_k) = product of consecutive diffs
# This connects to the DIVISION POLYNOMIAL!

print(f"\n[1b] L_k * L_{{k+1}} direto vs x-coords")
print("-" * 50)

# So: L_k * L_{k+1} = c_k*L_k - a_k
# where a_k = L_k^2 = x_{k+1} + x_k + Gx
# 
# Also: L_k * L_{k+1} = (c_k - L_k) * L_k = c_k*L_k - a_k
# Can we express L_k*L_{k+1} purely in terms of x-coordinates?
#
# L_k*L_{k+1} = (Gy-y_k)(Gy-y_{k+1}) / ((Gx-x_k)(Gx-x_{k+1}))
# 
# Numerator: (Gy-y_k)(Gy-y_{k+1}) = Gy^2 - Gy*(y_k+y_{k+1}) + y_k*y_{k+1}
# y_k^2 = x_k^3 + 7, y_{k+1}^2 = x_{k+1}^3 + 7
# 
# y_k * y_{k+1} = ? This is NOT a simple function of x_k, x_{k+1}
# But y_{k+1} = L_k * (x_k - x_{k+1}) - y_k
# So y_k * y_{k+1} = y_k * L_k * (x_k - x_{k+1}) - y_k^2
#                   = y_k * L_k * (x_k - x_{k+1}) - (x_k^3 + 7)

# Let's compute L_k * L_{k+1} + L_k * L_{k-1} (sum of products around k)
print(f"  L_k*L_{{k+1}} + L_k*L_{{k-1}} (sum of neighbor products):")
for k in range(1, 10):
    s = (lams[k]*lams[k+1] + lams[k]*lams[k-1]) % p
    # = L_k * (L_{k+1} + L_{k-1})
    # L_{k+1} = c_k - L_k
    # L_{k-1} = c_{k-1} - L_k  (wait, L_k = c_{k-1} - L_{k-1}, so L_{k-1} = c_{k-1} - L_k)
    # L_{k+1} + L_{k-1} = c_k + c_{k-1} - 2*L_k
    sum_neighbors = (cs[k] + cs[k-1] - 2*lams[k]) % p
    predicted_s = (lams[k] * sum_neighbors) % p
    print(f"  k={k}: sum = L_k*(c_k+c_{{k-1}}-2L_k)? {s == predicted_s}")

# NOW: L_k * L_{k+2}?
print(f"\n[1c] L_k * L_{{k+2}} — two steps apart")
print("-" * 50)

# L_{k+2} = c_{k+1} - L_{k+1} = c_{k+1} - c_k + L_k
# So L_k * L_{k+2} = L_k * (c_{k+1} - c_k + L_k) = L_k*c_{k+1} - L_k*c_k + L_k^2
#                   = L_k*(c_{k+1} - c_k) + a_k

for k in range(10):
    prod_2 = (lams[k] * lams[k+2]) % p
    predicted_2 = (lams[k] * (cs[k+1] - cs[k]) + lams[k]*lams[k]) % p
    print(f"  k={k}: L_k*L_{{k+2}} == L_k*(c_{{k+1}}-c_k) + a_k? {prod_2 == predicted_2}")

# DEEPER: What about the DETERMINANT L_k*L_{k+2} - L_{k+1}^2?
print(f"\n[1d] DETERMINANTE: L_k*L_{{k+2}} - L_{{k+1}}^2")
print("-" * 50)
print(f"  (This is like a discrete second derivative of log L)")

for k in range(15):
    det = (lams[k]*lams[k+2] - lams[k+1]*lams[k+1]) % p
    # L_k*L_{k+2} = L_k*(c_{k+1} - c_k + L_k) = L_k*c_{k+1} - L_k*c_k + a_k
    # L_{k+1}^2 = a_{k+1} = x_{k+2} + x_{k+1} + Gx
    # det = L_k*c_{k+1} - L_k*c_k + a_k - a_{k+1}
    #     = L_k*(c_{k+1} - c_k) - (a_{k+1} - a_k)
    #     = L_k*(c_{k+1} - c_k) - c_k*(L_{k+1} - L_k)  [from Abel]
    #     = L_k*c_{k+1} - L_k*c_k - c_k*L_{k+1} + c_k*L_k
    #     = L_k*c_{k+1} - c_k*(L_{k+1} + L_k - L_k)
    #     = L_k*c_{k+1} - c_k*L_{k+1}
    # Wait: L_k*c_{k+1} - L_k*c_k - c_k*L_{k+1} + c_k*L_k
    #     = L_k*(c_{k+1} - c_k) + c_k*(L_k - L_{k+1})
    #     = L_k*(c_{k+1} - c_k) - c_k*(L_{k+1} - L_k)
    # Since L_{k+1} - L_k = c_k - 2*L_k:
    #     = L_k*(c_{k+1} - c_k) - c_k*(c_k - 2*L_k)
    #     = L_k*c_{k+1} - L_k*c_k - c_k^2 + 2*c_k*L_k
    #     = L_k*c_{k+1} + c_k*L_k - c_k^2
    #     = L_k*(c_{k+1} + c_k) - c_k^2
    
    predicted_det = (lams[k] * (cs[k+1] + cs[k]) - cs[k]*cs[k]) % p
    match = det == predicted_det
    
    # Simpler: det = L_k*c_{k+1} - c_k*L_{k+1}  
    simple_det = (lams[k]*cs[k+1] - cs[k]*lams[k+1]) % p
    
    # Express purely in x-coords:
    # L_k = (Gy - y_k)/(Gx - x_k), c_{k+1} = 2Gy/(Gx - x_{k+2})
    # c_k = 2Gy/(Gx - x_{k+1}), L_{k+1} = (Gy - y_{k+1})/(Gx - x_{k+1})
    
    # det = L_k*c_{k+1} - c_k*L_{k+1}
    #     = (Gy-y_k)*2Gy / ((Gx-x_k)(Gx-x_{k+2})) - 2Gy*(Gy-y_{k+1}) / ((Gx-x_{k+1})^2)
    
    if k < 5:
        print(f"  k={k}: det = 0x{det:08X}... ({det.bit_length()}b)")
        print(f"         = L_k*c_{{k+1}} - c_k*L_{{k+1}}? {det == simple_det}")
        print(f"         = L_k*(c_{{k+1}}+c_k) - c_k^2? {det == predicted_det}")

# Can det be expressed purely in x-coordinates?
# det = L_k*c_{k+1} - c_k*L_{k+1}
# Let's compute numerically and see if it relates to x-coordinates
print(f"\n  Checking if det relates to x-differences:")
for k in range(10):
    det = (lams[k]*lams[k+2] - lams[k+1]*lams[k+1]) % p
    
    # Candidate: det * (Gx-x_k)*(Gx-x_{k+1})^2*(Gx-x_{k+2})
    # (clearing all denominators)
    D = (diffs[k] * diffs[k+1] * diffs[k+1] * diffs[k+2]) % p
    det_cleared = (det * D) % p
    
    # This should be a polynomial in x_k, x_{k+1}, x_{k+2}, Gx, Gy
    # Let's see its value mod small primes to detect patterns
    if k < 3:
        print(f"  k={k}: det*D mod 2 = {det_cleared % 2}, mod 3 = {det_cleared % 3}")

# =================================================================
# DIRECTION 2: PRODUCT of c_k and DIVISION POLYNOMIALS
# =================================================================
print(f"\n\n{'='*70}")
print("DIRECAO 2: PRODUTO DOS c_k E POLINOMIOS DE DIVISAO")
print(f"{'='*70}")

# c_k = 2Gy / (Gx - x_{k+1})
# PROD_{k=0}^{n-1} c_k = (2Gy)^n / PROD_{k=0}^{n-1} (Gx - x_{k+1})
# x_{k+1} = x((k+3)*G)  (since we start from 2G)
# So PROD(Gx - x_{k+1}) = PROD_{j=3}^{n+2} (Gx - x(j*G))

# The division polynomial psi_m(x) has roots at x(P) for P where m*P = O
# But PROD(Gx - x(j*G)) for j=1..m is related to the NUMERATOR of psi_m evaluated at G

# Actually: PROD_{j=1}^{n-1} (x - x(j*G)) is related to psi_n(x)/(leading coefficient)

# Let's compute the product and see what it looks like
print(f"\n[2a] PROD c_k para varios n")
print("-" * 50)

# The indexing issue from Exp 11 — let me be careful
# c_k = 2Gy / (Gx - x_{k+1}) where x_{k+1} = xs[k+1]
# xs[0] = x(2G), xs[1] = x(3G), ...
# So Gx - xs[k+1] = Gx - x((k+3)*G)

prod_c = 1
prod_denom = 1  # PROD(Gx - x_{k+1})
two_gy = (2 * Gy) % p

for n in range(1, min(200, len(cs))):
    prod_c = (prod_c * cs[n-1]) % p
    prod_denom = (prod_denom * ((Gx - xs[n]) % p)) % p
    
    # Verify: prod_c = (2Gy)^n / prod_denom
    predicted = (pow(two_gy, n, p) * modinv(prod_denom, p)) % p
    
    if n in [1, 2, 3, 5, 10, 20, 50, 100, 150, 199]:
        print(f"  n={n:3d}: PROD(c_k) == (2Gy)^n/PROD(Gx-x_j)? {prod_c == predicted}")

# Now: does PROD(Gx - x(j*G)) relate to division polynomials?
# The n-th division polynomial psi_n evaluated at a point P gives
# a value related to n*P being the identity.
# Actually, for P = (x,y) on E: y * psi_n(x,y) = 0 iff n*P = O
# The relevant object: PROD_{j=1}^{n-1} (x - x_j) where x_j = x(j*G)
# This is the NUMERATOR of the rational function [n](x) when [n]*P is computed
# from x(P) alone.

# Let me compute on a SMALL curve to verify
print(f"\n[2b] CURVA PEQUENA: Verificando conexao com psi_n")
print("-" * 50)

p_s = 97
# y^2 = x^3 + 7 mod 97
# Find generator
def count_pts(p_val):
    pts = []
    for x in range(p_val):
        rhs = (x*x*x + 7) % p_val
        for y in range(p_val):
            if (y*y) % p_val == rhs: pts.append((x,y))
    return pts

pts_97 = count_pts(97)
n_97 = len(pts_97) + 1  # +1 for O
print(f"  p=97, #E={n_97}")

# Find generator
G_s = None
for pt in pts_97:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p_s); order += 1
        if order > n_97: break
    if order == n_97:
        G_s = pt; break

Gx_s, Gy_s = G_s
print(f"  G = {G_s}")

# Compute PROD(Gx - x(j*G)) for j=2..n-1
P = ec_add(G_s, G_s, p_s)
prod_diff = 1
x_list = [Gx_s]  # j=1

for j in range(2, n_97):
    if P is None: break
    x_list.append(P[0])
    prod_diff = (prod_diff * ((Gx_s - P[0]) % p_s)) % p_s
    P = ec_add(P, G_s, p_s)

print(f"  PROD(Gx - x(j*G)) for j=2..{n_97-1} = {prod_diff}")
print(f"  This should relate to psi_n(G)...")

# The division polynomial psi_n for y^2 = x^3 + 7:
# psi_1 = 1, psi_2 = 2y, psi_3 = 3x^4 + 12x, psi_4 = 4y(x^6 + 20x^3 - 8x + 28)
# For the relation: x(n*G) involves psi_n and psi_{n±1}

# Let's just verify empirically: is prod_diff related to n_97?
# We expect: PROD_{j=1, j!=1}^{n-1} (Gx - x(j*G)) to be related to psi_n'(Gx) or similar
print(f"  prod_diff * Gy mod p = {(prod_diff * Gy_s) % p_s}")
print(f"  prod_diff * 2*Gy mod p = {(prod_diff * 2 * Gy_s) % p_s}")
print(f"  n mod p = {n_97 % p_s}")
# For anomalous (n=p): prod_diff should be related to the formal group structure

# =================================================================
# DIRECTION 3: THE q1 BIAS — with more data
# =================================================================
print(f"\n\n{'='*70}")
print("DIRECAO 3: VIES q1 PAR/IMPAR — 500 PONTOS")
print(f"{'='*70}")

# The continued fraction of diff_k = (Gx - x_k) over p
# First non-trivial quotient q1
q1_even = []
q1_odd = []

for k in range(len(diffs)):
    diff_k = diffs[k]
    cf = cf_quotients(diff_k, p, max_terms=5)
    if len(cf) > 1:
        q1 = cf[1]  # first non-trivial
        if (k+2) % 2 == 0:  # k+2 because orbit starts at 2G
            q1_even.append(q1)
        else:
            q1_odd.append(q1)

avg_even = sum(q1_even) / len(q1_even) if q1_even else 0
avg_odd = sum(q1_odd) / len(q1_odd) if q1_odd else 0
med_even = sorted(q1_even)[len(q1_even)//2] if q1_even else 0
med_odd = sorted(q1_odd)[len(q1_odd)//2] if q1_odd else 0

print(f"\n[3a] q1 por paridade (k = indice do ponto na orbita)")
print(f"  k par:  n={len(q1_even)}, mean={avg_even:.2f}, median={med_even}")
print(f"  k impar: n={len(q1_odd)}, mean={avg_odd:.2f}, median={med_odd}")

# Distribution
print(f"\n[3b] Distribuicao de q1:")
for label, data in [("par", q1_even), ("impar", q1_odd)]:
    c = Counter(data)
    total = len(data)
    print(f"  k {label}:")
    for v in range(1, 11):
        pct = c.get(v, 0) / total * 100 if total > 0 else 0
        bar = '#' * int(pct * 2)
        print(f"    q1={v:2d}: {c.get(v,0):4d} ({pct:5.1f}%) {bar}")

# Check by mod 3 too
print(f"\n[3c] q1 por k mod 3:")
for r in range(3):
    vals = [cf_quotients(diffs[k], p, 5)[1] for k in range(len(diffs)) 
            if len(cf_quotients(diffs[k], p, 5)) > 1 and (k+2) % 3 == r]
    if vals:
        print(f"  k mod 3 = {r}: n={len(vals)}, mean={sum(vals)/len(vals):.2f}")

# Check: is the bias related to the SIZE of diff?
print(f"\n[3d] Vies e tamanho de diff:")
print(f"  diff_k bit lengths by parity:")
even_bits = [diffs[k].bit_length() for k in range(0, len(diffs), 2)]
odd_bits = [diffs[k].bit_length() for k in range(1, len(diffs), 2)]
print(f"  k par:  avg bits = {sum(even_bits)/len(even_bits):.1f}")
print(f"  k impar: avg bits = {sum(odd_bits)/len(odd_bits):.1f}")

# diff/p ratio by parity
even_ratio = [diffs[k] / p for k in range(0, len(diffs), 2)]
odd_ratio = [diffs[k] / p for k in range(1, len(diffs), 2)]
print(f"  k par:  avg diff/p = {sum(even_ratio)/len(even_ratio):.6f}")
print(f"  k impar: avg diff/p = {sum(odd_ratio)/len(odd_ratio):.6f}")
print(f"  (Expected for uniform: 0.500)")

# =================================================================
# DIRECTION 4: TELESCOPIC MEET-IN-THE-MIDDLE
# =================================================================
print(f"\n\n{'='*70}")
print("DIRECAO 4: SERIE TELESCOPICA COMO MITM")
print(f"{'='*70}")

# lambda_n = (-1)^n * lambda_0 + SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i
# 
# If we know the TARGET Q = k*G, then:
# lambda_{k-2} = (Gy - Qy) / (Gx - Qx) [slope from Q to G]
# (Here k-2 because our orbit starts at 2G)
#
# We can SPLIT the sum:
# SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i = 
#   SUM_{i=0}^{m-1} (-1)^{n-1-i} * c_i + SUM_{i=m}^{n-1} (-1)^{n-1-i} * c_i
#
# The FIRST sum needs c_0..c_{m-1} (computed from G forward)
# The SECOND sum needs c_m..c_{n-1} (computed from Q backward)
#
# But c_i = 2Gy/(Gx - x_{i+1}), so computing c_i requires x_{i+1}
# Computing x_{i+1} from the start requires the full orbit...
# UNLESS we can compute backwards from Q!

# Key question: Can we compute c_{n-1}, c_{n-2}, ... BACKWARDS from Q?
# c_{n-1} = 2Gy / (Gx - x_n) where x_n is known (it's near Q)
# c_{n-2} = 2Gy / (Gx - x_{n-1}) — but x_{n-1} requires going back!

# BACKWARD: From Q = (k+2)*G, we can compute (k+1)*G = Q - G
# Then (k)*G = (k+1)*G - G, etc.
# So: c_{n-1} = 2Gy/(Gx - x_Q) is KNOWN from Q
# c_{n-2} = 2Gy/(Gx - x(Q-G)), and Q-G is computable!

# This means: we CAN compute c from BOTH ENDS!

print(f"\n[4a] Computing c_k from BOTH ENDS")
print("-" * 50)

# Forward: c_0, c_1, c_2, ... (from 2G)
# Backward: c_{n-1}, c_{n-2}, ... (from target Q)

# Let's pick a target: k=200, so Q = 202*G (since orbit starts at 2G)
k_target = 200

# Forward half: c_0 .. c_{99}
# Backward half: c_{100} .. c_{199}

# The forward c's we already have: cs[0..199]

# Compute BACKWARD from Q = orbit point at k=200
# Q = xs[200], ys[200] (we have these from our orbit computation)
Qx = xs[k_target]
Qy = ys[k_target]
Q_point = (Qx, Qy)

# Going backward: P_{k-1} = P_k - G
# To subtract G: -G = (Gx, -Gy mod p)
neg_G = (Gx, (-Gy) % p)

P_back = Q_point
cs_backward = []
for j in range(k_target - 1, -1, -1):
    # c_j = 2Gy / (Gx - x_{j+1})
    # x_{j+1} = P_back[0] (current point)
    diff_b = (Gx - P_back[0]) % p
    c_back = (2 * Gy * modinv(diff_b, p)) % p
    cs_backward.append(c_back)
    
    # Go one step back: P_{j} = P_{j+1} - G
    P_back = ec_add(P_back, neg_G, p)

cs_backward.reverse()  # now cs_backward[j] should = cs[j]

print(f"  Verifying backward c's match forward c's:")
match_count = 0
for j in range(k_target):
    if cs_backward[j] == cs[j]:
        match_count += 1
print(f"  Matches: {match_count}/{k_target}")

# NOW: The telescopic MITM
print(f"\n[4b] MITM usando a serie telescopica")
print("-" * 50)

# lambda_n = (-1)^n * L_0 + SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i
# Split at m = n/2:
# Forward sum: S_fwd(m) = SUM_{i=0}^{m-1} (-1)^{n-1-i} * c_i (computed from G)
# Backward sum: S_bwd(m) = SUM_{i=m}^{n-1} (-1)^{n-1-i} * c_i (computed from Q)
# 
# lambda_n = (-1)^n * L_0 + S_fwd(m) + S_bwd(m)
# We know lambda_n and L_0, so: S_fwd(m) + S_bwd(m) = lambda_n - (-1)^n*L_0 = KNOWN
#
# HOWEVER: this is exactly what we're computing step by step anyway.
# The question: can we compute S_fwd for MANY m values efficiently?
# Yes! S_fwd(m) = S_fwd(m-1) + (-1)^{n-1-m+1} * c_{m-1}
# And S_bwd(m) = S_bwd(m+1) + (-1)^{n-1-m} * c_m
#
# But we need to SEARCH for the right m. In standard MITM (Kangaroo/BSGS),
# we build a table of S_fwd(m) for m=1..sqrt(n) and then check
# if any S_bwd(m') matches. But here S_fwd and S_bwd are SUMS, not points.
#
# The problem: S_fwd(m) is a field element in F_p, not a group element.
# And computing S_fwd(m) requires c_0..c_{m-1}, which requires the orbit.
#
# BUT: c_i only depends on x_{i+1}. And x_{i+1} = x((i+3)*G).
# So S_fwd(m) = SUM_{i=0}^{m-1} (-1)^{n-1-i} * 2Gy/(Gx - x((i+3)*G))
#
# This is a SUM OF RATIONAL FUNCTIONS OF ORBIT POINTS.
# Each term 2Gy/(Gx-x(j*G)) is a function of j*G.
# Can we evaluate this sum without computing each j*G?

# The sum is: S = SUM (-1)^i * 2Gy / (Gx - x(j*G))
# = 2Gy * SUM (-1)^i / (Gx - x(j*G))
# This is a PARTIAL FRACTION DECOMPOSITION type sum!

print(f"""
  A serie telescopica como MITM:
  
  S_fwd(m) = SUM_{{i=0}}^{{m-1}} (-1)^{{n-1-i}} * c_i    (forward from G)
  S_bwd(m) = SUM_{{i=m}}^{{n-1}} (-1)^{{n-1-i}} * c_i    (backward from Q)
  
  S_fwd + S_bwd = lambda_n - (-1)^n * L_0 = KNOWN
  
  Problema: computar S_fwd(m) requer c_0..c_{{m-1}} = orbita completa.
  NAO eh um MITM genuino — eh equivalente ao Kangaroo.
  
  MAS: cada c_i = 2Gy/(Gx - x(j*G)) eh uma funcao racional de j*G.
  A SOMA eh: 2Gy * SUM (-1)^i / (Gx - x(j*G))
  
  Isso eh uma DECOMPOSICAO EM FRACOES PARCIAIS.
  Se essa soma tiver forma fechada em termos de j, temos um atalho!
""")

# Let's CHECK: does the partial fraction sum have structure?
print(f"[4c] Soma parcial de 1/(Gx - x(j*G)) — tem padrao?")
print("-" * 50)

partial_sum = 0
partial_sums = []
for k in range(200):
    term = modinv(diffs[k], p)  # 1/(Gx - x_k)
    partial_sum = (partial_sum + term) % p
    partial_sums.append(partial_sum)

# What about the alternating sum?
alt_sum = 0
alt_sums = []
for k in range(200):
    sign = 1 if k % 2 == 0 else -1
    term = (sign * modinv(diffs[k], p)) % p
    alt_sum = (alt_sum + term) % p
    alt_sums.append(alt_sum)

print(f"  SUM 1/(Gx-x_k) grows:")
for n in [5, 10, 20, 50, 100, 200]:
    if n <= len(partial_sums):
        print(f"    n={n:3d}: 0x{partial_sums[n-1]:08X}... ({partial_sums[n-1].bit_length()}b)")

print(f"\n  ALT SUM (-1)^k/(Gx-x_k):")
for n in [5, 10, 20, 50, 100, 200]:
    if n <= len(alt_sums):
        print(f"    n={n:3d}: 0x{alt_sums[n-1]:08X}... ({alt_sums[n-1].bit_length()}b)")

# =================================================================
# DIRECTION 5: ABEL INTEGRAL — SUM c_k, SUM c_k^2, etc.
# =================================================================
print(f"\n\n{'='*70}")
print("DIRECAO 5: INTEGRAL DISCRETA DE ABEL")
print(f"{'='*70}")

# From Abel: Delta(a_k) = c_k * Delta(L_k)
# Summing: SUM_{k=0}^{n-1} Delta(a_k) = SUM c_k * Delta(L_k)
# LHS = a_n - a_0 = L_n^2 - L_0^2  (KNOWN if we know target!)
# RHS = SUM c_k * (L_{k+1} - L_k) = SUM c_k * (c_k - 2*L_k)
#     = SUM c_k^2 - 2 * SUM c_k * L_k

print(f"\n[5a] SUM Delta(a_k) = a_n - a_0 (telescoping)")
print("-" * 50)

for n_test in [10, 50, 100, 200]:
    a_0 = (lams[0] * lams[0]) % p
    a_n = (lams[n_test] * lams[n_test]) % p
    lhs = (a_n - a_0) % p
    
    # RHS = SUM c_k^2 - 2*SUM c_k*L_k
    sum_c2 = 0
    sum_cL = 0
    for k in range(n_test):
        sum_c2 = (sum_c2 + cs[k]*cs[k]) % p
        sum_cL = (sum_cL + cs[k]*lams[k]) % p
    rhs = (sum_c2 - 2*sum_cL) % p
    
    print(f"  n={n_test:3d}: a_n - a_0 == SUM c^2 - 2*SUM c*L? {lhs == rhs}")

# Also: SUM c_k = SUM (L_k + L_{k+1}) = L_0 + 2*SUM_{k=1}^{n-1} L_k + L_n
# (telescoping of sum of consecutive sums)
print(f"\n[5b] SUM c_k = L_0 + 2*SUM L_k + L_n (inner sum)")
print("-" * 50)

for n_test in [10, 50, 100, 200]:
    sum_c = sum(cs[:n_test]) % p
    inner_sum = sum(lams[1:n_test]) % p
    predicted = (lams[0] + 2*inner_sum + lams[n_test]) % p
    print(f"  n={n_test:3d}: SUM c_k == L_0 + 2*SUM(L) + L_n? {sum_c == predicted}")

# KEY INSIGHT: SUM c_k and SUM L_k are related!
# If we know L_0 and L_n (from G and Q), and SUM c_k...
# SUM c_k = L_0 + 2*SUM_{k=1}^{n-1} L_k + L_n
# => SUM L_k = (SUM c_k - L_0 - L_n) / 2
# 
# Also: a_n - a_0 = SUM c_k^2 - 2*SUM c_k*L_k
# And: SUM c_k*L_k = SUM (L_k+L_{k+1})*L_k = SUM L_k^2 + SUM L_k*L_{k+1}

print(f"\n[5c] SUM c_k*L_k = SUM L_k^2 + SUM L_k*L_{{k+1}}")
print("-" * 50)

for n_test in [10, 50, 100]:
    sum_cL = sum(cs[k]*lams[k] for k in range(n_test)) % p
    sum_L2 = sum(lams[k]*lams[k] for k in range(n_test)) % p
    sum_LL = sum(lams[k]*lams[k+1] for k in range(n_test)) % p
    predicted = (sum_L2 + sum_LL) % p
    print(f"  n={n_test:3d}: SUM c*L == SUM L^2 + SUM L*L_next? {sum_cL == predicted}")

# Now: SUM L_k^2 = SUM (x_{k+1} + x_k + Gx) = SUM x_{k+1} + SUM x_k + n*Gx
print(f"\n[5d] SUM L_k^2 em termos de x-coords")
print("-" * 50)

for n_test in [10, 50, 100]:
    sum_L2 = sum(lams[k]*lams[k] for k in range(n_test)) % p
    sum_x_shifted = sum(xs[k+1] for k in range(n_test)) % p
    sum_x = sum(xs[k] for k in range(n_test)) % p
    predicted = (sum_x_shifted + sum_x + n_test * Gx) % p
    print(f"  n={n_test:3d}: SUM L^2 == SUM x_{{k+1}} + SUM x_k + n*Gx? {sum_L2 == predicted}")

# CRITICAL: SUM x_k over the orbit — does this have a closed form?
print(f"\n[5e] SUM x(j*G) para j=2..n — tem forma fechada?")
print("-" * 50)

# For the FULL GROUP: SUM_{j=1}^{n-1} x(j*G) over all non-identity points
# By Vieta's formulas applied to the division polynomial, this sum
# IS the coefficient of x^{n-2} in psi_n divided by leading coeff!

# On our small curve:
P = G_s
sum_x_full = 0
for j in range(1, n_97):
    sum_x_full = (sum_x_full + P[0]) % p_s
    P = ec_add(P, G_s, p_s)

print(f"  Small curve (p=97, n={n_97}):")
print(f"  SUM x(j*G) for j=1..{n_97-1} = {sum_x_full}")

# For secp256k1, partial sums
sum_x_partial = 0
for k in range(200):
    sum_x_partial = (sum_x_partial + xs[k]) % p

print(f"\n  secp256k1: SUM x(j*G) for j=2..201:")
print(f"    = 0x{sum_x_partial:064X}")

# The ratio SUM_x / n
if sum_x_full != 0:
    print(f"\n  Small curve: SUM_x / (n-1) mod p = {(sum_x_full * pow(n_97-1, p_s-2, p_s)) % p_s}")
    print(f"  Gx = {Gx_s}")

# FINAL: The fundamental quantities
print(f"\n[5f] QUANTIDADES FUNDAMENTAIS (n=200)")
print("-" * 50)

n_f = 200
sum_c = sum(cs[:n_f]) % p
sum_c2 = sum(cs[k]**2 for k in range(n_f)) % p
sum_L = sum(lams[:n_f]) % p  
sum_L2 = sum(lams[k]**2 for k in range(n_f)) % p
sum_cL = sum(cs[k]*lams[k] for k in range(n_f)) % p
sum_x = sum(xs[:n_f]) % p

print(f"  SUM c_k    = 0x{sum_c:08X}... ({sum_c.bit_length()}b)")
print(f"  SUM c_k^2  = 0x{sum_c2:08X}... ({sum_c2.bit_length()}b)")
print(f"  SUM L_k    = 0x{sum_L:08X}... ({sum_L.bit_length()}b)")
print(f"  SUM L_k^2  = 0x{sum_L2:08X}... ({sum_L2.bit_length()}b)")
print(f"  SUM c*L    = 0x{sum_cL:08X}... ({sum_cL.bit_length()}b)")
print(f"  SUM x_k    = 0x{sum_x:08X}... ({sum_x.bit_length()}b)")

# Relations between these:
print(f"\n  RELACOES:")
print(f"  SUM c = L_0 + 2*SUM_inner(L) + L_n? ", end="")
inner = sum(lams[1:n_f]) % p
print(f"{sum_c == (lams[0] + 2*inner + lams[n_f]) % p}")

print(f"  a_n - a_0 = SUM c^2 - 2*SUM cL? ", end="")
da = (lams[n_f]**2 - lams[0]**2) % p
print(f"{da == (sum_c2 - 2*sum_cL) % p}")

# How many INDEPENDENT quantities?
# We have: SUM c = f(L_0, L_n, SUM L)  — gives SUM L from knowns + SUM c
# We have: a_n - a_0 = SUM c^2 - 2*SUM cL — one equation in SUM c^2, SUM cL
# We have: SUM L^2 = SUM x + SUM x_shifted + n*Gx — gives SUM L^2 from SUM x
# We have: SUM cL = SUM L^2 + SUM L*L_next — gives SUM L*L_next
#
# So the UNKNOWNS are: SUM c, SUM c^2, SUM L, SUM x
# The CONSTRAINTS from knowing L_0, L_n, a_0, a_n:
# 1. SUM c = L_0 + 2*SUM_inner(L) + L_n (connects SUM c to SUM L)
# 2. a_n - a_0 = SUM c^2 - 2*SUM cL
# 
# This gives 2 equations but 4 unknowns. UNDERDETERMINED.

print(f"""
  SISTEMA DE EQUACOES (KNOWNS: L_0, L_n, a_0, a_n):
  
  [1] SUM c = L_0 + 2*SUM L[1..n-1] + L_n
  [2] a_n - a_0 = SUM c^2 - 2*SUM c*L
  [3] SUM L^2 = 2*SUM x[0..n-1] + x_0 + x_n + n*Gx  (needs SUM x)
  [4] SUM c*L = SUM L^2 + SUM L*L_next
  
  4 equacoes, mas SUM c, SUM L, SUM x, SUM c^2 sao INDEPENDENTES.
  Sistema SUBDETERMINADO — nao resolve sozinho.
  
  MAS: se encontrarmos UMA relacao adicional (ex: SUM x em forma fechada),
  o sistema pode fechar!
""")

print(f"\n{'='*70}")
print("RESUMO DAS 5 DIRECOES")
print(f"{'='*70}")
