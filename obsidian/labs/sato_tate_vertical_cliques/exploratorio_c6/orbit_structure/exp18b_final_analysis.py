"""
Exp 18b: ANALISE FINAL — Σ R_{j-1}/R_j TEM FORMA FECHADA?

Resultado do Exp 18:
- Candidato 1 (S = α·ψ/ψ + β): FALHOU
- Candidato 2 (S = α·ψ/ψ + β): FALHOU  
- S·ψ_M·ψ_{M+1}: sem padrao visivel
- R_{j+1}·R_{j-1} - R_j²: NAO constante (varia com j)

Sabemos:
- t_j = R_{j-1}/R_j onde R_j = ψ_{j+1}/ψ_j
- PROD t_j = R_{a-1}/R_b (TELESCOPA — verificado)
- Σ 1/R_{j-1} - 1/R_j TELESCOPA (Wronskian)
- Σ R_{j-1}/R_j NAO telescopa com funcao linear

NOVA ABORDAGEM: Manipulacao algebrica direta.
t_j = R_{j-1}/R_j = R_{j-1}/R_j
    = (R_{j-1}/R_j - 1) + 1
    = (R_{j-1} - R_j)/R_j + 1

Entao: Σ t_j = M + Σ (R_{j-1} - R_j)/R_j

E: Σ (R_{j-1} - R_j)/R_j = Σ R_{j-1}/R_j - M = S - M

Nao ajuda diretamente. MAS:

OUTRA MANIPULACAO:
t_j = R_{j-1}/R_j

Definindo u_j = log(R_j) (se log existisse):
Σ t_j = Σ exp(u_{j-1} - u_j) 
Isso nao simplifica.

VERIFICACAO FINAL: Testar se S(M) satisfaz ALGUMA recorrencia
de comprimento ≤ 5 envolvendo ψ values.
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

print("=" * 70)
print("EXP 18b: BUSCA SISTEMATICA DE RECORRENCIA PARA S(M)")
print("=" * 70)

# Usar p=997 para ter grupo decente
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
            pt = (x, y)
            test = scalar_mult(n, pt, p)
            if test is None:
                G = pt; break
    if G: break

Gx, Gy = G
print(f"  p={p}, n={n}, G={G}")

# Compute S(M) directly from orbit
P = G
S_vals = {}
running = 0
all_x = {}

for j in range(1, n):
    if P is None: break
    all_x[j] = P[0]
    diff = (Gx - P[0]) % p
    if diff != 0 and j >= 2:
        t = modinv(diff, p)
        running = (running + t) % p
        S_vals[j] = running
    P = ec_add(P, G, p)

print(f"  Computed S(M) for M=2..{max(S_vals.keys())}")

# =====================================================
# TEST 1: S(M) = α₁·S(M-1) + α₂·S(M-2) + ... ?
# =====================================================
print(f"\n[1] RECORRENCIA LINEAR EM S?")
print("-" * 50)

# S(M) = a·S(M-1) + b·S(M-2) + c ?
# 3 unknowns, use M=4,5,6 to solve, verify M=7..20
from itertools import combinations

# Test: S(M) = a·S(M-1) + b·S(M-2) + c
Ms = list(range(4, min(100, max(S_vals.keys()))))
if len(Ms) >= 3:
    # Use first 3 equations
    M1, M2, M3 = Ms[0], Ms[1], Ms[2]
    # S(M1) = a·S(M1-1) + b·S(M1-2) + c
    # S(M2) = a·S(M2-1) + b·S(M2-2) + c
    # S(M3) = a·S(M3-1) + b·S(M3-2) + c
    # Matrix system
    # Check if this has a solution by trying 3 consecutive M values
    found = False
    for start in range(4, 20):
        if not all(m in S_vals and m-1 in S_vals and m-2 in S_vals for m in [start, start+1, start+2]):
            continue
        # [S(s-1) S(s-2) 1] [a]   [S(s)  ]
        # [S(s)   S(s-1) 1] [b] = [S(s+1)]  
        # [S(s+1) S(s)   1] [c]   [S(s+2)]
        
        s = start
        # Gaussian elimination mod p
        mat = [
            [S_vals[s-1], S_vals[s-2], 1, S_vals[s]],
            [S_vals[s], S_vals[s-1], 1, S_vals[s+1]],
            [S_vals[s+1], S_vals[s], 1, S_vals[s+2]],
        ]
        
        # Row reduce
        for col in range(3):
            # Find pivot
            pivot = None
            for row in range(col, 3):
                if mat[row][col] != 0:
                    pivot = row; break
            if pivot is None: break
            mat[col], mat[pivot] = mat[pivot], mat[col]
            inv_piv = modinv(mat[col][col], p)
            mat[col] = [(v * inv_piv) % p for v in mat[col]]
            for row in range(3):
                if row != col and mat[row][col] != 0:
                    factor = mat[row][col]
                    mat[row] = [(mat[row][i] - factor * mat[col][i]) % p for i in range(4)]
        
        a, b, c = mat[0][3], mat[1][3], mat[2][3]
        
        # Verify
        ok = True
        for M in range(start + 3, min(start + 50, max(S_vals.keys()))):
            if M in S_vals and M-1 in S_vals and M-2 in S_vals:
                pred = (a * S_vals[M-1] + b * S_vals[M-2] + c) % p
                if pred != S_vals[M]:
                    ok = False; break
        
        if ok:
            print(f"  FOUND at start={start}: a={a}, b={b}, c={c}")
            found = True
            break
    
    if not found:
        print(f"  S(M) = a·S(M-1) + b·S(M-2) + c: NO SOLUTION")

# =====================================================
# TEST 2: S(M) satisfaz recorrencia envolvendo x_M?
# =====================================================
print(f"\n[2] RECORRENCIA S(M) = f(S(M-1), x_M)?")
print("-" * 50)

# S(M) = S(M-1) + 1/(Gx - x_M)
# This IS the trivial recurrence. But is there a shortcut?
# S(M) = S(M-1) + ψ_M²/(ψ_{M-1}·ψ_{M+1})

# Let's check: S(M) · (Gx - x_M) vs S(M-1) · (Gx - x_M) + 1
for M in range(5, 15):
    if M in S_vals and M-1 in S_vals and M in all_x:
        diff_M = (Gx - all_x[M]) % p
        lhs = (S_vals[M] * diff_M) % p
        rhs = (S_vals[M-1] * diff_M + 1) % p
        print(f"  M={M}: S·d == S_prev·d + 1? {lhs == rhs}")

# =====================================================
# TEST 3: S(M) · PROD related to ψ?
# =====================================================
print(f"\n[3] S(M) · PROD(Gx-x_j) em termos de ψ?")
print("-" * 50)

# S(M) = Σ_{j=2}^{M} 1/(Gx-x_j)
# PROD(Gx-x_j) for j=2..M = ψ_1·ψ_{M+1}/(ψ_2·ψ_M) (verified)
# 
# S(M) · PROD(Gx-x_j) = Σ PROD(Gx-x_i, i≠j) for j in {2..M}
# = Σ_{j=2}^{M} PROD_{i≠j} (Gx-x_i)
# 
# This is the DERIVATIVE of the polynomial f(x) = PROD(x-x_j) at x=Gx!
# f(x) = PROD_{j=2}^{M} (x - x(j·G))
# f'(x) = Σ_{j=2}^{M} PROD_{i≠j} (x - x(i·G))
# f'(Gx) = Σ_{j=2}^{M} PROD_{i≠j} (Gx - x(i·G)) = S(M) · f(Gx)
#
# Wait: S(M) = f'(Gx)/f(Gx) = d/dx[log f(x)] at x=Gx
# = LOGARITHMIC DERIVATIVE of the polynomial!

print(f"""
  S(M) = f'(Gx) / f(Gx)
  
  where f(x) = PROD_{{j=2}}^{{M}} (x - x(j·G))
  
  f(Gx) = PROD(Gx-x_j) = ψ₁·ψ_{{M+1}}/(ψ₂·ψ_M)   ← KNOWN
  f'(Gx) = ?                                         ← UNKNOWN
  
  Se f'(Gx) tem forma fechada em termos de ψ,
  entao S(M) = f'(Gx)/f(Gx) tambem tem!
  
  NOTA: f(x) NAO eh um polinomio de divisao (raizes diferentes).
  Mas f(x) pode ser expressavel como razao de ψ(x) avaliados em x.
  
  Relacao chave: x(j·G) = Gx - ψ_{{j-1}}·ψ_{{j+1}}/ψ_j²
  Entao: x - x(j·G) = (x - Gx) + ψ_{{j-1}}·ψ_{{j+1}}/ψ_j²
  
  f(x) = PROD [(x-Gx) + ψ_{{j-1}}·ψ_{{j+1}}/ψ_j²]
  f(Gx) = PROD [ψ_{{j-1}}·ψ_{{j+1}}/ψ_j²]
  
  f'(x) = Σ PROD_{{i≠j}} [(x-Gx) + ψ_{{i-1}}·ψ_{{i+1}}/ψ_i²]
  f'(Gx) = Σ PROD_{{i≠j}} [ψ_{{i-1}}·ψ_{{i+1}}/ψ_i²]
