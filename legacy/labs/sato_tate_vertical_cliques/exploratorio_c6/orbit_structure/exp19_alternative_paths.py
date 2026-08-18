"""
Exp 19: CAMINHOS ALTERNATIVOS PARA A PONTE PROD→SUM

IDEIA CENTRAL: não precisamos de "log" genérico.
Precisamos de uma identidade ESPECÍFICA para Σ ψ_j²/(ψ_{j-1}·ψ_{j+1}).

DIREÇÃO A: DOUBLING FORMULA
  Se S(2M) = f(S(M), ψ_M, ψ_{M+1}, ψ_{2M}, ψ_{2M+1})
  para alguma função f, então S é computável em O(log² M).

  Analogia: scalar_mult computa k·G em O(log k) pulando de m para 2m.
  Se pudéssemos "acumular" a soma durante o mesmo doubling ladder...

DIREÇÃO B: CHUNK SUM
  Se Σ_{j=a}^{b} t_j = F(ψ_{a-1}, ψ_a, ψ_b, ψ_{b+1}) — forma fechada
  para qualquer sub-intervalo [a,b], então por binary splitting:
  S(M) = F(window_0) + F(window_{M/2}) em O(log M) chamadas de F.

DIREÇÃO C: RELAÇÃO COM PAIRING (Miller's algorithm)
  Miller's algorithm acumula PRODUTO ao longo do doubling chain.
  Podemos modificar para acumular SOMA?

DIREÇÃO D: RECORRÊNCIA NÃO-LINEAR em S
  Talvez S(M) satisfaça: S(M)² = g(ψ_M, ...) ?
  Ou alguma relação diferencial: S(M+1)·S(M-1) = h(S(M), ψ)?

DIREÇÃO E: DECOMPOSIÇÃO ADITIVA VIA ENDOMORFISMO
  Com ω³ = 1 mod p, o endomorfismo φ(x,y)=(ωx,y) parti o grupo em 3 classes.
  Σ_{j} 1/(Gx-x_j) pode se decompor em 3 sub-somas com simetria.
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

def scalar_mult(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p)
        k >>= 1
    return R

def compute_psi(G, p, b, max_m):
    x, y = G
    psi = {0: 0, 1: 1}
    psi[2] = (2 * y) % p
    psi[3] = (3 * pow(x, 4, p) + 12*b*x) % p
    psi[4] = (4 * y * (pow(x, 6, p) + 20*b*pow(x, 3, p) - 8*b*b)) % p
    inv_2y = modinv(2*y, p)
    for target in range(5, max_m + 1):
        if target in psi: continue
        if target % 2 == 1:
            m = (target - 1) // 2
            if all(n in psi for n in [m-1, m, m+1, m+2]):
                psi[target] = (psi[m+2]*pow(psi[m],3,p) - psi[m-1]*pow(psi[m+1],3,p)) % p
                continue
        m = target // 2
        if all(n in psi for n in [m-2, m-1, m, m+1, m+2]):
            inner = (psi[m+2]*pow(psi[m-1],2,p) - psi[m-2]*pow(psi[m+1],2,p)) % p
            psi[target] = (psi[m] * inv_2y % p * inner) % p
    return psi

# ======================================================================
print("=" * 70)
print("EXP 19: CAMINHOS ALTERNATIVOS PROD→SUM")
print("=" * 70)

# Setup: small curve p=97
p_s = 97; b_s = 7
n_s = 1
for x in range(p_s):
    rhs = (x**3 + b_s) % p_s
    if rhs == 0: n_s += 1
    elif pow(rhs, (p_s-1)//2, p_s) == 1: n_s += 2

G_s = None
for x in range(p_s):
    rhs = (x**3 + b_s) % p_s
    for y in range(p_s):
        if (y*y) % p_s == rhs:
            pt = (x, y)
            if scalar_mult(n_s, pt, p_s) is None:
                G_s = pt; break
    if G_s: break

Gx_s, Gy_s = G_s
print(f"  p={p_s}, n={n_s}, G={G_s}")

psi = compute_psi(G_s, p_s, b_s, n_s + 5)

# Compute ALL t_j and partial sums
t = {}
S = {}
running = 0
for j in range(2, n_s - 1):
    if j in psi and j-1 in psi and j+1 in psi:
        if psi[j-1] != 0 and psi[j+1] != 0:
            t[j] = (psi[j]**2 * modinv(psi[j-1]*psi[j+1] % p_s, p_s)) % p_s
            running = (running + t[j]) % p_s
            S[j] = running

# ======================================================================
# DIREÇÃO A: DOUBLING FORMULA
# ======================================================================
print(f"\n{'='*70}")
print("DIREÇÃO A: DOUBLING FORMULA — S(2M) = f(S(M), ψ window)?")
print(f"{'='*70}")

# For each M, compute "chunk" = S(2M) - S(M) = Σ_{j=M+1}^{2M} t_j
# and check if it depends ONLY on ψ values at M and 2M

print(f"\n[A1] Chunk sum Σ_{{j=M+1}}^{{2M}} t_j vs ψ window")
print("-" * 50)

for M in range(3, 30):
    if M not in S or 2*M not in S: continue
    chunk = (S[2*M] - S[M]) % p_s
    
    # Available at window M: ψ_{M-1}, ψ_M, ψ_{M+1}, ψ_{M+2}
    # Available at window 2M: ψ_{2M-1}, ψ_{2M}, ψ_{2M+1}, ψ_{2M+2}
    if all(k in psi for k in [M-1, M, M+1, M+2, 2*M-1, 2*M, 2*M+1, 2*M+2]):
        # Try: chunk = (ψ_{2M+1}/ψ_{2M} - ψ_{M+1}/ψ_M) * constant?
        r_M = (psi[M+1] * modinv(psi[M], p_s)) % p_s
        r_2M = (psi[2*M+1] * modinv(psi[2*M], p_s)) % p_s
        
        # Try: chunk = a * (r_2M - r_M) + b * (1/r_2M - 1/r_M) + c
        # For M=3,4,5: solve 3 equations
        if M == 3:
            vals = []
            for m in [3, 4, 5]:
                if m in S and 2*m in S:
                    ch = (S[2*m] - S[m]) % p_s
                    rm = (psi[m+1]*modinv(psi[m],p_s)) % p_s
                    r2m = (psi[2*m+1]*modinv(psi[2*m],p_s)) % p_s
                    irm = modinv(rm, p_s)
                    ir2m = modinv(r2m, p_s)
                    vals.append((ch, (r2m-rm)%p_s, (ir2m-irm)%p_s))
            
            if len(vals) == 3:
                print(f"  System for chunk = a*(R_2M-R_M) + b*(1/R_2M-1/R_M) + c:")
                for i, (ch, dr, dir_) in enumerate(vals):
                    print(f"    M={3+i}: chunk={ch}, dR={dr}, d(1/R)={dir_}")

        if M <= 10:
            print(f"  M={M:2d}: chunk={chunk:3d}, R_M={r_M:3d}, R_2M={r_2M:3d}")

# ======================================================================
# DIREÇÃO B: CHUNK SUM — F(ψ_a, ψ_b) para [a,b] ARBITRÁRIO
# ======================================================================
print(f"\n\n{'='*70}")
print("DIREÇÃO B: CHUNK SUM — Σ_{{a}}^{{b}} t_j = F(ψ_a, ψ_b)?")
print(f"{'='*70}")

# For each (a, b), compute Σ_{j=a}^{b} t_j
# and check if it depends only on "boundary" ψ values

# Compute chunk sums for all pairs with small b-a
print(f"\n[B1] Chunk[a,b] vs boundary ψ values")
print("-" * 50)

# For fixed width w, compute chunk[a, a+w] for many a
for w in [2, 3, 5, 10]:
    chunks = {}
    boundaries = {}
    for a in range(2, min(40, n_s - w - 2)):
        b = a + w
        if all(j in t for j in range(a, b+1)):
            ch = sum(t[j] for j in range(a, b+1)) % p_s
            chunks[(a,b)] = ch
            # Boundary: ψ_{a-1}, ψ_a, ψ_b, ψ_{b+1}
            if all(k in psi for k in [a-1, a, b, b+1]):
                boundaries[(a,b)] = (psi[a-1], psi[a], psi[b], psi[b+1])
    
    # Check if same boundaries give same chunk
    # Group by boundaries
    by_boundary = {}
    for (a,b), bnd in boundaries.items():
        if bnd not in by_boundary:
            by_boundary[bnd] = []
        by_boundary[bnd].append(((a,b), chunks[(a,b)]))
    
    conflicts = 0
    for bnd, entries in by_boundary.items():
        vals = set(ch for _, ch in entries)
        if len(vals) > 1:
            conflicts += 1
    
    print(f"  w={w:2d}: {len(chunks)} chunks, {len(by_boundary)} distinct boundaries, "
          f"conflicts={conflicts}")

# ======================================================================
# DIREÇÃO C: TELESCOPING COM PESOS
# ======================================================================
print(f"\n\n{'='*70}")
print("DIREÇÃO C: EXISTE OUTRA SOMA QUE TELESCOPA?")
print(f"{'='*70}")

# We know:
# Σ t_j = Σ R_{j-1}/R_j         does NOT telescope
# Σ 1/R_{j-1} - 1/R_j           DOES telescope (Wronskian)  
# PROD R_{j-1}/R_j               DOES telescope
#
# Can we find weights w_j such that Σ w_j · t_j telescopes?
# And then relate Σ t_j to Σ w_j · t_j?

# Or: does Σ t_j² telescope?
# Or: does Σ t_j · j telescope? (weighted sum)

R = {}
for j in range(1, max(psi.keys())):
    if j in psi and j+1 in psi and psi[j] != 0:
        R[j] = (psi[j+1] * modinv(psi[j], p_s)) % p_s

print(f"\n[C1] Outras somas que telescopam?")
print("-" * 50)

# Σ t_j² = Σ (R_{j-1}/R_j)²
running_sq = 0
running_cube = 0
running_weighted = 0

for j in sorted(t.keys()):
    running_sq = (running_sq + t[j]*t[j]) % p_s
    running_cube = (running_cube + t[j]*t[j]*t[j]) % p_s
    running_weighted = (running_weighted + t[j]*j) % p_s
    
    if j <= 20:
        # Check if running_sq has a simple form in ψ
        if j in psi and j+1 in psi and psi[j] != 0 and psi[j+1] != 0:
            pass  # collect data

# Σ (R_{j-1}/R_j)^2 = Σ R_{j-1}^2/R_j^2
# Does NOT telescope obviously, since (a/b)^2 is not a/b - c/d

# BUT: Σ (R_{j-1}/R_j - 1) telescopes if R_{j-1}/R_j - 1 = f(j) - f(j+1)
# R_{j-1}/R_j - 1 = (R_{j-1} - R_j)/R_j
# For this to telescope: (R_{j-1}-R_j)/R_j = f(j) - f(j+1)
# => R_{j-1}/R_j = 1 + f(j) - f(j+1) = t_j
# => f(j) = Σ_{k>=j} (t_k - 1)... this is circular

# Let's try: Σ (t_j - 1) and Σ 1/t_j
running_t_minus_1 = 0
running_inv_t = 0

for j in sorted(t.keys()):
    running_t_minus_1 = (running_t_minus_1 + t[j] - 1) % p_s
    if t[j] != 0:
        running_inv_t = (running_inv_t + modinv(t[j], p_s)) % p_s
    
    if j <= 20:
        # 1/t_j = R_j/R_{j-1}
        # Σ R_j/R_{j-1} = ?
        # This is PROD t_j summed in reverse... no
        pass

print(f"  Σ(t_j - 1) for j=2..{max(t.keys())}: {running_t_minus_1}")
print(f"  Σ 1/t_j for j=2..{max(t.keys())}: {running_inv_t}")
print(f"  Σ t_j for j=2..{max(t.keys())}: {S[max(S.keys())]}")

# ======================================================================
# DIREÇÃO D: SOMOS IDENTITY FOR EDS
# ======================================================================
print(f"\n\n{'='*70}")
print("DIREÇÃO D: IDENTIDADES SOMOS/EDS")
print(f"{'='*70}")

# EDS satisfies: ψ_{m+n}·ψ_{m-n} = ψ_{m+1}·ψ_{m-1}·ψ_n² - ψ_{n+1}·ψ_{n-1}·ψ_m²
# Setting n=1: ψ_{m+1}·ψ_{m-1} = ψ_{m+1}·ψ_{m-1}·1 - ψ_2·ψ_0·ψ_m² = (trivial since ψ_0=0)

# Setting m=n: ψ_{2n}·ψ_0 = ψ_{n+1}·ψ_{n-1}·ψ_n² - ψ_{n+1}·ψ_{n-1}·ψ_n² = 0
# Trivial.

# Let's verify the general identity and see what it gives us
print(f"\n[D1] EDS identity: ψ_{{m+n}}·ψ_{{m-n}} = ψ_{{m+1}}·ψ_{{m-1}}·ψ_n² - ψ_{{n+1}}·ψ_{{n-1}}·ψ_m²")
for m in range(4, 15):
    for n in range(2, m):
        if all(k in psi for k in [m+n, m-n, m+1, m-1, n, n+1, n-1, m]):
            lhs = (psi[m+n] * psi[m-n]) % p_s
            rhs = (psi[m+1]*psi[m-1]*psi[n]**2 - psi[n+1]*psi[n-1]*psi[m]**2) % p_s
            if lhs != rhs and m <= 8:
                print(f"    m={m},n={n}: MISMATCH! lhs={lhs}, rhs={rhs}")

# The identity gives us: ψ_{m+n} in terms of ψ at m, n, m±1, n±1
# This means we can SPLIT the computation of ψ_{m+n} if we know windows at m and n.

# KEY INSIGHT: our sum is S(M) = Σ_{j=2}^{M} ψ_j²/(ψ_{j-1}·ψ_{j+1})
# = Σ_{j=2}^{M} 1/(ψ_{j+1}·ψ_{j-1}/ψ_j² )
# = Σ_{j=2}^{M} 1/d_j where d_j = Gx - x(j·G)
#
# d_j = ψ_{j-1}·ψ_{j+1}/ψ_j²
#
# The EDS identity gives:
# ψ_{j+1}·ψ_{j-1} = ψ_{j+1}·ψ_{j-1}  (trivially with n=1)
#
# But for j = m+n: 
# d_{m+n} = ψ_{m+n-1}·ψ_{m+n+1}/ψ_{m+n}²
# We can compute ψ_{m+n} from the EDS identity.
# Can we express d_{m+n} in terms of d_m, d_n, and cross-terms?

# Let's check: is d_{m+n} = f(d_m, d_n, ...) for some simple f?
d = {}
for j in range(2, n_s - 1):
    if j in psi and j-1 in psi and j+1 in psi and psi[j] != 0:
        d[j] = (psi[j-1]*psi[j+1]*modinv(psi[j]**2 % p_s, p_s)) % p_s

print(f"\n[D2] d_{{m+n}} vs d_m, d_n?")
print("-" * 50)

for m in range(3, 10):
    for n in range(2, m):
        mn = m + n
        if m in d and n in d and mn in d:
            # Try: d_{m+n} = a*d_m*d_n + b*d_m + c*d_n + e
            # We need 4 equations. For now, just display.
            ratio = (d[mn] * modinv(d[m] * d[n] % p_s, p_s)) % p_s
            if m + n <= 12:
                print(f"    d_{m}+{n}={d[mn]:3d}, d_{m}*d_{n}={d[m]*d[n]%p_s:3d}, "
                      f"ratio={ratio:3d}")

# ======================================================================
# DIREÇÃO E: DECOMPOSIÇÃO MOD 3 VIA ENDOMORFISMO
# ======================================================================
print(f"\n\n{'='*70}")
print("DIREÇÃO E: DECOMPOSIÇÃO VIA ENDOMORFISMO ω³=1")
print(f"{'='*70}")

# ω·x(k·G) = x(λ·k·G) where λ³ ≡ 1 mod n
# The orbit decomposes into classes k mod 3 (under λ)
# S = Σ 1/(Gx - x_j) can be split:
# S₀ = Σ_{j≡0(3)} 1/(Gx - x_j)
# S₁ = Σ_{j≡1(3)} 1/(Gx - x_j)
# S₂ = Σ_{j≡2(3)} 1/(Gx - x_j)
# S = S₀ + S₁ + S₂
#
# Now: x(λ·j·G) = ω · x(j·G)
# So: 1/(Gx - x(λj·G)) = 1/(Gx - ω·x(j·G))
# 
# If j runs over class r, then λ·j runs over class (r·λ) mod 3
# λ mod 3 = 2 (on secp256k1), so:
# class 0 → class 0
# class 1 → class 2
# class 2 → class 1
#
# Therefore: S₂ = Σ_{j≡1(3)} 1/(Gx - ω·x(j·G))
# And: S₁ = Σ_{j≡2(3)} 1/(Gx - ω·x(j·G))  ... wait, need to be careful

# Let me just check: for the FULL group, does the endo give a relation?
# S_total = Σ_{j=1}^{n-1} 1/(Gx - x(j·G))
# But x((n-1)·G) = Gx, so the last term diverges!
# Actually S_total is over j=2..n-2 (excluding j where x_j = Gx)

# On the small curve:
S0 = S1 = S2 = 0
for j in sorted(t.keys()):
    if j % 3 == 0: S0 = (S0 + t[j]) % p_s
    elif j % 3 == 1: S1 = (S1 + t[j]) % p_s
    else: S2 = (S2 + t[j]) % p_s

print(f"\n[E1] Decomposição mod 3 (curva p={p_s}):")
print(f"  S₀ (j≡0 mod 3) = {S0}")
print(f"  S₁ (j≡1 mod 3) = {S1}")
print(f"  S₂ (j≡2 mod 3) = {S2}")
print(f"  S₀ + S₁ + S₂ = {(S0+S1+S2) % p_s}")
print(f"  S total        = {S[max(S.keys())]}")

# Check: is S₁ related to S₂ via ω?
# S₂ involves 1/(Gx - x(j·G)) for j≡2(3)
# Applying endo: x(λj·G) = ω·x(j·G), and λ maps {j≡1} to {j≡2}
# So S₂ = Σ_{j≡1(3)} 1/(Gx - ω·x(j·G))

# Define: T_ω = Σ_{j≡1(3)} 1/(Gx - ω·x_j)
omega = pow(2, (p_s - 1)//3, p_s)
if pow(omega, 3, p_s) != 1:
    omega = pow(omega, 2, p_s)  # try the other root

T_omega = 0
T_omega2 = 0
for j in sorted(t.keys()):
    if j % 3 == 1:
        jG = scalar_mult(j, G_s, p_s)
        if jG:
            d_omega = (Gx_s - omega * jG[0]) % p_s
            d_omega2 = (Gx_s - omega*omega % p_s * jG[0]) % p_s
            if d_omega != 0: T_omega = (T_omega + modinv(d_omega, p_s)) % p_s
            if d_omega2 != 0: T_omega2 = (T_omega2 + modinv(d_omega2, p_s)) % p_s

print(f"\n[E2] Relação via endomorfismo:")
print(f"  S₁ = Σ_{{j≡1}} 1/(Gx - x_j) = {S1}")
print(f"  T_ω = Σ_{{j≡1}} 1/(Gx - ω·x_j) = {T_omega}")
print(f"  T_ω² = Σ_{{j≡1}} 1/(Gx - ω²·x_j) = {T_omega2}")
print(f"  S₂ = {S2}")
print(f"  S₂ == T_ω? {S2 == T_omega}")

# If S₂ = T_ω, then we have:
# S = S₀ + S₁ + T_ω
# where S₁ = Σ 1/(Gx-x_j) and T_ω = Σ 1/(Gx-ω·x_j) for SAME set of j
# These are TWO evaluations of the SAME "partial fraction sum" at different ω-twists of x

# CRUCIAL: can we combine S₁ + T_ω + T_ω² into something computable?
# S₁ + T_ω + T_ω² = Σ_{j≡1(3)} [1/(Gx-x_j) + 1/(Gx-ωx_j) + 1/(Gx-ω²x_j)]
#
# Using partial fractions:
# 1/(a-x) + 1/(a-ωx) + 1/(a-ω²x) = [3a² - (1+ω+ω²)·a·x + ...] / [(a-x)(a-ωx)(a-ω²x)]
# Since 1+ω+ω² = 0:
# = 3a² / [(a-x)(a-ωx)(a-ω²x)]
# Wait, let me compute more carefully.
# (a-x)(a-ωx)(a-ω²x) = a³ - (1+ω+ω²)a²x + (ω+ω²+ω³)ax² - ω³x³
#                     = a³ - 0 + (-1)ax² - x³  (since ω³=1, 1+ω+ω²=0, ω+ω²=-1)
#                     = a³ - ax² - x³
# 
# And: 1/(a-x) + 1/(a-ωx) + 1/(a-ω²x)
# = [(a-ωx)(a-ω²x) + (a-x)(a-ω²x) + (a-x)(a-ωx)] / [(a-x)(a-ωx)(a-ω²x)]
# Numerator:
# (a-ωx)(a-ω²x) = a² - (ω+ω²)ax + ω³x² = a² + ax + x²
# (a-x)(a-ω²x) = a² - (1+ω²)ax + ω²x² = a² - (1+ω²)ax + ω²x²
# (a-x)(a-ωx) = a² - (1+ω)ax + ωx² = a² - (1+ω)ax + ωx²
# Sum = 3a² - (ω+ω²+1+ω²+1+ω)ax + (1+ω+ω²)x²
#     = 3a² - (2+2ω+2ω²)ax + 0
#     = 3a² - 2(1+ω+ω²)ax = 3a² - 0 = 3a²
#
# So: Σ [1/(a-x) + 1/(a-ωx) + 1/(a-ω²x)] = Σ 3a²/(a³-ax²-x³)
#
# With a = Gx:
# = 3Gx² / (Gx³ - Gx·x² - x³)
# = 3Gx² / (Gx³ - x³ - Gx·x²)
# = 3Gx² / [(Gx-x)(Gx²+Gx·x+x²) - Gx·x²]
# = 3Gx² / [Gx³ + Gx²x + Gx·x² - Gx·x² - x³ - Gx·x²]  hmm let me redo
#
# Gx³ - Gx·x² - x³ = Gx³ - x³ - Gx·x² = (Gx-x)(Gx²+Gx·x+x²) - Gx·x²
# Hmm, let me just factor directly:
# = -(x³ + Gx·x² - Gx³) = -(x³ - Gx³ + Gx·x²) = -[(x-Gx)(x²+Gx·x+Gx²) + Gx·x²]
# Actually: Gx³ - Gx·x² - x³ = -(x³ - Gx³) - Gx·x² = -(x-Gx)(x²+Gx·x+Gx²) - Gx·x²
# Hmm, this doesn't factor nicely. But the KEY point is:
#
# 1/(Gx-x) + 1/(Gx-ωx) + 1/(Gx-ω²x) = 3Gx² / (Gx³ - Gx·x² - x³)
#
# Since y² = x³ + 7: x³ = y² - 7
# Gx³ - Gx·x² - x³ = Gx³ - Gx·x² - (y²-7)
#                    = Gx³ + 7 - Gx·x² - y²
#                    = Gy² - Gx·x² - y²  (since Gx³+7=Gy²)
#                    = (Gy-y)(Gy+y) - Gx·x²
# Hmm, interesting but complicated.

print(f"\n[E3] IDENTIDADE CRUCIAL:")
print(f"  1/(Gx-x) + 1/(Gx-ωx) + 1/(Gx-ω²x) = 3Gx² / (Gx³ - Gx·x² - x³)")
print(f"  Verificação:")

for j in [2, 3, 5, 7, 10]:
    jG = scalar_mult(j, G_s, p_s)
    if jG:
        x_j = jG[0]
        # LHS
        d1 = (Gx_s - x_j) % p_s
        d2 = (Gx_s - omega*x_j) % p_s
        d3 = (Gx_s - omega*omega%p_s*x_j) % p_s
        if d1 != 0 and d2 != 0 and d3 != 0:
            lhs = (modinv(d1,p_s) + modinv(d2,p_s) + modinv(d3,p_s)) % p_s
            # RHS
            denom = (pow(Gx_s,3,p_s) - Gx_s*x_j*x_j - pow(x_j,3,p_s)) % p_s
            if denom != 0:
                rhs = (3*Gx_s*Gx_s * modinv(denom, p_s)) % p_s
                print(f"    j={j}: lhs={lhs}, rhs={rhs}, match={lhs==rhs}")

# If this identity holds, then:
# S₁ + S₂ + S₀* = Σ_{j≡1(3)} 3Gx²/(Gx³-Gx·x_j²-x_j³)
#                = 3Gx² · Σ_{j≡1(3)} 1/(Gx³-Gx·x_j²-x_j³)
#
# Using y_j² = x_j³ + 7:
# Gx³ - Gx·x_j² - x_j³ = Gx³ - Gx·x_j² - (y_j²-7)
#                        = (Gx³+7) - Gx·x_j² - y_j²
#                        = Gy² - Gx·x_j² - y_j²
#
# So the triple sum is:
# 3Gx² · Σ 1/(Gy² - Gx·x_j² - y_j²)
#
# This is a sum over FEWER terms (1/3 as many) but each term involves BOTH x_j and y_j.
# Does this new form have better properties?

print(f"\n[E4] A forma reduzida:")
print(f"  3Gx² · Σ_{{j≡1(3)}} 1/(Gy² - Gx·x_j² - y_j²)")

for j in [2, 3, 5, 7]:
    jG = scalar_mult(j, G_s, p_s)
    if jG:
        denom_new = (Gy_s**2 - Gx_s*jG[0]**2 - jG[1]**2) % p_s
        denom_old = (Gx_s - jG[0]) % p_s
        if denom_new != 0 and denom_old != 0:
            print(f"    j={j}: 1/(Gy²-Gx·x²-y²) = {modinv(denom_new,p_s):3d}, "
                  f"1/(Gx-x) = {modinv(denom_old,p_s):3d}")

# ======================================================================
print(f"\n\n{'='*70}")
print("CONCLUSÕES DO EXP 19")
print(f"{'='*70}")
