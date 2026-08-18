"""
Exp 11B: Sistema Dinamico (x, lambda) e a Serie Telescopica

RESUMO DAS DESCOBERTAS:
  1. lambda_{k+1} = c_k - lambda_k  (CONFIRMADO para k=2..200)
  2. c_k = lambda_k + lambda_{k+1} = 2*Gy / (Gx - x_{k+1})
  3. Soma telescopica CONFIRMADA para n=5,10,20,50,100,200
  4. c_k mod q nao tem periodo curto
  5. Produto PROD(c_k) != (2Gy)^n/PROD(Gx-x_j) - precisa corrigir offset

NOVA DIRECAO:
  O sistema dinamico eh:
    x_{k+1} = lambda_k^2 - x_k - Gx
    lambda_{k+1} = -lambda_k + 2*Gy/(Gx - x_{k+1})
  
  Substituindo x_{k+1}:
    lambda_{k+1} = -lambda_k + 2*Gy/(Gx - lambda_k^2 + x_k + Gx)
                 = -lambda_k + 2*Gy/(2*Gx + x_k - lambda_k^2)
  
  Isso eh um mapa 2D: (x, L) -> (L^2 - x - Gx, -L + 2Gy/(2Gx + x - L^2))
  
  EM UMA SO VARIAVEL:
  Se definirmos u_k = lambda_k, entao:
    x_{k+1} = u_k^2 - x_k - Gx
    u_{k+1} = -u_k + 2*Gy/(2*Gx + x_k - u_k^2)
  
  Eliminando x_k:
    x_k = u_{k-1}^2 - x_{k-1} - Gx (da iteracao anterior)
  
  Isso gera x_k em funcao de TODOS os u anteriores.
  Mas podemos escrever:
    x_k = u_{k-1}^2 - u_{k-2}^2 + u_{k-3}^2 - ... + (-1)^{k-1}*x_0 + cst
"""

from math import gcd

def modinv(a, m): return pow(a, m-2, m)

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
print("EXP 11B: SISTEMA DINAMICO E ELIMINACAO DE VARIAVEIS")
print("=" * 70)

# ====== SMALL CURVE FIRST ======
p = 97

# Find a generator where Gx != x for most points
pts = []
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs: pts.append((x,y))

# Group order
n_group = None
for pt in pts:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p); order += 1
        if order > len(pts) + 2: break
    if order == len(pts) + 1:
        n_group = order
        G = pt
        break

if G is None:
    G = pts[0]
    Q = G; order = 1
    while Q is not None:
        Q = ec_add(Q, G, p); order += 1
        if order > 200: break
    n_group = order

Gx_s, Gy_s = G
print(f"\n[0] CURVA PEQUENA: p={p}, G={G}, n={n_group}")
print("-" * 50)

# Compute full orbit with lambdas
P = ec_add(G, G, p)  # Start from 2G (since lambda_1 = slope from G to 2G for addition)

# Actually, let's define it properly:
# P_k = (k+1)*G
# lambda_k = slope of secant from P_k to G = (Gy - y_k)/(Gx - x_k)
# x_{k+1} = lambda_k^2 - x_k - Gx

all_lam = []
all_x = []
all_c = []
P = G

for k in range(n_group - 1):
    x_k, y_k = P
    all_x.append(x_k)
    
    diff = (Gx_s - x_k) % p
    if diff == 0:
        P = ec_add(P, G, p)
        all_lam.append(None)
        all_c.append(None)
        continue
    
    lam = ((Gy_s - y_k) * modinv(diff, p)) % p
    all_lam.append(lam)
    
    P_next = ec_add(P, G, p)
    if P_next is not None:
        diff_next = (Gx_s - P_next[0]) % p
        if diff_next != 0:
            c = (2 * Gy_s * modinv(diff_next, p)) % p
            all_c.append(c)
        else:
            all_c.append(None)
    else:
        all_c.append(None)
    
    P = P_next if P_next else None
    if P is None: break

# Filter out Nones for analysis
valid = [(i, all_lam[i], all_c[i]) for i in range(len(all_lam)) 
         if all_lam[i] is not None and all_c[i] is not None]

print(f"  Valid steps: {len(valid)}/{len(all_lam)}")
print(f"  lambda: {[l for _, l, _ in valid[:30]]}")
print(f"  c:      {[c for _, _, c in valid[:30]]}")

# ====== Part 1: x_k as alternating sum of lambda^2 ======
print(f"\n\n[1] x_k COMO SOMA ALTERNADA DE lambda^2")
print("-" * 50)
print(f"  x_{{k+1}} = lambda_k^2 - x_k - Gx")
print(f"  x_{{k+1}} + x_k = lambda_k^2 - Gx")
print(f"  Therefore: x_n = lambda_{{n-1}}^2 - lambda_{{n-2}}^2 + lambda_{{n-3}}^2 - ...")
print(f"                   + (-1)^{{n-1}}*x_0 + sum of Gx terms\n")

