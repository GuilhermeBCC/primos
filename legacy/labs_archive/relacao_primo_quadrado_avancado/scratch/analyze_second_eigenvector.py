import numpy as np
import scipy.sparse as sp
from scipy.sparse.linalg import eigsh
import math

def sieve_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
    return primes

def get_radical(n, primes):
    rad = 1
    temp = n
    for p in primes:
        if p * p > temp:
            break
        if temp % p == 0:
            rad *= p
            while temp % p == 0:
                temp //= p
    if temp > 1:
        rad *= temp
    return rad

def main():
    print("=== SECOND EIGENVECTOR STRUCTURAL ANALYSIS ===")
    
    N = 4000
    primes = sieve_primes(N)
    
    indices = np.arange(1, N + 1)
    A_dense = (np.gcd.outer(indices, indices) == 1).astype(np.float64)
    A_csr = sp.csr_matrix(A_dense)
    
    # Compute the top 2 eigenvectors
    evals, evecs = eigsh(A_csr, k=2, which='LA')
    # evals is in ascending order: [lambda_2, lambda_1]
    
    x1 = evecs[:, 1]
    x2 = evecs[:, 0]
    
    # Ensure standard sign (x1 has positive sum, and for x2 let's make x2[0] positive)
    if np.sum(x1) < 0:
        x1 = -x1
    if x2[0] < 0:
        x2 = -x2
        
    print(f"N = {N}")
    print(f"lambda_1/N = {evals[1]/N:.8f}")
    print(f"lambda_2/N = {evals[0]/N:.8f}")
    
    # Check if x2 is constant on radical classes
    # Let's print values for some indices and their radicals
    print("\nRadical class constancy check for x2:")
    print(f"{'i':5} | {'rad(i)':6} | {'x2[i-1]':12} | {'x2[rad(i)-1]':12} | {'Diff':10}")
    print("-" * 55)
    
    for i in [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 18, 20, 24]:
        rad_i = get_radical(i, primes)
        val_i = x2[i-1]
        val_rad = x2[rad_i-1]
        diff = val_i - val_rad
        print(f"{i:5d} | {rad_i:6d} | {val_i:12.8f} | {val_rad:12.8f} | {diff:10.2e}")
        
    # Let's analyze the second eigenvector components x2_i for squarefree i
    # We want to see if they are multiplicative: x2_i = c * \prod_{p | i} u_p
    # Let's check: u_p = x2[p-1] / x2[0]
    # For a composite squarefree i = p * q, does x2[i-1]/x2[0] approx (x2[p-1]/x2[0]) * (x2[q-1]/x2[0])?
    
    u = x2 / x2[0]
    
    print("\nMultiplicativity check for x2:")
    print(f"{'i':5} | {'Factors':10} | {'Observed u_i':12} | {'Product u_p':12} | {'Ratio':10}")
    print("-" * 55)
    
    composites = [
        (6, [2, 3]),
        (10, [2, 5]),
        (14, [2, 7]),
        (15, [3, 5]),
        (21, [3, 7]),
        (30, [2, 3, 5]),
        (35, [5, 7])
    ]
    
    for val, factors in composites:
        obs = u[val-1]
        prod = 1.0
        for p in factors:
            prod *= u[p-1]
        ratio = obs / prod if prod != 0 else 0
        print(f"{val:5d} | {str(factors):10} | {obs:12.8f} | {prod:12.8f} | {ratio:10.6f}")

if __name__ == '__main__':
    main()
