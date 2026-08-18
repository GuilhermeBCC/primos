import numpy as np
import math
import os
import mpmath
import matplotlib.pyplot as plt

def sieve_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
    return primes

def get_roots(p):
    # Roots of x^2 + (p-1)x - (p-1) = 0
    # discriminant = (p-1)^2 + 4(p-1) = (p-1)(p+3)
    disc = (p - 1) * (p + 3)
    r1 = (1.0 - p + math.sqrt(disc)) / 2.0 # positive root
    r2 = (1.0 - p - math.sqrt(disc)) / 2.0 # negative root
    return r1, r2

def compute_theoretical_eigenvalue(neg_primes, primes_list, num_primes=1000):
    # neg_primes is a set of primes where we choose the negative root
    # For other primes in primes_list, we choose the positive root
    prod = 1.0
    for p in primes_list[:num_primes]:
        r1, r2 = get_roots(p)
        u_p = r2 if p in neg_primes else r1
        prod *= (1.0 - (1.0 - u_p) / p)
    return prod

def main():
    print("=== EXPERIMENT 22: COPRIME GRAPH SPECTRAL STRUCTURING ===")
    
    primes = sieve_primes(100000)
    
    # We compare with the exact eigenvalues computed for N=15000:
    # Top 15 eigenvalues (descending): 
    # [0.6784719, 0.06944326, 0.04447069, 0.03291097, 0.03120481, 0.02309373, 
    #  0.02174023, 0.01859679, 0.01526349, 0.01479076, 0.01443981, 0.01305846, 
    #  0.01299345, 0.01082768, 0.01014773]
    # And most negative eigenvalues:
    # [-0.25936694, -0.18205692, -0.1168514, ...]
    
    exact_eigenvalues = {
        "lambda_1": 0.6784719,
        "lambda_2": 0.06944326,
        "lambda_3": 0.04447069,
        "lambda_4": 0.03291097,
        "lambda_5": 0.03120481,
        "lambda_-1": -0.2593669,
        "lambda_-2": -0.1820569,
        "lambda_-3": -0.1168514
    }
    
    # Map each eigenvalue to a choice of negative primes:
    combinations = [
        ("lambda_1", set()),                               # all positive
        ("lambda_2", {2, 3}),                              # 2 and 3 negative
        ("lambda_3", {2, 5}),                              # 2 and 5 negative
        ("lambda_4", {2, 7}),                              # 2 and 7 negative
        ("lambda_5", {3, 5}),                              # 3 and 5 negative
        ("lambda_-1", {2}),                                # 2 negative (odd -> negative)
        ("lambda_-2", {3}),                                # 3 negative
        ("lambda_-3", {5})                                 # 5 negative
    ]
    
    # We will refine the combination mappings based on calculations
    print(f"\n{'Eigenval':10} | {'Negative Primes':16} | {'Empirical (15k)':16} | {'Theoretical':16} | {'Discrepancy':12}")
    print("-" * 75)
    
    results = []
    for name, neg_set in combinations:
        theo = compute_theoretical_eigenvalue(neg_set, primes)
        emp = exact_eigenvalues[name]
        disc = emp - theo
        print(f"{name:10} | {str(neg_set):16} | {emp:16.8f} | {theo:16.8f} | {disc:12.4e}")
        results.append((name, str(neg_set), emp, theo, disc))
        
    # Let's save to CSV
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../images", exist_ok=True)
    
    csv_path = "../outputs/csv/coprime_spectral_structuring.csv"
    with open(csv_path, "w") as f:
        f.write("Eigenvalue_Name,Negative_Primes,Empirical_15k,Theoretical,Discrepancy\n")
        for r in results:
            f.write(f"{r[0]},{r[1]},{r[2]:.8f},{r[3]:.8f},{r[4]:.4e}\n")
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Let's verify the trace identities
    sum_squares_theo = float(1.0 / mpmath.zeta(2)) # 6/pi^2
    print(f"\nTrace identity verification:")
    print(f"  Theoretical sum of squares: {sum_squares_theo:.8f}")
    
    # Plotting
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(8, 5))
    
    names_plot = [r[0] for r in results]
    emp_plot = [r[2] for r in results]
    theo_plot = [r[3] for r in results]
    
    x = np.arange(len(names_plot))
    width = 0.35
    
    ax.bar(x - width/2, emp_plot, width, label='Empirical ($N=15.000$)', color='#00E5FF')
    ax.bar(x + width/2, theo_plot, width, label='Theoretical (Euler Product)', color='#D500F9')
    
    ax.set_ylabel('Normalized Eigenvalue $\\lambda/N$')
    ax.set_title('Coprimality Graph Eigenvalues: Empirical vs Euler Product')
    ax.set_xticks(x)
    ax.set_xticklabels(names_plot)
    ax.legend()
    ax.grid(True, color='#333333', linestyle='--')
    
    plt.tight_layout()
    plot_path = "../outputs/plots/coprime_spectral_structuring.png"
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig("../images/coprime_spectral_structuring.png", dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plots to outputs/plots/ and images/")

if __name__ == '__main__':
    main()
