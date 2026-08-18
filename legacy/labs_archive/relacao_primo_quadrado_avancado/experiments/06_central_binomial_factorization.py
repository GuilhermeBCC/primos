import numpy as np
import matplotlib.pyplot as plt
import os
import math
import time

def get_primes(limit):
    is_prime = np.ones(limit + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_prime[p]:
            is_prime[p*p : limit+1 : p] = False
    return np.where(is_prime)[0]

def compute_central_binomial_factors(n, primes):
    # n is the parameter of \binom{2n}{n}
    # Limit is 2n
    limit = 2 * n
    
    # Exponent of prime p in \binom{2n}{n}
    # v_p = \sum_{j=1} ( floor(2n/p^j) - 2 floor(n/p^j) )
    # Since p^j <= 2n, the sum is finite.
    
    ln_A = 0.0 # primes <= sqrt(2n)
    ln_B = 0.0 # primes > sqrt(2n)
    
    sqrt_limit = math.sqrt(limit)
    
    for p in primes:
        if p > limit:
            break
            
        # Compute exponent
        v_p = 0
        p_pow = p
        while p_pow <= limit:
            v_p += (limit // p_pow) - 2 * (n // p_pow)
            p_pow *= p
            
        if v_p > 0:
            contrib = v_p * math.log(p)
            if p <= sqrt_limit:
                ln_A += contrib
            else:
                ln_B += contrib
                
    return ln_A, ln_B

def main():
    print("=== CYCLE OF ADVANCED RESEARCH: ITERATION 8 ===")
    print("=== ROTA 1: CENTRAL BINOMIAL COEFFICIENT FACTORIZATION ===")
    
    limit_primes = 200000
    primes = get_primes(limit_primes)
    
    n_vals = np.unique(np.geomspace(100, 100000, 100).astype(int))
    
    ln_A_vals = []
    ln_B_vals = []
    ln_total_vals = []
    
    for n in n_vals:
        ln_A, ln_B = compute_central_binomial_factors(n, primes)
        ln_A_vals.append(ln_A)
        ln_B_vals.append(ln_B)
        ln_total_vals.append(ln_A + ln_B)
        
    ln_A_vals = np.array(ln_A_vals)
    ln_B_vals = np.array(ln_B_vals)
    ln_total_vals = np.array(ln_total_vals)
    
    # Asymptotics: ln_total should be approx 2 * n * ln(2)
    chebyshev_approx = 2 * n_vals * math.log(2)
    
    # Ratio analysis: ln(B) / ln(A) should grow as O(sqrt(n))
    ratio = ln_B_vals / ln_A_vals
    
    print("\n--- EMPIRICAL CONVERGENCE VALUES ---")
    print(f"{'n':8} | {'ln(A_n)':12} | {'ln(B_n)':12} | {'Ratio B/A':10} | {'ln(Total)':12} | {'Chebyshev':12}")
    print("-" * 75)
    sample_indices = [0, 20, 40, 60, 80, 99]
    for idx in sample_indices:
        n = n_vals[idx]
        print(f"{n:8d} | {ln_A_vals[idx]:12.4f} | {ln_B_vals[idx]:12.4f} | {ratio[idx]:10.4f} | {ln_total_vals[idx]:12.4f} | {chebyshev_approx[idx]:12.4f}")
        
    # Analyze the scaling constant of ln(A_n) vs sqrt(2n)
    # Theoretically ln(A_n) <= 2 * sqrt(2n). Let's see the ratio:
    scaling_A = ln_A_vals / (2 * np.sqrt(2 * n_vals))
    print(f"\nAverage scaling multiplier of ln(A_n) / (2 * sqrt(2n)): {np.mean(scaling_A[-10:]):.6f}")
    
    # Save results to outputs
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/central_binomial_factorization.csv"
    with open(csv_path, "w") as f:
        f.write("n,ln_A,ln_B,Ratio,ln_Total,Chebyshev_Approx\n")
        for i in range(len(n_vals)):
            f.write(f"{n_vals[i]},{ln_A_vals[i]:.6f},{ln_B_vals[i]:.6f},{ratio[i]:.6f},{ln_total_vals[i]:.6f},{chebyshev_approx[i]:.6f}\n")
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Plots
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    ax1.plot(n_vals, ln_total_vals, color='#00E5FF', label='$\\ln \\binom{2n}{n}$ (Total)')
    ax1.plot(n_vals, ln_B_vals, color='#FF9100', linestyle='--', label='$\\ln(B_n)$ (Squarefree Part)')
    ax1.plot(n_vals, ln_A_vals, color='#D500F9', label='$\\ln(A_n)$ (Noise Part)')
    ax1.plot(n_vals, chebyshev_approx, color='#00E676', linestyle=':', label='$2n \\ln 2$ (Chebyshev)')
    ax1.set_xscale('log')
    ax1.set_yscale('log')
    ax1.set_xlabel('Scale $n$')
    ax1.set_ylabel('Logarithm Value')
    ax1.set_title('Logarithmic Decomposition of $\\binom{2n}{n}$')
    ax1.grid(True, which='both', color='#333333', linestyle='--')
    ax1.legend()
    
    ax2.plot(n_vals, ratio, color='#FFEA00', label='Ratio $\\ln(B_n)/\\ln(A_n)$')
    # Fit a sqrt(n) reference curve
    fit_coeff = ratio[-1] / math.sqrt(n_vals[-1])
    ax2.plot(n_vals, fit_coeff * np.sqrt(n_vals), color='#FF3D00', linestyle='--', label=f'Fit $C \\sqrt{{n}}$ ($C \\approx {fit_coeff:.4f}$)')
    ax2.set_xlabel('Scale $n$')
    ax2.set_ylabel('Ratio')
    ax2.set_title('Decay Rate of the Noise Part: Ratio $B_n/A_n$')
    ax2.grid(True, which='both', color='#333333', linestyle='--')
    ax2.legend()
    
    plot_path = "../outputs/plots/central_binomial_factorization.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")
    
if __name__ == "__main__":
    main()
