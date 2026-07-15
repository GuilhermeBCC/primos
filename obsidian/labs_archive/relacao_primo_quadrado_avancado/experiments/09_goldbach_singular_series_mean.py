import numpy as np
import matplotlib.pyplot as plt
import os
import math
from scipy.signal import fftconvolve

def get_primes(limit):
    is_prime = np.ones(limit + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_prime[p]:
            is_prime[p*p : limit+1 : p] = False
    return np.where(is_prime)[0]

def main():
    print("=== EXPERIMENT 09: GOLDBACH COMET AND SINGULAR SERIES MEAN ===")
    
    N_max = 100000
    
    # 1. Compute squarefree indicator array
    print("Computing squarefree numbers...")
    sf = np.ones(N_max + 1, dtype=np.float64)
    sf[0] = 0.0
    limit_sqrt = int(math.isqrt(N_max))
    is_prime = np.ones(limit_sqrt + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, limit_sqrt + 1):
        if is_prime[p]:
            is_prime[p*p : limit_sqrt+1 : p] = False
            p2 = p * p
            sf[p2 : N_max+1 : p2] = 0.0
            
    # 2. Compute exact squarefree Goldbach count R(n) via FFT convolution
    print("Computing exact Goldbach counts via FFT convolution...")
    # R[n] = sum_{a=1}^{n-1} sf[a] * sf[n-a]
    # Since sf[0] = 0, C[n] = sum_{a=0}^n sf[a]*sf[n-a] is exactly R[n]
    R = np.round(fftconvolve(sf, sf, mode='full'))[:N_max+1]
    
    # 3. Compute base constant C_0 = \prod_p (1 - 2/p^2)
    # To get high precision, we generate primes up to 10^7
    print("Computing high-precision base constant C_0...")
    P_limit = 10000000
    primes_large = get_primes(P_limit)
    
    # Compute product with float64
    terms = 1.0 - 2.0 / (primes_large.astype(np.float64) ** 2)
    C_0 = np.prod(terms)
    print(f"Base constant C_0 = {C_0:.9f}")
    
    # 4. Compute singular series S(n) for each n
    print("Computing singular series S(n)...")
    # We only need primes p such that p^2 <= N_max, i.e., p <= 316
    primes_small = get_primes(316)
    p2_small = primes_small ** 2
    
    S = np.zeros(N_max + 1)
    S[0] = 0.0
    
    # Pre-fill S with C_0
    S[1:] = C_0
    
    # Multiply by correction factors for p^2 | n
    for p_val, p2_val in zip(primes_small, p2_small):
        # correction factor is (p^2 - 1) / (p^2 - 2)
        factor = (p2_val - 1.0) / (p2_val - 2.0)
        # Apply to multiples of p^2
        S[p2_val : N_max+1 : p2_val] *= factor
        
    # 5. Compute cumulative averages
    print("Computing cumulative averages...")
    avg_S = np.cumsum(S[1:]) / np.arange(1, N_max + 1)
    target_average = (6.0 / (math.pi ** 2)) ** 2 # ~ 0.369596
    print(f"Target average (6/pi^2)^2 = {target_average:.9f}")
    print(f"Observed average of S(n) at N={N_max} = {avg_S[-1]:.9f}")
    print(f"Discrepancy = {avg_S[-1] - target_average:.4e}")
    
    # 6. Evaluate local error term: E(n) = R(n) - n * S(n)
    print("Evaluating error term E(n)...")
    n_axis = np.arange(1, N_max + 1)
    E = R[1:] - n_axis * S[1:]
    
    # Measure scaling of E(n)
    # Theoretically E(n) = O(n^{1/2+eps}) under RH or O(n^{2/3})
    mean_abs_E = np.mean(np.abs(E))
    max_abs_E = np.max(np.abs(E))
    print(f"Mean absolute error: {mean_abs_E:.4f}")
    print(f"Max absolute error: {max_abs_E:.4f}")
    
    # Save CSV results
    csv_path = "../outputs/csv/goldbach_singular_series_mean.csv"
    with open(csv_path, "w") as f:
        f.write("n,R_n,S_n,Cumulative_Avg_S,Error\n")
        # Save every 10th or all
        for i in range(len(n_axis)):
            n = n_axis[i]
            f.write(f"{n},{R[n]:.0f},{S[n]:.8f},{avg_S[i]:.8f},{E[i]:.6f}\n")
    print(f"Saved CSV results to: {csv_path}")
    
    # Generate Plots
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    # Plot 1: Goldbach Comet R(n)/n with modular bands
    # Let's subsample or plot a scatter to see the comet structure
    subsample = 10
    n_plot = n_axis[::subsample]
    R_plot = R[1:][::subsample]
    S_plot = S[1:][::subsample]
    
    # Color coding by n mod 9 to show modular franjas
    colors_mod = n_plot % 9
    scatter = ax1.scatter(n_plot, R_plot / n_plot, c=colors_mod, cmap='rainbow', s=1, alpha=0.5, label='R(n)/n (Observed)')
    ax1.plot(n_plot, S_plot, color='white', alpha=0.3, linewidth=0.5, label='S(n) (Theoretical)')
    ax1.axhline(target_average, color='#00E676', linestyle='--', linewidth=2, label='$(6/\\pi^2)^2 \\approx 0.3696$')
    ax1.set_xlabel('Integer $n$')
    ax1.set_ylabel('$R(n)/n$')
    ax1.set_title('Goldbach Squarefree Comet & Modular Bands')
    ax1.legend(loc='upper right')
    
    # Plot 2: Convergence of the Cumulative Average of S(n)
    ax2.plot(n_axis, avg_S, color='#00E5FF', linewidth=2, label='Cumulative Avg $\\frac{1}{N}\\sum S(n)$')
    ax2.axhline(target_average, color='#00E676', linestyle='--', label='Target $(6/\\pi^2)^2$')
    ax2.set_xlabel('Scale $N$')
    ax2.set_ylabel('Average Value')
    ax2.set_title('Convergência da Média Singular para $(6/\\pi^2)^2$')
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend()
    
    plot_path = "../outputs/plots/goldbach_singular_series_mean.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")
    
if __name__ == "__main__":
    main()
