"""
Exp 17b: VERIFICACAO COMPLETA DO TELESCOPING

A identidade chave:
  PROD_{j=2}^{M} (Gx - x(j*G)) = psi_1 * psi_{M+1} / (psi_2 * psi_M)

Precisa ser verificada com MAIS termos de psi.
"""
def modinv(a, p): return pow(a, p-2, p)

def ec_add_gen(P, Q, p, a=0):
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
        if k & 1: R = ec_add_gen(R, Q, p, a)
        Q = ec_add_gen(Q, Q, p, a)
        k >>= 1
    return R

def compute_psi(G, p, b, max_m, a=0):
    """Compute division polynomial values psi_m(G) for m=0..max_m."""
    x, y = G
    psi = {0: 0, 1: 1}
    psi[2] = (2 * y) % p
    psi[3] = (3 * pow(x, 4, p) + 6*a*x*x + 12*b*x - a*a) % p
    psi[4] = (4 * y * (pow(x, 6, p) + 5*a*pow(x, 4, p) + 20*b*pow(x, 3, p)
              - 5*a*a*x*x - 4*a*b*x - 8*b*b - a*a*a)) % p
    
    inv_2y = modinv(2 * y, p)
    
    # Build up using recurrence
    for target in range(5, max_m + 1):
        if target in psi:
            continue
        # Try odd: target = 2m+1 => m = (target-1)/2
        if target % 2 == 1:
            m = (target - 1) // 2
            needed = [m-1, m, m+1, m+2]
            if all(n in psi for n in needed):
                psi[target] = (psi[m+2]*pow(psi[m],3,p) - psi[m-1]*pow(psi[m+1],3,p)) % p
                continue
        # Try even: target = 2m => m = target/2
        m = target // 2
        needed = [m-2, m-1, m, m+1, m+2]
        if all(n in psi for n in needed):
            inner = (psi[m+2]*pow(psi[m-1],2,p) - psi[m-2]*pow(psi[m+1],2,p)) % p
            psi[target] = (psi[m] * inv_2y % p * inner) % p
    
    return psi

print("=" * 70)
print("TELESCOPING VERIFICACAO COMPLETA")
print("=" * 70)