# Verify: x_{k+1} + x_k = lambda_k^2 - Gx
print(f"  Verification: x_{{k+1}} + x_k = lambda_k^2 - Gx (mod p)?")
for i in range(min(10, len(all_x)-1)):
    if all_lam[i] is None: continue
    lhs = (all_x[i+1] + all_x[i]) % p
    rhs = (all_lam[i]*all_lam[i] - Gx_s) % p
    print(f"    k={i}: {lhs == rhs} (lhs={lhs}, rhs={rhs})")

# So: x_1 + x_0 = L_0^2 - Gx
#     x_2 + x_1 = L_1^2 - Gx
# => x_2 = L_1^2 - Gx - x_1 = L_1^2 - L_0^2 + x_0
#     x_3 = L_2^2 - Gx - x_2 = L_2^2 - L_1^2 + L_0^2 - x_0 - Gx*(odd count)

# General: x_n = SUM_{i=0}^{n-1} (-1)^{n-1-i} * L_i^2 + (-1)^n * x_0 + constant

print(f"\n  Deriving: x_n as alternating sum of lambda_i^2")
# x_1 = L_0^2 - x_0 - Gx
# x_2 = L_1^2 - x_1 - Gx = L_1^2 - L_0^2 + x_0  (no Gx if n even!)
# x_3 = L_2^2 - x_2 - Gx = L_2^2 - L_1^2 + L_0^2 - x_0 - Gx
# x_4 = L_3^2 - x_3 - Gx = L_3^2 - L_2^2 + L_1^2 - L_0^2 + x_0
# Pattern: x_n = SUM_{i=0}^{n-1} (-1)^{n-1-i} * L_i^2 + (-1)^n * x_0 - Gx*(n mod 2)

for n_test in range(1, min(20, len(all_lam))):
    # Compute predicted x_n
    alt_sum = 0
    valid_sum = True
    for i in range(n_test):
        if all_lam[i] is None:
            valid_sum = False
            break
        sign = 1 if (n_test - 1 - i) % 2 == 0 else -1
        alt_sum = (alt_sum + sign * all_lam[i] * all_lam[i]) % p
    
    if not valid_sum: continue
    
    sign_x0 = 1 if n_test % 2 == 0 else -1
    gx_term = (-(n_test % 2) * Gx_s) % p
    
    predicted = (alt_sum + sign_x0 * all_x[0] + gx_term) % p
    actual = all_x[n_test] if n_test < len(all_x) else None
    
    if actual is not None:
        ok = predicted == actual
        print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")

# ====== Part 2: Combined: x_n and lambda_n from lambda squares ======
print(f"\n\n[2] SISTEMA COMPLETO EM TERMOS DE L_i^2")
print("-" * 50)
print(f"""
  x_n = SUM_{{i=0}}^{{n-1}} (-1)^{{n-1-i}} * L_i^2 + (-1)^n * Gx - (n mod 2)*Gx
  L_n = (-1)^n * L_0 + SUM_{{i=0}}^{{n-1}} (-1)^{{n-1-i}} * c_i
  c_i = L_i + L_{{i+1}}

  Portanto: TUDO se reduce a somas de L_i e L_i^2.

  Se pudessemos computar SUM(-1)^i * L_i^2 e SUM(-1)^i * L_i
  sem computar cada L_i individualmente, teriamos um atalho!
""")

# ====== Now on secp256k1 ======
print(f"\n\n[3] SECP256K1: SISTEMA DINAMICO")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
Gx256 = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy256 = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G256 = (Gx256, Gy256)

# Compute lambda and c for 200 steps
# Start from 2G so that diff = Gx - x_k != 0
P2G = ec_add(G256, G256, p256)
P = P2G
lams = []
cs = []
xs = [P2G[0]]

for k in range(200):
    x_k, y_k = P
    diff = (Gx256 - x_k) % p256
    if diff == 0: break
    lam = ((Gy256 - y_k) * modinv(diff, p256)) % p256
    lams.append(lam)
    
    P_next = ec_add(P, G256, p256)
    xs.append(P_next[0])
    
    diff_next = (Gx256 - P_next[0]) % p256
    if diff_next != 0:
        c = (2 * Gy256 * modinv(diff_next, p256)) % p256
        cs.append(c)
    
    P = P_next

# Verify x_n formula
print(f"  Verifying x_n = SUM (-1)^i * L_i^2 + correction:")
for n_test in [5, 10, 20, 50, 100]:
    alt_sum = 0
    for i in range(n_test):
        sign = 1 if (n_test - 1 - i) % 2 == 0 else -1
        alt_sum = (alt_sum + sign * lams[i] * lams[i]) % p256
    
    sign_x0 = 1 if n_test % 2 == 0 else -1
    gx_term = (-(n_test % 2) * Gx256) % p256
    
    predicted = (alt_sum + sign_x0 * xs[0] + gx_term) % p256
    actual = xs[n_test]
    
    ok = predicted == actual
    print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")

