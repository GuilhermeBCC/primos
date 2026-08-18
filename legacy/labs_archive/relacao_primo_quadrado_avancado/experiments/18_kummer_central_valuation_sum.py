import numpy as np
import matplotlib.pyplot as plt
import math
import os

def prime_sieve(N):
    is_prime = np.ones(N + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, int(math.isqrt(N)) + 1):
        if is_prime[p]:
            is_prime[p*p : N+1 : p] = False
    return np.where(is_prime)[0]

def count_primes_up_to(primes, val):
    return np.searchsorted(primes, val)

def get_valuation(n, p):
    val = 0
    temp = 2 * n
    while temp > 0:
        val += temp // p
        temp //= p
    
    val_n = 0
    temp = n
    while temp > 0:
        val_n += temp // p
        temp //= p
        
    return val - 2 * val_n

def main():
    print("=== EXPERIMENT 18: CENTRAL BINOMIAL VALUATION SUM ===")
    N_max = 20000
    primes = prime_sieve(2 * N_max + 10)
    
    n_vals = np.arange(2, N_max + 1)
    v_sums = []
    v_theories = []
    v_log_theories = []
    v_asymptotics = []
    
    for n in n_vals:
        curr_primes = primes[primes <= 2 * n]
        v_sum = sum(get_valuation(n, p) for p in curr_primes)
        v_sums.append(v_sum)
        
        pi_2n = count_primes_up_to(primes, 2 * n)
        pi_n = count_primes_up_to(primes, n)
        pi_sqrt = count_primes_up_to(primes, int(math.isqrt(2 * n)))
        
        # 1. Full Theory based on interval analysis (2 ln 2 - 1 for large primes)
        # V(n) ~ pi(sqrt(2n)) + (pi(2n) - pi(n)) + (2 ln 2 - 1) * (pi(n) - pi(sqrt(2n)))
        #      = pi(2n) - (2 - 2 ln 2) * pi(n) + (2 - 2 ln 2) * pi(sqrt(2n))
        c1 = 2 - 2 * math.log(2) # ~ 0.6137056
        v_theory = pi_2n - c1 * pi_n + c1 * pi_sqrt
        v_theories.append(v_theory)
        
        # 2. Log-corrected finite scale asymptotic: 2 ln 2 * pi(n) * (1 - 1/ln(n))
        v_log_theory = 2 * math.log(2) * pi_n * (1 - 1 / math.log(n))
        v_log_theories.append(v_log_theory)
        
        # 3. Pure asymptotic limit: 2 ln 2 * pi(n)
        v_asymptotic = 2 * math.log(2) * pi_n
        v_asymptotics.append(v_asymptotic)
        
        if n % 2000 == 0:
            print(f"n = {n:5d} | V(n) = {v_sum:5d} | Theory = {v_theory:7.1f} | LogTheory = {v_log_theory:7.1f} | Asymp = {v_asymptotic:7.1f}")
            
    v_sums = np.array(v_sums)
    v_theories = np.array(v_theories)
    v_log_theories = np.array(v_log_theories)
    v_asymptotics = np.array(v_asymptotics)
    
    err_theory = (v_sums - v_theories) / v_sums
    err_log_theory = (v_sums - v_log_theories) / v_sums
    
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_central_valuation_sum.csv"
    with open(csv_path, "w") as f:
        f.write("n,V_obs,V_theory,V_log_theory,V_asymptotic,Err_theory,Err_log_theory\n")
        for i in range(len(n_vals)):
            f.write(f"{n_vals[i]},{v_sums[i]},{v_theories[i]:.2f},{v_log_theories[i]:.2f},{v_asymptotics[i]:.2f},{err_theory[i]:.6f},{err_log_theory[i]:.6f}\n")
            
    print(f"Saved CSV results to: {csv_path}")
    
    # Plotting
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(10, 8), sharex=True)
    
    ax1.plot(n_vals, v_sums, color='#00E5FF', linewidth=1.5, label='Observed Valuation Sum $V(n)$')
    ax1.plot(n_vals, v_theories, color='#FF3D00', linestyle='--', linewidth=1.5, label=r'Interval Theory: $\pi(2n) - (2-2\ln 2)\pi(n) + (2-2\ln 2)\pi(\sqrt{2n})$')
    ax1.plot(n_vals, v_log_theories, color='#FFEA00', linestyle=':', linewidth=1.5, label=r'Log-Corrected: $2\ln 2 \cdot \pi(n)(1 - 1/\ln n)$')
    ax1.plot(n_vals, v_asymptotics, color='#D500F9', linestyle='-.', linewidth=1.2, label=r'Asymptotic Limit: $2\ln 2 \cdot \pi(n)$')
    ax1.set_ylabel(r'Total Valuation Sum $\Omega\binom{2n}{n}$')
    ax1.set_title('p-adic Valuation Sum of Central Binomial Coefficients')
    ax1.grid(True, color='#333333', linestyle='--')
    ax1.legend(loc='upper left', frameon=True, facecolor='#111111', edgecolor='#333333')
    
    ax2.plot(n_vals, err_theory, color='#FF3D00', linewidth=1, alpha=0.7, label='Relative Error (Interval Theory)')
    ax2.plot(n_vals, err_log_theory, color='#FFEA00', linewidth=1, alpha=0.5, label='Relative Error (Log-Corrected)')
    ax2.set_xlabel('n (half-index of central binomial coefficient)')
    ax2.set_ylabel('Relative Error')
    ax2.set_ylim(-0.15, 0.15)
    ax2.grid(True, color='#333333', linestyle='--')
    ax2.legend(loc='upper right', frameon=True, facecolor='#111111', edgecolor='#333333')
    
    plt.tight_layout()
    plot_path = "../outputs/plots/kummer_central_valuation_sum.png"
    plt.savefig(plot_path, dpi=300, facecolor='black')
    
    os.makedirs("../images", exist_ok=True)
    plt.savefig("../images/kummer_central_valuation_sum.png", dpi=300, facecolor='black')
    
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
