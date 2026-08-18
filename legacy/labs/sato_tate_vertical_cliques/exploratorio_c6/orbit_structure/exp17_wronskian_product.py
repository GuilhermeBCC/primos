"""
Exp 17: WRONSKIAN E PRODUTO — AS DUAS DIRECOES MAIS PROFUNDAS

DIRECAO A: O WRONSKIAN (curvatura discreta)
  det_k = L_k * L_{k+2} - L_{k+1}^2 = L_k * c_{k+1} - c_k * L_{k+1}
  
  Este eh o DETERMINANTE da matrix [L_k, L_{k+1}; L_{k+1}, L_{k+2}]
  = "curvatura" da sequencia lambda. Se telescopar, temos um invariante.

DIRECAO B: PRODUTO DOS c_k
  PROD c_k = (2Gy)^n / PROD(Gx - x_j)
  
  O denominador eh um "norm" do polinomio de divisao.
  Polinomios de divisao sao computaveis em O(log n)!
  Se PROD(Gx - x_j) = f(psi_n), entao temos um atalho.
"""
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

def scalar_mult(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p)
        k >>= 1
    return R

def count_pts(p_val, a_val=0, b_val=7):
    count = 1
    for x in range(p_val):
        rhs = (x**3 + a_val*x + b_val) % p_val
        if rhs == 0: count += 1
        elif pow(rhs, (p_val-1)//2, p_val) == 1: count += 2
    return count

print("=" * 70)
print("EXP 17: WRONSKIAN E PRODUTO")
print("=" * 70)

p = 2**256 - 2**32 - 977
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

NUM = 500
P = ec_add(G, G, p)  # start from 2G
lams = []; cs = []; xs = [P[0]]; ys = [P[1]]; diffs = []

for k in range(NUM):
    x_k, y_k = P
    diff = (Gx - x_k) % p
    diffs.append(diff)
    lam = ((Gy - y_k) * modinv(diff, p)) % p
    lams.append(lam)
    
    P_next = ec_add(P, G, p)
    xs.append(P_next[0]); ys.append(P_next[1])
    
    diff_next = (Gx - P_next[0]) % p
    c = (2 * Gy * modinv(diff_next, p)) % p
    cs.append(c)
    P = P_next

# =================================================================
# PART A: WRONSKIAN
# =================================================================
print(f"\n{'='*70}")
print("PARTE A: O WRONSKIAN det_k = L_k*L_{{k+2}} - L_{{k+1}}^2")
print(f"{'='*70}")

# det_k = L_k*L_{k+2} - L_{k+1}^2
# Also = L_k*c_{k+1} - c_k*L_{k+1}
wrons = []
for k in range(len(lams) - 2):
    w = (lams[k] * lams[k+2] - lams[k+1] * lams[k+1]) % p
    wrons.append(w)

# Verify alternative form
print(f"\n[A1] Verificacao: det_k = L_k*c_{{k+1}} - c_k*L_{{k+1}}")
for k in range(10):
    alt = (lams[k] * cs[k+1] - cs[k] * lams[k+1]) % p
    print(f"  k={k}: match={wrons[k] == alt}")

# Pattern in Wronskian?
print(f"\n[A2] PADRAO NO WRONSKIAN")
print("-" * 50)

# Check: is det_{k+1} / det_k a simple function?
print(f"  Ratio det_{{k+1}} / det_k:")
for k in range(15):
    if wrons[k] != 0:
        ratio = (wrons[k+1] * modinv(wrons[k], p)) % p
        print(f"    k={k}: ratio = 0x{ratio:08X}... ({ratio.bit_length()}b)")

# Check: does det_k have a TELESCOPIC product?
# PROD det_k = PROD (L_k*L_{k+2} - L_{k+1}^2)
# For Hankel determinants, there are known identities
print(f"\n  PROD det_k (cumulative):")
prod_w = 1
for k in range(20):
    prod_w = (prod_w * wrons[k]) % p
    if k in [0, 1, 2, 5, 10, 15, 19]:
        print(f"    k=0..{k}: 0x{prod_w:08X}... ({prod_w.bit_length()}b)")

# Check: det_k expressed in terms of x-coordinates
# det_k = L_k*c_{k+1} - c_k*L_{k+1}
# = [(Gy-y_k)/(Gx-x_k)] * [2Gy/(Gx-x_{k+2})] - [2Gy/(Gx-x_{k+1})] * [(Gy-y_{k+1})/(Gx-x_{k+1})]
# = 2Gy * [(Gy-y_k)/((Gx-x_k)(Gx-x_{k+2})) - (Gy-y_{k+1})/(Gx-x_{k+1})^2]
# 
# Let D_k = (Gx - x_k). Then:
# det_k * D_k * D_{k+1}^2 * D_{k+2} / (2Gy)
# = (Gy-y_k)*D_{k+1}^2 - (Gy-y_{k+1})*D_k*D_{k+2}
#
# This is a "cross-ratio" type expression!

print(f"\n[A3] WRONSKIAN COMO RAZAO CRUZADA")
print("-" * 50)

for k in range(10):
    Dk = diffs[k]
    Dk1 = diffs[k+1]
    Dk2 = diffs[k+2]
    
    # det_k * Dk * Dk1^2 * Dk2 / (2Gy)
    lhs = (wrons[k] * Dk % p * Dk1 % p * Dk1 % p * Dk2 % p * modinv(2*Gy, p)) % p
    
    # (Gy - y_k) * Dk1^2 - (Gy - y_{k+1}) * Dk * Dk2
    rhs_term1 = ((Gy - ys[k]) * Dk1 % p * Dk1) % p
    rhs_term2 = ((Gy - ys[k+1]) * Dk % p * Dk2) % p
    rhs = (rhs_term1 - rhs_term2) % p
    
    print(f"  k={k}: cross-ratio form? {lhs == rhs}")

# KEY: Can we express det_k purely in x-coordinates (no y)?
# y_k^2 = x_k^3 + 7, so y_k = sqrt(x_k^3+7)
# (Gy - y_k) = Gy - sqrt(x_k^3 + 7)
# This STILL involves y_k, but (Gy-y_k)(Gy+y_k) = Gy^2 - (x_k^3+7)
# = Gx^3 + 7 - x_k^3 - 7 = Gx^3 - x_k^3 = (Gx-x_k)(Gx^2 + Gx*x_k + x_k^2)
# So: Gy - y_k = (Gx-x_k)(Gx^2+Gx*x_k+x_k^2) / (Gy + y_k) = D_k * S_k / (Gy+y_k)
# where S_k = Gx^2 + Gx*x_k + x_k^2

# This means: L_k = (Gy-y_k)/D_k = S_k/(Gy+y_k)
# And: det_k = S_k*c_{k+1}/(Gy+y_k) - c_k*S_{k+1}/(Gy+y_{k+1})

# Product (Gy+y_k)(Gy+y_{k+1}) in det_k:
print(f"\n[A4] WRONSKIAN EM TERMOS DE S_k = Gx^2 + Gx*x + x^2")
print("-" * 50)

# Verify: L_k = S_k / (Gy + y_k)
for k in range(5):
    S_k = (Gx*Gx + Gx*xs[k] + xs[k]*xs[k]) % p
    pred_L = (S_k * modinv((Gy + ys[k]) % p, p)) % p
    print(f"  k={k}: L_k == S_k/(Gy+y_k)? {lams[k] == pred_L}")

# det_k * (Gy+y_k) * (Gy+y_{k+1}) = ?
print(f"\n  det_k * (Gy+y_k)(Gy+y_{{k+1}}):")
for k in range(10):
    prod_y = ((Gy + ys[k]) * (Gy + ys[k+1])) % p
    cleared = (wrons[k] * prod_y) % p
    
    # This should = S_k * c_{k+1} * (Gy+y_{k+1}) - c_k * S_{k+1} * (Gy+y_k)
    S_k = (Gx*Gx + Gx*xs[k] + xs[k]*xs[k]) % p
    S_k1 = (Gx*Gx + Gx*xs[k+1] + xs[k+1]*xs[k+1]) % p
    
    alt = (S_k * cs[k+1] % p * (Gy + ys[k+1]) - cs[k] * S_k1 % p * (Gy + ys[k])) % p
    
    # c_{k+1} = 2Gy / D_{k+2}
    # So S_k * 2Gy * (Gy+y_{k+1}) / D_{k+2} - 2Gy * S_{k+1} * (Gy+y_k) / D_{k+1}
    # = 2Gy * [S_k*(Gy+y_{k+1})/D_{k+2} - S_{k+1}*(Gy+y_k)/D_{k+1}]
    
    # But (Gy+y_{k+1}) = (Gx^3 - x_{k+1}^3) / (D_{k+1} * L_{k+1}')... getting complicated
    # Let's just check if cleared has a simpler pattern
    
    if k < 5:
        print(f"  k={k}: cleared = 0x{cleared:08X}... ({cleared.bit_length()}b)")
        print(f"         alt form? {cleared == alt}")

# =================================================================
# PART B: PRODUTO DOS c_k E POLINOMIOS DE DIVISAO
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE B: PROD c_k E POLINOMIOS DE DIVISAO")
print(f"{'='*70}")

# PROD_{k=0}^{m-1} c_k = (2Gy)^m / PROD_{k=0}^{m-1} (Gx - x_{k+1})
# x_{k+1} = x((k+3)*G) (since xs[0] = x(2G))
# So PROD(Gx - x_{k+1}) for k=0..m-1 = PROD(Gx - x(j*G)) for j=3..m+2

# SMALL CURVE FIRST — compute everything exactly
print(f"\n[B1] CURVA PEQUENA: PROD(Gx - x(j*G))")
print("-" * 50)

p_s = 97
n_s = count_pts(p_s)
G_s = None
for x in range(p_s):
    rhs = (x**3 + 7) % p_s
    for y in range(p_s):
        if (y*y) % p_s == rhs:
            pt = (x, y)
            if scalar_mult(n_s, pt, p_s) is None:
                is_gen = True
                for d in [2, 3, 5, 7, 11, 13]:
                    if n_s % d == 0 and scalar_mult(n_s//d, pt, p_s) is None:
                        is_gen = False; break
                if is_gen: G_s = pt; break
    if G_s: break

Gx_s, Gy_s = G_s
print(f"  p={p_s}, n={n_s}, G={G_s}")

# Division polynomials for y^2 = x^3 + 7
# psi_1 = 1, psi_2 = 2y, psi_3 = 3x^4 + 84, psi_4 = 4y(x^6 + ...)
# These get complicated. Let's compute numerically.

# For point G on the small curve, compute psi_m(G) for each m
# Using the recurrence:
# psi_1 = 1
# psi_2 = 2y
# psi_3 = 3x^4 + 6*a*x^2 + 12*b*x - a^2 = 3x^4 + 84x (for a=0, b=7)
# psi_4 = 4y(x^6 + 5ax^4 + 20bx^3 - 5a^2x^2 - 4abx - 8b^2 - a^3)
#       = 4y(x^6 + 140x^3 - 392)  (for a=0, b=7)
# Actually, let's use the recurrence relation:
# psi_{m+1} * psi_{m-1} * psi_2^... etc.
# This is complex. Let me use a different approach.

# APPROACH: Compute PROD(Gx - x(j*G)) directly and compare with
# known division polynomial values.

# Compute partial products PROD(Gx - x(j*G)) for j=2..m
P = ec_add(G_s, G_s, p_s)
partial_prods = []
running_prod = 1

for j in range(2, n_s):
    if P is None: break
    d = (Gx_s - P[0]) % p_s
    if d == 0:
        running_prod = 0
    else:
        running_prod = (running_prod * d) % p_s
    partial_prods.append((j, running_prod))
    P = ec_add(P, G_s, p_s)

print(f"\n  PROD(Gx-x(j*G)) for j=2..m:")
for j, prod in partial_prods[:20]:
    print(f"    j=2..{j:2d}: prod = {prod:3d}")

# When does the product hit 0?
zeros = [j for j, prod in partial_prods if prod == 0]
print(f"\n  Product = 0 at j = {zeros}")
print(f"  (Expected: when x(j*G) = Gx, i.e., j = n-1 = {n_s-1})")

# Can we compute these partial products using division polynomials?
# The division polynomial psi_m has the property:
# x([m]P) = x(P) - psi_{m-1}(P)*psi_{m+1}(P) / psi_m(P)^2
# 
# Also, psi_m(P) = 0 iff [m]P = O
# 
# PROD_{j=1}^{m} (x - x(j*G)) is NOT directly psi, but it IS
# related to the RESULTANT of psi and (x - Gx)

# KEY IDENTITY to test:
# For P = (Gx, Gy) on E, the polynomial whose roots are x(j*P) for j=2..n-2
# is: psi_n(x, y) / (x - Gx)^2 evaluated in a specific way

# Let me try a DIFFERENT approach: compute psi_m(G) numerically
# using the recurrence and see if it matches the partial product

# Division polynomial recurrence (for a=0):
# psi_0 = 0
# psi_1 = 1  
# psi_2 = 2*y
# psi_3 = 3*x^4 + 12*b*x  (= 3*x^4 + 84*x for b=7)
# psi_4 = 4*y*(x^6 + 20*b*x^3 - 8*b^2) = 4*y*(x^6 + 140*x^3 - 392)
# General: psi_{2m+1} = psi_{m+2}*psi_m^3 - psi_{m-1}*psi_{m+1}^3
#          psi_{2m} = psi_m/(2y) * (psi_{m+2}*psi_{m-1}^2 - psi_{m-2}*psi_{m+1}^2)

# Compute psi_m(G_s) numerically
x_g, y_g = Gx_s, Gy_s
b_val = 7

psi = {0: 0, 1: 1}
psi[2] = (2 * y_g) % p_s
psi[3] = (3 * pow(x_g, 4, p_s) + 12 * b_val * x_g) % p_s
psi[4] = (4 * y_g * (pow(x_g, 6, p_s) + 20 * b_val * pow(x_g, 3, p_s) - 8 * b_val * b_val)) % p_s

inv_2y = modinv(2 * y_g, p_s)

for m in range(3, 50):
    if 2*m+1 not in psi:
        # psi_{2m+1} = psi_{m+2}*psi_m^3 - psi_{m-1}*psi_{m+1}^3
        if m+2 in psi and m in psi and m-1 in psi and m+1 in psi:
            psi[2*m+1] = (psi[m+2] * pow(psi[m], 3, p_s) - psi[m-1] * pow(psi[m+1], 3, p_s)) % p_s
    if 2*m not in psi:
        # psi_{2m} = psi_m/(2y) * (psi_{m+2}*psi_{m-1}^2 - psi_{m-2}*psi_{m+1}^2)
        if m in psi and m+2 in psi and m-1 in psi and m-2 in psi and m+1 in psi:
            inner = (psi[m+2] * pow(psi[m-1], 2, p_s) - psi[m-2] * pow(psi[m+1], 2, p_s)) % p_s
            psi[2*m] = (psi[m] * inv_2y % p_s * inner) % p_s

print(f"\n[B2] POLINOMIOS DE DIVISAO psi_m(G)")
print("-" * 50)
for m in sorted(psi.keys())[:25]:
    print(f"  psi_{m:2d}(G) = {psi[m]:5d}")

# psi_m(G) = 0 iff m*G = O, i.e., m = n = order
# psi_n(G) should be 0
if n_s in psi:
    print(f"\n  psi_{n_s}(G) = {psi[n_s]} (should be 0)")

# NOW: relate PROD(Gx-x(j*G)) to psi values
# The x-coordinate formula: x(m*G) = Gx - psi_{m-1}*psi_{m+1}/psi_m^2
# So: Gx - x(m*G) = psi_{m-1}*psi_{m+1}/psi_m^2
# Therefore:
# PROD_{j=2}^{M} (Gx - x(j*G)) = PROD_{j=2}^{M} psi_{j-1}*psi_{j+1}/psi_j^2

print(f"\n[B3] Gx - x(m*G) = psi_{{m-1}}*psi_{{m+1}}/psi_m^2")
print("-" * 50)

for m in range(2, 15):
    mG = scalar_mult(m, G_s, p_s)
    if mG and m in psi and m-1 in psi and m+1 in psi and psi[m] != 0:
        diff_actual = (Gx_s - mG[0]) % p_s
        diff_psi = (psi[m-1] * psi[m+1] * modinv(psi[m]*psi[m], p_s)) % p_s
        print(f"  m={m:2d}: Gx-x(mG)={diff_actual:3d}, psi formula={diff_psi:3d}, match={diff_actual == diff_psi}")

# TELESCOPING: PROD_{j=2}^{M} psi_{j-1}*psi_{j+1}/psi_j^2
# = PROD psi_{j-1} * PROD psi_{j+1} / (PROD psi_j)^2
# = [psi_1*psi_2*...*psi_{M-1}] * [psi_3*psi_4*...*psi_{M+1}] / [psi_2*...*psi_M]^2
# 
# MASSIVE CANCELLATION! Let's see:
# Numerator: PROD_{j=2}^{M} psi_{j-1} = psi_1 * psi_2 * ... * psi_{M-1}
# Numerator: PROD_{j=2}^{M} psi_{j+1} = psi_3 * psi_4 * ... * psi_{M+1}
# Denominator: (PROD_{j=2}^{M} psi_j)^2 = (psi_2 * psi_3 * ... * psi_M)^2
#
# Product = [psi_1 * ... * psi_{M-1}] * [psi_3 * ... * psi_{M+1}] / [psi_2 * ... * psi_M]^2
#
# Cancel common factors:
# Top left: psi_1 * psi_2 * psi_3 * ... * psi_{M-1}
# Top right: psi_3 * psi_4 * ... * psi_M * psi_{M+1}
# Bottom: psi_2^2 * psi_3^2 * ... * psi_M^2
#
# After cancellation:
# Top: psi_1 * psi_2 * psi_{M+1} * psi_M  (only psi_1, psi_2 from left; psi_{M+1} from right;
#                                            and in the overlapping range psi_3..psi_{M-1},
#                                            left has power 1, right has power 1, bottom has power 2
#                                            => net power = 1+1-2 = 0, they cancel!)
# Wait, let me be more careful.
#
# Left:  psi_1^1 * psi_2^1 * psi_3^1 * ... * psi_{M-1}^1
# Right: psi_3^1 * psi_4^1 * ... * psi_M^1 * psi_{M+1}^1
# Combined top: psi_1 * psi_2 * psi_3^2 * psi_4^2 * ... * psi_{M-1}^2 * psi_M * psi_{M+1}
# Bottom: psi_2^2 * psi_3^2 * psi_4^2 * ... * psi_M^2
#
# Result: psi_1 * psi_{M+1} / (psi_2 * psi_M)  * [psi_3^0 * ... * psi_{M-1}^0]
# Wait: top has psi_2^1, bottom has psi_2^2, so net psi_2^{-1}
# Top has psi_M^1, bottom has psi_M^2, so net psi_M^{-1}
#
# RESULT: PROD_{j=2}^{M} (Gx - x(j*G)) = psi_1 * psi_{M+1} / (psi_2 * psi_M)

print(f"\n\n[B4] *** TELESCOPING ***")
print(f"PROD(Gx-x(j*G)) for j=2..M = psi_1 * psi_{{M+1}} / (psi_2 * psi_M)")
print("-" * 50)

for M in range(2, 20):
    # Actual product
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G_s, p_s)
        if jG is None: actual = 0; break
        d = (Gx_s - jG[0]) % p_s
        actual = (actual * d) % p_s
    
    # Telescoped: psi_1 * psi_{M+1} / (psi_2 * psi_M)
    if M+1 in psi and M in psi and psi[2] != 0 and psi[M] != 0:
        telescoped = (psi[1] * psi[M+1] * modinv(psi[2] * psi[M] % p_s, p_s)) % p_s
        match = actual == telescoped
        print(f"  M={M:2d}: actual={actual:5d}, telescoped={telescoped:5d}, MATCH={match}")

# =================================================================
# PART C: IMPLICACOES — SE TELESCOPA, TEMOS UM ATALHO!
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE C: IMPLICACOES DO TELESCOPING")
print(f"{'='*70}")

print(f"""
  SE a identidade PROD(Gx-x(j*G)) = psi_1*psi_{{M+1}}/(psi_2*psi_M)
  VALE, entao:
  
  PROD_{{k=0}}^{{M-2}} c_k = (2Gy)^{{M-1}} / PROD(Gx-x(j*G)) para j=3..M
  
  E PROD(Gx-x(j*G)) para j=3..M eh o mesmo telescoping com indices ajustados.
  
  Polinomios de divisao psi_m(G) sao COMPUTAVEIS EM O(log m) !!
  (Usando a recorrencia de Lucas-like com doubling)
  
  Portanto: PROD c_k eh computavel em O(log k) passos!
  
  MAS: PROD c_k = produto, nao soma.
  Para o ECDLP, precisamos de SUM c_k (que aparece na serie telescopica).
  
  log(PROD c_k) = SUM log(c_k) — mas "log" em F_p nao existe
  (isso seria o proprio DLP!)
""")

# Verify on secp256k1 with KNOWN psi values
print(f"\n[C1] VERIFICACAO NO SECP256K1")
print("-" * 50)

# For secp256k1, compute psi_m(G) using the recurrence
psi_big = {0: 0, 1: 1}
psi_big[2] = (2 * Gy) % p
psi_big[3] = (3 * pow(Gx, 4, p) + 12 * 7 * Gx) % p
psi_big[4] = (4 * Gy * (pow(Gx, 6, p) + 20*7*pow(Gx, 3, p) - 8*49)) % p

inv_2Gy = modinv(2*Gy, p)

for m in range(3, 30):
    if 2*m+1 not in psi_big:
        if all(k in psi_big for k in [m+2, m, m-1, m+1]):
            psi_big[2*m+1] = (psi_big[m+2]*pow(psi_big[m],3,p) - psi_big[m-1]*pow(psi_big[m+1],3,p)) % p
    if 2*m not in psi_big:
        if all(k in psi_big for k in [m, m+2, m-1, m-2, m+1]):
            inner = (psi_big[m+2]*pow(psi_big[m-1],2,p) - psi_big[m-2]*pow(psi_big[m+1],2,p)) % p
            psi_big[2*m] = (psi_big[m] * inv_2Gy % p * inner) % p

# Verify: Gx - x(m*G) = psi_{m-1}*psi_{m+1}/psi_m^2
print(f"  Verifying psi formula on secp256k1:")
for m in range(2, 12):
    mG = scalar_mult(m, G, p)
    if mG and m in psi_big and m-1 in psi_big and m+1 in psi_big and psi_big[m] != 0:
        actual = (Gx - mG[0]) % p
        formula = (psi_big[m-1] * psi_big[m+1] * modinv(psi_big[m]*psi_big[m] % p, p)) % p
        match = actual == formula
        print(f"    m={m:2d}: {match}")

# Verify telescoping product on secp256k1
print(f"\n  Verifying telescoping on secp256k1:")
for M in range(2, 12):
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G, p)
        if jG is None: actual = 0; break
        actual = (actual * ((Gx - jG[0]) % p)) % p
    
    if M+1 in psi_big and M in psi_big and psi_big[2] != 0 and psi_big[M] != 0:
        telescoped = (psi_big[1] * psi_big[M+1] * modinv(psi_big[2] * psi_big[M] % p, p)) % p
        match = actual == telescoped
        print(f"    M={M:2d}: MATCH={match}")

