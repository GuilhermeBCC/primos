import numpy as np
import matplotlib.pyplot as plt
import os
import math
import mpmath

def sieve_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
    return primes

def get_ln_A(n, primes):
    limit = 2 * n
    sqrt_limit = math.sqrt(limit)
    ln_A = 0.0
    for p in primes:
        if p > sqrt_limit:
            break
        v_p = 0
        p_pow = p
        while p_pow <= limit:
            v_p += (limit // p_pow) - 2 * (n // p_pow)
            p_pow *= p
        ln_A += v_p * math.log(p)
    return ln_A

def eta(s):
    s_mp = mpmath.mpf(s)
    z = mpmath.zeta(s_mp)
    return float((1.0 - 2.0**(1.0 - s)) * z)

def refined_formula(x):
    c1 = 0.5 + eta(0.5)
    term_1_2 = c1 * math.sqrt(x)
    term_1_3 = eta(1.0/3.0) * (x**(1.0/3.0))
    term_1_4 = -0.5 * (x**(1.0/4.0))
    term_1_5 = eta(1.0/5.0) * (x**(1.0/5.0))
    term_1_7 = eta(1.0/7.0) * (x**(1.0/7.0))
    term_1_9 = eta(1.0/9.0) * (x**(1.0/9.0))
    term_1_11 = eta(1.0/11.0) * (x**(1.0/11.0))
    
    return term_1_2 + term_1_3 + term_1_4 + term_1_5 + term_1_7 + term_1_9 + term_1_11

def main():
    print("=== EXPERIMENT 21: NOISE CONSTANT AND REFINED CONVERGENCE ===")
    
    # We will test for n = 10^5, 10^6, 10^7, 10^8, 10^9, 10^10, 10^11
    n_vals = [10**5, 10**6, 10**7, 10**8, 10**9, 10**10, 10**11]
    
    max_p_limit = 500000
    print(f"Sieving primes up to {max_p_limit} for the crivo...")
    primes = sieve_primes(max_p_limit)
    print(f"Sieved {len(primes)} primes.")
    
    results = []
    
    print("\nComputing empirical and theoretical values...")
    print(f"{'n':12} | {'sqrt(2n)':12} | {'Empirical':18} | {'Refined Theo':18} | {'Diff':12} | {'Rel Error':12}")
    print("-" * 100)
    
    for n in n_vals:
        x = 2 * n
        emp = get_ln_A(n, primes)
        theo = refined_formula(x)
        diff = emp - theo
        rel_err = diff / emp if emp != 0 else 0
        results.append((n, math.sqrt(x), emp, theo, diff, rel_err))
        print(f"10^{int(math.log10(n)):2d}       | {math.sqrt(x):12.2f} | {emp:18.4f} | {theo:18.4f} | {diff:12.4f} | {rel_err:12.6%}")
        
    # Save CSV
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../images", exist_ok=True)
    
    csv_path = "../outputs/csv/noise_constant_convergence.csv"
    with open(csv_path, "w") as f:
        f.write("n,sqrt_2n,Empirical,Refined_Theo,Difference,Relative_Error\n")
        for r in results:
            f.write(f"{r[0]},{r[1]:.8f},{r[2]:.8f},{r[3]:.8f},{r[4]:.8f},{r[5]:.8f}\n")
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Plotting
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5.5))
    
    x_grid = np.geomspace(2*10**5, 2*10**11, 200)
    theo_grid = [refined_formula(x) for x in x_grid]
    leading_grid = [(0.5 + eta(0.5)) * math.sqrt(x) for x in x_grid]
    
    n_plot = [r[0] for r in results]
    emp_plot = [r[2] for r in results]
    x_plot = [2*n for n in n_plot]
    
    # Subplot 1: Values comparison
    ax1.plot(x_grid, theo_grid, color='#00E5FF', label='Refined Asymptotic Expansion', linewidth=2)
    ax1.plot(x_grid, leading_grid, color='#D500F9', linestyle='--', label='Leading Order Term $C\\sqrt{x}$')
    ax1.scatter(x_plot, emp_plot, color='#FF9100', s=50, zorder=5, label='Empirical $\\ln(A_n)$')
    
    ax1.set_xscale('log')
    ax1.set_yscale('log')
    ax1.set_xlabel('Scale $x = 2n$')
    ax1.set_ylabel('$\\ln(A_n)$')
    ax1.set_title('Log-Decomposition Noise Part vs Asymptotic Theory')
    ax1.grid(True, which='both', color='#333333', linestyle='--')
    ax1.legend()
    
    # Subplot 2: Relative Error
    rel_err_plot = [r[5] * 100 for r in results] # in percent
    ax2.plot(n_plot, rel_err_plot, 'o-', color='#00E676', linewidth=2, markersize=6, label='Relative Error (%)')
    ax2.axhline(0, color='white', linestyle='--', alpha=0.5)
    
    ax2.set_xscale('log')
    ax2.set_xlabel('Scale $n$')
    ax2.set_ylabel('Relative Error (%)')
    ax2.set_title('Relative Error of Refined Asymptotic Expansion')
    ax2.grid(True, which='both', color='#333333', linestyle='--')
    ax2.legend()
    
    plt.tight_layout()
    plot_path = "../outputs/plots/noise_constant_convergence.png"
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig("../images/noise_constant_convergence.png", dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plots to outputs/plots/ and images/")

if __name__ == '__main__':
    main()
