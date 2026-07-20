"""
Exp 12: GRUPO FORMAL E LINEARIZACAO

A equacao de Abel discreta Delta(a) = c * Delta(L) sugere que
o sistema pode ser LINEARIZADO em algum espaco.

O GRUPO FORMAL de uma curva eliptica FAZ exatamente isso!

Para E: y^2 = x^3 + 7, o parametro local t = -x/y perto do
ponto no infinito lineariza a lei de grupo:

  log_E(t(P+Q)) = log_E(t(P)) + log_E(t(Q))

Se pudessemos computar log_E(t(k*G)) = k * log_E(t(G)),
teriamos k DIRETAMENTE!

O problema: log_E converge em Q_p, nao em F_p.
Mas: se trabalharmos com PRECISAO p-adica suficiente...

Tambem: o parametro t = -x/y pode revelar estrutura
que x sozinho nao mostra.
"""
from math import gcd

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
print("EXP 12: GRUPO FORMAL E PARAMETRO t = -x/y")
print("=" * 70)

# ====================================================
# PART 1: Small curve — full orbit with t = -x/y
# ====================================================
print(f"\n[1] CURVA PEQUENA: PARAMETRO t = -x/y")
print("-" * 50)

p = 97
# Find generator
pts = []
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs: pts.append((x,y))

G = None; n_group = 0
for pt in pts:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p); order += 1
        if order > len(pts) + 2: break
    if order == len(pts) + 1:
        G = pt; n_group = order; break

print(f"  p={p}, G={G}, n={n_group}")

# Compute t_k = -x_k/y_k for each k*G
P = G
t_values = []
xy_values = []
for k in range(1, n_group):
    x_k, y_k = P
    if y_k != 0:
        t_k = (-x_k * modinv(y_k, p)) % p
    else:
        t_k = None  # point of order 2
    t_values.append(t_k)
    xy_values.append(P)
    P = ec_add(P, G, p)

print(f"  t = -x/y for k*G:")
for k in range(min(30, len(t_values))):
    t = t_values[k]
    x, y = xy_values[k]
    print(f"    k={k+1:3d}: (x={x:3d}, y={y:3d}), t={t if t is not None else 'INF':>4}")

# ====================================================
# PART 2: Is t(k*G) + t(-k*G) = 0 ?
# ====================================================
print(f"\n\n[2] SIMETRIA: t(k*G) + t(-k*G)")
print("-" * 50)
# -k*G = (x, -y), so t(-k*G) = -x/(-y) = x/y = -t(k*G) in some sense
# Actually t(-P) = -x/(-y) = x/y, and t(P) = -x/y
# So t(P) + t(-P) = -x/y + x/y = 0? No: these are mod p values

