import numpy as np
import cmath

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

# Generate unique associates
M = 2000
vertices = []
for a in range(1, int(np.sqrt(M)) + 2):
    for b in range(0, int(np.sqrt(M)) + 2):
        z = complex(a, b)
        if 0 < norm_gauss(z) <= M:
            vertices.append(z)

N_v = len(vertices)
print(f"Number of vertices (norm <= {M}): {N_v}")

A = np.zeros((N_v, N_v))
for i in range(N_v):
    for j in range(i, N_v):
        g = gcd_gauss(vertices[i], vertices[j])
        if norm_gauss(g) == 1:
            A[i,j] = 1
            A[j,i] = 1

eigvals = np.linalg.eigvalsh(A)
lambda_max = max(eigvals)
lambda_max_norm = lambda_max / N_v
print(f"Empirical max eigenvalue (normalized): {lambda_max_norm}")

# Theoretical prediction
def u_weight(x):
    return (-(x-1) + np.sqrt((x-1)**2 + 4*(x-1))) / 2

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

def term(x):
    return 1 - (1 - u_weight(x))/x

limit = 10000
theoretical_prod = 1.0
for p in range(2, limit):
    if is_prime(p):
        if p == 2:
            theoretical_prod *= term(2)
        elif p % 4 == 1:
            theoretical_prod *= (term(p)**2)
        elif p % 4 == 3:
            theoretical_prod *= term(p**2)

print(f"Theoretical product over Z[i] primes: {theoretical_prod}")
print(f"Error: {abs(lambda_max_norm - theoretical_prod)}")
