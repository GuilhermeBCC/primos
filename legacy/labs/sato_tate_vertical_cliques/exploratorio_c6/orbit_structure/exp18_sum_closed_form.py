"""
Exp 18: Σ ψ_j²/(ψ_{j-1}·ψ_{j+1}) TEM FORMA FECHADA?

A soma S(M) = Σ_{j=a}^{b} ψ_j²/(ψ_{j-1}·ψ_{j+1})
           = Σ 1/(Gx - x(j·G))

Se S(M) = f(ψ_M, ψ_{M+1}, ...) para alguma f simples,
entao SUM c_k eh computavel em O(log k) e o ECDLP pode ter atalho.

ESTRATEGIA:
1. Computar ψ_j e S(M) em curva pequena (grupo completo)
2. Testar candidatos: razoes de ψ, derivadas logaritmicas
3. Verificar recorrencia em S(M)
4. Se encontrar, verificar no secp256k1
"""
from fractions import Fraction

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p, a=0):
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

def scalar_mult(k, P, p, a=0):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p, a)
        Q = ec_add(Q, Q, p, a)
        k >>= 1
    return R

def compute_psi_values(G, p, b, max_m, a=0):
    x, y = G
    psi = {0: 0, 1: 1}
    psi[2] = (2 * y) % p
    psi[3] = (3 * pow(x, 4, p) + 6*a*x*x + 12*b*x - a*a) % p
    psi[4] = (4 * y * (pow(x, 6, p) + 5*a*pow(x, 4, p) + 20*b*pow(x, 3, p)
              - 5*a*a*x*x - 4*a*b*x - 8*b*b - a*a*a)) % p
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

print("=" * 70)
print("EXP 18: Σ ψ²/(ψ·ψ) — BUSCA DE FORMA FECHADA")
print("=" * 70)

