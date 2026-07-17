import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def sum_valuations_brute(n, p):
    total = 0
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        total += carries
    return total

def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4

def main():
    print("=== EXPERIMENT 16: PASCAL CUMULATIVE VALUATION THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_cumulative_valuation.csv")
    
    records = []
    
    primes = [2, 3, 5]
    max_m = {2: 9, 3: 6, 5: 5}
    
    for p in primes:
        print(f"Validating cumulative valuations for p={p} up to m={max_m[p]}...")
        # To make it fast, we can compute row valuation sums iteratively
        row_sums = []
        for n in range(p**max_m[p]):
            row_sums.append(sum_valuations_brute(n, p))
            
        cumulative_sum = 0
        for m in range(max_m[p] + 1):
            limit = p**m
            obs = sum(row_sums[:limit])
            exp = get_cumulative_valuation_sum_expected(m, p)
            
            discrepancy = obs - exp
            if discrepancy != 0:
                raise ValueError(f"DISCREPANCY DETECTED at p={p}, m={m}: Obs={obs}, Exp={exp}")
                
            records.append({
                "Prime": p,
                "Power_m": m,
                "Limit_pm": limit,
                "Observed_Cumulative": obs,
                "Expected_Cumulative": exp,
                "Discrepancy": discrepancy
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Validation successful! Discrepancy is EXACTLY ZERO for all tested powers.")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    markers = {2: 'o', 3: 's', 5: '^'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        df_p = df[df["Prime"] == p]
        
        m_vals = df_p["Power_m"]
        obs_vals = df_p["Observed_Cumulative"]
        exp_vals = df_p["Expected_Cumulative"]
        
        # Plot line for expected
        ax.plot(m_vals, exp_vals, color=colors[p], linestyle='-', linewidth=1.5, label='Theoretical T_p(p^m)')
        # Plot scatter for observed
        ax.scatter(m_vals, obs_vals, color=colors[p], s=80, facecolors='none', edgecolors=colors[p], marker=markers[p], label='Observed')
        
        ax.set_title(f'Prime p = {p}')
        ax.set_xlabel('Power m')
        ax.set_ylabel(f'Cumulative Valuation Sum T_{p}(p^m)')
        ax.set_yscale('log') if p != 2 or max_m[p] > 4 else None
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Pascal Cumulative Valuation Sum: Multi-Scale Scaling Laws", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_cumulative_valuation.png")
    image_dest = os.path.join(images_dir, "kummer_cumulative_valuation.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()