# ====== Part 4: The KEY insight — can we sum L_i^2 efficiently? ======
print(f"\n\n[4] A QUESTAO CENTRAL: SUM L_i^2 PODE SER COMPUTADA?")
print("-" * 50)

# L_n = (-1)^n * L_0 + SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i
# L_n^2 = L_0^2 + cross terms + (SUM c_i)^2 terms

# The SUM of L_i^2 involves nested sums of c_i products
# This is essentially the same complexity as computing the orbit

# BUT: what about L_i^2 mod p in terms of the DYNAMICAL SYSTEM?
# L_{k+1} = -L_k + c_k
# L_{k+1}^2 = L_k^2 - 2*L_k*c_k + c_k^2

# So: L_{k+1}^2 - L_k^2 = -2*L_k*c_k + c_k^2 = c_k*(c_k - 2*L_k)
# But c_k = L_k + L_{k+1}, so c_k - 2*L_k = L_{k+1} - L_k
# Therefore: L_{k+1}^2 - L_k^2 = (L_k + L_{k+1})(L_{k+1} - L_k)
# This is just the algebraic identity a^2 - b^2 = (a+b)(a-b)!

# But MORE usefully:
# x_{k+1} + x_k = L_k^2 - Gx
# x_{k+1} - x_k = L_k^2 - 2*x_k - Gx

# And from the recurrence:
# L_{k+1}^2 = x_{k+2} + x_{k+1} + Gx  (from x_{k+2} + x_{k+1} = L_{k+1}^2 - Gx)

# So: SUM_{k=0}^{n-1} L_k^2 = SUM_{k=0}^{n-1} (x_{k+1} + x_k + Gx)
#                              = SUM_{k=0}^{n-1} x_{k+1} + SUM_{k=0}^{n-1} x_k + n*Gx
#                              = SUM_{k=1}^{n} x_k + SUM_{k=0}^{n-1} x_k + n*Gx
#                              = 2*SUM_{k=1}^{n-1} x_k + x_0 + x_n + n*Gx

print(f"""
  IDENTIDADE: L_k^2 = x_{{k+1}} + x_k + Gx  (de x_{{k+1}} + x_k = L_k^2 - Gx)

  Portanto:
    SUM_{{k=0}}^{{n-1}} L_k^2 = 2*SUM_{{k=1}}^{{n-1}} x_k + x_0 + x_n + n*Gx

  E a soma ALTERNADA:
    SUM (-1)^i * L_i^2 = SUM (-1)^i * (x_{{i+1}} + x_i + Gx)
                       = SUM (-1)^i * x_{{i+1}} + SUM (-1)^i * x_i + Gx * SUM(-1)^i
""")

# Verify: L_k^2 = x_{k+1} + x_k + Gx
print(f"  Verificando L_k^2 = x_{{k+1}} + x_k + Gx:")
for k in range(10):
    lhs = (lams[k] * lams[k]) % p256
    rhs = (xs[k+1] + xs[k] + Gx256) % p256
    print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")

# ====== Part 5: ELIMINATING everything ======
print(f"\n\n[5] ELIMINACAO TOTAL: O SISTEMA EM UMA EQUACAO")
print("-" * 50)

# From lambda_{k+1} = -lambda_k + 2Gy/(Gx - x_{k+1})
# And x_{k+1} = lambda_k^2 - x_k - Gx
# And L_k^2 = x_{k+1} + x_k + Gx

# Substituting x_{k+1} = L_k^2 - x_k - Gx into the lambda recurrence:
# L_{k+1} = -L_k + 2Gy/(Gx - L_k^2 + x_k + Gx)
#          = -L_k + 2Gy/(2Gx + x_k - L_k^2)

# And x_k = L_{k-1}^2 - Gx - x_{k-1} (but this requires x_{k-1})
# Or: x_k = L_k^2 - x_{k+1} - Gx... circular

# BUT: x_k can be expressed from L_{k-1}:
# L_{k-1}^2 = x_k + x_{k-1} + Gx
# So x_k = L_{k-1}^2 - x_{k-1} - Gx

# The ONE-VARIABLE recurrence would be:
# L_{k+1} = -L_k + 2Gy/(2Gx + L_{k-1}^2 - x_{k-1} - Gx - L_k^2)
#          = -L_k + 2Gy/(Gx + L_{k-1}^2 - x_{k-1} - L_k^2)
# Still needs x_{k-1}...

