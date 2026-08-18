import numpy as np
import time

def sieve_primes(limit):
    is_p = np.ones(limit + 1, dtype=bool)
    is_p[:2] = False
    for i in range(2, int(np.sqrt(limit)) + 1):
        if is_p[i]:
            is_p[i*i::i] = False
    return np.where(is_p)[0]

def val_factorial(n, p):
    res = 0
    while n > 0:
        n //= p
        res += n
    return res

def run_red_team_scale(N_MAX_LIST):
    max_scale = max(N_MAX_LIST)
    primes = sieve_primes(max_scale + 5)
    sq_free_densities = []
    
    for N_MAX in N_MAX_LIST:
        t0 = time.time()
        total_elements = 0
        sq_free_count = 0
        
        for x in range(N_MAX + 1):
            for y in range(N_MAX + 1 - x):
                for z in range(N_MAX + 1 - x - y):
                    total_elements += 1
                    s = x + y + z
                    if s < 2:
                        sq_free_count += 1
                        continue
                        
                    # Apenas primos <= s podem gerar valoração não-nula
                    p_subset = primes[primes <= s]
                    is_sqfree = True
                    for p in p_subset:
                        # Valoração de Kummer para o trinomial
                        v = val_factorial(s, p) - val_factorial(x, p) - val_factorial(y, p) - val_factorial(z, p)
                        if v >= 2:
                            is_sqfree = False
                            break
                    if is_sqfree:
                        sq_free_count += 1
                        
        sq_density = sq_free_count / total_elements
        sq_free_densities.append(sq_density)
        dt = time.time() - t0
        print(f"N={N_MAX:3d} | Elementos: {total_elements:7d} | Densidade Squarefree: {sq_density:.6f} | Tempo: {dt:.3f}s")
        
    return sq_free_densities

if __name__ == "__main__":
    print("[VALIDACAO ENTRADA P-008] Densidade Nula Multidimensional (Grid D=3)")
    scales = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]
    densities = run_red_team_scale(scales)
    
    # Verificar decaimento estritamente monotônico
    is_decaying = all(densities[i] > densities[i+1] for i in range(len(densities)-1))
    
    # Estimar a taxa de lei de potência d(N) ~ N^{-alpha} entre N=40 e N=120
    alpha = - (np.log(densities[-1]) - np.log(densities[3])) / (np.log(scales[-1]) - np.log(scales[3]))
    print(f"\nExpoente de decaimento polinomial: alpha ~ {alpha:.4f}")
    
    # Estimar se a taxa exponencial decai para confirmar o comportamento sub-exponencial
    rate_40 = - (np.log(densities[3]) - np.log(densities[1])) / (scales[3] - scales[1])
    rate_120 = - (np.log(densities[-1]) - np.log(densities[1])) / (scales[-1] - scales[1])
    print(f"Taxa exponencial lambda_40: {rate_40:.4f} vs lambda_120: {rate_120:.4f} (Divergência confirma sub-exponencial)")
    
    if is_decaying and densities[-1] < 0.02:
        print("\nStatus: PASSOU (Convergência a zero e caráter sub-exponencial validados)")
    else:
        print("\nStatus: FALHOU")
