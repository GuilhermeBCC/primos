import numpy as np

def legendre_symbol(a, p):
    """Retorna o símbolo de Legendre (a/p) usando powmod"""
    a = int(a)
    p = int(p)
    if a % p == 0:
        return 0
    res = pow(a % p, (p - 1) // 2, p)
    if res == p - 1:
        return -1
    return res

def count_ap_curve(p, D=7):
    """Calcula a_p para y^2 = x^3 + D mod p por contagem direta"""
    p = int(p)
    if p == 2:
        return 0
    # a_p = - sum_{x=0}^{p-1} ( (x^3 + D)/p )
    ap = 0
    for x in range(p):
        val = (x**3 + D) % p
        ap -= legendre_symbol(val, p)
    return ap

def find_eisenstein_prime(p):
    """Encontra a, b tais que a^2 - ab + b^2 = p"""
    # Como p é pequeno (<= 10000), busca direta é instantânea
    limit = int(np.sqrt(p * 4 // 3)) + 1
    for a in range(-limit, limit + 1):
        for b in range(-limit, limit + 1):
            if a**2 - a*b + b**2 == p:
                return a, b
    return None

def normalize_primary(a, b):
    """
    Normaliza o elemento a + b*omega para que seja primário (≡ 2 mod 3).
    Isso significa x ≡ 2 mod 3 (ou x ≡ -1 mod 3) e y ≡ 0 mod 3.
    """
    associates = [
        (a, b),
        (-b, a - b),
        (b - a, -a),
        (-a, -b),
        (b, b - a),
        (a - b, a)
    ]
    for x, y in associates:
        if (x % 3 == 2 or x % 3 == -1) and y % 3 == 0:
            return x, y
    return None

def sextic_residue(alpha_u, alpha_v, pi_a, pi_b, p):
    """
    Calcula o símbolo de resíduo sêxtuplo (alpha / pi)_6 no corpo de resíduos F_p.
    Retorna o valor como uma tupla (u, v) correspondente a u + v*omega.
    """
    if pi_b % p == 0:
        return None
    
    # Mapear w -> w0 mod p no homomorfismo phi
    omega_0 = (-pi_a * pow(int(pi_b), p - 2, p)) % p
    
    # phi(alpha) = alpha_u + alpha_v * omega_0 mod p
    phi_alpha = (alpha_u + alpha_v * omega_0) % p
    
    # g = phi_alpha^((p-1)/6) mod p
    g = pow(phi_alpha, (p - 1) // 6, p)
    
    # Mapeamento dos elementos de F_p de volta aos 6ºs roots de unity em Z[omega]
    roots = {
        1: (1, 0),
        (1 + omega_0) % p: (1, 1),
        omega_0: (0, 1),
        (p - 1): (-1, 0),
        (omega_0**2) % p: (-1, -1),
        (p - omega_0) % p: (0, -1)
    }
    
    return roots.get(g, None)

def run_hecke_test(N=10000):
    print("="*70)
    print("[VALIDACAO O-07] FATORACAO DE HECKE L(E,s) = L(s, psi)")
    print("Curva: y^2 = x^3 + 7 (CM por Z[omega])")
    print("="*70)
    
    # 1. Obter primos ordinários até N
    is_p = np.ones(N + 1, dtype=bool)
    is_p[:2] = False
    for i in range(2, int(np.sqrt(N)) + 1):
        if is_p[i]:
            is_p[i*i::i] = False
    primes = np.where(is_p)[0]
    
    # 2. Calcular a_p reais por contagem de pontos e comparar com Hecke
    print("\n--- Teste 1: Comparacao de a_p nos Primos ---")
    mismatches_primes = 0
    tested_primes = 0
    for p in primes:
        p = int(p)
        if p > 1000: # Testar primos até 1000 por contagem direta
            break
        tested_primes += 1
        ap_curve = count_ap_curve(p, 7)
        
        # Calcular Hecke b_p
        if p == 3 or p == 7:
            bp_hecke = 0 # ramificados
        elif p % 3 == 2:
            bp_hecke = 0 # inerte
        else:
            # p ≡ 1 mod 3: split
            res = find_eisenstein_prime(p)
            if res is None:
                print(f"p = {p:4d} | falha ao decompor em Z[omega]!")
                mismatches_primes += 1
                continue
            
            a_val, b_val = res
            pi_a, pi_b = normalize_primary(a_val, b_val)
            
            # conj(pi) = (pi_a - pi_b) - pi_b * omega
            conj_a = pi_a - pi_b
            conj_b = -pi_b
            
            # chi = (28 / pi)_6
            chi = sextic_residue(28, 0, pi_a, pi_b, p)
            if chi is None:
                print(f"p = {p:4d} | falha no residuo sextulo!")
                mismatches_primes += 1
                continue
            
            # psi = - conj(pi) * chi
            # (conj_a + conj_b*w) * (chi_u + chi_v*w) = ru + rv*w
            cu, cv = chi
            ru = conj_a * cu - conj_b * cv
            rv = conj_a * cv + conj_b * cu - conj_b * cv
            
            # bp = psi + conj(psi) = - 2 * Re(conj(pi) * chi) = - (2*ru - rv)
            bp_hecke = -(2 * ru - rv)
            
        if ap_curve != bp_hecke:
            print(f"p = {p:4d} | ap_curve = {ap_curve:3d} | bp_hecke = {bp_hecke:3d} | !! MISMATCH !!")
            mismatches_primes += 1
            if mismatches_primes > 5:
                break
                
    if mismatches_primes == 0:
        print(f"[OK] Todos os {tested_primes} a_p nos primos coincidem perfeitamente com a parte real do carater de Hecke!")
    else:
        print("[FALHA] Falha na comparacao dos a_p nos primos!")
        return False
        
    # 3. Gerar coeficientes de Dirichlet b_n da Hecke L-function usando multiplicatividade
    print(f"\nGerando coeficientes de Hecke b_n ate n = {N}...")
    b_n = np.zeros(N + 1, dtype=int)
    b_n[1] = 1
    
    # Dicionário de valores do caráter nos primos
    psi_prime_dict = {}
    for p in primes:
        p = int(p)
        if p == 3 or p == 7:
            psi_prime_dict[p] = complex(0, 0)
        elif p % 3 == 2:
            # Para primos inertes, o ideal primo correspondente é (p) de norma p^2.
            # O valor do caráter em (p) é -p.
            # Mas na multiplicatividade de Dirichlet, b_{p^k} é calculado localmente
            # usando a L-series local (1 + p * T^2)^-1.
            psi_prime_dict[p] = complex(0, 0) # Tratado de forma especial na expansão de potências
        else:
            # split
            res = find_eisenstein_prime(p)
            a_val, b_val = res
            pi_a, pi_b = normalize_primary(a_val, b_val)
            conj_a = pi_a - pi_b
            conj_b = -pi_b
            cu, cv = sextic_residue(28, 0, pi_a, pi_b, p)
            ru = conj_a * cu - conj_b * cv
            rv = conj_a * cv + conj_b * cu - conj_b * cv
            
            # psi = - conj(pi) * chi
            # w = -1/2 + sqrt(3)/2 * j
            real_val = -ru + rv * 0.5
            imag_val = -rv * np.sqrt(3) * 0.5
            psi_prime_dict[p] = complex(real_val, imag_val)
            
    # Construir b_n por multiplicatividade
    for i in range(2, N + 1):
        temp = i
        p = -1
        for factor in primes:
            factor = int(factor)
            if temp % factor == 0:
                p = factor
                break
        
        k = 0
        m = i
        while m % p == 0:
            m //= p
            k += 1
            
        # Calcular b_{p^k}
        if p == 3 or p == 7:
            bp_pow = 0
        elif p % 3 == 2:
            # inerte: b_{p^k} = (-p)^(k/2) se k for par, senão 0
            if k % 2 == 0:
                bp_pow = (-p)**(k // 2)
            else:
                bp_pow = 0
        else:
            # split: sum_{i=0}^k alpha^i * bar(alpha)^(k-i)
            alpha = psi_prime_dict[p]
            alpha_bar = np.conj(alpha)
            val = complex(0, 0)
            for j in range(k + 1):
                val += (alpha**j) * (alpha_bar**(k - j))
            bp_pow = int(round(val.real))
            
        b_n[i] = bp_pow * b_n[m]
        
    # 4. Gerar coeficientes de Dirichlet da curva elíptica a_n usando multiplicatividade
    print(f"Gerando coeficientes da curva a_n ate n = {N}...")
    a_n = np.zeros(N + 1, dtype=int)
    a_n[1] = 1
    
    # Calcular a_p para todos os primos
    ap_dict = {}
    for p in primes:
        p = int(p)
        ap_dict[p] = count_ap_curve(p, 7)
        
    # Construir por multiplicatividade
    for i in range(2, N + 1):
        temp = i
        p = -1
        for factor in primes:
            factor = int(factor)
            if temp % factor == 0:
                p = factor
                break
        
        k = 0
        m = i
        while m % p == 0:
            m //= p
            k += 1
            
        ap_pow = np.zeros(k + 1, dtype=int)
        ap_pow[0] = 1
        ap_pow[1] = ap_dict[p]
        for j in range(2, k + 1):
            if p == 3 or p == 7:
                ap_pow[j] = 0
            else:
                ap_pow[j] = ap_pow[1] * ap_pow[j-1] - p * ap_pow[j-2]
                
        a_n[i] = ap_pow[k] * a_n[m]
        
    # 5. Comparar termo a termo
    print("\n--- Teste 2: Comparacao termo a termo dos coeficientes de Dirichlet ---")
    mismatches = 0
    for i in range(1, N + 1):
        if a_n[i] != b_n[i]:
            mismatches += 1
            if mismatches <= 10:
                print(f"n = {i:5d} | a_n = {a_n[i]:4d} | b_n = {b_n[i]:4d} | !! MISMATCH !!")
                
    print(f"\nTotal de mismatches ate {N}: {mismatches}")
    if mismatches == 0:
        print("STATUS: PASSOU")
        print("A L-funcao da curva eliptica L(E, s) se fatora exatamente como L(s, psi) de Hecke em Z[omega]!")
        return True
    else:
        print("STATUS: FALHOU")
        return False

if __name__ == "__main__":
    run_hecke_test()