""")

# Compute f'(Gx) numerically
# f'(Gx) = Σ_{j=2}^{M} PROD_{i=2,i≠j}^{M} (Gx - x(i·G))
for M_test in [5, 10, 20, 50]:
    if M_test > max(all_x.keys()): continue
    
    diffs = [(Gx - all_x[j]) % p for j in range(2, M_test + 1)]
    
    # f(Gx) = PROD diffs
    f_val = 1
    for d in diffs:
        f_val = (f_val * d) % p
    
    # f'(Gx) = Σ PROD_{i≠j} d_i = Σ f(Gx)/d_j = f(Gx) * Σ 1/d_j = f(Gx) * S(M)
    # Wait — this is circular! f'(Gx)/f(Gx) = S(M) by definition.
    
    # The question becomes: can we compute f'(Gx) without S(M)?
    # f(x) = PROD (x - x_j) for j=2..M
    # f(x) has a specific structure because x_j = Gx - ψ_{j-1}·ψ_{j+1}/ψ_j²
    # f(x) = PROD (x - Gx + ψ_{j-1}·ψ_{j+1}/ψ_j²)
    # Setting u = x - Gx:
    # f(Gx + u) = PROD (u + d_j) where d_j = ψ_{j-1}·ψ_{j+1}/ψ_j²
    # f(Gx) = PROD d_j  (which telescopes!)
    # f'(Gx) = Σ PROD_{i≠j} d_i = Σ f(Gx)/d_j = f(Gx) · S(M)
    
    s_val = S_vals.get(M_test, 0)
    f_prime = (f_val * s_val) % p
    
    print(f"  M={M_test:2d}: f(Gx)={f_val:5d}, S(M)={s_val:5d}, f'(Gx)={f_prime:5d}")

# =====================================================
# TEST 4: f'(Gx) via Newton's identities
# =====================================================
print(f"\n\n[4] IDENTIDADES DE NEWTON: p_k = Σ x_j^k")
print("-" * 50)

# Newton's identities relate power sums to elementary symmetric polynomials
# e_1 = Σ x_j (which we know is 0 for full group)
# p_k = Σ x_j^k
# p_1 = e_1
# p_2 = e_1*p_1 - 2*e_2
# etc.
# 
# For f(x) = PROD (x - x_j), the coefficients are elementary symmetric polys
# f'(x)/f(x) = Σ 1/(x-x_j) = p_0/(x^M) - p_1/(x^{M+1}) + ... (for large x)
# At x = Gx: S(M) = Σ 1/(Gx - x_j)
#
# Newton's identity: S(M) relates to the COEFFICIENTS of f(x)
# which are the elementary symmetric polynomials of {x_j}
#
# But computing these coefficients IS computing the polynomial f(x),
# which requires knowing all x_j, which requires the orbit.

# Let's check if the POWER SUMS p_k = Σ x(j·G)^k have closed forms
print(f"  Σ x(j·G)^k para o GRUPO COMPLETO:")
for k_pow in range(1, 7):
    total = 0
    P_temp = G
    for j in range(1, n):
        if P_temp is None: break
        total = (total + pow(P_temp[0], k_pow, p)) % p
        P_temp = ec_add(P_temp, G, p)
    print(f"    k={k_pow}: Σ x^k = {total}")

# If Σ x^k = 0 for k=1,2,...,some_limit, then f(x) has special structure!

# =====================================================
# CONCLUSAO FINAL
# =====================================================
print(f"\n\n{'='*70}")
print(f"CONCLUSAO FINAL SOBRE Σ ψ²/(ψ·ψ)")
print(f"{'='*70}")

print(f"""
  RESULTADO: A soma S(M) = Σ ψ_j²/(ψ_{{j-1}}·ψ_{{j+1}}) = Σ 1/(Gx - x(j·G))
  
  É a DERIVADA LOGARITMICA do polinomio cujas raizes sao x(j·G):
    S(M) = f'(Gx) / f(Gx)
    onde f(x) = PROD(x - x(j·G))
  
  Sabemos:
    f(Gx) = PROD(Gx-x_j) = ψ₁·ψ_{{M+1}}/(ψ₂·ψ_M) → O(log M) ✅
    f'(Gx) = f(Gx) · S(M) → CIRCULAR (precisa de S(M))
  
  A soma NAO TELESCOPA porque:
    t_j = R_{{j-1}}/R_j, e Σ x_{{j-1}}/x_j nao tem forma fechada 
    para sequencias nao-geometricas.
  
  Candidatos testados e rejeitados:
    ❌ S = α·ψ/ψ + β (linear em razoes de ψ)
    ❌ S·ψ·ψ = funcao simples de ψ
    ❌ Recorrencia linear S(M) = a·S(M-1) + b·S(M-2) + c
    ❌ R_{{j+1}}·R_{{j-1}} - R_j² = constante (NAO eh)
  
  CONCLUSAO MATEMATICA:
    Σ R_{{j-1}}/R_j eh uma soma de razoes de TERMOS CONSECUTIVOS
    de uma sequencia que satisfaz uma recorrencia NAO-LINEAR (bilinear).
    Somas deste tipo NAO possuem forma fechada em geral.
    
    A barreira eh ESTRUTURAL: o telescoping funciona para PRODUTOS
    (porque log(produto) = soma de logs), mas para SOMAS de razoes,
    nao existe operacao inversa analoga em F_p.
    
    PROD → forma fechada em ψ ✅
    SUM  → irredutivel sem iterar ❌
""")
