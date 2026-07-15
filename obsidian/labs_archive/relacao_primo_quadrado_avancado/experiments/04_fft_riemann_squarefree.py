import numpy as np
import matplotlib.pyplot as plt
from scipy.fft import fft, fftfreq
from scipy.signal import find_peaks
import math
import os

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
    print("=== EXPERIMENT 04: FFT RIEMANN RESONSANCE ===")
    N = 10000000
    print("Computing Squarefree Q(x)...")
    Q = compute_squarefree_array(N)
    
    x = np.arange(1, N + 1)
    density = 6.0 / (math.pi ** 2)
    E = Q[1:] - density * x
    
    N_min = 100
    N_max = N
    u_min = math.log(N_min)
    u_max = math.log(N_max)
    
    num_samples = 2**19 # 524288 points
    u_grid = np.linspace(u_min, u_max, num_samples)
    x_grid = np.exp(u_grid)
    x_idx = np.round(x_grid).astype(np.int32)
    x_idx = np.clip(x_idx, 1, N)
    
    # Correct scale factor: x^{-1/4} = e^{-u/4}
    signal = E[x_idx - 1] * np.exp(-0.25 * u_grid)
    window = np.hanning(num_samples)
    signal_windowed = signal * window
    
    du = u_grid[1] - u_grid[0]
    yf = fft(signal_windowed)
    xf = fftfreq(num_samples, du)
    
    gamma = 2 * math.pi * xf
    power = np.abs(yf) ** 2
    
    valid_idx = (gamma >= 5) & (gamma <= 25)
    gamma_valid = gamma[valid_idx]
    power_valid = power[valid_idx]
    power_norm = power_valid / np.max(power_valid)
    
    # Find peaks (distance=1 to find all local maxima)
    peaks, _ = find_peaks(power_norm, distance=1)
    p_gammas = gamma_valid[peaks]
    p_powers = power_norm[peaks]
    
    targets = [7.0673, 10.5110, 12.5054, 15.2124, 16.4675]
    colors = ['#FF3D00', '#FF9100', '#FFEA00', '#00E676', '#D500F9']
    
    # Print comparison table
    print("\n--- COMPARATIVO DE ZEROS DE RIEMANN ---")
    print(f"{'Riemann Zero':12} | {'Target (gamma/2)':16} | {'Pico Observado':14} | {'Erro Relativo':13} | {'Power (norm)':12}")
    print("-" * 78)
    
    os.makedirs("../outputs/csv", exist_ok=True)
    os.makedirs("../outputs/plots", exist_ok=True)
    
    csv_path = "../outputs/csv/fft_riemann_squarefree.csv"
    with open(csv_path, "w") as f:
        f.write("Riemann_Zero,Target_Gamma_2,Observed_Peak,Relative_Error,Power_Normalized\n")
        for i, target in enumerate(targets):
            diffs = np.abs(p_gammas - target)
            idx_closest = np.argmin(diffs)
            closest = p_gammas[idx_closest]
            err = (closest - target) / target
            p_val = p_powers[idx_closest]
            
            print(f"Zero {i+1:2d}         | {target:16.4f} | {closest:14.4f} | {err:13.2%} | {p_val:.4e}")
            f.write(f"Zero_{i+1},{target:.4f},{closest:.4f},{err:.6f},{p_val:.4e}\n")
            
    print(f"\nSaved CSV results to: {csv_path}")
    
    # Generate Plot
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(10, 5))
    ax.plot(gamma_valid, power_norm, color='#00E5FF', linewidth=2, label='Power Spectrum $|\\hat{E}(\\gamma)|^2$')
    ax.fill_between(gamma_valid, power_norm, color='#00E5FF', alpha=0.15)
    
    riemann_names = [
        '\\gamma_1/2 \\approx 7.0673',
        '\\gamma_2/2 \\approx 10.5110',
        '\\gamma_3/2 \\approx 12.5054',
        '\\gamma_4/2 \\approx 15.2124',
        '\\gamma_5/2 \\approx 16.4675'
    ]
    
    for i, target in enumerate(targets):
        ax.axvline(x=target, color=colors[i], linestyle='--', alpha=0.5, 
                   label=f'Target ${riemann_names[i]}$')
        
        diffs = np.abs(p_gammas - target)
        idx_closest = np.argmin(diffs)
        peak_g = p_gammas[idx_closest]
        peak_p = p_powers[idx_closest]
        
        ax.plot(peak_g, peak_p, 'o', color=colors[i], markersize=6)
        ax.annotate(f'Peak $\\gamma \\approx {peak_g:.2f}$', 
                    xy=(peak_g, peak_p), 
                    xytext=(peak_g + 0.12, peak_p + 0.04 if peak_p < 0.9 else peak_p - 0.08),
                    color=colors[i], fontsize=8, fontweight='bold')
                    
    ax.set_xlim(5, 18)
    ax.set_ylim(0, 1.15)
    ax.set_xlabel('Angular Frequency $\\gamma$ (Riemann Zero Coordinate $\\Im(\\rho)/2$)')
    ax.set_ylabel('Normalized Power')
    ax.set_title('Riemann Zero Resonance in Squarefree Counting Residuals ($N=10^7$, $x^{-1/4}$ scaling)')
    ax.grid(True, which='both', color='#333333', linestyle='--')
    ax.legend(loc='upper right', frameon=True, facecolor='#111111', edgecolor='#333333', fontsize=9)
    
    plot_path = "../outputs/plots/fft_power_spectrum.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