for k in range(1, min(10, n_group//2)):
    t_k = t_values[k-1]
    # -k*G = (n_group - k)*G
    t_neg_k = t_values[n_group - k - 1] if n_group - k - 1 < len(t_values) else None
    
    if t_k is not None and t_neg_k is not None:
        s = (t_k + t_neg_k) % p
        print(f"  k={k}: t(kG)={t_k:3d}, t(-kG)={t_neg_k:3d}, sum={s}")

# ====================================================
# PART 3: Formal group addition law
# ====================================================
print(f"\n\n[3] LEI DE ADICAO DO GRUPO FORMAL")
print("-" * 50)
print(f"  For E: y^2 = x^3 + b, the formal group addition is:")
print(f"  F(t1, t2) = t1 + t2 - ... (power series)")
print(f"  The formal logarithm log_E(t) satisfies:")
print(f"  log_E(F(t1,t2)) = log_E(t1) + log_E(t2)")
print(f"")
print(f"  For y^2 = x^3 + 7:")
print(f"  w = -1/y = t/x is the dual parameter")
print(f"  x = t/w, y = -1/w")
print(f"  From y^2 = x^3 + 7: 1/w^2 = t^3/w^3 + 7")
print(f"  w = t^3 + 7*w^3 (implicit)")

# Solve w as power series in t
# w = t^3 + 7*w^3 = t^3 + 7*(t^3 + 7w^3)^3 = t^3 + 7*t^9 + ...
# First few terms of w(t):
# w_0 = 0
# w_1 = t^3
# w_2 = t^3 + 7*t^9
# w_3 = t^3 + 7*(t^3 + 7*t^9)^3 = t^3 + 7*t^9 + 3*7^2*t^{15} + ...

# Formal logarithm for y^2 = x^3 + b:
# log_E(t) = t + (b/4)*t^7 + ... (no t^4 term since a=0 for this curve)

# Actually for y^2 = x^3 + 7 (a1=a2=a3=0, a4=0, a6=7):
# The invariant differential is dx/(2y) = -dt/(1 + ...) (in formal variable)
# log_E(t) = integral of dt/f'(t) where f is the formal group

print(f"\n  Computing formal group numerically on small curve...")
print(f"  If t(k*G) * t(1*G)^{{-1}} is 'close' to k, we have linearization.")

t_1 = t_values[0]  # t(G)
if t_1 is not None and t_1 != 0:
    t_1_inv = modinv(t_1, p)
    print(f"  t(G) = {t_1}")
    print(f"\n  t(k*G) / t(G) vs k:")
    for k in range(1, min(20, len(t_values))):
        if t_values[k-1] is not None:
            ratio = (t_values[k-1] * t_1_inv) % p
            print(f"    k={k:3d}: t(kG)/t(G) mod p = {ratio:3d} (k mod p = {k % p})")

# ====================================================
# PART 4: The formal group on secp256k1
# ====================================================
print(f"\n\n[4] SECP256K1: PARAMETRO t = -x/y")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G256 = (Gx, Gy)

NUM = 100
P = G256
t_seq = []
lam_seq = []

for k in range(1, NUM + 1):
    x_k, y_k = P
    t_k = (-x_k * modinv(y_k, p256)) % p256
    t_seq.append(t_k)
    
    if k > 1:
        diff = (Gx - x_k) % p256
        if diff != 0:
            lam = ((Gy - y_k) * modinv(diff, p256)) % p256
            lam_seq.append(lam)
    
    P = ec_add(P, G256, p256)

# t(G)
t_G = t_seq[0]
print(f"  t(G)  = 0x{t_G:064X}")
print(f"  t(2G) = 0x{t_seq[1]:064X}")
print(f"  t(3G) = 0x{t_seq[2]:064X}")

# t(k*G) / t(G)
print(f"\n  t(kG) / t(G) mod p:")
t_G_inv = modinv(t_G, p256)
for k in range(1, 11):
    ratio = (t_seq[k-1] * t_G_inv) % p256
    print(f"    k={k:3d}: 0x{ratio:064X}")

# ====================================================
# PART 5: Can we detect the formal group structure?
# ====================================================
print(f"\n\n[5] ESTRUTURA DO GRUPO FORMAL")
print("-" * 50)

# The formal group logarithm for y^2 = x^3 + 7 over Q_p is:
# log(t) = t + (a1/2)t^2 + ((a1^2+a2)/3)t^3 + ... 
# For a1=a2=a3=a4=0, a6=7:
# log(t) = t + 0 + 0 + 0 + 0 + 0 + c_7*t^7 + ...
# The first non-trivial term is at t^7 (related to a6=7)

# In F_p, this doesn't converge, but we can CHECK:
# Does t(2G) = F(t(G), t(G)) where F is the formal group law?

# For the formal group of y^2 = x^3 + 7 (short Weierstrass, a=0):
# F(t1, t2) = t1 + t2 - 7*(t1^3*t2^3*(t1+t2)) - ...
# The key: F mod p should match!

# Let's verify: does the formal addition work mod p for small curve?
print(f"  Small curve (p={p}):")
print(f"  t(G) = {t_values[0]}")
if len(t_values) > 1:
    print(f"  t(2G) = {t_values[1]}")
    
    # The formal group law F(t1, t2) to leading order is just t1+t2
    # Higher order terms involve the curve coefficients
    t1 = t_values[0]
    t2 = t_values[0]
    
    # Naive: t(2G) = 2*t(G) mod p?
    naive = (2 * t1) % p
    print(f"  2*t(G) mod p = {naive} vs t(2G) = {t_values[1]}")
    print(f"  Difference = {(t_values[1] - naive) % p}")

# ====================================================
# PART 6: The ratio t(kG)/k and its behavior
# ====================================================
print(f"\n\n[6] RATIO t(kG) * k^{{-1}} mod p")
print("-" * 50)
print(f"  If the formal log linearizes, t(kG)/k should be ~constant")
print(f"  (to leading order in the formal expansion)\n")

# Small curve
print(f"  Small curve (p={p}):")
for k in range(1, min(20, len(t_values))):
    if t_values[k-1] is not None:
        k_inv = modinv(k % p, p) if k % p != 0 else None
        if k_inv is not None:
            ratio = (t_values[k-1] * k_inv) % p
            print(f"    k={k:3d}: t(kG)/k = {ratio:3d}")

# secp256k1
print(f"\n  secp256k1:")
for k in range(1, 11):
    k_inv = modinv(k, p256)
    ratio = (t_seq[k-1] * k_inv) % p256
    print(f"    k={k:3d}: t(kG)/k = 0x{ratio:064X}")

# ====================================================
# PART 7: The w parameter and its structure
# ====================================================
print(f"\n\n[7] PARAMETRO w = -1/y = t/x")
print("-" * 50)

# Small curve
print(f"  Small curve (p={p}):")
P = G
for k in range(1, min(20, n_group)):
    x_k, y_k = P
    if y_k != 0:
        w_k = (-modinv(y_k, p)) % p
        t_k = (-x_k * modinv(y_k, p)) % p
        # Check: w = t/x (mod p)
        if x_k != 0:
            t_over_x = (t_k * modinv(x_k, p)) % p
            print(f"    k={k:3d}: w={w_k:3d}, t/x={t_over_x:3d}, match={w_k==t_over_x}")
    P = ec_add(P, G, p)

# ====================================================
# PART 8: Connection between t and lambda
# ====================================================
print(f"\n\n[8] CONEXAO ENTRE t_k E lambda_k")
print("-" * 50)
print(f"  t_k = -x_k/y_k")
print(f"  lambda_k = (Gy - y_k)/(Gx - x_k)")
print(f"  Is there a simple relation?\n")

# On secp256k1
P = ec_add(G256, G256, p256)  # start from 2G
for k in range(10):
    x_k, y_k = P
    t_k = (-x_k * modinv(y_k, p256)) % p256
    diff = (Gx - x_k) % p256
    if diff != 0:
        lam_k = ((Gy - y_k) * modinv(diff, p256)) % p256
        
        # Check various combinations
        # t_{k+1}/t_k vs lambda?
        P_next = ec_add(P, G256, p256)
        t_next = (-P_next[0] * modinv(P_next[1], p256)) % p256
        
        t_ratio = (t_next * modinv(t_k, p256)) % p256
        
        # lambda * t_k ?
        lt = (lam_k * t_k) % p256
        
        print(f"  k={k+2}: lam*t = 0x{lt:08X}... ({lt.bit_length()}b)")
    
    P = ec_add(P, G256, p256)

# ====================================================
# PART 9: THE KEY TEST — formal group log on small curve
# ====================================================
print(f"\n\n[9] LOGARITMO DO GRUPO FORMAL (curva pequena)")
print("-" * 50)

# For y^2 = x^3 + 7 over F_p with p=97
# The formal log is: log(t) = t + c_4*t^4 + c_7*t^7 + c_10*t^10 + ...
# For a_1=a_2=a_3=a_4=0, a_6=7:
# The formal log has the form:
# log(t) = t + sum_{n>=1} b_n * t^n
# where b_n = 0 unless n = 1 mod 3 (because of the curve structure)

# Actually, for short Weierstrass y^2 = x^3 + b:
# The differential is dx/(2y)
# In terms of t = -x/y:
# x = t/w, y = -1/w where w = t^3 + 7*w^3

# Let's just compute t(k*G) for all k and see if there's 
# a function f such that f(t(kG)) = k * f(t(G))

# On small curve, try polynomial fits
print(f"  Looking for f such that f(t(kG)) = k * f(t(G))...")
print(f"  Testing f(t) = t (linear): fails since t(2G) != 2*t(G)")

# Test f(t) = t + a*t^2 + b*t^3 + ... 
# f(t(2G)) = 2*f(t(G))
# t(2G) + a*t(2G)^2 + b*t(2G)^3 + ... = 2*(t(G) + a*t(G)^2 + b*t(G)^3 + ...)
# This gives: a = (2*t(G) - t(2G)) / (t(2G)^2 - 2*t(G)^2)

t1 = t_values[0]
t2 = t_values[1] if len(t_values) > 1 else None
t3 = t_values[2] if len(t_values) > 2 else None

if t1 is not None and t2 is not None and t1 != 0 and t2 != 0:
    # From f(t2) = 2*f(t1):
    # t2 + a*t2^2 = 2*t1 + 2*a*t1^2  (keeping only up to degree 2)
    # a*(t2^2 - 2*t1^2) = 2*t1 - t2
    num_a = (2*t1 - t2) % p
    den_a = (t2*t2 - 2*t1*t1) % p
    
    if den_a % p != 0:
        a_coeff = (num_a * modinv(den_a, p)) % p
        print(f"  Coefficient a = {a_coeff} (from f(t2)=2*f(t1))")
        
        # Verify with t3: does f(t3) = 3*f(t1)?
        if t3 is not None:
            f_t1 = (t1 + a_coeff * t1 * t1) % p
            f_t3 = (t3 + a_coeff * t3 * t3) % p
            pred_3 = (3 * f_t1) % p
            print(f"  f(t(G))  = {f_t1}")
            print(f"  f(t(3G)) = {f_t3}")
            print(f"  3*f(t(G))= {pred_3}")
            print(f"  f(t(3G)) == 3*f(t(G))? {f_t3 == pred_3}")
    
    # Try higher order: f(t) = t + a*t^4 (skipping t^2 and t^3 for this curve)
    # Since the curve has a=0, the formal log has no t^2, t^3 terms
    # f(t2) = 2*f(t1): t2 + a*t2^4 = 2*t1 + 2*a*t1^4
    num_a4 = (2*t1 - t2) % p
    den_a4 = (t2**4 - 2*t1**4) % p
    
    if den_a4 % p != 0:
        a4 = (num_a4 * modinv(den_a4, p)) % p
        print(f"\n  Testing f(t) = t + a4*t^4:")
        print(f"  a4 = {a4}")
        
        # Verify with t3
        if t3 is not None:
            f_t1 = (t1 + a4 * pow(t1, 4, p)) % p
            f_t3 = (t3 + a4 * pow(t3, 4, p)) % p
            pred_3 = (3 * f_t1) % p
            print(f"  f(t(G))  = {f_t1}")
            print(f"  f(t(3G)) = {f_t3}")
            print(f"  3*f(t(G))= {pred_3}")
            print(f"  Match: {f_t3 == pred_3}")
        
        # Verify for all k
        f_t1 = (t1 + a4 * pow(t1, 4, p)) % p
        print(f"\n  f(t(kG)) / f(t(G)) for all k:")
        f_t1_inv = modinv(f_t1, p)
        errors = 0
        for k in range(1, min(40, len(t_values))):
            tk = t_values[k-1]
            if tk is None: continue
            f_tk = (tk + a4 * pow(tk, 4, p)) % p
            ratio = (f_tk * f_t1_inv) % p
            expected_k = k % p
            match = (ratio == expected_k)
            if not match: errors += 1
            if k <= 15 or match:
                print(f"    k={k:3d}: f(t)/f(t1) = {ratio:3d}, k mod p = {expected_k:3d}, {'OK' if match else 'FAIL'}")
        print(f"  Errors: {errors}")

print(f"\n{'='*70}")
print("CONCLUSOES DO EXP 12")
print(f"{'='*70}")
