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

def is_squarefree(x, primes):
    # Check if x is squarefree using small primes
    for p in primes:
        p2 = p * p
        if p2 > x:
            break
        if x % p2 == 0:
            return False
    return True

def compute_g(r, primes):
    # g(r) = \prod_{p | r} 1/(p^2 - 2)
    if r == 1:
        return 1.0
    val = 1.0
    temp = r
    for p in primes:
        if p > temp:
            break
        if temp % p == 0:
            val /= (p * p - 2.0)
            while temp % p == 0:
                temp //= p
    return val

def main():
    print("=== EXPERIMENT 11: GRAND SYNTHESIS BRIDGE ===")
    
    N_max = 100000
    
    # 1. Compute C_prod(n) via standard product method
    print("Computing product-based C_prod(n)...")
    primes_small = get_primes(316)
    p2_small = primes_small ** 2
    
    C_prod = np.ones(N_max + 1, dtype=np.float64)
    C_prod[0] = 0.0
    for p_val, p2_val in zip(primes_small, p2_small):
        factor = (p2_val - 1.0) / (p2_val - 2.0)
        C_prod[p2_val : N_max+1 : p2_val] *= factor
        
    # 2. Compute C_div(n) via the Divisor Sieve method
    print("Computing divisor-based C_div(n) via sieve...")
    C_div = np.ones(N_max + 1, dtype=np.float64)
    C_div[0] = 0.0
    
    # Squarefree numbers r up to sqrt(N_max) = 316
    limit_r = int(math.isqrt(N_max))
    primes_r = get_primes(limit_r)
    
    for r in range(2, limit_r + 1):
        if is_squarefree(r, primes_r):
            g_r = compute_g(r, primes_r)
            r2 = r * r
            # Add g_r to all multiples of r^2
            C_div[r2 : N_max+1 : r2] += g_r
            
    # 3. Verify exact identity
    discrepancy = np.abs(C_prod[1:] - C_div[1:])
    max_disc = np.max(discrepancy)
    print(f"Max discrepancy between product and divisor methods: {max_disc:.4e}")
    
    # 4. Compute cumulative averages
    print("Computing cumulative averages...")
    avg_C = np.cumsum(C_div[1:]) / np.arange(1, N_max + 1)
    
    # Theoretical average of C(n):
    # \bar{C} = \prod_p [ (p^2 - 1)^2 / (p^2(p^2 - 2)) ]
    # Let's compute this to high precision using primes up to 10^7
    print("Computing high-precision theoretical average bar_C...")
    P_limit = 10000000
    primes_large = get_primes(P_limit).astype(np.float64)
    terms = ((primes_large ** 2 - 1.0) ** 2) / ((primes_large ** 2) * (primes_large ** 2 - 2.0))
    bar_C = np.prod(terms)
    
    print(f"Theoretical Average bar_C = {bar_C:.9f}")
    print(f"Observed Average at N={N_max} = {avg_C[-1]:.9f}")
    print(f"Discrepancy: {avg_C[-1] - bar_C:.4e}")
    
    # Save CSV results
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/grand_synthesis_bridge.csv"
    with open(csv_path, "w") as f:
        f.write("n,C_prod,C_div,Cumulative_Avg\n")
        for n in range(1, N_max + 1):
            f.write(f"{n},{C_prod[n]:.8f},{C_div[n]:.8f},{avg_C[n-1]:.8f}\n")
    print(f"Saved CSV results to: {csv_path}")
    
    # Generate Plots
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    # Plot 1: Compare C(n) values for first 500 integers
    n_plot = np.arange(1, 501)
    ax1.plot(n_plot, C_prod[1:501], color='#00E5FF', linewidth=2, label='$C_{\mathrm{prod}}(n)$ (Product)')
    ax1.plot(n_plot, C_div[1:501], color='#FF9100', linestyle='--', linewidth=2, label='$C_{\mathrm{div}}(n)$ (Divisor Sieve)')
    ax1.set_xlabel('Integer $n$')
    ax1.set_ylabel('Correction Factor $C(n)$')
    ax1.set_title('Equivalence of Product and Divisor Methods (First 500 integers)')
    ax1.grid(True, color='#333333', linestyle='--')
    ax1.legend()
    
    # Plot 2: Convergence of the cumulative average to bar_C
    ax2.plot(np.arange(1, N_max + 1), avg_C, color='#D500F9', linewidth=2, label='Cumulative Avg $\\frac{1}{N}\\sum C(n)$')
    ax2.axhline(bar_C, color='#00E676', linestyle='--', linewidth=2, label=f'Theoretical Target $\\bar{{C}} \\approx {bar_C:.6f}$')
    ax2.set_xlabel('Scale $N$')
    ax2.set_ylabel('Average Correction')
    ax2.set_title('Convergence of the Average Correction to $\\bar{C}$')
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend()
    
    plot_path = "../outputs/plots/grand_synthesis_bridge.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