# ===== SMALL CURVE p=97, y^2 = x^3 + 7 =====
p_s = 97; b_s = 7
# Find generator
G_s = None; n_s = None
count = 1
for x in range(p_s):
    rhs = (x**3 + b_s) % p_s
    if rhs == 0: count += 1
    elif pow(rhs, (p_s-1)//2, p_s) == 1: count += 2
n_s = count

for x in range(p_s):
    rhs = (x**3 + b_s) % p_s
    for y in range(p_s):
        if (y*y) % p_s == rhs:
            pt = (x, y)
            if scalar_mult(n_s, pt, p_s) is None:
                # Check it generates full group
                is_gen = True
                for d in [2, 3, 5, 7, 11, 13]:
                    if n_s % d == 0 and scalar_mult(n_s//d, pt, p_s) is None:
                        is_gen = False; break
                if is_gen:
                    G_s = pt; break
    if G_s: break

print(f"\n  p={p_s}, n={n_s}, G={G_s}")

psi = compute_psi(G_s, p_s, b_s, n_s + 5)
print(f"  Computed psi_m for m=0..{max(psi.keys())}")
print(f"  psi values available: {len(psi)}")

# Verify psi identity first
Gx_s, Gy_s = G_s
print(f"\n  Verify Gx - x(m*G) = psi_{{m-1}}*psi_{{m+1}}/psi_m^2:")
all_match_psi = True
for m in range(2, min(40, n_s)):
    mG = scalar_mult(m, G_s, p_s)
    if mG and m in psi and m-1 in psi and m+1 in psi and psi[m] != 0:
        actual = (Gx_s - mG[0]) % p_s
        formula = (psi[m-1] * psi[m+1] * modinv(psi[m]*psi[m] % p_s, p_s)) % p_s
        if actual != formula:
            print(f"    m={m}: MISMATCH! actual={actual}, formula={formula}")
            all_match_psi = False
if all_match_psi:
    print(f"    ALL MATCH for m=2..{min(39, n_s-1)} ✅")

# Now verify telescoping
print(f"\n  Verify TELESCOPING: PROD(Gx-x(j*G)) for j=2..M = psi_1*psi_{{M+1}}/(psi_2*psi_M)")
all_match_tele = True
for M in range(2, min(40, n_s - 1)):
    # Actual product
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G_s, p_s)
        if jG is None:
            actual = 0; break
        d = (Gx_s - jG[0]) % p_s
        actual = (actual * d) % p_s
    
    # Telescoped
    if M+1 in psi and M in psi and psi[2] != 0 and psi[M] != 0:
        telescoped = (psi[1] * psi[M+1] * modinv(psi[2] * psi[M] % p_s, p_s)) % p_s
        if actual != telescoped:
            print(f"    M={M}: MISMATCH! actual={actual}, telescoped={telescoped}")
            all_match_tele = False
    else:
        print(f"    M={M}: missing psi values")

if all_match_tele:
    print(f"    ALL MATCH for M=2..{min(39, n_s-2)} ✅✅✅")

# ===== SECP256K1 =====
print(f"\n\n{'='*70}")
print(f"SECP256K1 VERIFICACAO")
print(f"{'='*70}")

p = 2**256 - 2**32 - 977
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

psi_big = compute_psi(G, p, 7, 105)
print(f"  Computed psi_m for m=0..{max(psi_big.keys())} ({len(psi_big)} values)")

# Verify psi identity on secp256k1
print(f"\n  Verify Gx - x(m*G) = psi formula:")
all_ok = True
for m in range(2, 50):
    mG = scalar_mult(m, G, p)
    if mG and m in psi_big and m-1 in psi_big and m+1 in psi_big and psi_big[m] != 0:
        actual = (Gx - mG[0]) % p
        formula = (psi_big[m-1] * psi_big[m+1] * modinv(psi_big[m]**2 % p, p)) % p
        if actual != formula:
            print(f"    m={m}: MISMATCH!")
            all_ok = False
if all_ok:
    print(f"    ALL MATCH for m=2..49 ✅")

# Verify telescoping on secp256k1
print(f"\n  Verify TELESCOPING on secp256k1:")
# Compute orbit first
P = ec_add_gen(G, G, p)
xs_orbit = [P[0]]
for k in range(100):
    P = ec_add_gen(P, G, p)
    xs_orbit.append(P[0])

all_ok_tele = True
for M in range(2, 50):
    # Actual product of (Gx - x(j*G)) for j=2..M
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G, p)
        d = (Gx - jG[0]) % p
        actual = (actual * d) % p
    
    if M+1 in psi_big and M in psi_big and psi_big[2] != 0 and psi_big[M] != 0:
        telescoped = (psi_big[1] * psi_big[M+1] * modinv(psi_big[2] * psi_big[M] % p, p)) % p
        if actual != telescoped:
            print(f"    M={M}: MISMATCH!")
            all_ok_tele = False
    else:
        pass  # Missing psi

if all_ok_tele:
    print(f"    ALL MATCH for M=2..49 ✅✅✅")

# Now compute PROD c_k using psi
print(f"\n\n{'='*70}")
print(f"PROD c_k EM TERMOS DE psi")
print(f"{'='*70}")

# c_k = 2Gy / (Gx - x_{k+1}) where x_{k+1} = x((k+3)*G) (orbit starts at 2G)
# PROD_{k=0}^{M-1} c_k = (2Gy)^M / PROD_{k=0}^{M-1}(Gx - x((k+3)*G))
#                       = (2Gy)^M / PROD_{j=3}^{M+2}(Gx - x(j*G))
# 
# PROD_{j=3}^{M+2}(Gx - x(j*G)) = PROD_{j=2}^{M+2}(Gx - x(j*G)) / (Gx - x(2G))
# = [psi_1 * psi_{M+3} / (psi_2 * psi_{M+2})] / (Gx - x(2G))
# 
# And Gx - x(2G) = psi_1 * psi_3 / (psi_2^2) = psi_3 / psi_2^2

# So PROD_{j=3}^{M+2} = psi_{M+3} / (psi_2 * psi_{M+2}) * psi_2^2 / psi_3
#                      = psi_2 * psi_{M+3} / (psi_3 * psi_{M+2})

# Therefore: PROD c_k = (2Gy)^M * psi_3 * psi_{M+2} / (psi_2 * psi_{M+3})

# Compute actual PROD c_k from orbit
P = ec_add_gen(G, G, p)  # 2G
actual_prods = []
running = 1

for k in range(50):
    P_next = ec_add_gen(P, G, p)
    diff_next = (Gx - P_next[0]) % p
    c_k = (2 * Gy * modinv(diff_next, p)) % p
    running = (running * c_k) % p
    actual_prods.append(running)
    P = P_next

