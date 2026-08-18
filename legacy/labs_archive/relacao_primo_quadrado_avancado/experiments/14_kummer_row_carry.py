import numpy as np
import matplotlib.pyplot as plt
import os
import itertools
import pandas as pd

def get_choices_local(n_j, c_in, c_out, p):
    if c_in == 0 and c_out == 0:
        return n_j + 1
    elif c_in == 0 and c_out == 1:
        return p - 1 - n_j if n_j <= p - 2 else 0
    elif c_in == 1 and c_out == 0:
        return n_j if n_j >= 1 else 0
    elif c_in == 1 and c_out == 1:
        return p - n_j
    return 0

def get_row_carry_count(n, p, k_target):
    # Digits of n in base p
    digits = []
    temp = n
    while temp > 0 or not digits:
        digits.append(temp % p)
        temp //= p
    m = len(digits)
    
    middle_len = m - 1
    total_ways = 0
    
    for middle in itertools.product([0, 1], repeat=middle_len):
        if sum(middle) == k_target:
            C = [0] + list(middle) + [0]
            prod = 1
            for j in range(m):
                prod *= get_choices_local(digits[j], C[j], C[j+1], p)
            total_ways += prod
            
    return total_ways

def get_exact_row_carries(n, p):
    counts = {}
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
        counts[carries] = counts.get(carries, 0) + 1
    return counts

def main():
    print("=== EXPERIMENT 14: KUMMER ROW-WISE CARRY THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_row_carry.csv")
    
    records = []
    
    primes = [2, 3, 5]
    row_limits = {2: 256, 3: 150, 5: 100}
    
    # Validation loop
    for p in primes:
        print(f"Validating all rows up to n={row_limits[p]} for p={p}...")
        for n in range(row_limits[p] + 1):
            digits = []
            temp = n
            while temp > 0 or not digits:
                digits.append(temp % p)
                temp //= p
            max_k = len(digits) - 1
            
            exact_counts = get_exact_row_carries(n, p)
            for k in range(max_k + 2):
                obs = exact_counts.get(k, 0)
                exp = get_row_carry_count(n, p, k)
                
                if obs != exp:
                    raise ValueError(f"DISCREPANCY DETECTED at p={p}, n={n}, k={k}: Obs={obs}, Exp={exp}")
                
                if obs > 0 or exp > 0:
                    records.append({
                        "Prime": p,
                        "Row_n": n,
                        "Carry_k": k,
                        "Count": obs
                    })
                    
    # Save CSV
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Successfully validated all cases! Discrepancy is EXACTLY ZERO.")
    print(f"Saved CSV results to {csv_path}")
    
    # Graphed selection
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors_p2 = ['#00E5FF', '#FF9100', '#D500F9']
    colors_p3 = ['#00E676', '#FFEA00', '#FF3D00']
    colors_p5 = ['#FFD600', '#00B0FF', '#76FF03']
    
    # Subplots
    # p = 2
    ax = axes[0]
    rows_p2 = [30, 45, 63]
    for idx, n in enumerate(rows_p2):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 2, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p2[idx], linestyle='-', marker='o', label=f'Row n={n}')
    ax.set_title('Prime p = 2')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # p = 3
    ax = axes[1]
    rows_p3 = [40, 60, 80]
    for idx, n in enumerate(rows_p3):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 3, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p3[idx], linestyle='-', marker='s', label=f'Row n={n}')
    ax.set_title('Prime p = 3')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # p = 5
    ax = axes[2]
    rows_p5 = [30, 50, 75]
    for idx, n in enumerate(rows_p5):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 5, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p5[idx], linestyle='-', marker='^', label=f'Row n={n}')
    ax.set_title('Prime p = 5')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plt.suptitle("Pascal Row-Wise Carry Distribution: Analytical Validation", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_row_carry.png")
    image_dest = os.path.join(images_dir, "kummer_row_carry.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()
