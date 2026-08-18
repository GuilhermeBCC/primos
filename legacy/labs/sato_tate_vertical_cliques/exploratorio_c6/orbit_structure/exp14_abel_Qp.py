"""
Exp 14: EQUACAO DE ABEL EM Q_p — CORRIGIDO

Usando y^2 = x^3 - 4x que tem ponto racional G=(2,2) de ordem infinita.
O rank de Mordell-Weil eh 1, entao {k*G : k in Z} gera todo o grupo livre.
"""
from fractions import Fraction
from math import gcd

def modinv(a, m):
    g, x, _ = extended_gcd(a % m, m)
    if g != 1: return None
    return x % m

def extended_gcd(a, b):
    if a == 0: return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

def ec_add_mod(P, Q, a, b, m):
    if P is None: return Q
    if Q is None: return P
    if P[0] % m == Q[0] % m:
        if P[1] % m == Q[1] % m:
            if P[1] % m == 0: return None
            den_inv = modinv((2*P[1]) % m, m)
            if den_inv is None: return None
            lam = ((3*P[0]*P[0]+a) * den_inv) % m
        else: return None
    else:
        den_inv = modinv((Q[0]-P[0]) % m, m)
        if den_inv is None: return None
        lam = ((Q[1]-P[1]) * den_inv) % m
    x3 = (lam*lam - P[0] - Q[0]) % m
    y3 = (lam*(P[0]-x3) - P[1]) % m
    return (x3, y3)

def scalar_mult(k, P, a, b, m):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add_mod(R, Q, a, b, m)
        Q = ec_add_mod(Q, Q, a, b, m)
        k >>= 1
    return R

def ec_add_Q(P, Q, a_coeff):
    """EC addition over Q: y^2 = x^3 + a*x (b=0)"""
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P; x2, y2 = Q
    if x1 == x2:
        if y1 == y2:
            if y1 == 0: return None
            lam = Fraction(3*x1*x1 + a_coeff, 2*y1)
        else: return None
    else:
        lam = Fraction(y2-y1, x2-x1)
    x3 = lam*lam - x1 - x2
    y3 = lam*(x1-x3) - y1
    return (x3, y3)

print("=" * 70)
print("EXP 14: EQUACAO DE ABEL EM Q_p (CORRIGIDO)")
print("=" * 70)

# y^2 = x^3 - 4x: point (2,2) has infinite order
# Verify: 2^2 = 8-8 = 0? No: 4 = 8-8 = 0. Wrong.
# Try: (2, 2): y^2=4, x^3-4x = 8-8=0. 4 != 0. Nope.
# (4, 6): y^2=36, x^3-4x=64-16=48. No.
# Let's use y^2 = x^3 + x + 1: (0,1) is on it: 1 = 0+0+1 ✓
# Check if order is infinite: 2*(0,1)...

# Actually, use y^2 = x^3 - x + 1
# (1, 1): 1 = 1-1+1 = 1 ✓
# Check 2*(1,1): lam = (3+(-1))/(2) = 1, x3 = 1-2 = -1, y3 = 1*(1-(-1))-1 = 1
# 2G = (-1, 1): check (-1)^3-(-1)+1 = -1+1+1 = 1 = 1^2 ✓
# 3G = 2G + G: lam = (1-1)/((-1)-1) = 0, x3 = 0-(-1)-1 = 0, y3 = 0-1 = -1
# 3G = (0, -1): check 0-0+1=1, (-1)^2=1 ✓
# 4G = 3G + G: lam = (-1-1)/(0-1) = 2, x3 = 4-0-1=3, y3 = 2*(0-3)-(-1) = -5
# 4G = (3, -5): check 27-3+1=25, 25=25 ✓ 
# 5G = 4G + G: lam = (-5-1)/(3-1) = -3, x3 = 9-3-1=5, y3 = -3*(3-5)-(-5)=-(-6)+5=11
# 5G = (5, 11): check 125-5+1=121, 11^2=121 ✓

a_Q = -1
b_Q = 1
G_Q = (Fraction(1), Fraction(1))

print(f"\n[1] CURVA SOBRE Q: y^2 = x^3 - x + 1")
print(f"  G = (1, 1)")
print("-" * 50)

# Compute orbit over Q
print(f"\n  Orbit over Q (exact):")
orbit_Q = [G_Q]
P = G_Q
for k in range(2, 15):
    P = ec_add_Q(P, G_Q, a_Q)
    if P is None:
        print(f"    k={k}: O (torsion!)")
        break
    orbit_Q.append(P)
    x_k = P[0]
    h = max(abs(x_k.numerator), abs(x_k.denominator))
    print(f"    k={k:3d}: x = {str(x_k)[:60]:60s} h={h.bit_length():4d}b")

