import numpy as np
import os

def gcd_gauss(z1, z2):
    while z2 != 0:
        num = z1 * z2.conjugate()
        den = z2.real**2 + z2.imag**2
        q_real = round(num.real / den)
        q_imag = round(num.imag / den)
        q = complex(q_real, q_imag)
        z1, z2 = z2, z1 - q * z2
    return z1

def norm_gauss(z):
    return z.real**2 + z.imag**2

def is_prime(n):
    if n < 2: return False
    if n in (2, 3): return True
    if n % 2 == 0 or n % 3 == 0: return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

def u_weight(x):
    return (-(x-1) + np.sqrt((x-1)**2 + 4*(x-1))) / 2

def term(x):
    return 1 - (1 - u_weight(x))/x

def compute_theoretical_product(limit=10000):
    prod = 1.0
    for p in range(2, limit):
        if is_prime(p):
            if p == 2:
                prod *= term(2)
            elif p % 4 == 1:
                prod *= (term(p)**2)
            elif p % 4 == 3:
                prod *= term(p**2)
    return prod

def run_scale(M):
    vertices = []
    for a in range(1, int(np.sqrt(M)) + 2):
        for b in range(0, int(np.sqrt(M)) + 2):
            z = complex(a, b)
            if 0 < norm_gauss(z) <= M:
                vertices.append(z)
    
    N_v = len(vertices)
    A = np.zeros((N_v, N_v), dtype=np.int8)
    for i in range(N_v):
        for j in range(i, N_v):
            g = gcd_gauss(vertices[i], vertices[j])
            if norm_gauss(g) == 1:
                A[i,j] = 1
                A[j,i] = 1
                
    eigvals = np.linalg.eigvalsh(A)
    lambda_max = max(eigvals)
    return N_v, lambda_max / N_v

if __name__ == "__main__":
    print("[VALIDACAO] Teorema de Deformacao Espectral em Z[i]")
    theoretical = compute_theoretical_product()
    print(f"Produto de Euler Teorico (C_spec_Z[i]): {theoretical:.6f}")
    
    for M in [500, 1000, 2000]:
        print(f"\\nExecutando para norma limite M={M}...")
        N_v, lambda_norm = run_scale(M)
        error = abs(lambda_norm - theoretical)
        print(f"Vertices: {N_v}")
        print(f"Autovalor maximo normalizado: {lambda_norm:.6f}")
        print(f"Erro absoluto: {error:.6f}")
        if error < 0.01:
            print("Status: PASSOU (Erro consistente com o limite analitico)")
        else:
            print("Status: FALHOU")
