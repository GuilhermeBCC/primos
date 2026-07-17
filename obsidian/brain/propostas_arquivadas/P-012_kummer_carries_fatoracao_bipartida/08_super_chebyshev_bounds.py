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

def compute_central_binomial_factors(n, primes):
    limit = 2 * n
    ln_A = 0.0 # primes <= sqrt(2n)
    ln_B = 0.0 # primes > sqrt(2n)
    sqrt_limit = math.sqrt(limit)
    
    for p in primes:
        if p > limit:
            break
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
    print("=== EXPERIMENT 08: SUPER-CHEBYSHEV BOUNDS ===")
    
    # We need primes up to 2 * N_max
    N_max = 50000
    limit_primes = 2 * N_max
    print(f"Generating primes up to {limit_primes}...")
    primes = get_primes(limit_primes)
    
    # Precompute theta(x)
    print("Precomputing theta(x) values...")
    theta_table = np.zeros(limit_primes + 1)
    for p in primes:
        theta_table[p] = math.log(p)
    theta_table = np.cumsum(theta_table)
    
    n_vals = np.arange(100, N_max + 1, 100)
    
    target_diffs = [] # theta(2n) - theta(n)
    ln_B_vals = []
    ln_A_vals = []
    ln_total_vals = []
    
    exact_B_reconstruction = []
    
    print("Computing binomial factorizations and theta values...")
    for n in n_vals:
        ln_A, ln_B = compute_central_binomial_factors(n, primes)
        ln_A_vals.append(ln_A)
        ln_B_vals.append(ln_B)
        ln_total_vals.append(ln_A + ln_B)
        
        t_2n = theta_table[2 * n]
        t_n = theta_table[n]
        target_diff = t_2n - t_n
        target_diffs.append(target_diff)
        
        # Verify the exact identity:
        # ln B_n = \sum_{k >= 0, 2n/(2k+1) > sqrt(2n)} ( theta(2n/(2k+1)) - theta(n/(k+1)) )
        limit_k = int((2 * n) / math.sqrt(2 * n) - 1) // 2 + 2
        recon = 0.0
        for k in range(limit_k):
            arg1 = (2 * n) // (2 * k + 1)
            arg2 = n // (k + 1)
            if arg1 > math.sqrt(2 * n):
                recon += theta_table[arg1] - theta_table[arg2]
        exact_B_reconstruction.append(recon)
        
    target_diffs = np.array(target_diffs)
    ln_B_vals = np.array(ln_B_vals)
    ln_A_vals = np.array(ln_A_vals)
    ln_total_vals = np.array(ln_total_vals)
    exact_B_reconstruction = np.array(exact_B_reconstruction)
    
    # 1. Check exact identity error:
    identity_error = np.abs(ln_B_vals - exact_B_reconstruction)
    max_id_err = np.max(identity_error)
    print(f"Max discrepancy in exact B_n identity: {max_id_err:.4e}")
    
    # 2. Evaluate the PNT-corrected estimator:
    # theta(2n) - theta(n) \approx \ln B_n - (2 \ln 2 - 1) * n
    c_const = 2 * math.log(2) - 1
    est_super_pnt = ln_B_vals - c_const * n_vals
    err_super_pnt = est_super_pnt - target_diffs
    
    # Compare with the classical Chebyshev estimator for theta(2n) - theta(n):
    # D_class = \ln \binom{2n}{n} - (2 \ln 2 - 1) * n
    est_cheb = ln_total_vals - c_const * n_vals
    err_cheb = est_cheb - target_diffs
    
    # Also evaluate the exact recursive estimator:
    # theta(2n) - theta(n) = \ln B_n - \sum_{k >= 1} ( theta(2n/(2k+1)) - theta(n/(k+1)) )
    est_super_exact = []
    for i, n in enumerate(n_vals):
        recon_k_ge_1 = 0.0
        limit_k = int((2 * n) / math.sqrt(2 * n) - 1) // 2 + 2
        for k in range(1, limit_k):
            arg1 = (2 * n) // (2 * k + 1)
            arg2 = n // (k + 1)
            if arg1 > math.sqrt(2 * n):
                recon_k_ge_1 += theta_table[arg1] - theta_table[arg2]
        est = ln_B_vals[i] - recon_k_ge_1
        est_super_exact.append(est)
    est_super_exact = np.array(est_super_exact)
    err_super_exact = est_super_exact - target_diffs
    
    print("\n--- ERROR COMPARISON (Absolute Mean Error) ---")
    print(f"Classical Chebyshev Estimator Mean Abs Error: {np.mean(np.abs(err_cheb)):.4f}")
    print(f"PNT-Corrected Super-Chebyshev Mean Abs Error: {np.mean(np.abs(err_super_pnt)):.4f}")
    print(f"Exact Recursive Super-Chebyshev Mean Abs Error: {np.mean(np.abs(err_super_exact)):.4f}")
    
    print("\n--- ERROR STANDARD DEVIATION ---")
    print(f"Classical Chebyshev Estimator Std Dev: {np.std(err_cheb):.4f}")
    print(f"PNT-Corrected Super-Chebyshev Std Dev: {np.std(err_super_pnt):.4f}")
    print(f"Exact Recursive Super-Chebyshev Std Dev: {np.std(err_super_exact):.4f}")
    
    # Save CSV results
    csv_path = "../outputs/csv/super_chebyshev_bounds.csv"
    with open(csv_path, "w") as f:
        f.write("n,Target_Diff,Est_Cheb,Err_Cheb,Est_Super_PNT,Err_Super_PNT,Est_Super_Exact,Err_Super_Exact\n")
        for i in range(len(n_vals)):
            f.write(f"{n_vals[i]},{target_diffs[i]:.6f},{est_cheb[i]:.6f},{err_cheb[i]:.6f},{est_super_pnt[i]:.6f},{err_super_pnt[i]:.6f},{est_super_exact[i]:.6f},{err_super_exact[i]:.6f}\n")
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Generate Plots
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    # Plot errors comparison
    ax1.plot(n_vals, err_cheb, color='#FF3D00', alpha=0.6, label='Classical Chebyshev Error')
    ax1.plot(n_vals, err_super_pnt, color='#FFEA00', alpha=0.6, label='PNT-Corrected Super-Chebyshev Error')
    ax1.plot(n_vals, err_super_exact, color='#00E676', alpha=0.8, label='Exact Recursive Super-Chebyshev Error')
    ax1.axhline(0, color='white', linestyle='--', alpha=0.5)
    ax1.set_xlabel('Scale $n$')
    ax1.set_ylabel('Error in Estimating $\\theta(2n) - \\theta(n)$')
    ax1.set_title('Estimation Error Comparison')
    ax1.grid(True, color='#333333', linestyle='--')
    ax1.legend()
    
    # Plot standard deviations or absolute errors
    ax2.plot(n_vals, np.abs(err_cheb), color='#FF3D00', alpha=0.3)
    # Moving average for visualization
    window = 10
    ma_cheb = np.convolve(np.abs(err_cheb), np.ones(window)/window, mode='valid')
    ma_super_pnt = np.convolve(np.abs(err_super_pnt), np.ones(window)/window, mode='valid')
    ma_super_exact = np.convolve(np.abs(err_super_exact), np.ones(window)/window, mode='valid')
    
    ax2.plot(n_vals[window-1:], ma_cheb, color='#FF3D00', linewidth=2, label='Classical Chebyshev (Moving Avg)')
    ax2.plot(n_vals[window-1:], ma_super_pnt, color='#FFEA00', linewidth=2, label='PNT-Corrected (Moving Avg)')
    ax2.plot(n_vals[window-1:], ma_super_exact, color='#00E676', linewidth=2, label='Exact Recursive (Moving Avg)')
    
    ax2.set_xlabel('Scale $n$')
    ax2.set_ylabel('Absolute Error')
    ax2.set_title('Absolute Error (Smoothed, Window = 10)')
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend()
    
    plot_path = "../outputs/plots/super_chebyshev_error.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")
    
if __name__ == "__main__":
    main()
