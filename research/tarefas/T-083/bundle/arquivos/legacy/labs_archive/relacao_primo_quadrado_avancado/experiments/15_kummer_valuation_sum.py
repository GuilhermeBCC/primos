import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def s_p(n, p):
    # Sum of digits of n in base p
    total = 0
    temp = n
    while temp > 0:
        total += temp % p
        temp //= p
    return total

def get_F_p(n, p):
    # Cumulative sum of digits from 0 to n
    total = 0
    for k in range(n + 1):
        total += s_p(k, p)
    return total

def get_row_valuation_sum_exact(n, p):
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

def main():
    print("=== EXPERIMENT 15: ROW-WISE VALUATION SUM THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_valuation_sum.csv")
    
    records = []
    primes = [2, 3, 5]
    limit = 1000
    
    for p in primes:
        print(f"Validating valuation sums for p={p} up to n={limit}...")
        for n in range(limit + 1):
            obs = get_row_valuation_sum_exact(n, p)
            
            # Theoretical formula
            F_n = get_F_p(n, p)
            sum_digits_n = s_p(n, p)
            exp = (2 * F_n - (n + 1) * sum_digits_n) // (p - 1)
            
            if obs != exp:
                raise ValueError(f"DISCREPANCY DETECTED at p={p}, n={n}: Obs={obs}, Exp={exp}")
            
            records.append({
                "Prime": p,
                "Row_n": n,
                "Observed_Sum": obs,
                "Expected_Sum": exp,
                "Discrepancy": obs - exp
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Validation successful! Discrepancy is EXACTLY ZERO for all tested rows.")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        df_p = df[df["Prime"] == p]
        
        ax.plot(df_p["Row_n"], df_p["Observed_Sum"], color=colors[p], linewidth=1.5, label=f'Row Valuation Sum S_{p}(n)')
        ax.set_title(f'Prime p = {p}')
        ax.set_xlabel('Row n')
        ax.set_ylabel(f'Valuation Sum S_{p}(n)')
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Pascal Row-Wise Valuation Sum: Fractal Scaling Laws", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_valuation_sum.png")
    image_dest = os.path.join(images_dir, "kummer_valuation_sum.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()
