"""
N9: SPECTRAL ANALYSIS OF c_k SEQUENCE
======================================
c_k = 2*Gy / (Gx - x_{k+1}) is the "driving signal" of the Abel recurrence.
Previous tests checked correlation with k, periodicity mod q.
NOW: FFT to detect hidden frequencies, continued fraction structure.

If c_k has spectral peaks at specific frequencies f, then the orbit has
a quasi-periodic component with period ~1/f. This would be exploitable
because it means x_{k+f} is partially predictable from x_k.
"""
import math
from collections import Counter

def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P; x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0: return None
        lam = (3 * x1 * x1) * inv_mod(2 * y1, p) % p
    else:
        lam = (y2 - y1) * inv_mod(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def tonelli_shanks(n, p):
    if p % 4 == 3: return pow(n, (p + 1) // 4, p)
    Q_val = p - 1; S = 0
    while Q_val % 2 == 0: Q_val //= 2; S += 1
    z = 2
    while pow(z, (p - 1) // 2, p) != p - 1: z += 1
    M = S; c = pow(z, Q_val, p); t = pow(n, Q_val, p); R = pow(n, (Q_val + 1) // 2, p)
    while True:
        if t == 1: return R
        i = 1; temp = (t * t) % p
        while temp != 1: temp = (temp * temp) % p; i += 1
        b = pow(c, 1 << (M - i - 1), p); M = i
        c = (b * b) % p; t = (t * c) % p; R = (R * b) % p

def find_generator(p):
    best_G, best_order = None, 0
    for x in range(min(p, 200)):
        rhs = (x * x * x + 7) % p
        if pow(rhs, (p - 1) // 2, p) != 1: continue
        y = tonelli_shanks(rhs, p)
        if y is None: continue
        G = (x, y % p)
        Q = G
        for n in range(1, p + 2):
            Q = ec_add(Q, G, p)
            if Q is None:
                if n + 1 > best_order: best_G = G; best_order = n + 1
                break
        if best_order > p // 2: break
    return best_G, best_order

def dft_manual(seq, n_freqs=None):
    """Compute |DFT|^2 for a real sequence (no numpy needed)."""
    N = len(seq)
    if n_freqs is None:
        n_freqs = N // 2
    power = []
    for f in range(n_freqs):
        re = 0.0
        im = 0.0
        for k in range(N):
            angle = 2 * math.pi * f * k / N
            re += seq[k] * math.cos(angle)
            im -= seq[k] * math.sin(angle)
        power.append((re*re + im*im) / N)
    return power

def continued_fraction(x, p, max_terms=20):
    """Compute CF expansion of x/p (rational number in [0,1))."""
    cf = []
    num = x % p
    den = p
    for _ in range(max_terms):
        if num == 0:
            break
        q = den // num
        cf.append(q)
        num, den = den - q * num, num
    return cf

print("="*70)
print("N9: SPECTRAL ANALYSIS OF c_k")
print("="*70)

for p in [2003, 4001, 5003]:
    G, order = find_generator(p)
    if G is None or order < 100: continue
    Gx, Gy = G
    
    orbit = [None]*(order+1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    # Compute c_k = L_k + L_{k+1} (= -2*Gy / (Gx - x_k - L_k^2 + 3*Gx)... simpler via slopes)
    lambdas = {}
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        d = (Gx - P[0]) % p
        if d == 0: continue
        lambdas[k] = (Gy - P[1]) * inv_mod(d, p) % p
    
    ck_list = []
    ck_keys = []
    for k in range(2, order-1):
        if k in lambdas and k+1 in lambdas:
            ck_list.append((lambdas[k] + lambdas[k+1]) % p)
            ck_keys.append(k)
    
    N = len(ck_list)
    print(f"\np={p}, G=({Gx},{Gy}), order={order}, c_k points={N}")
    
    # === A: FFT / DFT ===
    print(f"\n  --- A: Spectral Analysis (DFT) ---")
    
    # Normalize c_k to [0, 1)
    ck_normalized = [c / p for c in ck_list]
    
    # Compute power spectrum (only first N/2 frequencies due to symmetry)
    n_freqs = min(N // 2, 500)  # cap for speed
    power = dft_manual(ck_normalized, n_freqs)
    
    # DC component (f=0)
    dc = power[0]
    
    # Find peaks (significantly above average)
    avg_power = sum(power[1:]) / max(len(power)-1, 1)
    std_power = math.sqrt(sum((p_ - avg_power)**2 for p_ in power[1:]) / max(len(power)-2, 1))
    
    threshold = avg_power + 5 * std_power  # 5-sigma peaks
    peaks = [(f, power[f]) for f in range(1, n_freqs) if power[f] > threshold]
    
    print(f"    DC power: {dc:.4f}")
    print(f"    Average power (f>0): {avg_power:.6f}")
    print(f"    Std power: {std_power:.6f}")
    print(f"    5σ threshold: {threshold:.6f}")
    print(f"    Peaks above 5σ: {len(peaks)}")
    
    if peaks:
        peaks.sort(key=lambda x: -x[1])
        for f, pw in peaks[:10]:
            period = N / f
            print(f"    f={f} (period={period:.1f}): power={pw:.6f} ({pw/avg_power:.1f}× avg)")
    else:
        print(f"    NO spectral peaks → c_k is spectrally FLAT (white noise)")
    
    # === B: Autocorrelation ===
    print(f"\n  --- B: Autocorrelation of c_k ---")
    
    mean = sum(ck_normalized) / N
    var = sum((x - mean)**2 for x in ck_normalized) / N
    
    if var > 0:
        for lag in [1, 2, 3, 5, 10, 20, 50, 100]:
            if lag >= N: break
            autocorr = sum((ck_normalized[i] - mean) * (ck_normalized[i+lag] - mean) 
                          for i in range(N - lag)) / ((N - lag) * var)
            sig = 2 / math.sqrt(N)  # 2-sigma for white noise
            star = " ***" if abs(autocorr) > 3 * sig else ""
            print(f"    lag={lag:3d}: r={autocorr:+.6f} (±{sig:.6f}){star}")
    
    # === C: Continued Fraction analysis ===
    print(f"\n  --- C: Continued Fraction of c_k/p ---")
    
    # For each c_k, compute CF expansion of c_k/p
    cf_lengths = []
    cf_first_terms = []
    for c in ck_list[:200]:
        cf = continued_fraction(c, p)
        cf_lengths.append(len(cf))
        if cf:
            cf_first_terms.append(cf[0])
    
    avg_len = sum(cf_lengths) / len(cf_lengths)
    print(f"    Average CF length: {avg_len:.2f}")
    print(f"    Expected for random: {0.5 * math.log(p) / math.log(2):.2f} (Gauss-Kuzmin)")
    
    # Distribution of first CF terms (should follow Gauss-Kuzmin: P(a=k) = log2(1+1/(k(k+2))))
    counts = Counter(cf_first_terms)
    total = len(cf_first_terms)
    print(f"    First CF term distribution (top 10):")
    for val, cnt in counts.most_common(10):
        obs_freq = cnt / total
        expected = math.log2(1 + 1/(val * (val + 2))) if val > 0 else 0
        print(f"      a₁={val}: {obs_freq:.4f} (expected {expected:.4f}, ratio {obs_freq/expected:.3f})")
    
    # === D: Recursive dynamics ===
    print(f"\n  --- D: Recursive dynamics c_k → c_{k+1} ---")
    
    # Is there a functional relationship c_{k+1} = f(c_k)?
    # Plot c_{k+1} vs c_k (check if it concentrates on a curve)
    pairs_ck = list(zip(ck_list[:-1], ck_list[1:]))
    
    # Check: how many unique c_{k+1} values for each c_k?
    from collections import defaultdict
    ck_map = defaultdict(set)
    for c1, c2 in pairs_ck:
        ck_map[c1].add(c2)
    
    branching = [len(v) for v in ck_map.values()]
    avg_branch = sum(branching) / len(branching)
    max_branch = max(branching)
    
    print(f"    Unique c_k values: {len(ck_map)}")
    print(f"    Average branching (c_k → c_{{k+1}}): {avg_branch:.2f}")
    print(f"    Max branching: {max_branch}")
    
    if avg_branch <= 1.1:
        print(f"    *** c_k → c_{{k+1}} is nearly DETERMINISTIC! ***")
    elif avg_branch <= 2.1:
        print(f"    *** c_k → c_{{k+1}} has ~2 branches (y sign ambiguity) ***")
    else:
        print(f"    c_k → c_{{k+1}} is highly branched (not a function)")
    
    # === E: Lyapunov exponent of the dynamics ===
    print(f"\n  --- E: Lyapunov exponent ---")
    
    # For the map (L, x) → (c-L, L²-x-Gx):
    # Compute |dF/d(L,x)| along orbit
    lyap = 0.0
    count = 0
    for k in range(2, min(order-2, 500)):
        if orbit[k] is None: continue
        L = lambdas.get(k)
        if L is None: continue
        x_km1 = orbit[k-1][0]
        D_val = (Gx - x_km1) % p
        if D_val == 0: continue
        
        # Jacobian entries (mod p, but compute log of "size")
        # det(J) = 1, so Lyapunov = log|eigenvalue|
        # trace(J) = (4*Gy*L/D^2 - 1) + (-1) = 4*Gy*L/D^2 - 2
        tr = (4 * Gy * L * inv_mod(D_val * D_val % p, p) - 2) % p
        
        # Map trace to "centered" value in (-p/2, p/2)
        tr_centered = tr if tr < p // 2 else tr - p
        
        # |eigenvalue| ≈ |tr/2 + sqrt((tr/2)^2 - 1)|
        # But in F_p this doesn't make sense directly...
        # Instead, track the growth of perturbations numerically
        count += 1
    
    # Simple numerical Lyapunov: perturb x and track divergence
    if N > 50:
        delta0 = 1  # unit perturbation in x
        k_start = 5
        P1 = orbit[k_start]
        P2 = ((P1[0] + delta0) % p, P1[1])  # perturbed (not on curve, but for testing)
        
        # Actually, for a proper Lyapunov, we need to track tangent vectors
        # The det(J) = 1 means Lyapunov exponents sum to 0
        # So one is +λ and the other is -λ
        # For area-preserving maps, either both 0 (integrable) or ±λ (chaotic)
        
        # Use the trace to determine: |tr(J)| > 2 → hyperbolic (chaotic)
        #                              |tr(J)| < 2 → elliptic (stable)
        n_hyp = 0
        n_ell = 0
        for k in range(2, min(order-2, 200)):
            if k not in lambdas: continue
            L = lambdas[k]
            x_km1 = orbit[k-1][0]
            D_val = (Gx - x_km1) % p
            if D_val == 0: continue
            
            D_sq_inv = inv_mod(D_val * D_val % p, p)
            tr = (4 * Gy * L % p * D_sq_inv - 2) % p
            tr_c = tr if tr <= p // 2 else tr - p
            
            if abs(tr_c) > 2:
                n_hyp += 1
            else:
                n_ell += 1
        
        print(f"    |tr(J)| > 2 (hyperbolic/chaotic): {n_hyp}")
        print(f"    |tr(J)| ≤ 2 (elliptic/stable):    {n_ell}")
        print(f"    Fraction hyperbolic: {n_hyp/(n_hyp+n_ell):.4f}")
        
        if n_hyp > 0.9 * (n_hyp + n_ell):
            print(f"    → System is CHAOTIC (positive Lyapunov exponent)")
            print(f"    → Orbits diverge exponentially → no long-range prediction")
        elif n_ell > 0.9 * (n_hyp + n_ell):
            print(f"    → System is STABLE (quasi-periodic)")
            print(f"    → *** POSSIBLE STRUCTURE TO EXPLOIT ***")

print("\n" + "="*70)
print("DONE")
print("="*70)