# =================================================================
# PART D: WHAT CAN WE COMPUTE IN O(log k)?
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE D: O QUE COMPUTAMOS EM O(log k)?")
print(f"{'='*70}")

print(f"""
  Com psi_m computavel em O(log m), podemos computar em O(log k):
  
  1. x(k*G) = Gx - psi_{{k-1}}*psi_{{k+1}}/psi_k^2  
     → Isso eh TRIVIAL (eh so scalar_mult!)
  
  2. PROD c_i para i=0..k-1 = (2Gy)^k * psi_2 * psi_M / (psi_1 * psi_{{M+1}})
     → Computavel em O(log k) via psi!
  
  3. PROD(Gx - x(j*G)) para j=2..M = psi_1*psi_{{M+1}}/(psi_2*psi_M)
     → Computavel em O(log M) via psi!
  
  O que NAO podemos computar em O(log k):
  
  4. SUM c_i (soma, nao produto) — precisa de cada c_i individual
  5. SUM L_i (idem)
  6. SUM x(j*G) (soma parcial)
  
  A BARREIRA: temos PROD mas precisamos de SUM.
  Em F_p, log(PROD) != SUM log (porque log discreto eh o DLP!).
  
  ENTRETANTO: combinando PROD e as relacoes do Abel system:
  - PROD c = computable in O(log k) ✅
  - a_n - a_0 = SUM c^2 - 2*SUM cL (Abel integral)
  - SUM c = L_0 + 2*SUM L + L_n
  
  Se encontrarmos UMA relacao entre PROD e SUM...
""")

