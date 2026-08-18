import numpy as np
import matplotlib.pyplot as plt
import os
import math

def get_primes(limit):
    is_prime = np.ones(limit + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_prime[p]:
            is_prime[p*p : limit+1 : p] = False
    return np.where(is_prime)[0]

def main():
    print("=== EXPERIMENT 10: DAMPED PRIMORIAL TRIANGLE ===")
    
    K = 50 # Compute the first 50 rows of the Primorial Triangle
    print(f"Generating first {K} primes...")
    # Generate enough primes to get K primes
    primes_large = get_primes(1000)
    primes = primes_large[:K]
    
    # Initialize the triangle matrix T(k, j)
    T = np.zeros((K + 1, K + 1))
    T[0, 0] = 1.0
    
    for k in range(1, K + 1):
        p = primes[k - 1]
        p2 = float(p * p)
        T[k, 0] = 1.0
        for j in range(1, k + 1):
            T[k, j] = T[k - 1, j] + T[k - 1, j - 1] / p2
            
    # Calculate row sums
    alt_sums = []
    abs_sums = []
    
    for k in range(K + 1):
        # Alternating sum: sum_{j=0}^k (-1)^j T(k, j)
        signs = np.array([(-1)**j for j in range(k + 1)])
        alt_s = np.sum(T[k, :k+1] * signs)
        alt_sums.append(alt_s)
        
        # Absolute sum: sum_{j=0}^k T(k, j)
        abs_s = np.sum(T[k, :k+1])
        abs_sums.append(abs_s)
        
    alt_sums = np.array(alt_sums)
    abs_sums = np.array(abs_sums)
    
    target_alt = 6.0 / (math.pi ** 2) # ~ 0.607927
    target_abs = 15.0 / (math.pi ** 2) # ~ 1.51982
    
    print("\n--- ROW SUM CONVERGENCE ---")
    print(f"{'Row (k)':7} | {'Prime p':7} | {'Alternating Sum':15} | {'Absolute Sum':15}")
    print("-" * 55)
    sample_rows = [1, 2, 5, 10, 20, 30, 40, 50]
    for k in sample_rows:
        print(f"{k:7d} | {primes[k-1]:7d} | {alt_sums[k]:15.9f} | {abs_sums[k]:15.9f}")
        
    print(f"\nTarget Alternating Sum: {target_alt:.9f}")
    print(f"Observed Alternating Sum at k={K}: {alt_sums[-1]:.9f}")
    print(f"Discrepancy: {alt_sums[-1] - target_alt:.4e}")
    
    print(f"\nTarget Absolute Sum: {target_abs:.9f}")
    print(f"Observed Absolute Sum at k={K}: {abs_sums[-1]:.9f}")
    print(f"Discrepancy: {abs_sums[-1] - target_abs:.4e}")
    
    # Verify the factorial bound T(k, j) <= P2^j / j!
    # First compute P2 = sum_{p} 1/p^2 using a very large prime set
    primes_large_sum = get_primes(1000000)
    P2 = np.sum(1.0 / (primes_large_sum.astype(np.float64) ** 2))
    print(f"\nPrime reciprocal square sum P2 = {P2:.9f}")
    
    bound_violations = 0
    max_margin = -1.0
    
    for k in range(K + 1):
        for j in range(k + 1):
            val = T[k, j]
            bound = (P2 ** j) / math.factorial(j)
            if val > bound + 1e-12:
                bound_violations += 1
            margin = bound - val
            if margin > max_margin:
                max_margin = margin
                
    print(f"Upper Bound Violations: {bound_violations}")
    print(f"Minimum margin of safety: {np.min(max_margin):.4e}")
    
    # Save CSV results
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/damped_primorial_triangle.csv"
    with open(csv_path, "w") as f:
        f.write("Row_k,Alternating_Sum,Absolute_Sum\n")
        for k in range(K + 1):
            f.write(f"{k},{alt_sums[k]:.9f},{abs_sums[k]:.9f}\n")
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Generate Plots
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    # Plot 1: Heatmap of T(k, j) (Log Scale to show detail)
    # Avoid log of zero by adding eps
    eps = 1e-15
    log_T = np.log10(T + eps)
    # Mask values outside the triangle for clean rendering
    mask = np.tri(K + 1, K + 1, k=-1).T
    log_T_masked = np.ma.masked_array(log_T, mask=mask)
    
    im = ax1.imshow(log_T_masked, cmap='viridis', aspect='auto', origin='upper')
    fig.colorbar(im, ax=ax1, label='$\log_{10} T(k, j)$')
    ax1.set_xlabel('Index $j$ (Number of Prime Factors)')
    ax1.set_ylabel('Row $k$ (Prime Order)')
    ax1.set_title('Logarithmic Density of the Damped Primorial Triangle')
    
    # Plot 2: Convergence curves of the row sums
    ax2.plot(range(K + 1), alt_sums, color='#00E5FF', linewidth=2, label='Alternating Sum (Möbius Sieve)')
    ax2.axhline(target_alt, color='#00E676', linestyle='--', label='Cesàro Target $6/\\pi^2$')
    
    ax2.plot(range(K + 1), abs_sums, color='#FF9100', linewidth=2, label='Absolute Sum')
    ax2.axhline(target_abs, color='#D500F9', linestyle='--', label='Absolute Target $15/\\pi^2$')
    
    ax2.set_xlabel('Row Order $k$')
    ax2.set_ylabel('Sum Value')
    ax2.set_title('Convergence of Row Sums')
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend()
    
    plot_path = "../outputs/plots/damped_primorial_triangle.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
