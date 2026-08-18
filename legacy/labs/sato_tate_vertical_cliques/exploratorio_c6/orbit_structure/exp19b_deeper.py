"""
Exp 19b: APROFUNDAMENTO DAS DIREÇÕES PROMISSORAS

Do Exp 19:
- DIREÇÃO A: Chunk S(2M)-S(M) não tem padrão simples em R_M, R_2M
- DIREÇÃO B: Zero conflitos (boundaries ÚNICAS) — significando que F existe em princípio!
             MAS: o grupo é pequeno (n=79), boundaries são únicas por acidente.
             Vamos testar com p maior.
- DIREÇÃO C: Σ(t-1), Σ 1/t, nenhuma telescopa
- DIREÇÃO D: d_{m+n}/d_m*d_n não é constante
- DIREÇÃO E: S₀=S₁ (!), identidade E3 precisa correção (ω no grupo, não genérico)

FOCO AGORA:
1. Corrigir e verificar a decomposição E (a identidade 1+ω+ω²=0 é sobre F_p, não mod n)
2. Investigar a fórmula de "soma via adição": 
   S_{P}(M) = Σ_{k=1}^{M} 1/(Gx - x(P+kG)) e como se relaciona com S(M)
3. Baby-step / Giant-step para somas: computar S em O(√M) em vez de O(M)?
"""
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
def ec_neg(P, p):
    if P is None: return None
    return (P[0], (-P[1]) % p)
def scalar_mult(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p)
        k >>= 1
    return R