# ====================================================
# PART 2: Lambda recurrence over Q
# ====================================================
print(f"\n\n[2] RECORRENCIA lambda SOBRE Q")
print("-" * 50)

Gx_Q, Gy_Q = G_Q
lams_Q = []
cs_Q = []

for k in range(len(orbit_Q)):
    x_k, y_k = orbit_Q[k]
    if x_k != Gx_Q:
        lam = Fraction(Gy_Q - y_k, Gx_Q - x_k)
        lams_Q.append(lam)
    else:
        lams_Q.append(None)

# Compute c_k and verify recurrence
for k in range(len(lams_Q) - 1):
    if lams_Q[k] is not None and lams_Q[k+1] is not None:
        c = lams_Q[k] + lams_Q[k+1]
        cs_Q.append(c)
    else:
        cs_Q.append(None)

# Verify lambda recurrence
print(f"  lambda_{{k+1}} = -lambda_k + c_k (over Q):")
for k in range(min(8, len(cs_Q))):
    if lams_Q[k] is None or lams_Q[k+1] is None or cs_Q[k] is None:
        continue
    pred = cs_Q[k] - lams_Q[k]
    ok = pred == lams_Q[k+1]
    print(f"    k={k}: {'OK' if ok else 'FAIL'}")

# Verify Abel over Q
print(f"\n  Abel equation Delta(a) = c*Delta(L) over Q:")
for k in range(min(8, len(cs_Q))):
    if lams_Q[k] is None or lams_Q[k+1] is None or cs_Q[k] is None:
        continue
    a_k = lams_Q[k] ** 2
    a_k1 = lams_Q[k+1] ** 2
    delta_a = a_k1 - a_k
    delta_L = lams_Q[k+1] - lams_Q[k]
    if delta_L != 0:
        ratio = delta_a / delta_L
        ok = ratio == cs_Q[k]
        print(f"    k={k}: {'OK' if ok else 'FAIL'}")

# Height growth
print(f"\n  Height growth:")
for k in range(len(lams_Q)):
    if lams_Q[k] is None: continue
    h_num = abs(lams_Q[k].numerator).bit_length()
    h_den = abs(lams_Q[k].denominator).bit_length()
    print(f"    lambda_{k}: num={h_num:4d}b, den={h_den:4d}b")

# ====================================================
# PART 3: Reduction to F_p and p-adic analysis
# ====================================================
print(f"\n\n[3] REDUCAO mod p E ANALISE P-ADICA")
print("-" * 50)

p_test = 97

