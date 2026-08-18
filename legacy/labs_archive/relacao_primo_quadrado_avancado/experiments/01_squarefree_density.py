import numpy as np
import matplotlib.pyplot as plt
import os
import math

def compute_squarefree_array(N):
    mobius = np.ones(N + 1, dtype=np.int8)
    limit = int(math.isqrt(N))
    is_prime = np.ones(limit + 1, dtype=bool)
    is_prime[0:2] = False
    for p in range(2, limit + 1):
        if is_prime[p]:
            is_prime[p*p : limit+1 : p] = False
            p2 = p * p
            mobius[p2 : N+1 : p2] = 0
    Q = np.cumsum(mobius)
    return Q

def main():
    print("=== EXPERIMENT 01: SQUAREFREE DENSITY ===")
    N = 10000000
    Q = compute_squarefree_array(N)
    
    # Save CSV
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    # Sample points on log scale for CSV
    indices = np.unique(np.geomspace(100, N, 100).astype(int))
    csv_path = "../outputs/csv/squarefree_density.csv"
    with open(csv_path, "w") as f:
        f.write("x,Q_x,Density,Target,Error\n")
        target = 6.0 / (math.pi ** 2)
        for x in indices:
            q_x = Q[x]
            dens = q_x / x
            err = abs(dens - target)
            f.write(f"{x},{q_x},{dens:.8f},{target:.8f},{err:.4e}\n")
    print(f"Saved CSV results to: {csv_path}")
    
    # Generate Plot
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(8, 4))
    ax.plot(indices, Q[indices]/indices, color='#00E5FF', label='Empirical Density $Q(x)/x$')
    ax.axhline(6.0/(math.pi**2), color='#FF3D00', linestyle='--', label='Theoretical Density $6/\\pi^2$')
    ax.set_xscale('log')
    ax.set_xlabel('Scale $x$')
    ax.set_ylabel('Density')
    ax.set_title('Convergence of Squarefree Density to $6/\\pi^2$')
    ax.legend()
    ax.grid(True, which='both', color='#333333', linestyle='--')
    
    plot_path = "../outputs/plots/squarefree_density.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