# =====================================================
# PART 1: CURVA PEQUENA p=97
# =====================================================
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
                ok = True
                for d in [2, 3, 5, 7, 11, 13]:
                    if n_s % d == 0 and scalar_mult(n_s//d, pt, p_s) is None:
                        ok = False; break
                if ok: G_s = pt; break
    if G_s: break

Gx_s, Gy_s = G_s
print(f"\n  p={p_s}, n={n_s}, G={G_s}")

psi = compute_psi_values(G_s, p_s, b_s, n_s + 5)
print(f"  Computed {len(psi)} psi values")

# Compute terms t_j = psi_j^2 / (psi_{j-1} * psi_{j+1})
# = 1 / (Gx - x(j*G))
print(f"\n[1] TERMOS INDIVIDUAIS t_j = ψ_j²/(ψ_{{j-1}}·ψ_{{j+1}})")
print("-" * 50)

terms = {}
for j in range(2, min(n_s, max(psi.keys()) - 1)):
    if j in psi and j-1 in psi and j+1 in psi:
        if psi[j-1] != 0 and psi[j+1] != 0:
            t = (psi[j]**2 * modinv(psi[j-1] * psi[j+1] % p_s, p_s)) % p_s
            terms[j] = t
            
            # Verify: t = 1/(Gx - x(j*G))
            jG = scalar_mult(j, G_s, p_s)
            if jG:
                diff = (Gx_s - jG[0]) % p_s
                if diff != 0:
                    inv_diff = modinv(diff, p_s)
                    if j <= 15:
                        print(f"  j={j:2d}: t={t:3d}, 1/(Gx-x_j)={inv_diff:3d}, match={t==inv_diff}")

# Compute partial sums S(M) = Σ_{j=2}^{M} t_j
print(f"\n[2] SOMAS PARCIAIS S(M) = Σ t_j para j=2..M")
print("-" * 50)

S = {}
running = 0
for j in sorted(terms.keys()):
    running = (running + terms[j]) % p_s
    S[j] = running

# Display sums alongside various psi combinations
print(f"  {'M':>3} {'S(M)':>5} {'ψ_M':>5} {'ψ_{M+1}':>7} {'ψ_M/ψ_{M+1}':>12} {'ψ_{M+1}/ψ_M':>12}")
for M in sorted(S.keys()):
    if M+1 in psi and psi[M] != 0 and psi[M+1] != 0:
        r1 = (psi[M] * modinv(psi[M+1], p_s)) % p_s
        r2 = (psi[M+1] * modinv(psi[M], p_s)) % p_s
        if M <= 40 or M >= n_s - 5:
            print(f"  {M:3d} {S[M]:5d} {psi[M]:5d} {psi[M+1]:7d} {r1:12d} {r2:12d}")

# =====================================================
# PART 2: TESTE DE CANDIDATOS A FORMA FECHADA
# =====================================================
print(f"\n\n[3] TESTE DE CANDIDATOS")
print("=" * 50)

# Candidate 1: S(M) = α * ψ_{M+1}/ψ_M + β
print(f"\n  Candidato 1: S(M) = α·ψ_{{M+1}}/ψ_M + β")
# If S(M) = α·ψ_{M+1}/ψ_M + β, then for M=2,3:
# S(2) = α·ψ_3/ψ_2 + β
# S(3) = α·ψ_4/ψ_3 + β
# => α = (S(3)-S(2)) / (ψ_4/ψ_3 - ψ_3/ψ_2)
if 2 in S and 3 in S:
    r_2 = (psi[3] * modinv(psi[2], p_s)) % p_s
    r_3 = (psi[4] * modinv(psi[3], p_s)) % p_s
    denom = (r_3 - r_2) % p_s
    if denom != 0:
        alpha = ((S[3] - S[2]) * modinv(denom, p_s)) % p_s
        beta = (S[2] - alpha * r_2) % p_s
        print(f"    α={alpha}, β={beta}")
        # Verify for M=4..10
        for M in range(4, 15):
            if M in S and M+1 in psi and psi[M] != 0:
                pred = (alpha * psi[M+1] * modinv(psi[M], p_s) + beta) % p_s
                print(f"    M={M}: S={S[M]}, pred={pred}, match={S[M]==pred}")

# Candidate 2: S(M) = α * ψ_M/ψ_{M-1} + β
print(f"\n  Candidato 2: S(M) = α·ψ_M/ψ_{{M-1}} + β")
if 2 in S and 3 in S:
    r_2 = (psi[2] * modinv(psi[1], p_s)) % p_s
    r_3 = (psi[3] * modinv(psi[2], p_s)) % p_s
    denom = (r_3 - r_2) % p_s
    if denom != 0:
        alpha = ((S[3] - S[2]) * modinv(denom, p_s)) % p_s
        beta = (S[2] - alpha * r_2) % p_s
        print(f"    α={alpha}, β={beta}")
        for M in range(4, 10):
            if M in S and M in psi and M-1 in psi and psi[M-1] != 0:
                pred = (alpha * psi[M] * modinv(psi[M-1], p_s) + beta) % p_s
                print(f"    M={M}: match={S[M]==pred}")

# Candidate 3: S(M) related to Wronskian
# W_j = ψ_{j+1}*ψ_{j-1} - ψ_j^2
# S(M) = some function of W values?
print(f"\n  Candidato 3: Wronskian W_j = ψ_{{j+1}}·ψ_{{j-1}} - ψ_j²")
W = {}
for j in range(1, max(psi.keys()) - 1):
    if j-1 in psi and j in psi and j+1 in psi:
        W[j] = (psi[j+1] * psi[j-1] - psi[j] * psi[j]) % p_s

print(f"  W_j values:")
for j in sorted(W.keys())[:20]:
    print(f"    W_{j:2d} = {W[j]:5d}")

# Check: is W_j / (ψ_j * ψ_{j+1}) telescoping?
# W_j / (ψ_j * ψ_{j+1}) = (ψ_{j+1}·ψ_{j-1} - ψ_j²) / (ψ_j·ψ_{j+1})
#                        = ψ_{j-1}/ψ_j - ψ_j/ψ_{j+1}
# YES! This IS a telescoping difference!
# Σ W_j/(ψ_j·ψ_{j+1}) = Σ (ψ_{j-1}/ψ_j - ψ_j/ψ_{j+1})
#                       = ψ_{a-1}/ψ_a - ψ_b/ψ_{b+1}  (telescope!)

print(f"\n  KEY: W_j/(ψ_j·ψ_{{j+1}}) = ψ_{{j-1}}/ψ_j - ψ_j/ψ_{{j+1}}")
for j in range(2, 10):
    if j in W and j in psi and j+1 in psi and psi[j] != 0 and psi[j+1] != 0:
        lhs = (W[j] * modinv(psi[j] * psi[j+1] % p_s, p_s)) % p_s
        rhs = (psi[j-1] * modinv(psi[j], p_s) - psi[j] * modinv(psi[j+1], p_s)) % p_s
        print(f"    j={j}: {lhs == rhs}")

# BUT: our sum is Σ ψ_j²/(ψ_{j-1}·ψ_{j+1}), NOT Σ W_j/(ψ_j·ψ_{j+1})
# 
# ψ_j²/(ψ_{j-1}·ψ_{j+1}) = ψ_j²/(ψ_{j-1}·ψ_{j+1})
# W_j/(ψ_j·ψ_{j+1}) = (ψ_{j+1}·ψ_{j-1} - ψ_j²)/(ψ_j·ψ_{j+1})
#                    = ψ_{j-1}/ψ_j - ψ_j/ψ_{j+1}
#
# Let's define R_j = ψ_j/ψ_{j+1}. Then:
# W_j/(ψ_j·ψ_{j+1}) = R_{j-1}·(ψ_{j-1}/ψ_j)... wait
# Actually: ψ_{j-1}/ψ_j = R_{j-1} where R_j = ψ_j/ψ_{j+1}
# No, R_j = ψ_j/ψ_{j+1}, so ψ_{j-1}/ψ_j = R_{j-1} * ψ_{j-1}/ψ_j ... no
# Let me define Q_j = ψ_j/ψ_{j+1}, so Q_j = 1/R_j where R_j = ψ_{j+1}/ψ_j
#
# Then: W_j/(ψ_j·ψ_{j+1}) = 1/R_{j-1} - 1/R_j = Q_{j-1} - Q_j  ... wait no
#
# ψ_{j-1}/ψ_j - ψ_j/ψ_{j+1}
# If R_j = ψ_{j+1}/ψ_j, then ψ_j/ψ_{j+1} = 1/R_j
# And ψ_{j-1}/ψ_j = 1/R_{j-1}
# So: 1/R_{j-1} - 1/R_j
# 
# This telescopes: Σ_{j=a}^{b} (1/R_{j-1} - 1/R_j) = 1/R_{a-1} - 1/R_b
#                = ψ_{a-1}/ψ_a - ψ_b/ψ_{b+1}

# Our target: t_j = ψ_j²/(ψ_{j-1}·ψ_{j+1}) = (ψ_j/ψ_{j-1}) · (ψ_j/ψ_{j+1})
#            = R_{j-1} · (1/R_j) = R_{j-1}/R_j

# So t_j = R_{j-1}/R_j where R_j = ψ_{j+1}/ψ_j

# And: Σ t_j = Σ R_{j-1}/R_j
# This does NOT telescope in general.
# log(PROD t_j) = Σ log(R_{j-1}/R_j) = log(R_{a-1}/R_b) DOES telescope
# => PROD t_j = R_{a-1}/R_b = (ψ_a/ψ_{a-1}) / (ψ_{b+1}/ψ_b)
#             = ψ_a · ψ_b / (ψ_{a-1} · ψ_{b+1})
# This is our PROD c_k identity!

print(f"\n\n{'='*50}")
print(f"ANALISE ALGEBRICA")
print(f"{'='*50}")

print(f"""
  Definindo R_j = ψ_{{j+1}}/ψ_j, temos:
  
  t_j = ψ_j²/(ψ_{{j-1}}·ψ_{{j+1}}) = R_{{j-1}}/R_j
  
  PROD t_j = R_{{a-1}}/R_b  ← TELESCOPA! (ja verificamos)
  
  SUM t_j = Σ R_{{j-1}}/R_j  ← NAO telescopa diretamente.
  
  MAS: sabemos que W_j/(ψ_j·ψ_{{j+1}}) = 1/R_{{j-1}} - 1/R_j TELESCOPA.
  
  A pergunta: existe uma funcao f(R_j) tal que
  f(R_{{j-1}}) - f(R_j) = R_{{j-1}}/R_j ?
  
  Isso seria: f(x) - f(y) = x/y, com y = R_j e x = R_{{j-1}}.
  Nao existe f simples — a relacao entre R_{{j-1}} e R_j eh NAO-LINEAR.
  
  ENTRETANTO: se R_j = g(j) para alguma funcao conhecida de j,
  entao Σ g(j-1)/g(j) poderia ter forma fechada.
""")

# =====================================================
# PART 4: R_j = ψ_{j+1}/ψ_j — tem padrao?
# =====================================================
print(f"\n[4] SEQUENCIA R_j = ψ_{{j+1}}/ψ_j")
print("-" * 50)

R = {}
for j in range(1, max(psi.keys())):
    if j in psi and j+1 in psi and psi[j] != 0:
        R[j] = (psi[j+1] * modinv(psi[j], p_s)) % p_s

for j in sorted(R.keys())[:20]:
    print(f"  R_{j:2d} = {R[j]:3d}")

# Does R_j satisfy a recurrence?
# From the psi recurrence, we can derive a recurrence for R_j
# R_j = ψ_{j+1}/ψ_j
# ψ_{j+2} = f(ψ_{j+1}, ψ_j, ψ_{j-1}, ψ_{j-2}) depends on parity
# R_{j+1} = ψ_{j+2}/ψ_{j+1} = f(...)/ψ_{j+1}

# Let's check: is there a low-degree polynomial relation R_{j+1} = f(R_j, R_{j-1})?
print(f"\n  Testing recurrence: R_{{j+1}} = f(R_j, R_{{j-1}})?")
for j in range(2, 15):
    if j-1 in R and j in R and j+1 in R:
        # Try R_{j+1} = a*R_j^2/R_{j-1} + b*R_j + c
        # Or R_{j+1}*R_{j-1} = a*R_j^2 + b
        prod = (R[j+1] * R[j-1]) % p_s
        sq = (R[j] * R[j]) % p_s
        diff = (prod - sq) % p_s
        print(f"    j={j}: R_{{j+1}}*R_{{j-1}} - R_j² = {diff}")

# =====================================================
# PART 5: ABORDAGEM DIRETA — S como funcao de psi
# =====================================================
print(f"\n\n[5] S(M) COMO FUNCAO DE ψ — BRUTE FORCE")
print("-" * 50)

# For each M, compute S(M) and try to express it as
# (a*ψ_{M+1}^2 + b*ψ_M^2 + c*ψ_{M+1}*ψ_M + d*ψ_{M-1}*ψ_{M+1} + ...) / (denom)
# This is a system of linear equations in the coefficients

# First, let's check simple forms:
print(f"  Simple forms: S(M) = ?")

for M in range(3, 20):
    if M not in S: continue
    if not all(k in psi for k in [M-1, M, M+1, M+2]): continue
    if psi[M] == 0 or psi[M+1] == 0 or psi[M-1] == 0: continue
    
    # S * ψ_M * ψ_{M+1} mod p
    s_cleared = (S[M] * psi[M] % p_s * psi[M+1]) % p_s
    
    # Compare with various ψ products
    candidates = {
        'ψ_M²': psi[M]**2 % p_s,
        'ψ_{M+1}²': psi[M+1]**2 % p_s,
        'ψ_{M-1}·ψ_{M+1}': psi[M-1]*psi[M+1] % p_s,
        'ψ_M·ψ_{M+2}': psi[M]*psi[M+2] % p_s if M+2 in psi else None,
        'ψ_{M+1}² - ψ_M²': (psi[M+1]**2 - psi[M]**2) % p_s,
        'W_M': W.get(M, None),
    }
    
    if M <= 8:
        print(f"\n  M={M}: S={S[M]}, S·ψ_M·ψ_{{M+1}}={s_cleared}")
        for name, val in candidates.items():
            if val is not None:
                print(f"    {name:25s} = {val:5d}")

# =====================================================
# PART 6: DIFFERENCE S(M) - S(M-1) = t_M
# =====================================================
print(f"\n\n[6] RECORRENCIA: S(M) - S(M-1) = t_M = R_{{M-1}}/R_M")
print("-" * 50)

# S(M) satisfies: S(M) = S(M-1) + R_{M-1}/R_M
# This IS the trivial recurrence — the question is whether
# there's a SHORTCUT using the psi doubling ladder.

# Key idea: can we compute S(2M) from S(M)?
# S(2M) = S(M) + Σ_{j=M+1}^{2M} R_{j-1}/R_j
# The second sum is Σ from M+1 to 2M of R_{j-1}/R_j
# We can compute this if we know R_M, R_{M+1}, ..., R_{2M}
# But R_j = ψ_{j+1}/ψ_j, and we can compute ψ_{2M} etc. from ψ_M using doubling.
# However we still need ALL the intermediate R values.

# ALTERNATIVE: Is there a relation S(2M) = g(S(M), R_M, W_M, ...)?
print(f"  S(M) and S(2M) values:")
for M in range(2, 20):
    if M in S and 2*M in S:
        print(f"    S({M:2d})={S[M]:3d}, S({2*M:2d})={S[2*M]:3d}, "
              f"S(2M)-S(M)={( S[2*M]-S[M]) % p_s:3d}")

# Check S(2M) - S(M) in terms of psi values at M
print(f"\n  S(2M) - S(M) in terms of ψ at M:")
for M in range(2, 15):
    if M in S and 2*M in S:
        diff = (S[2*M] - S[M]) % p_s
        # Try: diff = f(ψ_M, ψ_{M+1}, ψ_{M-1})
        # diff is the sum of M more terms, each involving orbit points
        # from M+1 to 2M. These points are HALF the orbit from the "doubled" view.
        
        # Key: ψ_{2M} = ψ_M/(2y) * (ψ_{M+2}·ψ_{M-1}² - ψ_{M-2}·ψ_{M+1}²)
        # ψ_{2M+1} = ψ_{M+2}·ψ_M³ - ψ_{M-1}·ψ_{M+1}³
        
        if M <= 10:
            print(f"    M={M:2d}: diff={diff:3d}")

# =====================================================
# PART 7: SEGUNDA CURVA PARA CROSS-CHECK
# =====================================================
print(f"\n\n[7] SEGUNDA CURVA: p=199, y²=x³+7")
print("-" * 50)

p2 = 199; b2 = 7
n2 = 1
for x in range(p2):
    rhs = (x**3 + b2) % p2
    if rhs == 0: n2 += 1
    elif pow(rhs, (p2-1)//2, p2) == 1: n2 += 2

G2 = None
for x in range(p2):
    rhs = (x**3 + b2) % p2
    for y in range(p2):
        if (y*y) % p2 == rhs:
            pt = (x, y)
            if scalar_mult(n2, pt, p2) is None:
                ok = True
                for d in [2, 3, 5, 7, 11, 13]:
                    if n2 % d == 0 and scalar_mult(n2//d, pt, p2) is None:
                        ok = False; break
                if ok: G2 = pt; break
    if G2: break

print(f"  p={p2}, n={n2}, G={G2}")
psi2 = compute_psi_values(G2, p2, b2, n2 + 3)

S2 = {}; running = 0
for j in range(2, n2):
    if j in psi2 and j-1 in psi2 and j+1 in psi2:
        if psi2[j-1] != 0 and psi2[j+1] != 0:
            t = (psi2[j]**2 * modinv(psi2[j-1]*psi2[j+1] % p2, p2)) % p2
            running = (running + t) % p2
            S2[j] = running

# For both curves, compute S * ψ_{M+1} * ψ_M and look for pattern
print(f"\n  Cross-checking S·ψ_M·ψ_{{M+1}} pattern:")
print(f"  Curve 1 (p=97):")
for M in [5, 10, 15, 20, 30]:
    if M in S and M in psi and M+1 in psi:
        val = (S[M] * psi[M] % p_s * psi[M+1]) % p_s
        print(f"    M={M:2d}: S·ψ_M·ψ_{{M+1}} = {val}")

Gx2 = G2[0]
print(f"  Curve 2 (p=199):")
for M in [5, 10, 15, 20, 30]:
    if M in S2 and M in psi2 and M+1 in psi2:
        val = (S2[M] * psi2[M] % p2 * psi2[M+1]) % p2
        print(f"    M={M:2d}: S·ψ_M·ψ_{{M+1}} = {val}")

# =====================================================
# PART 8: FINAL — ARITMETICA EXATA COM Fraction
# =====================================================
print(f"\n\n[8] ARITMETICA EXATA SOBRE Q (Fraction)")
print("-" * 50)
print("  Usando curva y²=x³+7 sobre Q com ponto pequeno para ver a estrutura")

# Small curve over Q: y^2 = x^3 + 7
# Point: (1, ±2√2)... that's not rational. Let me find a rational point.
# y^2 = x^3 + 7. x=1: y^2=8, not a square. x=2: y^2=15, no. x=-1: y^2=6, no.
# x=0: y^2=7, no. x=3: y^2=34, no. x=18: y^2=5839, no.
# Hmm, y^2=x^3+7 has no small rational points. Let me use y^2=x^3+1.
# x=0: y=±1. x=-1: y=0. x=2: y=±3.

print("  Curva: y² = x³ + 1, ponto G=(2,3)")
# Division polys for y^2 = x^3 + 1 (a=0, b=1) evaluated at (2,3):
# ψ_1 = 1
# ψ_2 = 2y = 6
# ψ_3 = 3x^4 + 12x = 3*16 + 24 = 72
# ψ_4 = 4y(x^6 + 20x^3 - 8) = 12*(64 + 160 - 8) = 12*216 = 2592

psi_q = {0: Fraction(0), 1: Fraction(1)}
x_q, y_q = Fraction(2), Fraction(3)
psi_q[2] = 2 * y_q  # 6
psi_q[3] = 3*x_q**4 + 12*1*x_q  # 3*16 + 24 = 72
psi_q[4] = 4*y_q*(x_q**6 + 20*1*x_q**3 - 8*1)  # 12*(64+160-8) = 2592

for target in range(5, 30):
    if target in psi_q: continue
    if target % 2 == 1:
        m = (target - 1) // 2
        if all(n in psi_q for n in [m-1, m, m+1, m+2]):
            psi_q[target] = psi_q[m+2]*psi_q[m]**3 - psi_q[m-1]*psi_q[m+1]**3
            continue
    m = target // 2
    if all(n in psi_q for n in [m-2, m-1, m, m+1, m+2]):
        inner = psi_q[m+2]*psi_q[m-1]**2 - psi_q[m-2]*psi_q[m+1]**2
        psi_q[target] = psi_q[m] * inner / (2*y_q)

# Compute terms and partial sums over Q
print(f"\n  j   ψ_j²/(ψ_{{j-1}}·ψ_{{j+1}})         partial sum S(j)")
S_q = Fraction(0)
S_values = {}
for j in range(2, 20):
    if j in psi_q and j-1 in psi_q and j+1 in psi_q:
        if psi_q[j-1] != 0 and psi_q[j+1] != 0:
            t = psi_q[j]**2 / (psi_q[j-1] * psi_q[j+1])
            S_q += t
            S_values[j] = S_q
            if j <= 12:
                print(f"  {j:2d}  {str(t):30s}  S={str(S_q)}")

# Check if S(M) * ψ_M * ψ_{M+1} simplifies
print(f"\n  S(M) · ψ_M · ψ_{{M+1}} over Q:")
for M in sorted(S_values.keys()):
    if M in psi_q and M+1 in psi_q:
        val = S_values[M] * psi_q[M] * psi_q[M+1]
        if M <= 12:
            print(f"    M={M:2d}: {val}")

# The NUMERATOR pattern might be clearer
print(f"\n  Numerators and denominators of S(M):")
for M in sorted(S_values.keys()):
    if M <= 12:
        print(f"    M={M:2d}: num={S_values[M].numerator}, den={S_values[M].denominator}")

# Check S(M) * ψ_M^2
print(f"\n  S(M) · ψ_M²:")
for M in sorted(S_values.keys()):
    if M in psi_q and M <= 10:
        val = S_values[M] * psi_q[M]**2
        print(f"    M={M:2d}: {val}")

print(f"\n{'='*70}")
print("CONCLUSAO")
print(f"{'='*70}")
