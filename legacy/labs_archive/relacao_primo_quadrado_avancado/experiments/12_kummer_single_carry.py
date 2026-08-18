import numpy as np
import matplotlib.pyplot as plt
import os
import math

def val_p(n, k, p):
    # Calculate valuation using Kummer's theorem: carries when adding k and n-k in base p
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

def compute_counts(p, m):
    limit = p**m
    c1 = 0 # valuation == 0 (not divisible by p)
    c2 = 0 # valuation <= 1 (not divisible by p^2)
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            if val == 0:
                c1 += 1
            if val <= 1:
                c2 += 1
    return c1, c2

def main():
    print("=== EXPERIMENT 12: KUMMER SINGLE-CARRY THEOREM ===")
    
    primes = [2, 3, 5, 7]
    max_m = {2: 8, 3: 5, 5: 4, 7: 3} # limit sizes to prevent slow execution
    
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../outputs/csv", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_single_carry.csv"
    with open(csv_path, "w") as f:
        f.write("Prime,Power_m,Rows,c1_Lucas,c2_Kummer,Observed_Ratio,Expected_Ratio,Discrepancy\n")
        
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(10, 6))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676', 7: '#D500F9'}
    
    for p in primes:
        print(f"\nProcessing prime p = {p}...")
        factor = ((p - 1) / (p + 1)) ** 2
        
        m_vals = []
        observed_ratios = []
        expected_ratios = []
        
        for m in range(1, max_m[p] + 1):
            rows = p**m
            c1, c2 = compute_counts(p, m)
            obs_ratio = c2 / c1
            exp_ratio = 1.0 + (m - 1) * factor
            discrepancy = obs_ratio - exp_ratio
            
            print(f"  m = {m} (rows = {rows:4d}): c1 = {c1:6d}, c2 = {c2:6d}, Ratio = {obs_ratio:.6f}, Theory = {exp_ratio:.6f}, Disc = {discrepancy:.2e}")
            
            m_vals.append(m)
            observed_ratios.append(obs_ratio)
            expected_ratios.append(exp_ratio)
            
            # Save to CSV
            with open(csv_path, "a") as f_csv:
                f_csv.write(f"{p},{m},{rows},{c1},{c2},{obs_ratio:.9f},{exp_ratio:.9f},{discrepancy:.2e}\n")
                
        # Plot lines
        m_vals = np.array(m_vals)
        observed_ratios = np.array(observed_ratios)
        expected_ratios = np.array(expected_ratios)
        
        # Plot theoretical line
        ax.plot(m_vals, expected_ratios, color=colors[p], linestyle='--', alpha=0.5)
        # Plot observed points
        ax.scatter(m_vals, observed_ratios, color=colors[p], s=80, label=f'Prime p={p} (slope: {factor:.4f})')
        
    ax.set_xlabel('Power $m$ ($p^m$ rows of Pascal)')
    ax.set_ylabel('Ratio $\\mathcal{N}_{p^2}(p^m) / \\mathcal{N}_p(p^m)$')
    ax.set_title("Kummer's Single-Carry Theorem: Exact Ratio vs Theoretical Scaling")
    ax.set_xticks(range(1, 9))
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plot_path = "../outputs/plots/kummer_single_carry.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    
    print(f"\nSaved CSV results to: {csv_path}")
    print(f"Saved plot to: {plot_path}")
    print("\nSimulation and validation completed successfully.")

if __name__ == "__main__":
    main()
