import numpy as np
import math
import time
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import eigsh

def get_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(p * p, limit + 1, p):
                is_prime[i] = False
    return primes

def pi_x(limit):
    return len(get_primes(limit))

# Ground Truth Verification
# pi(10^6) = 78498
if pi_x(1000000) != 78498:
    print("FALHA DE GROUND TRUTH! Abortando red team.")
    exit(1)
print("[GROUND TRUTH] pi(10^6) = 78498 -> OK")

def compute_spectrum_sparse(N):
    print(f"\nConstruindo Matriz de Coprimalidade Vetorizada para N={N}...")
    start_time = time.time()
    
    # Geração vetorizada da matriz de adjacência (C backend)
    indices = np.arange(1, N + 1)
    A_dense = (np.gcd.outer(indices, indices) == 1).astype(np.float32)
    
    # Calcular arestas (sum of matrix)
    edges = np.sum(A_dense)
    print(f"Grafo construído. Densidade de arestas: {(edges / (N*N)):.6f}")
    target_density = 6.0 / (math.pi ** 2)
    print(f"Densidade Alvo (6/pi^2): {target_density:.6f}")
    
    print("Calculando os 2 maiores autovalores com eigsh...")
    calc_start = time.time()
    
    # Converter para CSR e calcular autovalores
    from scipy.sparse import csr_matrix
    A_csr = csr_matrix(A_dense)
    eigenvalues, _ = eigsh(A_csr, k=2, which='LA')
    
    # eigsh returns eigenvalues in ascending order
    lambda_2 = eigenvalues[0]
    lambda_1 = eigenvalues[1]
    
    normalized_lambda = lambda_1 / N
    normalized_gap = (lambda_1 - lambda_2) / N
    
    error_lambda = abs(normalized_lambda - target_density)
    error_gap = abs(normalized_gap - target_density)
    
    print(f"Tempo de cálculo espectral: {time.time() - calc_start:.3f} segundos")
    print("-" * 50)
    print(f"RESULTADOS RED TEAM PARA N={N}:")
    print(f"Lambda1 normalizado / N             : {normalized_lambda:.6f} (Erro: {error_lambda:.4e})")
    print(f"Gap espectral (Lambda1 - Lambda2)/N : {normalized_gap:.6f} (Erro: {error_gap:.4e})")
    print("-" * 50)
    return normalized_lambda, normalized_gap

if __name__ == "__main__":
    sizes = [4000, 8000, 12000, 20000]
    
    print("\n--- INICIANDO RED TEAM ESPECTRAL ---")
    results = []
    target = 6.0 / (math.pi ** 2)
    
    for N in sizes:
        lam1, gap = compute_spectrum_sparse(N)
        results.append((N, lam1, gap))
        
    print("\n[VEREDITO RED TEAM]")
    # Verify drift
    gaps = [r[2] for r in results]
    if len(gaps) >= 2:
        drift = gaps[-1] - gaps[0]
        print(f"Drift do Gap Espectral entre N={sizes[0]} e N={sizes[-1]}: {drift:.6f}")
        if abs(drift) > 0.005:
            print("STATUS: FALHOU (Efeito de borda finito detectado. Gap diverge.)")
        else:
            print("STATUS: PASSOU (Gap termodinâmico resiliente à escala.)")