# Let's try a different elimination. Define:
# a_k = L_k^2 (the squared lambda)
# Then x_{k+1} = a_k - x_k - Gx
# And x_k = a_{k-1} - x_{k-1} - Gx
# So x_{k+1} = a_k - a_{k-1} + x_{k-1}

# Unrolling: x_n = a_{n-1} - a_{n-2} + a_{n-3} - ... + (-1)^{n-1}*x_0
#  (We already verified this!)

# Now for the lambda recurrence:
# L_{k+1} = -L_k + 2Gy/(Gx - x_{k+1})
# Gx - x_{k+1} = Gx - a_k + x_k + Gx = 2Gx + x_k - a_k
# And x_k = a_{k-1} - a_{k-2} + ... + (-1)^{k-1}*x_0

# Verify the 2Gx + x_k - a_k identity:
print(f"  Gx - x_{{k+1}} = 2Gx + x_k - L_k^2:")
for k in range(10):
    lhs = (Gx256 - xs[k+1]) % p256
    rhs = (2*Gx256 + xs[k] - lams[k]*lams[k]) % p256
    print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")

# So the denominator of c_k is:
# Gx - x_{k+1} = 2*Gx + x_k - L_k^2 = 2*Gx - (L_k^2 - x_k)
# But L_k^2 - x_k = x_{k+1} + Gx
# So Gx - x_{k+1} = 2*Gx - x_{k+1} - Gx = Gx - x_{k+1}  (tautology!)

# The non-trivial form: 
# c_k = 2Gy / (2Gx + x_k - L_k^2)
# And L_{k+1} = -L_k + c_k
# So c_k = L_k + L_{k+1}
# And a_{k+1} = L_{k+1}^2 = (c_k - L_k)^2 = c_k^2 - 2*c_k*L_k + L_k^2
#             = c_k^2 - 2*c_k*L_k + a_k

# a_{k+1} - a_k = c_k^2 - 2*c_k*L_k = c_k*(c_k - 2*L_k)

print(f"\n  RESUMO DO SISTEMA DINAMICO:")
print(f"""
  Variaveis: L_k (lambda), a_k = L_k^2, x_k, c_k

  RELACOES VERIFICADAS:
    x_{{k+1}} + x_k = a_k - Gx               ... (1)
    c_k = L_k + L_{{k+1}}                      ... (2)  
    L_{{k+1}} = c_k - L_k                      ... (3)
    c_k = 2Gy / (Gx - x_{{k+1}})               ... (4)
    a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k        ... (5)

  DE (1): x_n = SUM (-1)^i * a_i + correcao     (soma alternada dos quadrados)
  DE (3): L_n = (-1)^n*L_0 + SUM (-1)^i * c_i   (soma alternada dos c)
  DE (5): a_n = a_0 + SUM c_i^2 - 2*SUM c_i*L_i (soma cumulativa)

  EQUACAO (5) eh a CHAVE:
    a_{{k+1}} - a_k = c_k * (c_k - 2*L_k) = c_k * (L_{{k+1}} - L_k)

  Como c_k - 2L_k = L_{{k+1}} - L_k (a "velocidade" de lambda):
    Delta(a_k) = c_k * Delta(L_k) onde Delta eh o operador diferenca
  
  Isso eh uma EQUACAO DE ABEL em forma discreta!
""")

# Verify equation (5)
print(f"  Verificando a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k:")
for k in range(10):
    a_k = (lams[k] * lams[k]) % p256
    a_k1 = (lams[k+1] * lams[k+1]) % p256
    pred = (cs[k]*cs[k] - 2*cs[k]*lams[k] + a_k) % p256
    print(f"    k={k}: {'OK' if a_k1 == pred else 'FAIL'}")

print(f"\n{'='*70}")
print("CONCLUSOES")
print(f"{'='*70}")
print(f"""
IDENTIDADES VERIFICADAS NO SECP256K1:

  1. lambda_{{k+1}} = -lambda_k + c_k           (recorrencia linear em L)
  2. c_k = 2Gy/(Gx - x_{{k+1}})                (termo de correcao)
  3. L_k^2 = x_{{k+1}} + x_k + Gx              (L^2 = soma de x consecutivos)
  4. x_n = SUM(-1)^i * L_i^2 + correcao        (x como soma alternada)
  5. a_{{k+1}} - a_k = c_k * (L_{{k+1}} - L_k)  (equacao de Abel discreta)

O SISTEMA COMPLETO EH:
  Um mapa 2D: (L, x) -> (c-L, L^2-x-Gx)
  onde c = 2Gy/(2Gx+x-L^2)
  
  A barreira: c depende de L^2 - x (nao-linear).
  Sem a nao-linearidade, seria resolvivel por transformada Z.
  
  DIRECAO: A equacao de Abel discreta Delta(a) = c*Delta(L)
  sugere uma conexao com funcoes abelianas no jacobiano.
""")
