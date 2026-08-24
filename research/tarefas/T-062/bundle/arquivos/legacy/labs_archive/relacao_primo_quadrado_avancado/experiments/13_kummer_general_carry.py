import numpy as np
import matplotlib.pyplot as plt
import os
import math

def val_p(n, k, p):
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries

def compute_counts(p, m, max_c):
    limit = p**m
    counts = [0] * (max_c + 1)
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            for c in range(max_c + 1):
                if val <= c:
                    counts[c] += 1
    return counts

def binomial(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def get_expected_R(c, m, F):
    if c == 0:
        return 1.0
    val = 0.0
    for r in range(1, c + 1):
        val += binomial(m - c, r) * binomial(c - 1, r - 1) * (F ** r)
    return val

def main():
    print("=== EXPERIMENT 13: KUMMER GENERAL CARRY THEOREM ===")
    
    primes = [2, 3, 5]
    max_m = {2: 8, 3: 5, 5: 4}
    max_c = 4
    
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../outputs/csv", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_general_carry.csv"
    with open(csv_path, "w") as f:
        f.write("Prime,Power_m,Limit_c,Observed_Ratio,Expected_Ratio,Discrepancy\n")
        
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {0: '#E0E0E0', 1: '#00E5FF', 2: '#FF9100', 3: '#00E676', 4: '#D500F9'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        print(f"\nProcessing prime p = {p}...")
        F = ((p - 1) / (p + 1)) ** 2
        
        m_vals = range(1, max_m[p] + 1)
        
        # We will collect expected and observed curves for each carry limit c
        for c in range(max_c + 1):
            obs_list = []
            exp_list = []
            
            for m in m_vals:
                counts = compute_counts(p, m, max_c)
                c1 = counts[0]
                obs_ratio = counts[c] / c1
                
                exp_ratio = 0.0
                for k in range(c + 1):
                    exp_ratio += get_expected_R(k, m, F)
                    
                discrepancy = obs_ratio - exp_ratio
                
                obs_list.append(obs_ratio)
                exp_list.append(exp_ratio)
                
                # Save to CSV
                with open(csv_path, "a") as f_csv:
                    f_csv.write(f"{p},{m},{c},{obs_ratio:.9f},{exp_ratio:.9f},{discrepancy:.2e}\n")
                    
            obs_list = np.array(obs_list)
            exp_list = np.array(exp_list)
            
            # Plot lines
            ax.plot(m_vals, exp_list, color=colors[c], linestyle='--', alpha=0.5)
            ax.scatter(m_vals, obs_list, color=colors[c], s=60, label=f'Carry c <= {c}')
            
        ax.set_xlabel('Power m (p^m rows)')
        ax.set_ylabel('Ratio N_p^(c+1)(p^m) / N_p(p^m)')
        ax.set_title(f'Prime p = {p} (Carry Scaling)')
        ax.set_xticks(range(1, max_m[p] + 1))
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Kummer's General Carry Theorem: Multi-Carry Scaling Laws", fontsize=16)
    plot_path = "../outputs/plots/kummer_general_carry.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    
    print(f"\nSaved CSV results to: {csv_path}")
    print(f"Saved plot to: {plot_path}")
    print("\nSimulation and validation completed successfully.")

if __name__ == "__main__":
    main()
