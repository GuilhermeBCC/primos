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

def count_ap_curve(p):
    """Calcula a_p para y^2 = x^3 - x mod p por contagem direta"""
    p = int(p)
    if p == 2:
        return 0
    # a_p = - sum_{x=0}^{p-1} ( (x^3 - x)/p )
    ap = 0
    for x in range(p):
        val = (x**3 - x) % p
        ap -= legendre_symbol(val, p)
    return ap

def normalize_gaussian(x, y):
    """
    Normaliza o elemento gaussiano alpha = x + yi para que alpha' = u * alpha
    satisfaça alpha' = a' + b'i  ≡ 1 mod 2+2i.
    Como 2+2i = 2(1+i), isso requer:
      - a' ser ímpar, b' ser par
      - (a'-1)/2 - b'/2 ser par (ou seja, a' - b' ≡ 1 mod 4).
    Retorna o alpha' normalizado como complexo.
    """
    alpha = complex(x, y)
    units = [1, -1, 1j, -1j]
    for u in units:
        norm_alpha = u * alpha
        a_prime = int(round(norm_alpha.real))
        b_prime = int(round(norm_alpha.imag))
        
        # Verificar congruência mod 2+2i
        # Primeiro, a' deve ser ímpar, b' deve ser par
        if a_prime % 2 == 1 and b_prime % 2 == 0:
            # (a'-1)/2 - b'/2 deve ser par
            if ((a_prime - 1) // 2 - b_prime // 2) % 2 == 0:
                return norm_alpha
    return None

def compute_hecke_character(x, y):
    """
    Calcula psi((x+yi)) para x+yi in Z[i].
    Se for coprimo a 2+2i, retorna a normalização complexa.
    Caso contrário, retorna 0.
    """
    # Norma de 1+i é 2, logo coprimo a 2+2i significa que a norma x^2+y^2 é ímpar.
    norm = x**2 + y**2
    if norm % 2 == 0:
        return 0
    
    norm_alpha = normalize_gaussian(x, y)
    return norm_alpha

def run_hecke_test(N=10000):
    print("="*70)
    print("[VALIDACAO O-07] FATORACAO DE HECKE L(E,s) = L(s, psi)")
    print("Curva: y^2 = x^3 - x (CM por Z[i])")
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
    for p in primes[:200]: # Testar primeiros 200 primos
        p = int(p)
        ap_curve = count_ap_curve(p)
        
        # Calcular Hecke b_p
        if p % 2 == 0:
            bp_hecke = 0
        elif p % 4 == 3:
            bp_hecke = 0 # inerte
        else:
            # p ≡ 1 mod 4: decompor p = x^2 + y^2
            x_val, y_val = 0, 0
            for x in range(1, int(np.sqrt(p)) + 1):
                y_sq = p - x**2
                y = int(round(np.sqrt(y_sq)))
                if x**2 + y**2 == p:
                    x_val, y_val = x, y
                    break
            
            # psi((x+yi))
            psi = compute_hecke_character(x_val, y_val)
            # b_p = psi + bar(psi) = 2 * Re(psi)
            bp_hecke = int(round(2 * psi.real))
            
        if ap_curve != bp_hecke:
            print(f"p = {p:4d} | ap_curve = {ap_curve:3d} | bp_hecke = {bp_hecke:3d} | !! MISMATCH !!")
            mismatches_primes += 1
            if mismatches_primes > 5:
                break
    
    if mismatches_primes == 0:
        print("[OK] Todos os a_p nos primos testados coincidem perfeitamente com a parte real do carater de Hecke!")
    else:
        print("[FALHA] Falha na comparacao dos a_p nos primos!")
        return False
        
    # 3. Gerar coeficientes de Dirichlet b_n para Hecke L-function
    # b_n = sum_{N((x+yi)) = n} psi((x+yi))
    print(f"\nGerando coeficientes de Hecke b_n ate n = {N}...")
    b_n = np.zeros(N + 1, dtype=int)
    b_n[1] = 1
    
    # Varredura sobre o quadrante x > 0, y >= 0 para achar todos os ideais principais
    limit_xy = int(np.sqrt(N)) + 2
    for x in range(1, limit_xy):
        for y in range(0, limit_xy):
            norm = x**2 + y**2
            if 1 < norm <= N:
                # Obter o caráter
                psi = compute_hecke_character(x, y)
                if psi != 0:
                    b_n[norm] += int(round(psi.real))
                        
    # 4. Gerar coeficientes de Dirichlet da curva elíptica a_n usando multiplicatividade
    print(f"Gerando coeficientes da curva a_n ate n = {N}...")
    a_n = np.zeros(N + 1, dtype=int)
    a_n[1] = 1
    
    # Calcular a_p para todos os primos
    ap_dict = {}
    for p in primes:
        p = int(p)
        ap_dict[p] = count_ap_curve(p)
        
    # Construir por multiplicatividade
    for i in range(2, N + 1):
        # Achar fator primo de i
        temp = i
        p = -1
        for factor in primes:
            factor = int(factor)
            if temp % factor == 0:
                p = factor
                break
        
        # Fatorar i = p^k * m
        k = 0
        m = i
        while m % p == 0:
            m //= p
            k += 1
            
        # a_i = a_{p^k} * a_m
        # Calcular a_{p^k} por recorrência
        ap_pow = np.zeros(k + 1, dtype=int)
        ap_pow[0] = 1
        ap_pow[1] = ap_dict[p]
        for j in range(2, k + 1):
            if p == 2:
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
        print("A L-funcao da curva eliptica L(E, s) se fatora exatamente como L(s, psi) de Hecke!")
        return True
    else:
        print("STATUS: FALHOU")
        return False

if __name__ == "__main__":
    run_hecke_test()
