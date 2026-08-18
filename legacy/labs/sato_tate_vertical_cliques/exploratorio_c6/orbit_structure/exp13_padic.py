"""
Exp 13: LEVANTAMENTO P-ADICO E ATAQUE DE SMART

O logaritmo formal converge em Q_p (p-adicos), nao em F_p.
Para usar, precisamos LEVANTAR a curva de F_p para Z/p^2 Z.

ATAQUE DE SMART (1999):
  Para curvas ANOMALAS (#E(F_p) = p), o ECDLP eh resolvido em O(log^3 p)!
  
  Procedimento:
  1. Levantar E/F_p para E~/Z/p^2 Z  (Hensel lift)
  2. Levantar pontos P, Q para P~, Q~ em E~(Z/p^2 Z)
  3. Computar p*P~ e p*Q~ (estao no kernel de reducao mod p)
  4. log_p(p*P~) e log_p(p*Q~) dao o logaritmo p-adico
  5. k = log_p(p*Q~) / log_p(p*P~) mod p

PARA SECP256K1: n != p, entao Smart NAO se aplica diretamente.
Mas o MECANISMO de levantamento ainda revela estrutura.
"""

def modinv(a, m):
    """Extended GCD based inverse, works for any modulus"""
    if m == 1: return 0
    g, x, _ = extended_gcd(a % m, m)
    if g != 1: return None
    return x % m

def extended_gcd(a, b):
    if a == 0: return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

def ec_add_mod(P, Q, a, b, m):
    """EC addition on y^2 = x^3 + a*x + b mod m (m may not be prime)"""
    if P is None: return Q
    if Q is None: return P
    
    if P[0] % m == Q[0] % m:
        if P[1] % m == Q[1] % m:
            if P[1] % m == 0: return None
            den = (2 * P[1]) % m
            num = (3 * P[0] * P[0] + a) % m
        else:
            return None
    else:
        den = (Q[0] - P[0]) % m
        num = (Q[1] - P[1]) % m
    
    den_inv = modinv(den, m)
    if den_inv is None:
        return None  # can't invert — m is composite and den shares factor
    
    lam = (num * den_inv) % m
    x3 = (lam * lam - P[0] - Q[0]) % m
    y3 = (lam * (P[0] - x3) - P[1]) % m
    return (x3, y3)

def scalar_mult(k, P, a, b, m):
    """Compute k*P on y^2 = x^3 + ax + b mod m"""
    result = None
    Q = P
    while k > 0:
        if k & 1:
            result = ec_add_mod(result, Q, a, b, m)
        Q = ec_add_mod(Q, Q, a, b, m)
        k >>= 1
    return result

print("=" * 70)
print("EXP 13: LEVANTAMENTO P-ADICO")
print("=" * 70)

# ====================================================
# PART 1: Find an ANOMALOUS curve (where #E = p)
# ====================================================
print(f"\n[1] CONSTRUINDO UMA CURVA ANOMALA")
print("-" * 50)

# For y^2 = x^3 + b mod p, the group order is p + 1 - t
# where t is the trace of Frobenius.
# Anomalous means t = 1, so #E = p.

# Search for small anomalous curves
def count_points(a_coeff, b_coeff, p):
    """Count points on y^2 = x^3 + ax + b mod p"""
    count = 1  # point at infinity
    for x in range(p):
        rhs = (x*x*x + a_coeff*x + b_coeff) % p
        if rhs == 0:
            count += 1
        elif pow(rhs, (p-1)//2, p) == 1:
            count += 2
    return count

# Find anomalous curve for a suitable prime
anomalous_found = False
for p_test in range(100, 500):
    # Check if p_test is prime
    if p_test < 2 or any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)):
        continue
    
    for b_test in range(1, p_test):
        # Check curve is non-singular: 4*0^3 + 27*b^2 != 0
        if (27 * b_test * b_test) % p_test == 0:
            continue
        
        n_test = count_points(0, b_test, p_test)
        if n_test == p_test:
            print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test} = p (ANOMALOUS!)")
            p_anom = p_test
            b_anom = b_test
            anomalous_found = True
            break
    if anomalous_found:
        break

if not anomalous_found:
    print("  No small anomalous curve found, using larger search...")
    # Known anomalous curve: p=233, b=1 gives #E=233
    # Actually let's search more
    for p_test in range(500, 2000):
        if p_test < 2 or any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)):
            continue
        for b_test in [1, 2, 3, 5, 7, 11]:
            if (27 * b_test * b_test) % p_test == 0: continue
            n_test = count_points(0, b_test, p_test)
            if n_test == p_test:
                print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test}")
                p_anom = p_test
                b_anom = b_test
                anomalous_found = True
                break
        if anomalous_found: break

