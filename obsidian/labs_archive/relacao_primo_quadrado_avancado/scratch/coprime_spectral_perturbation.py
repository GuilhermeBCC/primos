import numpy as np
import scipy.sparse.linalg as spla
from scipy.sparse import csr_matrix
import math

def get_mu(limit):
    mu = [0] * (limit + 1)
    mu[1] = 1
    is_prime = [True] * (limit + 1)
    for p in range(2, limit + 1):
        if is_prime[p]:
            mu[p] = -1
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
                mu[i] = -mu[i]
            for i in range(p*p, limit + 1, p*p):
                mu[i] = 0
    return mu

def main():
    print("=== COPRIME GRAPH SPECTRAL PERTURBATION ANALYSIS ===")
    
    N = 5000
    indices = np.arange(1, N + 1)
    
    # Exact coprimality matrix
    A_exact = (np.gcd.outer(indices, indices) == 1).astype(np.float64)
    evals_exact = np.sort(np.linalg.eigvalsh(A_exact))
    lambda_1_exact = evals_exact[-1]
    lambda_2_exact = evals_exact[-2]
    
    print(f"Exact A_N (N={N}):")
    print(f"  lambda_1/N: {lambda_1_exact/N:.8f}")
    print(f"  lambda_2/N: {lambda_2_exact/N:.8f}")
    print(f"  gap/N: {(lambda_1_exact - lambda_2_exact)/N:.8f}")
    
    mu = get_mu(N)
    
    # Let's construct truncated approximations:
    # A^(K) = \sum_{d=1}^K \mu(d) v_d v_d^T
    # where (v_d)_i = 1 if d | i else 0.
    
    print("\nTruncated Möbius Approximations:")
    print(f"{'K':4} | {'lambda_1/N':12} | {'lambda_2/N':12} | {'gap/N':12} | {'Error l1':10} | {'Error l2':10}")
    print("-" * 75)
    
    for K in [1, 2, 3, 5, 10, 20, 50, 100, 200]:
        # Build A^(K)
        A_approx = np.zeros((N, N), dtype=np.float64)
        for d in range(1, K + 1):
            if mu[d] == 0:
                continue
            # vector v_d
            v_d = (indices % d == 0).astype(np.float64)
            A_approx += mu[d] * np.outer(v_d, v_d)
            
        evals_approx = np.sort(np.linalg.eigvalsh(A_approx))
        l1_app = evals_approx[-1]
        l2_app = evals_approx[-2]
        gap_app = l1_app - l2_app
        
        err_l1 = abs(lambda_1_exact - l1_app) / N
        err_l2 = abs(lambda_2_exact - l2_app) / N
        
        print(f"{K:4d} | {l1_app/N:12.8f} | {l2_app/N:12.8f} | {gap_app/N:12.8f} | {err_l1:10.8f} | {err_l2:10.8f}")

if __name__ == '__main__':
    main()
