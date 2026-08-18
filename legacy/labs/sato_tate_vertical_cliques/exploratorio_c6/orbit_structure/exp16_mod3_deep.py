"""
Exp 16: INVESTIGACAO PROFUNDA DO VIES MOD 3 E SUM x = 0

DESCOBERTAS DO EXP 15:
1. SUM x(j*G) = 0 para grupo completo (curva pequena)
2. q1 de CF(Gx-x_k, p) tem vies FORTE quando k mod 3 = 1
3. Sistema de equacoes de Abel verificado

AGORA: Aprofundar cada uma.
"""
from math import gcd
from collections import Counter, defaultdict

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

def cf_quotients(a, b, max_terms=20):
    qs = []
    while b > 0 and len(qs) < max_terms:
        q, r = divmod(a, b)
        qs.append(q)
        a, b = b, r
    return qs

def count_points(p_val, b_val=7, a_val=0):
    count = 1
    for x in range(p_val):
        rhs = (x*x*x + a_val*x + b_val) % p_val
        if rhs == 0: count += 1
        elif pow(rhs, (p_val-1)//2, p_val) == 1: count += 2
    return count

def find_generator(p_val, b_val=7, a_val=0):
    n = count_points(p_val, b_val, a_val)
    for x in range(p_val):
        rhs = (x*x*x + a_val*x + b_val) % p_val
        for y in range(p_val):
            if (y*y) % p_val == rhs:
                pt = (x, y)
                Q = scalar_mult(n, pt, p_val)
                if Q is None:
                    # Check it's really order n (not a divisor)
                    is_gen = True
                    for d in [2, 3, 5, 7, 11, 13]:
                        if n % d == 0:
                            if scalar_mult(n // d, pt, p_val) is None:
                                is_gen = False; break
                    if is_gen:
                        return pt, n
    return None, n

print("=" * 70)
print("EXP 16: VIES MOD 3 — INVESTIGACAO PROFUNDA")
print("=" * 70)

# =================================================================
# PART 1: Confirm the bias with 2000 points on secp256k1
# =================================================================
print(f"\n[1] VIES MOD 3 — 2000 PONTOS NO SECP256K1")
print("-" * 50)

p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

NUM = 2000
P = G
xs_all = []
diffs_all = []

for k in range(1, NUM + 1):
    xs_all.append(P[0])
    diffs_all.append((Gx - P[0]) % p)
    P = ec_add(P, G, p)

# q1 by k mod m for various m
for mod_val in [2, 3, 4, 5, 6, 7, 8, 9, 12]:
    print(f"\n  === k mod {mod_val} ===")
    buckets = defaultdict(list)
    for k in range(1, NUM):
        diff = diffs_all[k]
        cf = cf_quotients(diff, p, 5)
        if len(cf) > 1:
            buckets[k % mod_val].append(cf[1])
    
    for r in range(mod_val):
        vals = buckets[r]
        if vals:
            avg = sum(vals) / len(vals)
            med = sorted(vals)[len(vals)//2]
            print(f"    r={r:2d}: n={len(vals):4d}, mean={avg:8.2f}, median={med:3d}")

# =================================================================
# PART 2: Is the bias in q1 or in diff itself?
# =================================================================
print(f"\n\n[2] O VIES ESTA EM q1 OU EM diff?")
print("-" * 50)

# If diff/p has a different distribution for k mod 3 = 1,
# then the CF quotients would reflect that.
# Let's check the RAW distribution of diff

print(f"\n  diff/p por k mod 3:")
for r in range(3):
    vals = [diffs_all[k] for k in range(1, NUM) if k % 3 == r]
    ratios = [v / p for v in vals]
    avg = sum(ratios) / len(ratios)
    # Check if diff is biased toward small or large values
    small = sum(1 for v in vals if v < p // 4)
    large = sum(1 for v in vals if v > 3 * p // 4)
    mid = len(vals) - small - large
    print(f"    r={r}: avg(diff/p)={avg:.6f}, small(<p/4)={small}, large(>3p/4)={large}, mid={mid}")

# Check the TOP BITS of diff
print(f"\n  Top 4 bits de diff por k mod 3:")
for r in range(3):
    vals = [diffs_all[k] for k in range(1, NUM) if k % 3 == r]
    top_bits = Counter(v >> 252 for v in vals)
    print(f"    r={r}: {dict(sorted(top_bits.items())[:8])}")

# The q1 bias could be because diff is systematically CLOSER to p/q1
# for certain k mod 3 values.
# If diff ≈ p/q1 + smaller terms, then q1 = floor(p/diff) ≈ p/diff

print(f"\n  p/diff por k mod 3 (= approximate q0 of CF):")
for r in range(3):
    vals = [diffs_all[k] for k in range(1, NUM) if k % 3 == r]
    q0s = [p // v if v > 0 else 0 for v in vals]
    avg_q0 = sum(q0s) / len(q0s) if q0s else 0
    print(f"    r={r}: avg(p/diff)={avg_q0:.2f}")

# =================================================================
# PART 3: Verify on SMALL curves — is it universal?
# =================================================================
print(f"\n\n[3] VIES MOD 3 EM CURVAS PEQUENAS")
print("-" * 50)

small_primes = [97, 199, 307, 503, 809, 1009, 2003, 3001, 5003, 7001]

for p_s in small_primes:
    G_s, n_s = find_generator(p_s)
    if G_s is None: continue
    
    Gx_s, Gy_s = G_s
    
    # Compute q1 for all orbit points
    P = G_s
    q1_by_mod3 = defaultdict(list)
    
    for k in range(1, n_s):
        if P is None: break
        diff = (Gx_s - P[0]) % p_s
        if diff > 0:
            cf = cf_quotients(diff, p_s, 5)
            if len(cf) > 1:
                q1_by_mod3[k % 3].append(cf[1])
        P = ec_add(P, G_s, p_s)
        if P is None: break
    
    avgs = {}
    for r in range(3):
        vals = q1_by_mod3[r]
        avgs[r] = sum(vals)/len(vals) if vals else 0
    
    # Is there a bias?
    max_avg = max(avgs.values())
    min_avg = min(avgs.values()) if min(avgs.values()) > 0 else 1
    ratio = max_avg / min_avg if min_avg > 0 else 0
    biased_r = max(avgs, key=avgs.get)
    
    print(f"  p={p_s:5d}, n={n_s:5d}, G={G_s}: ", end="")
    for r in range(3):
        print(f"r={r}:{avgs[r]:6.1f}  ", end="")
    print(f"  ratio={ratio:.2f}, max at r={biased_r}")

# =================================================================
# PART 4: WHY mod 3? Connection to the curve y^2 = x^3 + 7
# =================================================================
print(f"\n\n[4] POR QUE MOD 3? CONEXAO COM x^3")
print("-" * 50)

print(f"""
  y^2 = x^3 + 7
  
  O expoente 3 em x^3 cria uma SIMETRIA de ordem 3:
  Se w = exp(2*pi*i/3) (raiz cubica primitiva de 1),
  entao: (w*x)^3 + 7 = x^3 + 7
  
  Sobre F_p, se -1 nao eh cubo: w = (-1)^(1/3) pode nao existir.
  Mas se p = 1 mod 3, entao existe uma raiz cubica de 1 em F_p!
  
  Para secp256k1: p = 2^256 - 2^32 - 977
""")

# Check: p mod 3
print(f"  p mod 3 = {p % 3}")
print(f"  p mod 9 = {p % 9}")

# If p ≡ 1 mod 3, there exists ω such that ω³ = 1 in F_p
if p % 3 == 1:
    # Find ω: cube root of unity
    # ω = g^((p-1)/3) for any generator g of F_p*
    # Try g=2
    omega = pow(2, (p-1)//3, p)
    print(f"  omega = 2^((p-1)/3) mod p")
    print(f"  omega^3 mod p = {pow(omega, 3, p)}")
    print(f"  omega = 0x{omega:064X}")
    
    omega2 = (omega * omega) % p
    print(f"  omega^2 = 0x{omega2:064X}")
    
    # The ENDOMORPHISM: phi(x,y) = (omega*x, y)
    # This is a curve automorphism! (omega*x)^3 + 7 = x^3 + 7 ✓
    # phi has order 3: phi^3 = identity
    
    # Does the bias in q1 relate to the endomorphism?
    # phi(k*G) = lambda*k*G where lambda^3 = 1 mod n
    # lambda = the eigenvalue of phi
    
    # For secp256k1, lambda is known:
    lam_endo = 0x5363AD4CC05C30E0A5261C028812645A122E22EA20816678DF02967C1B23BD72
    print(f"\n  GLV lambda = 0x{lam_endo:064X}")
    print(f"  lambda^3 mod n = {pow(lam_endo, 3, 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141)}")
    
    # So: phi(k*G) = (omega * x(k*G), y(k*G)) = (lambda*k) * G
    # This means: x(lambda*k*G) = omega * x(k*G)
    
    # CHECK: Does this explain the mod 3 bias?
    # k, lambda*k, lambda^2*k are equivalent under the endomorphism
    # k mod 3 = 0: k is divisible by 3
    # k mod 3 = 1: k, lambda*k, lambda^2*k have residues 1, lambda mod 3, lambda^2 mod 3
    
    print(f"\n  lambda mod 3 = {lam_endo % 3}")
    print(f"  lambda^2 mod 3 = {(lam_endo * lam_endo) % 3}")
    n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
    print(f"  n mod 3 = {n_order % 3}")
    
    # Verify: x(lambda*k * G) = omega * x(k*G)?
    print(f"\n  Verificando x(lambda*k*G) = omega * x(k*G):")
    for k in range(1, 11):
        kG = scalar_mult(k, G, p)
        lk = (lam_endo * k) % n_order
        lkG = scalar_mult(lk, G, p)
        
        omega_x = (omega * kG[0]) % p
        match = (lkG[0] == omega_x)
        print(f"    k={k}: x(lam*k*G) == omega*x(kG)? {match}")
    
    # NOW: Gx - x(k*G) vs Gx - omega*x(k*G) = Gx - x(lambda*k*G)
    # diff(k) = Gx - x(k*G)
    # diff(lambda*k) = Gx - omega*x(k*G) = Gx - omega*x(k*G)
    
    # The CF of diff(k) vs diff(lambda*k):
    print(f"\n  CF quotients: diff(k) vs diff(lambda*k):")
    for k in range(2, 12):
        kG = scalar_mult(k, G, p)
        diff_k = (Gx - kG[0]) % p
        
        lk = (lam_endo * k) % n_order
        lkG = scalar_mult(lk, G, p)
        diff_lk = (Gx - lkG[0]) % p
        
        cf_k = cf_quotients(diff_k, p, 5)
        cf_lk = cf_quotients(diff_lk, p, 5)
        
        print(f"    k={k:3d}: CF(diff_k)={cf_k[:4]}")
        print(f"    lk={lk%1000:3d}...: CF(diff_lk)={cf_lk[:4]}")

# =================================================================
# PART 5: The bias — is it in diff or in the CF algorithm?
# =================================================================
print(f"\n\n[5] ANALISE DETALHADA: diff(k) mod 3 vs CF")
print("-" * 50)

# The key: diff(k) = Gx - x(k*G)
# If k mod 3 = 1, then lambda*k mod 3 = lambda mod 3 = ?
# diff(lambda*k) = Gx - omega*x(k*G)

# Let's compute diff mod 3 for each k
print(f"  diff mod 3 por k mod 3:")
for r in range(3):
    vals = [diffs_all[k] % 3 for k in range(1, NUM) if k % 3 == r]
    c = Counter(vals)
    total = len(vals)
    print(f"    k mod 3 = {r}: diff≡0: {c[0]/total:.3f}, diff≡1: {c[1]/total:.3f}, diff≡2: {c[2]/total:.3f}")

# diff mod 7
print(f"\n  diff mod 7 por k mod 3:")
for r in range(3):
    vals = [diffs_all[k] % 7 for k in range(1, NUM) if k % 3 == r]
    c = Counter(vals)
    total = len(vals)
    dist = {i: c[i]/total for i in range(7)}
    print(f"    k mod 3 = {r}: {dict(sorted(dist.items()))}")

# diff mod small primes
print(f"\n  x(k*G) mod 3 por k mod 3:")
for r in range(3):
    vals = [xs_all[k] % 3 for k in range(1, NUM) if k % 3 == r]
    c = Counter(vals)
    total = len(vals)
    print(f"    k mod 3 = {r}: x≡0: {c[0]/total:.3f}, x≡1: {c[1]/total:.3f}, x≡2: {c[2]/total:.3f}")

# =================================================================
# PART 6: SUM x = 0 investigation
# =================================================================
print(f"\n\n[6] SUM x(j*G) = 0 — INVESTIGACAO")
print("-" * 50)

# Verify on multiple small curves
print(f"  SUM x(j*G) for j=1..n-1 on various curves y^2 = x^3 + b:")
for p_s in [97, 199, 307, 503]:
    for b in [1, 3, 5, 7, 11]:
        n_s = count_points(p_s, b)
        G_s, _ = find_generator(p_s, b)
        if G_s is None: continue
        
        P = G_s
        sum_x = 0
        for j in range(1, n_s):
            sum_x = (sum_x + P[0]) % p_s
            P = ec_add(P, G_s, p_s)
        
        print(f"    p={p_s}, b={b:2d}, n={n_s:4d}: SUM x = {sum_x}")

# PARTIAL sums: SUM x(j*G) for j=1..m
print(f"\n  SOMAS PARCIAIS SUM x(j*G) for j=1..m:")
p_s = 97; b_s = 7
G_s, n_s = find_generator(p_s, b_s)
Gx_s = G_s[0]

P = G_s
sum_x = 0
partial = []
for j in range(1, n_s):
    sum_x = (sum_x + P[0]) % p_s
    partial.append(sum_x)
    P = ec_add(P, G_s, p_s)

print(f"  p={p_s}, b={b_s}, n={n_s}, G={G_s}")
for j in range(1, min(20, n_s)):
    print(f"    SUM_{{1..{j:2d}}} = {partial[j-1]:3d}")
print(f"    ...")
for j in range(max(20, n_s-10), n_s):
    print(f"    SUM_{{1..{j:2d}}} = {partial[j-1]:3d}")

# Does the partial sum have a pattern?
# SUM_{j=1}^m x(j*G) mod p — can we relate to known quantities?
# 
# For m = n-1 (full group): SUM = 0 (Vieta)
# For m = (n-1)/2: SUM = ?
half = (n_s - 1) // 2
print(f"\n  SUM_{{1..{half}}} = {partial[half-1]} (half group)")
print(f"  SUM_{{1..{n_s-1}}} = {partial[n_s-2]} (full group)")

# =================================================================
# PART 7: Can SUM x = 0 close the Abel system?
# =================================================================
print(f"\n\n[7] SUM x = 0 E O SISTEMA DE ABEL")
print("-" * 50)

print(f"""
  LEMMA: Para o grupo COMPLETO E(F_p), SUM_{{j=1}}^{{n-1}} x(j*G) = 0.
  
  Isso vem de Vieta: os x(j*G) sao raizes de um polinomio
  cujo coeficiente de x^{{n-2}} eh 0 (para a curva y^2 = x^3 + b).
  
  O PROBLEMA: nos nao queremos o grupo completo.
  Queremos SUM x(j*G) para j=2..k (soma parcial ate o alvo).
  
  SUM completa = 0 nao ajuda diretamente, porque nao conhecemos k.
  
  MAS: se combinarmos com a serie telescopica...
  
  SUM_{{j=1}}^{{n-1}} c_j = SUM_{{j=1}}^{{n-1}} 2Gy/(Gx - x_{{j+1}})
                           = 2Gy * SUM_{{j=1}}^{{n-1}} 1/(Gx - x_{{j+1}})
  
  E SUM 1/(Gx - x_j) para j sobre TODO o grupo eh tambem um
  valor algebrico determinado! (coeficiente do polinomio de divisao)
""")

# Compute SUM 1/(Gx - x(j*G)) over the full group (small curve)
P = G_s
sum_inv_diff = 0
for j in range(2, n_s):
    diff = (Gx_s - P[0]) % p_s
    if diff != 0:
        sum_inv_diff = (sum_inv_diff + modinv(diff, p_s)) % p_s
    P = ec_add(P, G_s, p_s)

print(f"  SUM 1/(Gx - x(j*G)) for j=2..{n_s-1} = {sum_inv_diff}")
print(f"  2*Gy * SUM = {(2 * G_s[1] * sum_inv_diff) % p_s}")

# This is related to the DERIVATIVE of the division polynomial at Gx!
# psi_n(x) = PROD(x - x(j*G))
# psi_n'(Gx) / psi_n(Gx) = SUM 1/(Gx - x(j*G))
# But psi_n(Gx) = PROD(Gx - x(j*G)) which we showed is 0 (because Gx = x(G))
# So the derivative ratio is divergent...
# Unless we EXCLUDE j=1 (which gives Gx - Gx = 0)

# Actually: the sum excludes j=1 if we start from j=2
# Let f(x) = PROD_{j=2}^{n-1} (x - x(j*G))
# f'(Gx)/f(Gx) = SUM_{j=2}^{n-1} 1/(Gx - x(j*G))
# f(Gx) = PROD_{j=2}^{n-1} (Gx - x(j*G))

prod_diff_s = 1
for j in range(2, n_s):
    P_j = scalar_mult(j, G_s, p_s)
    if P_j:
        d = (Gx_s - P_j[0]) % p_s
        if d != 0:
            prod_diff_s = (prod_diff_s * d) % p_s
        else:
            print(f"    j={j}: Gx - x(j*G) = 0! (j*G has same x as G)")
            prod_diff_s = 0

print(f"\n  PROD(Gx - x(j*G)) for j=2..{n_s-1} = {prod_diff_s}")

# If prod = 0, there exists j such that x(j*G) = Gx, meaning j*G = ±G
# That's j = 1 (excluded) or j = n-1 (which gives -G, x(-G) = Gx)
# So j = n-1 gives x = Gx, making the product 0!
print(f"  x((n-1)*G) = x(-G) = Gx = {Gx_s}? ", end="")
neg_G_s = scalar_mult(n_s - 1, G_s, p_s)
print(f"{neg_G_s[0] == Gx_s} (x = {neg_G_s[0]})")

# So we need to exclude BOTH j=1 AND j=n-1
sum_inv_diff_inner = 0
prod_diff_inner = 1
for j in range(2, n_s - 1):  # exclude j=1 and j=n-1
    P_j = scalar_mult(j, G_s, p_s)
    if P_j:
        d = (Gx_s - P_j[0]) % p_s
        if d != 0:
            sum_inv_diff_inner = (sum_inv_diff_inner + modinv(d, p_s)) % p_s
            prod_diff_inner = (prod_diff_inner * d) % p_s

print(f"\n  Excluding j=1,{n_s-1}:")
print(f"  SUM 1/(Gx-x_j) for j=2..{n_s-2} = {sum_inv_diff_inner}")
print(f"  PROD(Gx-x_j) for j=2..{n_s-2} = {prod_diff_inner}")

# =================================================================
# PART 8: Does k mod 3 bias persist on curves WITHOUT j=3 symmetry?
# =================================================================
print(f"\n\n[8] CONTROLE: VIES MOD 3 EM y^2 = x^3 + ax + b (a != 0)")
print("-" * 50)
print(f"  If a != 0, the x^3 symmetry is BROKEN.")
print(f"  The cube root endomorphism does NOT exist.")

# Use y^2 = x^3 + x + 1 (a=1, b=1) and y^2 = x^3 + 2x + 3
for a_val, b_val in [(1, 1), (2, 3), (5, 2)]:
    for p_s in [1009, 3001]:
        n_s = count_points(p_s, b_val, a_val)
        G_s = None
        for x in range(p_s):
            rhs = (x*x*x + a_val*x + b_val) % p_s
            for y in range(p_s):
                if (y*y) % p_s == rhs:
                    pt = (x, y)
                    if scalar_mult(n_s, pt, p_s) is None:
                        G_s = pt
                        break
            if G_s: break
        
        if G_s is None: continue
        
        Gx_s = G_s[0]
        P = G_s
        q1_mod3 = defaultdict(list)
        
        for k in range(1, min(n_s, 1000)):
            diff = (Gx_s - P[0]) % p_s
            if diff > 0:
                cf = cf_quotients(diff, p_s, 5)
                if len(cf) > 1:
                    q1_mod3[k % 3].append(cf[1])
            P = ec_add(P, G_s, p_s)
        
        avgs = {r: sum(v)/len(v) if v else 0 for r, v in q1_mod3.items()}
        max_r = max(avgs.values())
        min_r = min(v for v in avgs.values() if v > 0)
        ratio = max_r / min_r if min_r > 0 else 0
        
        print(f"  y^2=x^3+{a_val}x+{b_val} mod {p_s} (n={n_s}): ", end="")
        for r in range(3):
            print(f"r{r}={avgs.get(r,0):5.1f} ", end="")
        print(f" ratio={ratio:.2f}")

# =================================================================
# PART 9: If bias is from endomorphism, test mod lambda (eigenvalue)
# =================================================================
print(f"\n\n[9] VIES MOD lambda — O ENDOMORFISMO GLV")
print("-" * 50)

n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
lam_endo = 0x5363AD4CC05C30E0A5261C028812645A122E22EA20816678DF02967C1B23BD72

print(f"  lambda mod 3 = {lam_endo % 3}")
print(f"  lambda mod 6 = {lam_endo % 6}")
print(f"  lambda mod 9 = {lam_endo % 9}")

# k mod 3 classes under multiplication by lambda:
# If k ≡ 0 mod 3: lambda*k ≡ 0 mod 3 (still 0)
# If k ≡ 1 mod 3: lambda*k ≡ lambda mod 3
# If k ≡ 2 mod 3: lambda*k ≡ 2*lambda mod 3

for k_test in range(1, 10):
    lk = (lam_endo * k_test) % n_order
    print(f"  k={k_test}: k mod 3 = {k_test % 3}, "
          f"lam*k mod 3 = {lk % 3}, "
          f"lam^2*k mod 3 = {(lam_endo*lk) % n_order % 3}")

# The KEY: does the endomorphism permute the mod 3 classes?
print(f"\n  Permutation of mod 3 classes under lambda:")
for r in range(3):
    lr = (lam_endo * r) % 3
    l2r = (lam_endo * lam_endo * r) % 3
    print(f"    {r} -> {lr} -> {l2r}")

# =================================================================
# PART 10: The omega * x transformation and diff
# =================================================================
print(f"\n\n[10] TRANSFORMACAO omega*x E SEU EFEITO EM diff")
print("-" * 50)

omega = pow(2, (p-1)//3, p)

# For k*G = (x, y), phi(k*G) = (omega*x, y) = lambda*k * G
# diff(k) = Gx - x(k*G) = Gx - x
# diff(lambda*k) = Gx - x(lambda*k*G) = Gx - omega*x

# The RATIO diff(lambda*k)/diff(k) = (Gx - omega*x)/(Gx - x)
# This depends on x(k*G)!

print(f"  Ratio diff(lam*k)/diff(k) for various k:")
for k in range(2, 15):
    kG = scalar_mult(k, G, p)
    x_k = kG[0]
    
    diff_k = (Gx - x_k) % p
    diff_lk = (Gx - (omega * x_k) % p) % p
    
    if diff_k != 0:
        ratio = (diff_lk * modinv(diff_k, p)) % p
        # Is this ratio related to omega?
        # (Gx - omega*x)/(Gx - x) = (Gx - omega*x)/(Gx - x)
        # If x << Gx: ≈ 1
        # If x >> Gx: ≈ omega
        # In general: (Gx - omega*x)/(Gx - x)
        
        # Check: ratio = (omega - 1)*x / (Gx - x) + ... ?
        # Gx - omega*x = (Gx - x) + (1-omega)*x = (Gx-x) + x*(1-omega)
        # So ratio = 1 + x*(1-omega)/(Gx-x) = 1 - x*(omega-1)*inv(Gx-x)
        predicted = (1 - x_k * (omega - 1) % p * modinv(diff_k, p)) % p
        
        print(f"    k={k}: ratio = 1 - x*(w-1)/diff? {ratio == predicted}  "
              f"ratio bits: {ratio.bit_length()}")

# This ratio is NOT constant — it depends on x(k*G)
# So diff(lambda*k) and diff(k) are related but not by a simple scaling

# HOWEVER: the CF of diff(k) and diff(lambda*k) might have related q1 values
# because the ratio is "close to" something special
print(f"\n  q1 of diff(k) vs diff(lam*k):")
for k in range(2, 20):
    kG = scalar_mult(k, G, p)
    diff_k = (Gx - kG[0]) % p
    
    lk = (lam_endo * k) % n_order
    lkG = scalar_mult(lk, G, p)
    diff_lk = (Gx - lkG[0]) % p
    
    cf_k = cf_quotients(diff_k, p, 4)
    cf_lk = cf_quotients(diff_lk, p, 4)
    
    q1_k = cf_k[1] if len(cf_k) > 1 else -1
    q1_lk = cf_lk[1] if len(cf_lk) > 1 else -1
    
    print(f"    k={k:3d} (mod3={k%3}): q1={q1_k:4d}   "
          f"lam*k (mod3={lk%3}): q1={q1_lk:4d}")

print(f"\n{'='*70}")
print("CONCLUSOES DO EXP 16")
print(f"{'='*70}")