if not anomalous_found:
    print("  Using fallback: searching y^2 = x^3 + ax + b")
    for p_test in range(100, 1000):
        if any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)): continue
        for a_test in range(p_test):
            for b_test in range(p_test):
                if (4*a_test**3 + 27*b_test**2) % p_test == 0: continue
                n_test = count_points(a_test, b_test, p_test)
                if n_test == p_test:
                    print(f"  FOUND: y^2 = x^3 + {a_test}x + {b_test} mod {p_test}")
                    p_anom = p_test
                    a_anom = a_test
                    b_anom = b_test
                    anomalous_found = True
                    break
            if anomalous_found: break
        if anomalous_found: break

# ====================================================
# PART 2: Implement Smart's Attack
# ====================================================
if anomalous_found:
    a_anom = 0  # We searched y^2 = x^3 + b
    print(f"\n\n[2] ATAQUE DE SMART")
    print("-" * 50)
    print(f"  Curve: y^2 = x^3 + {b_anom} mod {p_anom}")
    print(f"  #E = {p_anom} (anomalous)")
    
    # Step 1: Find a generator
    G_anom = None
    for x in range(p_anom):
        rhs = (x**3 + b_anom) % p_anom
        for y in range(p_anom):
            if (y*y) % p_anom == rhs:
                pt = (x, y)
                # Check order
                Q = scalar_mult(p_anom, pt, a_anom, b_anom, p_anom)
                if Q is None:  # order divides p
                    # Check it's not smaller
                    # Since p is prime, order is either 1 or p
                    if pt != (0, 0) or (0**3 + b_anom) % p_anom != 0:
                        G_anom = pt
                        break
        if G_anom: break
    
    print(f"  Generator G = {G_anom}")
    
    # Pick a random k and compute Q = k*G
    import random
    k_secret = random.randint(2, p_anom - 1)
    Q_target = scalar_mult(k_secret, G_anom, a_anom, b_anom, p_anom)
    print(f"  Secret k = {k_secret}")
    print(f"  Q = k*G = {Q_target}")
    
    # Step 2: Hensel lift to Z/p^2 Z
    print(f"\n  --- HENSEL LIFTING ---")
    p2 = p_anom * p_anom
    
    # Lift the curve: same equation y^2 = x^3 + b over Z/p^2
    # Lift G = (Gx, Gy) to G~ = (Gx, Gy~) where Gy~^2 = Gx^3 + b mod p^2
    # Since Gy^2 = Gx^3 + b mod p, we need to adjust:
    
    def hensel_lift_point(pt, a_coeff, b_coeff, p_val):
        """Lift point from E(F_p) to E(Z/p^2)"""
        x, y = pt
        p2 = p_val * p_val
        
        # x stays the same, adjust y
        # We need y~^2 = x^3 + a*x + b mod p^2
        rhs = (x*x*x + a_coeff*x + b_coeff) % p2
        
        # y is a sqrt of rhs mod p. Hensel lift:
        # y~ = y + t*p where t is chosen so (y + tp)^2 = rhs mod p^2
        # y^2 + 2*y*t*p = rhs mod p^2  (ignoring t^2*p^2)
        # 2*y*t*p = rhs - y^2 mod p^2
        # t = (rhs - y^2) / (2*y*p) mod p
        
        residue = (rhs - y*y) % p2
        assert residue % p_val == 0, f"Point not on curve! residue={residue}"
        residue_div_p = residue // p_val
        
        inv_2y = modinv((2*y) % p_val, p_val)
        if inv_2y is None:
            return None  # y = 0, point of order 2
        
        t = (residue_div_p * inv_2y) % p_val
        y_lifted = (y + t * p_val) % p2
        
        # Verify
        assert (y_lifted * y_lifted) % p2 == rhs % p2, "Lift failed!"
        
        return (x, y_lifted)
    
    G_lifted = hensel_lift_point(G_anom, a_anom, b_anom, p_anom)
    Q_lifted = hensel_lift_point(Q_target, a_anom, b_anom, p_anom)
    
    print(f"  G~ = {G_lifted} (mod {p2})")
    print(f"  Q~ = {Q_lifted} (mod {p2})")
    
    # Verify they're on the curve mod p^2
    for label, pt in [("G~", G_lifted), ("Q~", Q_lifted)]:
        if pt is None: continue
        lhs = (pt[1] * pt[1]) % p2
        rhs = (pt[0]**3 + a_anom*pt[0] + b_anom) % p2
        print(f"  {label} on curve mod p^2: {lhs == rhs}")
    
    # Step 3: Compute p*G~ and p*Q~ in Z/p^2
    print(f"\n  --- COMPUTING p*G~ AND p*Q~ mod p^2 ---")
    
    pG = scalar_mult(p_anom, G_lifted, a_anom, b_anom, p2)
    pQ = scalar_mult(p_anom, Q_lifted, a_anom, b_anom, p2)
    
    print(f"  p*G~ = {pG}")
    print(f"  p*Q~ = {pQ}")
    
    # These should be in the KERNEL of reduction mod p
    # i.e., p*G~ = (x, y) where x, y are divisible by p (or it's O)
    if pG is not None:
        print(f"  p*G~ mod p = ({pG[0] % p_anom}, {pG[1] % p_anom})")
        # The formal group maps this to a p-adic number
        # t(p*G~) = -x/y, where x = p*x', y = p*y' (approximately)
        # Actually, for anomalous curves, p*P~ should satisfy
        # p*P~ = (a/p, b/p^{3/2}) in the formal group
        
        # The p-adic logarithm is:
        # log_p(p*P~) = -x(p*P~) / y(p*P~) mod p
        # (to first order in the formal group)
        
        if pG[1] % p2 != 0:
            log_G = (-pG[0] * modinv(pG[1], p2)) % p2
            print(f"  log_formal(p*G~) = {log_G} = {log_G} mod p^2")
            print(f"  log_formal(p*G~) / p = {log_G // p_anom} (should be in Z/pZ)")
            
            phi_G = log_G // p_anom  # the p-adic log divided by p
        else:
            print(f"  p*G~ has y=0 mod p^2, using x-based log")
            phi_G = None
    else:
        print(f"  p*G~ = O (point at infinity)")
        phi_G = None
    
    if pQ is not None and pQ[1] % p2 != 0:
        log_Q = (-pQ[0] * modinv(pQ[1], p2)) % p2
        print(f"\n  log_formal(p*Q~) = {log_Q}")
        print(f"  log_formal(p*Q~) / p = {log_Q // p_anom}")
        phi_Q = log_Q // p_anom
    else:
        phi_Q = None
    
    # Step 4: Recover k
    if phi_G is not None and phi_Q is not None and phi_G % p_anom != 0:
        print(f"\n  --- RECOVERING k ---")
        print(f"  phi(G) = {phi_G}")
        print(f"  phi(Q) = {phi_Q}")
        
        k_recovered = (phi_Q * modinv(phi_G, p_anom)) % p_anom
        print(f"  k = phi(Q) / phi(G) mod p = {k_recovered}")
        print(f"  k_secret = {k_secret}")
        print(f"  MATCH: {k_recovered == k_secret}")
        
        if k_recovered != k_secret:
            # Try p - k
            print(f"  (trying p - k_recovered = {p_anom - k_recovered})")
            print(f"  MATCH: {p_anom - k_recovered == k_secret}")
    else:
        print(f"  Cannot recover k: phi_G={phi_G}, phi_Q={phi_Q}")