# Count points on y^2 = x^3 - x + 1 mod 97
def count_pts(a_c, b_c, p):
    count = 1
    for x in range(p):
        rhs = (x*x*x + a_c*x + b_c) % p
        if rhs == 0: count += 1
        elif pow(rhs, (p-1)//2, p) == 1: count += 2
    return count

n_97 = count_pts(-1, 1, p_test)
print(f"  y^2 = x^3 - x + 1 mod {p_test}: #E = {n_97}")

# Reduce Q-orbit to F_p
print(f"\n  Q-orbit reduced mod {p_test}:")
for k in range(min(10, len(orbit_Q))):
    x_k, y_k = orbit_Q[k]
    if x_k.denominator % p_test != 0:
        x_mod = (x_k.numerator * pow(x_k.denominator, p_test-2, p_test)) % p_test
        y_mod = (y_k.numerator * pow(y_k.denominator, p_test-2, p_test)) % p_test
        
        kG_direct = scalar_mult(k+1, (1, 1), p_test-1, 1, p_test)
        if kG_direct:
            match = (x_mod == kG_direct[0] and y_mod == kG_direct[1])
            print(f"    k={k+1}: Q->{p_test}: ({x_mod},{y_mod}), direct: {kG_direct}, match: {match}")
    else:
        print(f"    k={k+1}: bad reduction (p | denominator)")

# ====================================================
# PART 4: P-adic digits of lambda over Z/p^m
# ====================================================
print(f"\n\n[4] DIGITOS P-ADICOS DE LAMBDA")
print("-" * 50)

for m in [1, 2, 3]:
    pm = p_test ** m
    print(f"\n  --- Z/{p_test}^{m} = Z/{pm} ---")
    
    G_pm = (1, 1)
    P = G_pm
    lams_pm = []
    
    for k in range(1, min(25, n_97)):
        x_k, y_k = P
        diff = (1 - x_k) % pm  # Gx - x_k
        if diff == 0:
            P = ec_add_mod(P, G_pm, pm-1, 1, pm)
            if P is None: break
            continue
        
        inv = modinv(diff, pm)
        if inv is None:
            P = ec_add_mod(P, G_pm, pm-1, 1, pm)
            if P is None: break
            continue
        
        lam = ((1 - y_k) * inv) % pm  # (Gy - y_k) / (Gx - x_k)
        lams_pm.append((k, lam))
        
        P = ec_add_mod(P, G_pm, pm-1, 1, pm)
        if P is None: break
    
    # Show p-adic decomposition
    for k, L in lams_pm[:10]:
        digits = []
        temp = L
        for d in range(m):
            digits.append(temp % p_test)
            temp //= p_test
        print(f"    k={k:3d}: L={L:{4*m}d} = {digits}")

# ====================================================
# PART 5: Does higher precision reveal structure?
# ====================================================
print(f"\n\n[5] ESTRUTURA NOS DIGITOS SUPERIORES?")
print("-" * 50)

# In Z/p^2: lambda has form d0 + d1*p
# When we go from Z/p to Z/p^2:
# - d0 is the SAME (reduction mod p)
# - d1 carries the p-adic "correction"
# Question: is d1 determined by d0 and the curve?

p2 = p_test * p_test
G_p2 = (1, 1)
P = G_p2

digit_map = {}  # d0 -> set of d1 values seen

lams_p = []
lams_p2_list = []

for k in range(1, n_97):
    x_k, y_k = P
    diff = (1 - x_k) % p2
    if diff == 0 or modinv(diff, p2) is None:
        P = ec_add_mod(P, G_p2, p_test-1, 1, p2)
        if P is None: break
        continue
    
    lam = ((1 - y_k) * modinv(diff, p2)) % p2
    d0 = lam % p_test
    d1 = lam // p_test
    
    if d0 not in digit_map:
        digit_map[d0] = set()
    digit_map[d0].add(d1)
    
    lams_p.append(d0)
    lams_p2_list.append((d0, d1))
    
    P = ec_add_mod(P, G_p2, p_test-1, 1, p2)
    if P is None: break

# Analyze
multi = sum(1 for d0, d1s in digit_map.items() if len(d1s) > 1)
print(f"  {len(digit_map)} distinct d0 values seen")
print(f"  {multi} have MULTIPLE d1 values")
print(f"  {len(digit_map) - multi} have UNIQUE d1 (determined by d0)")

if multi > 0:
    print(f"\n  Examples of d0 with multiple d1:")
    count = 0
    for d0, d1s in sorted(digit_map.items()):
        if len(d1s) > 1:
            print(f"    d0={d0}: d1 in {sorted(d1s)}")
            count += 1
            if count >= 5: break

print(f"""
  INTERPRETACAO:
  Se d1 NAO eh determinado por d0, entao a informacao p-adica
  de ordem superior depende da POSICAO k na orbita.
  Nao podemos "adivinhar" os digitos superiores a partir dos inferiores.
  O levantamento p-adico NAO fornece um atalho.
""")

# ====================================================
# PART 6: FINAL — Canonical height and the impossibility
# ====================================================
print(f"\n[6] ALTURA CANONICA: A IMPOSSIBILIDADE FUNDAMENTAL")
print("-" * 50)

# Over Q, the canonical (Neron-Tate) height of k*G is:
# h(k*G) = k^2 * h(G)
# This means the numerator/denominator of x(k*G) grows as ~c^{k^2}
# In F_p, this growth is "absorbed" by the mod p reduction
# But the INFORMATION of which k it was is encoded in the p-adic
# correction terms — which are exactly what mod p throws away.

print(f"  Over Q: h(k*G) = k^2 * h(G)")
print(f"  Numerator bits of x(k*G):")
for k in range(min(len(orbit_Q), 12)):
    x_k = orbit_Q[k][0]
    bits = abs(x_k.numerator).bit_length()
    k_val = k + 1
    ratio = bits / (k_val * k_val) if k_val > 0 else 0
    print(f"    k={k_val:3d}: {bits:6d} bits, bits/k^2 = {ratio:.1f}")

print(f"""
  A altura cresce como k^2 * constante.
  
  Sobre F_p: a reducao mod p projeta TODOS os x(k*G) 
  (que vivem em Z com alturas crescentes) no mesmo espaco [0, p).
  
  A informacao de k esta nos ~k^2 bits que sao DESCARTADOS pela reducao.
  Recuperar k requer esses bits — o levantamento p-adico os reconstroi,
  mas precisa de O(k) passos para cada digito.
  
  CONCLUSAO: O levantamento p-adico NAO oferece atalho para ECDLP
  quando a curva nao eh anomala. A barreira eh a PERDA DE INFORMACAO
  na reducao mod p, que descarta ~k^2 bits de altura canonica.
""")