# Setup: p=997, bigger curve
p = 997; b = 7
n = 1
for x in range(p):
    rhs = (x**3 + b) % p
    if rhs == 0: n += 1
    elif pow(rhs, (p-1)//2, p) == 1: n += 2
G = None
for x in range(p):
    rhs = (x**3 + b) % p
    for y in range(p):
        if (y*y) % p == rhs:
            if scalar_mult(n, (x,y), p) is None:
                G = (x, y); break
    if G: break
Gx, Gy = G
print(f"p={p}, n={n}, G={G}")

# Compute orbit
orbit = {}
P = G
for j in range(1, n):
    if P is None: break
    orbit[j] = P
    P = ec_add(P, G, p)

# Compute t_j and S(M) directly
t_val = {}
S_val = {}
running = 0
for j in range(2, n-1):
    if j in orbit:
        diff = (Gx - orbit[j][0]) % p
        if diff != 0:
            t_val[j] = modinv(diff, p)
            running = (running + t_val[j]) % p
            S_val[j] = running

print(f"Computed {len(t_val)} terms, S up to M={max(S_val.keys())}")

# =====================================================================
print(f"\n{'='*70}")
print("TESTE 1: BABY-STEP GIANT-STEP PARA SOMAS")
print(f"{'='*70}")
# 
# Idea: S(M) = Σ_{j=2}^{M} 1/(Gx - x(j·G))
#
# Partition [2, M] into blocks of size B = √M
# Block i: [2+i·B, 2+(i+1)·B-1]
# 
# S(M) = Σ_i BlockSum_i
# BlockSum_i = Σ_{k=0}^{B-1} 1/(Gx - x((2+i·B+k)·G))
#            = Σ_{k=0}^{B-1} 1/(Gx - x(P_i + k·G))   where P_i = (2+i·B)·G
#
# Key: if we precompute k·G for k=0..B-1 (baby steps),
# and P_i for each block (giant steps, each is P_{i-1}+B·G),
# then each term requires an EC addition P_i + k·G and an evaluation.
#
# Cost: O(B) precomputation + O(M/B) giant steps × O(B) baby steps per block
#     = O(B + M) ... this is still O(M)!
#
# BUT: if we can express BlockSum_i as a POLYNOMIAL evaluated at P_i,
# then each block is O(1) to compute, giving O(√M) total.
#
# BlockSum_i = Σ_{k=0}^{B-1} 1/(Gx - x(P+k·G))
# where P = P_i
#
# x(P+k·G) = λ² - x_P - x_{kG}  where λ = (y_P - y_{kG})/(x_P - x_{kG})
# 
# 1/(Gx - x(P+k·G)) = 1/(Gx - λ² + x_P + x_{kG})
#                    = 1/(Gx + x_P + x_{kG} - (y_P-y_{kG})²/(x_P-x_{kG})²)
#                    = (x_P-x_{kG})² / [(Gx+x_P+x_{kG})(x_P-x_{kG})² - (y_P-y_{kG})²]
#
# Let me denote u = x_{kG}, v = y_{kG}, a = x_P, c = y_P
# Denom = (Gx+a+u)(a-u)² - (c-v)²
#       = (Gx+a+u)(a²-2au+u²) - (c²-2cv+v²)
#       = (Gx+a)a² - 2a(Gx+a)u + (Gx+a)u² + a²u - 2au² + u³ - c² + 2cv - v²
#
# This is polynomial in (u, v). Since v² = u³+7, we can eliminate v²:
# Denom (mod v²=u³+7):
#   = terms... complicated but degree ≤ 3 in u,v
#
# The SUM is: Σ_{k} (a-u_k)² / Denom(u_k, v_k)
# 
# This is a sum of rational functions evaluated at known points (baby steps).
# If we precompute Σ u_k^j, Σ u_k^j·v_k, Σ u_k^j/Denom(u_k), etc.,
# we might factor the sum.
#
# But the denominator depends on (u_k, v_k) AND (a, c), so we can't 
# precompute a universal polynomial evaluation.
#
# UNLESS: we use polynomial multipoint evaluation techniques.
# Given N points and a degree-d polynomial, evaluation at all N points costs O(N log² N).
# But constructing the polynomial from the sum requires more thought.

# Let me just verify the BSGS decomposition works correctly:
B = 10
M_test = 50

# Baby steps: precompute k·G for k=0..B-1
baby = {}
for k in range(B):
    kG = scalar_mult(k, G, p) if k > 0 else None
    baby[k] = kG

# Giant step: B·G
BG = scalar_mult(B, G, p)

# Compute S(M_test) via BSGS blocks
S_bsgs = 0
P_i = scalar_mult(2, G, p)  # Start at 2·G

for block in range((M_test - 1) // B + 1):
    # Compute Σ_{k=0}^{B-1} 1/(Gx - x(P_i + k·G)) for this block
    for k in range(B):
        j = 2 + block * B + k
        if j > M_test: break
        
        # P_i + k·G
        PkG = ec_add(P_i, baby[k], p) if k > 0 else P_i
        if PkG is not None:
            diff = (Gx - PkG[0]) % p
            if diff != 0:
                S_bsgs = (S_bsgs + modinv(diff, p)) % p
    
    # Advance P_i by B·G
    P_i = ec_add(P_i, BG, p)

S_direct = S_val.get(M_test, "N/A")
print(f"\n  BSGS verification (M={M_test}, B={B}):")
print(f"    S_bsgs  = {S_bsgs}")
print(f"    S_direct = {S_direct}")
print(f"    Match = {S_bsgs == S_direct}")

# =====================================================================
print(f"\n{'='*70}")
print("TESTE 2: BLOCK SUM COMO FUNÇÃO RACIONAL DE P")
print(f"{'='*70}")

# For each block starting at P, compute BlockSum(P) = Σ_{k=0}^{B-1} 1/(Gx - x(P+kG))
# Question: is BlockSum(P) a rational function of (x_P, y_P)?
# If so, what's its degree?

# Compute BlockSum for many different starting points P
B = 5
block_data = []
for start_j in range(2, 200, 3):
    P_start = scalar_mult(start_j, G, p) if start_j in orbit else scalar_mult(start_j, G, p)
    if P_start is None: continue
    
    bs = 0
    for k in range(B):
        PkG = ec_add(P_start, baby[k] if k < len(baby) else scalar_mult(k, G, p), p)
        if PkG is None: PkG = P_start if k == 0 else scalar_mult(start_j + k, G, p)
        if PkG is not None:
            diff = (Gx - PkG[0]) % p
            if diff != 0:
                bs = (bs + modinv(diff, p)) % p
    
    block_data.append((P_start[0], P_start[1], bs))

# Check if bs is a rational function of (x_P, y_P) of low degree
# bs = (a₀ + a₁x + a₂x² + ... + b₁y + b₂xy + ...) / (c₀ + c₁x + ...)
# The simplest check: is bs a polynomial in x_P of degree ≤ d?

print(f"\n  Block size B={B}, computed {len(block_data)} block sums")
print(f"  Sample: x_P, y_P, BlockSum(P)")
for i in range(min(10, len(block_data))):
    x_p, y_p, bs = block_data[i]
    print(f"    ({x_p:3d}, {y_p:3d}) → {bs:3d}")

# =====================================================================
print(f"\n{'='*70}")
print("TESTE 3: SOMA TOTAL DO GRUPO E RELAÇÃO COM #E")
print(f"{'='*70}")

# For the FULL group: S_total = Σ_{j=1}^{n-1} 1/(Gx - x(j·G))
# But x(1·G) = Gx, so j=1 diverges! And x((n-1)·G) = x(-G) = Gx, diverge também.
# Sem esses termos: Σ_{j=2}^{n-2} = S(n-2)

S_total = S_val.get(n-2, None)
print(f"  S(n-2) = Σ_{{j=2}}^{{{n-2}}} 1/(Gx-x_j) = {S_total}")

# Is this related to known quantities?
# In the theory of elliptic curves over F_p:
# The formal group logarithm has: log_E(t) = t + (a₁/2)t² + ...
# The derivative at the identity gives the "Hasse invariant"
#
# Also: f(x) = PROD_{j=2}^{n-2} (x - x(j·G)) 
# f'(Gx)/f(Gx) = S_total
# f(Gx) = PROD(Gx - x_j) = known from ψ telescoping

# Check if S_total = 0 (sum of reciprocals over full group minus ±G)
print(f"\n  S_total = {S_total}")
print(f"  S_total == 0? {S_total == 0}")

# Check: is S_total related to Gy?
if S_total != 0:
    ratio_gy = (S_total * modinv(Gy, p)) % p
    print(f"  S_total / Gy = {ratio_gy}")
    print(f"  S_total / (2Gy) = {(S_total * modinv(2*Gy % p, p)) % p}")
    print(f"  S_total * Gx = {(S_total * Gx) % p}")
    # Check vs n
    n_mod_p = n % p
    print(f"  n mod p = {n_mod_p}")
    print(f"  S_total == n-2 mod p? {S_total == (n-2) % p}")
    print(f"  S_total == -2 mod p? {S_total == (-2) % p}")
    print(f"  -2 mod p = {(-2) % p}")

# =====================================================================
print(f"\n{'='*70}")
print("TESTE 4: DERIVADA LOGARÍTMICA DE ψ_n")
print(f"{'='*70}")

# The division polynomial ψ_n(x) has zeros at x(k·G) for k=1..n-1 (when n=ord(G))
# Wait, that's not right. ψ_n as a polynomial in x has zeros at x(T) where T is n-torsion.
# But ψ_n(G) is the EVALUATION of the polynomial at G, which is a number in F_p.
#
# Different concept: consider the polynomial 
#   Φ(x) = PROD_{j=2}^{M} (x - x(j·G))
# whose roots are orbit points.
# 
# We showed: S(M) = Φ'(Gx)/Φ(Gx)
# And: Φ(Gx) = ψ₁·ψ_{M+1}/(ψ₂·ψ_M) (computable in O(log M))
#
# Question: Φ(x) as a polynomial — can we compute Φ'(x) at x=Gx
# without knowing Φ itself?
#
# Note: Φ(x) = PROD_{j=2}^{M} (x - x_j)
# where x_j are determined by the curve and G.
# Φ(x) is NOT equal to ψ_M(x) or ψ_{M+1}(x) as polynomials.
# ψ_M has roots at x(T) where [M]T = O (M-torsion).
# Φ has roots at x(j·G) for j=2..M (orbit points, NOT torsion points).
#
# However: ψ_n(P) = 0 iff [n]P = O, i.e., P is n-torsion.
# x(j·G) = Gx - ψ_{j-1}·ψ_{j+1}/ψ_j² (as values at G)
#
# So: Φ(x) = PROD (x - Gx + ψ_{j-1}ψ_{j+1}/ψ_j²)
#
# Setting u = x - Gx: Φ(Gx+u) = PROD (u + d_j) where d_j = ψ_{j-1}ψ_{j+1}/ψ_j²
# Φ(Gx) = PROD d_j ← KNOWN (telescopes)
# Φ'(Gx) = Σ PROD_{i≠j} d_i = PROD d_j · Σ 1/d_j = Φ(Gx) · S(M) ← CIRCULAR
#
# But: the polynomial Φ(Gx+u) = Σ_{k=0}^{M-1} e_{M-1-k} · u^k
# where e_k are elementary symmetric polynomials of {d_j}
# e_0 = 1
# e_1 = Σ d_j ← this is what we're after!
# e_2 = Σ_{i<j} d_i·d_j
# ...
# e_{M-1} = PROD d_j ← KNOWN
#
# Φ'(Gx) = coefficient of u¹ in Φ(Gx+u) · (M-1) ... actually:
# Φ'(Gx) = [dΦ/du](u=0) = e_{M-2} · 1 + ... hmm
#
# Newton's identities: p_k = Σ d_j^k
# p_1 = e_1
# p_2 = e_1·p_1 - 2·e_2
# p_1·e_{M-1} = S(M) · PROD d_j = Φ'(Gx)
#
# So computing S(M) is equivalent to computing e_1 = Σ d_j = Σ ψ_{j-1}ψ_{j+1}/ψ_j²
# which is Σ 1/t_j = Σ (Gx - x_j)

# Wait! Σ d_j = Σ (Gx - x_j) = M·Gx - Σ x_j
# And Σ x_j is the power sum p_1 of the orbit!
# We KNOW that for the FULL group (all j=1..n-1): Σ x_j = 0 (Vieta/Newton)
# For PARTIAL orbits: Σ_{j=2}^{M} x_j is unknown.

print(f"  KEY OBSERVATION:")
print(f"  Σ d_j = Σ (Gx - x_j) = M·Gx - Σ x_j")
print(f"  Σ 1/d_j = S(M) — what we want")
print(f"  PROD d_j = known via ψ telescoping")
print(f"")
print(f"  These are e₁, S(M)=e₁·e_{{M-1}}/e_{{M-1}} (circular), PROD=e_{{M-1}}")

# But compute Σ d_j = Σ (Gx - x_j) and Σ x_j to verify
sum_x = 0
sum_d = 0
for j in range(2, 50):
    if j in orbit:
        sum_x = (sum_x + orbit[j][0]) % p
        d_j = (Gx - orbit[j][0]) % p
        sum_d = (sum_d + d_j) % p

M_test = 49
print(f"\n  For M=2..{M_test}:")
print(f"  Σ x_j = {sum_x}")
print(f"  Σ d_j = {sum_d}")
print(f"  {M_test-1}·Gx = {(M_test-1)*Gx % p}")
print(f"  M·Gx - Σx_j = {((M_test-1)*Gx - sum_x) % p}")
print(f"  Match: {sum_d == ((M_test-1)*Gx - sum_x) % p}")
print(f"")
print(f"  Σ d_j is e₁ — the SUM of the d values (computable in O(M))")
print(f"  S(M) = Σ 1/d_j — the SUM of RECIPROCALS (what we need)")
print(f"  PROD d_j = e_{{M-1}} — computable in O(log M)")

# =====================================================================
print(f"\n{'='*70}")
print("TESTE 5: S_total PARA VARIAS CURVAS")
print(f"{'='*70}")

# Check if S_total = Σ_{j=2}^{n-2} 1/(Gx-x_j) has a universal value
for p_test in [97, 199, 503, 997]:
    b_test = 7
    n_test = 1
    for x in range(p_test):
        rhs = (x**3 + b_test) % p_test
        if rhs == 0: n_test += 1
        elif pow(rhs, (p_test-1)//2, p_test) == 1: n_test += 2
    
    G_test = None
    for x in range(p_test):
        rhs = (x**3 + b_test) % p_test
        for y in range(p_test):
            if (y*y) % p_test == rhs:
                if scalar_mult(n_test, (x,y), p_test) is None:
                    G_test = (x,y); break
        if G_test: break
    
    if G_test is None: 
        print(f"  p={p_test}: no generator found")
        continue
    
    Gx_t, Gy_t = G_test
    S_t = 0
    P_t = ec_add(G_test, G_test, p_test)  # Start at 2G
    for j in range(2, n_test - 1):
        if P_t is None: break
        diff = (Gx_t - P_t[0]) % p_test
        if diff != 0:
            S_t = (S_t + modinv(diff, p_test)) % p_test
        P_t = ec_add(P_t, G_test, p_test)
    
    neg2_mod = (-2) % p_test
    print(f"  p={p_test:4d}, n={n_test:4d}, S_total={S_t:4d}, -2 mod p={neg2_mod:4d}, "
          f"S==-2? {S_t==neg2_mod}, S==0? {S_t==0}, S==n-2? {S_t==(n_test-2)%p_test}")

# =====================================================================
print(f"\n{'='*70}")
print("CONCLUSÕES")
print(f"{'='*70}")