# ====================================================
# PART 3: Apply to secp256k1 (non-anomalous)
# ====================================================
print(f"\n\n[3] SECP256K1: LEVANTAMENTO (NAO-ANOMALO)")
print("-" * 50)

p = 2**256 - 2**32 - 977
n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
t_frob = p + 1 - n  # trace of Frobenius

print(f"  p     = 0x{p:064X}")
print(f"  n     = 0x{n:064X}")
print(f"  p - n = {p - n}")
print(f"  trace = p + 1 - n = {t_frob}")
print(f"  trace bits: {t_frob.bit_length()}")

print(f"\n  Para Smart funcionar: trace = 1 (anomalo)")
print(f"  secp256k1 trace = {t_frob} ({t_frob.bit_length()} bits)")
print(f"  NAO eh anomalo! trace >> 1")

# The trace difference is key
print(f"\n  Consequencia:")
print(f"  - p*P~ mod p^2: P~ tem ordem n, nao p")  
print(f"  - p*P~ = (p - n + 1)*P~ + (n-1)*P~ = t_frob * P~ + (n-1)*P~")
print(f"  - Como (n-1)*P~ = -P~, temos p*P~ = t_frob * P~ - P~")
print(f"  - Isso NAO cai no kernel de reducao (nao eh O mod p)")

# Let's verify on a small non-anomalous curve
print(f"\n  Verificando em curva pequena nao-anomala:")
p_small = 97
b_small = 7
n_small = count_points(0, b_small, p_small)
t_small = p_small + 1 - n_small
print(f"  y^2 = x^3 + 7 mod {p_small}: #E = {n_small}, trace = {t_small}")

