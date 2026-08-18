import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4

def main():
    print("=== EXPERIMENT 17: PASCAL ASYMPTOTIC VALUATION SCALING ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_asymptotic_valuation.csv")
    
    records = []
    
    primes = [2, 3, 5]
    max_m = {2: 15, 3: 10, 5: 8}
    
    for p in primes:
        print(f"Validating asymptotic scaling for p={p} up to m={max_m[p]}...")
        for m in range(1, max_m[p] + 1):
            total_val = get_cumulative_valuation_sum_expected(m, p)
            total_coeffs = (p**m) * (p**m + 1) // 2
            avg_val = total_val / total_coeffs
            
            # Asymptotic formula
            asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)
            diff = avg_val - asymp_val
            
            records.append({
                "Prime": p,
                "Power_m": m,
                "Average_Valuation": avg_val,
                "Asymptotic_Valuation": asymp_val,
                "Difference": diff
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Successfully generated scaling data!")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    markers = {2: 'o', 3: 's', 5: '^'}
    
    # Panel 1: Average vs Asymptotic
    ax = axes[0]
    for p in primes:
        df_p = df[df["Prime"] == p]
        ax.plot(df_p["Power_m"], df_p["Average_Valuation"], color=colors[p], linestyle='-', linewidth=2, label=f'p={p} (Exact)')
        ax.plot(df_p["Power_m"], df_p["Asymptotic_Valuation"], color=colors[p], linestyle='--', alpha=0.6, label=f'p={p} (Asymp)')
    ax.set_title("Average p-adic Valuation Scaling")
    ax.set_xlabel("Power m")
    ax.set_ylabel("Average Valuation \u03bc_p(p^m)")
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # Panel 2: Difference decay (Log-scale)
    ax = axes[1]
    for p in primes:
        df_p = df[df["Prime"] == p]
        ax.plot(df_p["Power_m"], df_p["Difference"], color=colors[p], linestyle='-', marker=markers[p], markersize=6, label=f'p={p}')
    ax.set_yscale('log')
    ax.set_title("Difference Decay |\u03bc_p - Asymp|")
    ax.set_xlabel("Power m")
    ax.set_ylabel("Difference")
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plt.suptitle("Pascal Asymptotic ValuationScaling Theorem", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_asymptotic_valuation.png")
    image_dest = os.path.join(images_dir, "kummer_asymptotic_valuation.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()