print(f"\n  PROD c_k = (2Gy)^M * psi_3 * psi_{{M+2}} / (psi_2 * psi_{{M+3}})?")
all_ok_prod = True
for M in range(1, 50):
    if M+3 in psi_big and M+2 in psi_big and psi_big[2] != 0 and psi_big[M+3] != 0:
        formula = (pow(2*Gy % p, M, p) * psi_big[3] % p * psi_big[M+2] % p
                   * modinv(psi_big[2] * psi_big[M+3] % p, p)) % p
        actual = actual_prods[M-1]
        if actual != formula:
            print(f"    M={M}: MISMATCH!")
            all_ok_prod = False

if all_ok_prod:
    print(f"    ALL MATCH for M=1..49 ✅✅✅")
    print(f"\n    🔥 PROD_{{k=0}}^{{M-1}} c_k = (2Gy)^M · psi_3 · psi_{{M+2}} / (psi_2 · psi_{{M+3}})")
    print(f"    Computavel em O(log M) via recorrencia de psi!")

# What does this give us?
print(f"\n\n{'='*70}")
print(f"IMPLICACOES")
print(f"{'='*70}")

print(f"""
  IDENTIDADE VERIFICADA:
  
    PROD_{{k=0}}^{{M-1}} c_k = (2Gy)^M · ψ₃(G) · ψ_{{M+2}}(G) / [ψ₂(G) · ψ_{{M+3}}(G)]
  
  Onde ψ_m(G) eh o polinomio de divisao avaliado no gerador.
  
  ψ_m pode ser computado em O(log m) via doubling:
    ψ_{{2m+1}} = ψ_{{m+2}} · ψ_m³ - ψ_{{m-1}} · ψ_{{m+1}}³
    ψ_{{2m}}   = ψ_m/(2y) · (ψ_{{m+2}} · ψ_{{m-1}}² - ψ_{{m-2}} · ψ_{{m+1}}²)
  
  CONSEQUENCIA: Dado Q = k·G, podemos TESTAR se k = k₀ em O(log k₀):
    - Compute ψ_{{k₀+2}} e ψ_{{k₀+3}} em O(log k₀)
    - Compute PROD c previsto
    - Compare com PROD c computado da orbita
  
  MAS: isso eh equivalente a computar k₀·G e verificar se = Q!
  (Que ja fazemos em O(log k₀))
  
  A questao eh: PROD c carrega MAIS informacao que x(k·G)?
  
  Em particular: se tivermos ψ_{{M+2}} e ψ_{{M+3}}, podemos recuperar
  x((M+2)·G) = Gx - ψ_{{M+1}} · ψ_{{M+3}} / ψ_{{M+2}}²
  
  Mas precisamos de ψ_{{M+1}} tambem...
  
  PROD c eh uma FUNCAO MULTIPLICATIVA do numero de passos.
  A serie telescopica (lambda) eh ADITIVA.
  
  A ponte seria: encontrar uma relacao ADITIVA que envolva ψ_m.
""")

# Can we express SUM c_k in terms of psi?
# SUM c_k = SUM 2Gy/(Gx - x(j*G)) for j=3..M+2
# = 2Gy * SUM 1/(Gx-x(j*G))
# = 2Gy * SUM psi_j^2 / (psi_{j-1}*psi_{j+1})
# 
# This sum does NOT telescope easily.
# BUT: d/dx [log psi_m(x)] = psi_m'(x)/psi_m(x) = SUM 1/(x-x_j)
# where the sum is over roots of psi_m.
# This is NOT the same as our sum (which is over orbit points, not torsion).

print(f"\n  SUM c_k = 2Gy * SUM psi_j^2/(psi_{{j-1}}*psi_{{j+1}}):")
# Verify this equivalent form
P = ec_add_gen(G, G, p)
sum_c_actual = 0
sum_c_psi = 0

for k in range(30):
    P_next = ec_add_gen(P, G, p)
    diff_next = (Gx - P_next[0]) % p
    c_k = (2 * Gy * modinv(diff_next, p)) % p
    sum_c_actual = (sum_c_actual + c_k) % p
    
    j = k + 3  # x_{k+1} = x(j*G) where j = k+3
    if j in psi_big and j-1 in psi_big and j+1 in psi_big and psi_big[j-1] != 0 and psi_big[j+1] != 0:
        term = (2*Gy * psi_big[j]**2 % p * modinv(psi_big[j-1]*psi_big[j+1] % p, p)) % p
        sum_c_psi = (sum_c_psi + term) % p
    
    P = P_next

print(f"    SUM c (actual) = 0x{sum_c_actual:08X}...")
print(f"    SUM c (psi)    = 0x{sum_c_psi:08X}...")
print(f"    Match: {sum_c_actual == sum_c_psi}")
