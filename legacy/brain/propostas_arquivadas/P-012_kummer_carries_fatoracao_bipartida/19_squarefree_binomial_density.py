import numpy as np
import matplotlib.pyplot as plt
import math
import os

def is_squarefree(val, primes):
    if val <= 1:
        return True
    for p in primes:
        p2 = p * p
        if p2 > val:
            break
        if val % p2 == 0:
            return False
    return True

def prime_sieve(N):
    is_prime = np.ones(N + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, int(math.isqrt(N)) + 1):
        if is_prime[p]:
            is_prime[p*p : N+1 : p] = False
    return np.where(is_prime)[0]

def count_squarefree_binomials_slow(max_row, primes):
    # Counts squarefree binomial coefficients in the first max_row rows
    sf_count = 0
    total_count = 0
    for n in range(max_row):
        row_vals = []
        val = 1
        row_vals.append(val)
        for k in range(1, n + 1):
            val = val * (n - k + 1) // k
            row_vals.append(val)
        
        for v in row_vals:
            total_count += 1
            if is_squarefree(v, primes):
                sf_count += 1
    return sf_count, total_count

def count_squarefree_binomials_fast(m, primes):
    # Optimised method using Kummer carries to count coefficients with v_p <= 1 for all p
    # For N = 2^m rows, the total number of elements is 2^m * (2^m + 1) / 2
    # We can compute row by row using DP or prime factorization to check squarefreeness.
    # To handle large m, we can compute the prime factorization of each binomial coefficient.
    # Since binom(n, k) = n! / (k! (n-k)!), we can compute the valuation v_p for all primes.
    # This is fast if we represent each number by its prime valuation list.
    rows = 2**m
    sf_count = 0
    total_count = 0
    
    # We precompute factorials prime valuations
    # valuations[n][p_idx] = v_p(n!)
    max_val = rows
    primes_up_to_max = primes[primes <= max_val]
    num_p = len(primes_up_to_max)
    
    fact_val = np.zeros((max_val + 1, num_p), dtype=np.int16)
    for p_idx, p in enumerate(primes_up_to_max):
        for val in range(1, max_val + 1):
            # v_p(val!) = v_p((val-1)!) + v_p(val)
            v = 0
            temp = val
            while temp % p == 0:
                v += 1
                temp //= p
            fact_val[val, p_idx] = fact_val[val - 1, p_idx] + v
            
    for n in range(rows):
        for k in range(n + 1):
            total_count += 1
            # Check if binom(n, k) is squarefree
            # v_p = fact_val[n] - fact_val[k] - fact_val[n-k]
            # sf if all v_p <= 1
            is_sf = True
            for p_idx in range(num_p):
                v_p = fact_val[n, p_idx] - fact_val[k, p_idx] - fact_val[n - k, p_idx]
                if v_p > 1:
                    is_sf = False
                    break
            if is_sf:
                sf_count += 1
                
    return sf_count, total_count

def main():
    print("=== EXPERIMENT 19: SQUAREFREE BINOMIAL COEFFICIENTS DENSITY ===")
    
    # Primes up to 4096 (since max binomial coefficient value can be large, but we only need primes up to max_row)
    primes = prime_sieve(4096)
    
    m_vals = np.arange(1, 11) # up to 2^10 = 1024 rows
    sf_counts = []
    total_counts = []
    bounds = []
    
    for m in m_vals:
        sf, total = count_squarefree_binomials_fast(m, primes)
        sf_counts.append(sf)
        total_counts.append(total)
        
        # Bound: N_4(2^m) = 3^m * (1 + (m-1)/9)
        bound = (3**m) * (1.0 + (m - 1) / 9.0)
        bounds.append(bound)
        
        density_sf = sf / total
        density_bound = bound / total
        ratio = sf / bound
        
        print(f"m = {m:2d} | Rows = {2**m:4d} | SF Count = {sf:6d} | Bound = {bound:7.1f} | Ratio (SF/Bound) = {ratio:.6f} | Density = {density_sf:.6f}")
        
    sf_counts = np.array(sf_counts)
    total_counts = np.array(total_counts)
    bounds = np.array(bounds)
    
    densities_sf = sf_counts / total_counts
    densities_bound = bounds / total_counts
    
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_squarefree_binomial_density.csv"
    with open(csv_path, "w") as f:
        f.write("m,rows,total_nodes,sf_nodes,bound_nodes,density_sf,density_bound,ratio_sf_bound\n")
        for i in range(len(m_vals)):
            r = sf_counts[i] / bounds[i]
            f.write(f"{m_vals[i]},{2**m_vals[i]},{total_counts[i]},{sf_counts[i]},{bounds[i]:.2f},{densities_sf[i]:.6f},{densities_bound[i]:.6f},{r:.6f}\n")
            
    print(f"Saved CSV results to: {csv_path}")
    
    # Plotting
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(10, 8), sharex=True)
    
    ax1.plot(m_vals, densities_sf, 'o-', color='#00E5FF', linewidth=1.5, label='Actual Squarefree Density $S(2^m)/N_{\\text{total}}$')
    ax1.plot(m_vals, densities_bound, 's--', color='#FF3D00', linewidth=1.5, label='Kummer $v_2 \leq 1$ Bound $\\mathcal{N}_4(2^m)/N_{\\text{total}}$')
    ax1.set_yscale('log')
    ax1.set_ylabel('Density (Log Scale)')
    ax1.set_title('Decay of Squarefree Binomial Coefficients Density')
    ax1.grid(True, color='#333333', linestyle='--')
    ax1.legend(loc='upper right', frameon=True, facecolor='#111111', edgecolor='#333333')
    
    ratios = sf_counts / bounds
    ax2.plot(m_vals, ratios, 'o-', color='#FFEA00', linewidth=1.5, label=r'Ratio $\frac{\text{Squarefree Nodes}}{\mathcal{N}_4(2^m)}$')
    ax2.set_xlabel('m (digital order, rows = $2^m$)')
    ax2.set_ylabel('Ratio')
    ax2.set_ylim(0, 1.1)
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend(loc='lower left', frameon=True, facecolor='#111111', edgecolor='#333333')
    
    plt.tight_layout()
    plot_path = "../outputs/plots/kummer_squarefree_binomial_density.png"
    plt.savefig(plot_path, dpi=300, facecolor='black')
    
    # Save a copy to images directory for LaTeX integration
    os.makedirs("../images", exist_ok=True)
    plt.savefig("../images/kummer_squarefree_binomial_density.png", dpi=300, facecolor='black')
    
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