# Find generator
G_sm = None
for x in range(p_small):
    rhs = (x**3 + b_small) % p_small
    for y in range(p_small):
        if (y*y) % p_small == rhs:
            G_sm = (x, y)
            # Check order = n_small
            test = scalar_mult(n_small, G_sm, 0, b_small, p_small)
            if test is None:
                break
            G_sm = None
    if G_sm: break

if G_sm:
    print(f"  Generator: {G_sm}")
    
    # Lift to Z/p^2
    p2_sm = p_small * p_small
    G_sm_lift = hensel_lift_point(G_sm, 0, b_small, p_small)
    print(f"  G~ = {G_sm_lift}")
    
    # Compute p*G~
    pG_sm = scalar_mult(p_small, G_sm_lift, 0, b_small, p2_sm)
    print(f"  p*G~ mod p^2 = {pG_sm}")
    
    if pG_sm is not None:
        print(f"  p*G~ mod p = ({pG_sm[0] % p_small}, {pG_sm[1] % p_small})")
        # This should NOT be O mod p for non-anomalous curves
        # It should equal trace * G~ (approximately)
        
        trace_G = scalar_mult(t_small, G_sm, 0, b_small, p_small)
        print(f"  trace*G mod p = {trace_G}")
    else:
        print(f"  p*G~ = O (unexpected for non-anomalous!)")

# ====================================================
# PART 4: What WOULD work for secp256k1?
# ====================================================
print(f"\n\n[4] O QUE FUNCIONARIA PARA SECP256K1?")
print("-" * 50)
print(f"""
  SMART'S ATTACK requer: #E(F_p) = p (anomalo)
  secp256k1 tem: #E(F_p) = n != p, trace = {t_frob}
  
  ALTERNATIVAS P-ADICAS:
  
  1. SATOH-FGH (Frobenius lift):
     Levanta a curva para Q_p e computa o endomorfismo de Frobenius.
     Usado para CONTAR PONTOS (encontrar n dado p), nao para ECDLP.
     Complexidade: O(log^3 p) — eficiente!
     Mas: so conta pontos, nao resolve DLP.
  
  2. SEMAEV-SMART-VELU (Index Calculus p-adico):
     Usa o levantamento para encontrar relacoes entre pontos.
     Status: funciona para curvas sobre F_{{2^n}} (sub-exponencial).
     Para F_p: PROBLEMA ABERTO.
  
  3. LEVANTAMENTO DE KANGAROO:
     Usar a estrutura p-adica para escolher saltos melhores
     no algoritmo de Kangaroo. Potencial: reduzir constante,
     mas nao muda a complexidade O(sqrt(n)).
  
  4. A NOSSA EQUACAO DE ABEL:
     Delta(a_k) = c_k * Delta(L_k)
     Se pudessemos levantar ESTA equacao para Q_p,
     a nao-linearidade (c depende de L^2 - x) poderia
     ser tratavel via series formais p-adicas.
     
     ESTA EH A DIRECAO MAIS PROMISSORA que encontramos.
""")

# ====================================================
# PART 5: Summary of mathematical landscape
# ====================================================
print(f"\n[5] MAPA MATEMATICO: ONDE ESTAMOS")
print("-" * 50)
print(f"""
  DESCOBERTAS DESTA INVESTIGACAO (Exp 1-13):
  
  ALGEBRA (verificado no secp256k1):
    * F(x) = quadratica com coeficientes fechados S(x), P(x)
    * D(x) = (x^4-56x)/(4x^3+28), bijecao, ciclo unico
    * Relacao bivariada = Semaev S_3
    * lambda_{{k+1}} = -lambda_k + 2Gy/(Gx - x_{{k+1}})
    * Delta(a_k) = c_k * Delta(L_k)  [Abel discreto]
    * x_n = SUM(-1)^i * L_i^2 + correcao
    * L_n = (-1)^n * L_0 + SUM(-1)^i * c_i
  
  P-ADICO:
    * t = -x/y: parametro anti-simetrico (t(P)+t(-P)=0)
    * Formal log NAO converge em F_p
    * Smart's attack: funciona para curvas anomalas
    * secp256k1: trace = {t_frob} >> 1, NAO anomalo
  
  BARREIRAS CONFIRMADAS:
    * Sequencia sigma tem entropia completa
    * c_k sem periodicidade mod primos pequenos
    * Formal log precisa de infinitos termos em F_p
    * Levantamento p-adico: resolve contagem, nao DLP
  
  A UNICA DIRECAO ABERTA:
    Levantar a equacao de Abel Delta(a) = c*Delta(L)
    para Q_p, onde a nao-linearidade pode ser tratavel
    via expansao em series formais.
""")
