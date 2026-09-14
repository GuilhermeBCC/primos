import numpy as np
import scipy.sparse as sp
from scipy.sparse.linalg import eigsh
import math
import os
import matplotlib.pyplot as plt

def sieve_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
    return primes

def analyze_weights_for_N(N, primes_list):
    indices = np.arange(1, N + 1)
    A_dense = (np.gcd.outer(indices, indices) == 1).astype(np.float32)
    A_csr = sp.csr_matrix(A_dense)
    eigenvalues, eigenvectors = eigsh(A_csr, k=1, which='LA')
    
    x = eigenvectors[:, 0]
    if np.sum(x) < 0:
        x = -x
        
    x_norm = x / x[0] # normalize by x_1
    
    results = []
    for p in primes_list:
        if p <= N:
            obs = x_norm[p-1]
            theory = (1.0 - p + math.sqrt(p**2 + 2.0*p - 3.0)) / 2.0
            discrepancy = obs - theory
            results.append((p, obs, theory, discrepancy))
            
    return results

def main():
    print("=== EXPERIMENT 20: COPRIME EIGENVECTOR WEIGHTS ===")
    
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    N = 10000
    primes_list = sieve_primes(N)
    
    print(f"Sieved {len(primes_list)} primes up to N={N}")
    print(f"Computing coprimality eigenvector for N={N}...")
    
    results = analyze_weights_for_N(N, primes_list)
    
    csv_path = "../outputs/csv/coprime_eigenvector_weights.csv"
    with open(csv_path, "w") as f:
        f.write("Prime,Observed_Weight,Theoretical_Weight,Discrepancy\n")
        for r in results:
            f.write(f"{r[0]},{r[1]:.8f},{r[2]:.8f},{r[3]:.8f}\n")
    print(f"Saved CSV results to: {csv_path}")
    
    # Calculate stats
    discrepancies = [abs(r[3]) for r in results]
    max_disc = max(discrepancies)
    mean_disc = np.mean(discrepancies)
    print(f"Max absolute discrepancy: {max_disc:.8e}")
    print(f"Mean absolute discrepancy: {mean_disc:.8e}")
    
    # Let's print the first few primes
    print("\nFirst 10 primes comparison:")
    for r in results[:10]:
        print(f"  p={r[0]:3d} | Obs: {r[1]:.8f} | Theory: {r[2]:.8f} | Disc: {r[3]:.8f}")
        
    # Plotting
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 8), sharex=True)
    
    primes_subset = [r[0] for r in results if r[0] < 200]
    obs_subset = [r[1] for r in results if r[0] < 200]
    theory_subset = [r[2] for r in results if r[0] < 200]
    disc_subset = [r[3] for r in results if r[0] < 200]
    
    # Ax1: weights plot
    ax1.plot(primes_subset, theory_subset, color='#D500F9', label='Theoretical Weight $w_p = \\frac{1-p + \\sqrt{p^2 + 2p - 3}}{2}$', linewidth=2)
    ax1.scatter(primes_subset, obs_subset, color='#00E5FF', s=30, alpha=0.7, label='Observed Weights $x_p / x_1$', zorder=5)
    ax1.set_ylabel('Weight $w_p$')
    ax1.set_title('Coprimality Graph Eigenvector Weights Verification')
    ax1.grid(True, color='#333333', linestyle='--')
    ax1.legend()
    
    # Ax2: discrepancy plot
    ax2.plot(primes_subset, disc_subset, 'o-', color='#FF9100', markersize=4, label='Discrepancy $x_p/x_1 - w_p^{\\mathrm{theory}}$')
    ax2.axhline(0, color='white', linestyle='--', alpha=0.5)
    ax2.set_xlabel('Prime $p$')
    ax2.set_ylabel('Discrepancy')
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend()
    
    plt.tight_layout()
    plot_path = "../outputs/plots/coprime_eigenvector_weights.png"
    plt.savefig(plot_path, dpi=300, facecolor='black')
    
    # Also save to images/ directory for LaTeX integration
    os.makedirs("../images", exist_ok=True)
    plt.savefig("../images/coprime_eigenvector_weights.png", dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to outputs/plots/ and images/")

if __name__ == '__main__':
    main()
