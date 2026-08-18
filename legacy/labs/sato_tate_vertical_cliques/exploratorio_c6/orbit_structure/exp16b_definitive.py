"""
Exp 16b: ANALISE DEFINITIVA DO VIES
"""
from collections import defaultdict, Counter
import math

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
def ec_add_a(P, Q, p, a):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = ((3*P[0]*P[0]+a)*modinv(2*P[1], p)) % p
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
def smult_a(k, P, p, a):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add_a(R, Q, p, a)
        Q = ec_add_a(Q, Q, p, a)
        k >>= 1
    return R
def cf_quotients(a, b, max_terms=20):
    qs = []
    while b > 0 and len(qs) < max_terms:
        q, r = divmod(a, b)
        qs.append(q)
        a, b = b, r
    return qs

print("=" * 70)
print("ANALISE DEFINITIVA DO VIES MOD m — 2000 PONTOS")
print("=" * 70)

p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141

NUM = 2000
P = G
all_q1 = []
all_x = []

for k in range(1, NUM + 1):
    all_x.append(P[0])
    diff = (Gx - P[0]) % p
    cf = cf_quotients(diff, p, 5)
    q1 = cf[1] if len(cf) > 1 else 0
    all_q1.append(q1)
    P = ec_add(P, G, p)

# ==============================================================
# 1. MEDIANA por mod m (mais robusta que media para heavy-tailed)
# ==============================================================
print(f"\n[1] MEDIANA de q1 por k mod m:")
for mod_val in [2, 3, 4, 5, 6, 7, 8]:
    meds = {}
    for r in range(mod_val):
        vals = sorted([all_q1[k-1] for k in range(1, NUM+1) if k % mod_val == r and all_q1[k-1] > 0])
        meds[r] = vals[len(vals)//2] if vals else 0
    all_same = len(set(meds.values())) == 1
    print(f"  mod {mod_val}: {meds}  {'(ALL SAME)' if all_same else ''}")

# ==============================================================
# 2. Distribuicao q1=1 por mod m (teste mais limpo)
# ==============================================================
print(f"\n[2] Fracao q1=1 por k mod m:")
for mod_val in [2, 3, 4, 5, 6, 7, 8]:
    fracs = {}
    for r in range(mod_val):
        vals = [all_q1[k-1] for k in range(1, NUM+1) if k % mod_val == r and all_q1[k-1] > 0]
        fracs[r] = sum(1 for v in vals if v == 1) / len(vals) if vals else 0
    # Expected Gauss-Kuzmin: 41.5%
    max_f = max(fracs.values())
    min_f = min(fracs.values())
    spread = max_f - min_f
    print(f"  mod {mod_val}: ", end="")
    for r in range(mod_val):
        print(f"r{r}={fracs[r]:.3f} ", end="")
    print(f" spread={spread:.3f}")

# ==============================================================
# 3. Chi-squared test for uniformity
# ==============================================================
print(f"\n[3] Chi-squared test: q1=1 vs q1>1 by k mod m")
for mod_val in [2, 3, 4, 5, 6, 8]:
    # Null hypothesis: fraction of q1=1 is the same for all residues
    total_q1_1 = sum(1 for q in all_q1 if q == 1)
    total_valid = sum(1 for q in all_q1 if q > 0)
    expected_frac = total_q1_1 / total_valid
    
    chi2 = 0
    for r in range(mod_val):
        vals = [all_q1[k-1] for k in range(1, NUM+1) if k % mod_val == r and all_q1[k-1] > 0]
        observed = sum(1 for v in vals if v == 1)
        expected = expected_frac * len(vals)
        if expected > 0:
            chi2 += (observed - expected)**2 / expected
    
    # df = mod_val - 1
    # Critical chi2 at 95%: {1: 3.84, 2: 5.99, 3: 7.81, 4: 9.49, 5: 11.07, 7: 14.07}
    crit = {1: 3.84, 2: 5.99, 3: 7.81, 4: 9.49, 5: 11.07, 7: 14.07}
    cv = crit.get(mod_val - 1, 15.51)
    sig = "SIGNIFICANT" if chi2 > cv else "not significant"
    print(f"  mod {mod_val}: chi2={chi2:.2f} vs critical={cv:.2f} ({sig})")

# ==============================================================
# 4. Gauss-Kuzmin comparison (global)
# ==============================================================
print(f"\n[4] Gauss-Kuzmin global (2000 pts):")
c = Counter(q for q in all_q1 if q > 0)
total = sum(c.values())
for v in range(1, 11):
    obs = c.get(v, 0) / total * 100
    gk = -math.log2(1 - 1/((v+1)**2)) * 100
    print(f"  q1={v:2d}: obs={obs:5.1f}%, GK={gk:5.1f}%, ratio={obs/gk:.3f}")

# ==============================================================
# 5. GLV ENDOMORPHISM verification
# ==============================================================
print(f"\n\n{'='*70}")
print(f"ENDOMORFISMO GLV")
print(f"{'='*70}")

omega = pow(2, (p-1)//3, p)
lam_endo = 0x5363AD4CC05C30E0A5261C028812645A122E22EA20816678DF02967C1B23BD72

print(f"  p mod 3 = {p % 3}")
print(f"  omega^3 mod p = {pow(omega, 3, p)}")
print(f"  lambda^3 mod n = {pow(lam_endo, 3, n_order)}")
print(f"  lambda mod 3 = {lam_endo % 3}")

print(f"\n  Verify phi(k*G) = lambda*k*G:")
for k in range(1, 8):
    kG = scalar_mult(k, G, p)
    lk = (lam_endo * k) % n_order
    lkG = scalar_mult(lk, G, p)
    match = lkG[0] == (omega * kG[0]) % p
    print(f"    k={k}: x(lam*k*G) == omega*x(kG)? {match}")

# lambda permutes mod 3 classes:
print(f"\n  Mod 3 orbits under multiplication by lambda:")
for r in range(3):
    chain = [r]
    cur = r
    for _ in range(5):
        cur = (cur * lam_endo) % 3
        if cur == r: break
        chain.append(cur)
    print(f"    {r} -> {' -> '.join(map(str, chain))}")

# ==============================================================
# 6. x(k*G) mod 3 distribution
# ==============================================================
print(f"\n\n{'='*70}")
print(f"x(k*G) MOD 3 — A SIMETRIA CUBICA")
print(f"{'='*70}")

print(f"\n  x(k*G) mod 3 by k mod 3:")
for r in range(3):
    vals = [all_x[k-1] % 3 for k in range(1, NUM+1) if k % 3 == r]
    c = Counter(vals)
    total = len(vals)
    print(f"    k mod 3 = {r}: x%3=0: {c[0]/total:.3f}, x%3=1: {c[1]/total:.3f}, x%3=2: {c[2]/total:.3f}")

# The endomorphism maps x -> omega*x
# omega mod 3:
print(f"\n  omega mod 3 = {omega % 3}")
print(f"  omega^2 mod 3 = {(omega*omega) % p % 3}")

# If x mod 3 = a, then omega*x mod 3 = (omega mod 3) * a mod 3
# This creates orbits in Z/3Z under multiplication by omega mod 3

# ==============================================================
# 7. SUM x = 0 on MULTIPLE curves
# ==============================================================
print(f"\n\n{'='*70}")
print(f"SUM x(j*G) = 0 — VERIFICACAO MULTIPLAS CURVAS")
print(f"{'='*70}")

def count_pts_gen(p_val, a_val, b_val):
    count = 1
    for x in range(p_val):
        rhs = (x**3 + a_val*x + b_val) % p_val
        if rhs == 0: count += 1
        elif pow(rhs, (p_val-1)//2, p_val) == 1: count += 2
    return count

for p_s in [97, 199, 307, 503]:
    for a_val, b_val in [(0,7), (0,1), (0,3), (1,1), (2,3)]:
        n_s = count_pts_gen(p_s, a_val, b_val)
        if (4*a_val**3 + 27*b_val**2) % p_s == 0: continue
        
        G_s = None
        for x in range(p_s):
            rhs = (x**3 + a_val*x + b_val) % p_s
            for y in range(p_s):
                if (y*y) % p_s == rhs:
                    pt = (x, y)
                    if smult_a(n_s, pt, p_s, a_val) is None:
                        G_s = pt; break
            if G_s: break
        if not G_s: continue
        
        P = G_s; sum_x = 0
        for j in range(1, n_s):
            if P is None: break
            sum_x = (sum_x + P[0]) % p_s
            P = ec_add_a(P, G_s, p_s, a_val)
        
        label = f"y^2=x^3"
        if a_val: label += f"+{a_val}x"
        label += f"+{b_val}"
        print(f"  {label:20s} mod {p_s:3d}: n={n_s:4d}, SUM x = {sum_x}")

# ==============================================================
# 8. CONTROL: q1 bias on curve WITHOUT endomorphism
# ==============================================================
print(f"\n\n{'='*70}")
print(f"CONTROLE: VIES q1 EM CURVA SEM ENDOMORFISMO (a != 0)")
print(f"{'='*70}")

for p_ctrl in [1009, 3001]:
    for a_ctrl, b_ctrl in [(1, 1), (2, 3), (5, 7)]:
        n_ctrl = count_pts_gen(p_ctrl, a_ctrl, b_ctrl)
        if (4*a_ctrl**3 + 27*b_ctrl**2) % p_ctrl == 0: continue
        
        G_ctrl = None
        for x in range(p_ctrl):
            rhs = (x**3 + a_ctrl*x + b_ctrl) % p_ctrl
            for y in range(p_ctrl):
                if (y*y) % p_ctrl == rhs:
                    pt = (x, y)
                    if smult_a(n_ctrl, pt, p_ctrl, a_ctrl) is None:
                        G_ctrl = pt; break
            if G_ctrl: break
        if not G_ctrl: continue
        
        Gx_c = G_ctrl[0]
        P = G_ctrl
        q1_mod3 = defaultdict(list)
        
        for k in range(1, min(n_ctrl, 800)):
            if P is None: break
            diff = (Gx_c - P[0]) % p_ctrl
            if diff > 0:
                cf = cf_quotients(diff, p_ctrl, 5)
                if len(cf) > 1:
                    q1_mod3[k % 3].append(cf[1])
            P = ec_add_a(P, G_ctrl, p_ctrl, a_ctrl)
        
        label = f"y^2=x^3+{a_ctrl}x+{b_ctrl}"
        print(f"\n  {label} mod {p_ctrl} (n={n_ctrl}):")
        for r in range(3):
            vals = q1_mod3[r]
            if vals:
                avg = sum(vals)/len(vals)
                med = sorted(vals)[len(vals)//2]
                frac1 = sum(1 for v in vals if v == 1) / len(vals)
                print(f"    r={r}: n={len(vals):3d}, mean={avg:6.2f}, median={med}, frac(q1=1)={frac1:.3f}")

print(f"\n{'='*70}")
print(f"CONCLUSOES")
print(f"{'='*70}")
