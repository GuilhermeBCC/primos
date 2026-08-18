import numpy as np
import math
from scipy.fft import fft, fftfreq
from scipy.signal import find_peaks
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

def run_fft(E, N, grid_size, window_type, N_min=100):
    u_grid = np.linspace(math.log(N_min), math.log(N), grid_size)
    x_grid = np.exp(u_grid)
    x_idx = np.round(x_grid).astype(np.int32)
    x_idx = np.clip(x_idx, 1, len(E))
    
    signal = E[x_idx - 1] * np.exp(-0.25 * u_grid)
    
    if window_type == 'hanning':
        window = np.hanning(grid_size)
    elif window_type == 'blackman':
        window = np.blackman(grid_size)
    elif window_type == 'rectangular':
        window = np.ones(grid_size)
    else:
        raise ValueError(f"Unknown window: {window_type}")
        
    signal_windowed = signal * window
    du = u_grid[1] - u_grid[0]
    yf = fft(signal_windowed)
    xf = fftfreq(grid_size, du)
    
    gamma = 2 * math.pi * xf
    power = np.abs(yf) ** 2
    
    return gamma, power, signal

def analyze_peaks(gamma, power, targets):
    valid_idx = (gamma >= 5) & (gamma <= 25)
    gamma_valid = gamma[valid_idx]
    power_valid = power[valid_idx]
    
    results = []
    for target in targets:
        # We look in a small range [target - 0.5, target + 0.5]
        local_mask = (gamma_valid >= target - 0.5) & (gamma_valid <= target + 0.5)
        if np.any(local_mask):
            local_max_idx = np.argmax(power_valid[local_mask])
            peak_gamma = gamma_valid[local_mask][local_max_idx]
            peak_power = power_valid[local_mask][local_max_idx]
            err = (peak_gamma - target) / target
            results.append((peak_gamma, peak_power, err))
        else:
            results.append((np.nan, np.nan, np.nan))
    return results

