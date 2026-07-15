import numpy as np
import math
import time

def compute_spectrum(N):
    print(f"Construindo Matriz de Adjacência do Grafo de Coprimalidade para N={N}...")
    
    # Construção da Matriz de Adjacência
    # A[i, j] = 1 se gcd(i+1, j+1) == 1, caso contrário 0.
    A = np.zeros((N, N), dtype=np.float32)
    
    for i in range(N):
        for j in range(N):
            if math.gcd(i + 1, j + 1) == 1:
                A[i, j] = 1.0
                
    print("Calculando autovalores (espectro)...")
    start_time = time.time()
    
    # O grafo é simétrico real, podemos usar eigh
    eigenvalues = np.linalg.eigvalsh(A)
    
    # Os autovalores vêm ordenados crescentemente em eigh, o último é o maior
    lambda_1 = eigenvalues[-1]
    
    # Frequência fundamental normalizada pelo número de vértices N
    normalized_lambda = lambda_1 / N
    
    target = 6.0 / (math.pi ** 2)
    error = abs(normalized_lambda - target)
    
    print(f"Tempo de cálculo espectral: {time.time() - start_time:.3f} segundos")
    print("-" * 50)
    print(f"RESULTADOS PARA N={N}:")
    print(f"Autovalor Principal (Raio Espectral) Lambda1 : {lambda_1:.4f}")
    print(f"Lambda1 normalizado (Lambda1 / N)            : {normalized_lambda:.6f}")
    print(f"Constante de Cesaro Teorica (6/pi^2)         : {target:.6f}")
    print(f"Erro absoluto                           : {error:.4e}")
    print("-" * 50)
    
    # Análise de autovalores secundários (segundo e menor)
    lambda_2 = eigenvalues[-2]
    lambda_min = eigenvalues[0]
    print(f"Gap espectral (Lambda1 - Lambda2) / N        : {((lambda_1 - lambda_2)/N):.6f}")
    print(f"Menor autovalor Lambda_min / N               : {(lambda_min/N):.6f}")
    return normalized_lambda

if __name__ == "__main__":
    # Testaremos espectros crescentes
    sizes = [100, 500, 1000, 2000, 4000]
    
    with open("rota5_resultados.csv", "w") as f:
        f.write("N,Lambda1_Normalizado,Erro_Relativo\n")
        for N in sizes:
            norm_lam = compute_spectrum(N)
            target = 6.0 / (math.pi ** 2)
            f.write(f"{N},{norm_lam:.6f},{abs(norm_lam - target):.4e}\n")
    
    print("Análise Espectral de Grafos finalizada com sucesso.")