# Let's check if PROD c relates to any known quantity
print(f"\n[D1] PROD c_k em termos de psi (secp256k1)")
print("-" * 50)

for M in [5, 10, 20, 50]:
    # PROD c_k for k=0..M-1
    prod_c = 1
    for k in range(M):
        prod_c = (prod_c * cs[k]) % p
    
    # Expected: (2Gy)^M * psi_2 * psi_{M+2} / (psi_1 * psi_{M+3})  ???
    # Actually the indexing is: c_k = 2Gy/(Gx - x_{k+1}) where x_{k+1} = x((k+3)G)
    # So PROD c_k for k=0..M-1 = (2Gy)^M / PROD(Gx - x((k+3)G)) for k=0..M-1
    # = (2Gy)^M / PROD(Gx - x(j*G)) for j=3..M+2
    # = (2Gy)^M / [PROD(Gx-x(j)) for j=2..M+2] * (Gx - x(2G))
    # = (2Gy)^M * (Gx - x(2G)) / [psi_1 * psi_{M+3} / (psi_2 * psi_{M+2})]
    
    diff_2G = (Gx - xs[0]) % p  # xs[0] = x(2G)
    
    if M+3 in psi_big and M+2 in psi_big and psi_big[2] != 0 and psi_big[M+2] != 0:
        # PROD(Gx-x(j)) for j=2..M+2 = psi_1*psi_{M+3}/(psi_2*psi_{M+2})
        prod_diff = (psi_big[1] * psi_big[M+3] * modinv(psi_big[2]*psi_big[M+2] % p, p)) % p
        
        prod_c_formula = (pow(2*Gy % p, M, p) * modinv(prod_diff, p)) % p
        
        print(f"  M={M:2d}: PROD c == (2Gy)^M / prod_diff? {prod_c == prod_c_formula}")

print(f"\n{'='*70}")
print("CONCLUSAO DO EXP 17")
print(f"{'='*70}")