def main():
    print("====================================================")
    print("   FFT ROBUSTNESS AND SIGNIFICANCE TESTS FOR ZETA   ")
    print("====================================================\n")
    
    N_max_limit = 10000000
    print("Computing Squarefree Q(x) up to N = 10^7...")
    Q = compute_squarefree_array(N_max_limit)
    x = np.arange(1, N_max_limit + 1)
    density = 6.0 / (math.pi ** 2)
    E_real = Q[1:] - density * x
    
    targets = [7.0673, 10.5110, 12.5054, 15.2124, 16.4675]
    
    # 1. Base Real Case
    print("\n--- BASE CASE: N = 10^7, Grid = 2^19, Hanning Window ---")
    gamma_base, power_base, signal_base = run_fft(E_real, 10000000, 2**19, 'hanning')
    noise_floor_base = np.median(power_base[(gamma_base >= 5) & (gamma_base <= 25)])
    peaks_base = analyze_peaks(gamma_base, power_base, targets)
    
    for i, target in enumerate(targets):
        pg, pp, err = peaks_base[i]
        snr = pp / noise_floor_base
        print(f"Zero {i+1}: Target {target:7.4f} | Peak {pg:7.4f} | Error {err:6.2%} | SNR {snr:5.1f}")
        
    # 2. Shuffle of the error signal
    print("\n--- TEST 1: Signal Shuffle (Null Hypothesis 1) ---")
    num_shuffles = 100
    exceedances = np.zeros(len(targets), dtype=int)
    grid_size = 2**19
    window_hanning = np.hanning(grid_size)
    
    # We pre-calculate local masks on the valid range to speed up the loop
    valid_idx = (gamma_base >= 5) & (gamma_base <= 25)
    gamma_valid = gamma_base[valid_idx]
    
    np.random.seed(42)
    for s in range(num_shuffles):
        shuffled_signal = np.random.permutation(signal_base)
        shuffled_windowed = shuffled_signal * window_hanning
        yf_shuf = fft(shuffled_windowed)
        power_shuf = np.abs(yf_shuf) ** 2
        power_shuf_valid = power_shuf[valid_idx]
        
        for i, target in enumerate(targets):
            # Observed peak power
            _, observed_power, _ = peaks_base[i]
            local_mask = (gamma_valid >= target - 0.5) & (gamma_valid <= target + 0.5)
            max_shuf_power = np.max(power_shuf_valid[local_mask])
            if max_shuf_power >= observed_power:
                exceedances[i] += 1
                
    print("Empirical p-values under Shuffle:")
    for i, target in enumerate(targets):
        p_val = exceedances[i] / num_shuffles
        p_val_str = f"{p_val:.3f}" if p_val > 0 else f"< {1/num_shuffles:.3f}"
        print(f"  Zero {i+1} (target {target:.4f}): p-value = {p_val_str}")

    # 3. Bernoulli Random Model
    print("\n--- TEST 2: Bernoulli Model (Null Hypothesis 2) ---")
    # Generate Bernoulli sequence with p = 6/pi^2
    np.random.seed(12345)
    B = np.random.binomial(1, density, N_max_limit)
    Q_rand = np.cumsum(B)
    E_rand = Q_rand - density * x
    
    gamma_rand, power_rand, _ = run_fft(E_rand, 10000000, 2**19, 'hanning')
    noise_floor_rand = np.median(power_rand[(gamma_rand >= 5) & (gamma_rand <= 25)])
    peaks_rand = analyze_peaks(gamma_rand, power_rand, targets)
    
    print("Bernoulli Model FFT Results at targets:")
    for i, target in enumerate(targets):
        pg, pp, err = peaks_rand[i]
        snr_rand = pp / noise_floor_rand
        print(f"  Zero {i+1} (target {target:.4f}): Peak {pg:7.4f} | Error {err:6.2%} | SNR = {snr_rand:.1f}")

    # 4. Window Variation (Hanning vs Blackman vs Rectangular)
    print("\n--- TEST 3: Window Function Variation ---")
    windows = ['rectangular', 'hanning', 'blackman']
    for win in windows:
        gamma_w, power_w, _ = run_fft(E_real, 10000000, 2**19, win)
        peaks_w = analyze_peaks(gamma_w, power_w, targets)
        print(f"Window: {win:12s}")
        for i, target in enumerate(targets):
            pg, _, err = peaks_w[i]
            print(f"  Zero {i+1} (target {target:.4f}): Observed {pg:7.4f} (Err {err:+.2%})")

    # 5. Grid Variation (2^18, 2^19, 2^20)
    print("\n--- TEST 4: Grid Size Variation ---")
    grids = [2**18, 2**19, 2**20]
    for g in grids:
        gamma_g, power_g, _ = run_fft(E_real, 10000000, g, 'hanning')
        peaks_g = analyze_peaks(gamma_g, power_g, targets)
        print(f"Grid Size: 2^{int(math.log2(g))}")
        for i, target in enumerate(targets):
            pg, _, err = peaks_g[i]
            print(f"  Zero {i+1} (target {target:.4f}): Observed {pg:7.4f} (Err {err:+.2%})")

    # 6. Final Interval Variation (10^6, 3*10^6, 10^7)
    print("\n--- TEST 5: Final Interval (N) Variation ---")
    intervals = [1000000, 3000000, 10000000]
    for N_val in intervals:
        gamma_n, power_n, _ = run_fft(E_real, N_val, 2**19, 'hanning')
        peaks_n = analyze_peaks(gamma_n, power_n, targets)
        print(f"Interval N: {N_val:,}")
        for i, target in enumerate(targets):
            pg, _, err = peaks_n[i]
            print(f"  Zero {i+1} (target {target:.4f}): Observed {pg:7.4f} (Err {err:+.2%})")

if __name__ == "__main__":
    main()
