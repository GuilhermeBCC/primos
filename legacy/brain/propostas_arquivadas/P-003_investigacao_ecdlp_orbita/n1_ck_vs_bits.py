"""
N1: Correlação c_k vs bits de k — O Teste Direto
=================================================
Hipótese: Se c_k (correção da recorrência de lambda) tem correlação 
com os bits de k, podemos ler k da órbita sem percorrê-la inteira.

Testes:
1. Correlação cruzada c_k vs bit_i(k)
2. Informação mútua I(c_k; k)
3. Análise espectral (FFT) da sequência c_k
4. c_k vs operação double-and-add (qual bit causou qual c_k)
5. Distribuição estatística de c_k
"""

import math
from collections import Counter

# =============================================
# Elliptic Curve Arithmetic over F_p
# =============================================
def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    """Add two points on y^2 = x^3 + 7 mod p"""
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0:
            return None  # point at infinity
        lam = (3 * x1 * x1) * inv_mod(2 * y1, p) % p
    else:
        lam = (y2 - y1) * inv_mod(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def ec_mul(k, P, p):
    """Scalar multiplication k*P"""
    if k == 0: return None
    R = None
    Q = P
    n = k
    while n > 0:
        if n & 1:
            R = ec_add(R, Q, p)
        n >>= 1
        if n > 0:
            Q = ec_add(Q, Q, p)
    return R

def find_generator(p):
    """Find a generator G on y^2 = x^3 + 7 mod p with large order"""
    best_G = None
    best_order = 0
    for x in range(p):
        rhs = (x * x * x + 7) % p
        if pow(rhs, (p - 1) // 2, p) != 1:
            continue  # not QR
        y = tonelli_shanks(rhs, p)
        if y is None:
            continue
        G = (x, y % p)
        # Find order
        Q = G
        for n in range(1, p + 2):
            Q = ec_add(Q, G, p)
            if Q is None:
                order = n + 1
                if order > best_order:
                    best_G = G
                    best_order = order
                break
        if best_order > p // 2:  # good enough
            break
    return best_G, best_order


def tonelli_shanks(n, p):
    """Square root mod p using Tonelli-Shanks"""
    if p % 4 == 3:
        return pow(n, (p + 1) // 4, p)
    # General case
    Q = p - 1
    S = 0
    while Q % 2 == 0:
        Q //= 2
        S += 1
    z = 2
    while pow(z, (p - 1) // 2, p) != p - 1:
        z += 1
    M = S
    c = pow(z, Q, p)
    t = pow(n, Q, p)
    R = pow(n, (Q + 1) // 2, p)
    while True:
        if t == 1:
            return R
        i = 1
        temp = (t * t) % p
        while temp != 1:
            temp = (temp * temp) % p
            i += 1
        b = pow(c, 1 << (M - i - 1), p)
        M = i
        c = (b * b) % p
        t = (t * c) % p
        R = (R * b) % p

# =============================================
# Compute full orbit and c_k sequence
# =============================================
def compute_orbit_and_ck(p):
    """Compute full orbit x(kG) and c_k for y^2 = x^3 + 7 mod p"""
    G, order = find_generator(p)
    print(f"\np={p}: G=({G[0]},{G[1]}), order={order}")
    
    # Compute full orbit
    orbit = [None] * (order + 1)  # orbit[k] = k*G
    orbit[0] = None  # point at infinity
    orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    Gx, Gy = G
    
    # Compute lambda_k = slope from (k-1)G to kG
    # lambda_k = (Gy - y_{k-1}) / (Gx - x_{k-1}) for k >= 2
    # (slope of the line through (k-1)G and G, which gives kG)
    lambdas = [None, None]  # lambda[0], lambda[1] undefined
    for k in range(2, order):
        Pk_prev = orbit[k-1]
        if Pk_prev is None:
            lambdas.append(None)
            continue
        x_prev, y_prev = Pk_prev
        if (Gx - x_prev) % p == 0:
            # doubling case (when (k-1)G = G, i.e. k=2 and G has order 2)
            lambdas.append(None)
            continue
        lam = (Gy - y_prev) * inv_mod(Gx - x_prev, p) % p
        lambdas.append(lam)
    
    # Compute c_k = lambda_k + lambda_{k+1}
    ck = [None] * order
    for k in range(2, order - 1):
        if lambdas[k] is not None and lambdas[k+1] is not None:
            ck[k] = (lambdas[k] + lambdas[k+1]) % p
    
    # Verify: c_k = 2*Gy / (Gx - x_{k+1})
    verified = 0
    for k in range(2, order - 1):
        if ck[k] is None or orbit[k+1] is None:
            continue
        x_next = orbit[k+1][0]
        if (Gx - x_next) % p == 0:
            continue
        ck_check = (2 * Gy) * inv_mod(Gx - x_next, p) % p
        if ck[k] == ck_check:
            verified += 1
    
    # Verify: lambda_{k+1} = -lambda_k + c_k
    abel_ok = 0
    for k in range(2, order - 2):
        if lambdas[k] is None or lambdas[k+1] is None or ck[k] is None:
            continue
        if lambdas[k+1] == ((-lambdas[k] + ck[k]) % p):
            abel_ok += 1
    
    print(f"  c_k verified: {verified}/{order-3}")
    print(f"  Abel recurrence verified: {abel_ok}/{order-4}")
    
    return G, order, orbit, lambdas, ck

# =============================================
# N1 TEST: c_k vs bits of k
# =============================================
def test_ck_vs_bits(p, G, order, orbit, lambdas, ck):
    """Test correlation between c_k and binary representation of k"""
    print(f"\n{'='*60}")
    print(f"N1 TEST: c_k vs bits(k) for p={p}")
    print(f"{'='*60}")
    
    Gx, Gy = G
    n_bits = math.ceil(math.log2(order))
    print(f"  order={order}, bits needed={n_bits}")
    
    # Collect valid (k, c_k) pairs
    valid = []
    for k in range(2, order - 1):
        if ck[k] is not None:
            valid.append((k, ck[k]))
    
    print(f"  Valid c_k values: {len(valid)}")
    
    # --- Test 1: Correlation c_k vs individual bit positions ---
    print(f"\n  --- Test 1: c_k vs bit_i(k) ---")
    for bit_pos in range(n_bits):
        # Split c_k values by whether bit_pos of k is 0 or 1
        ck_bit0 = [c for k, c in valid if not (k >> bit_pos & 1)]
        ck_bit1 = [c for k, c in valid if (k >> bit_pos & 1)]
        
        if not ck_bit0 or not ck_bit1:
            continue
        
        mean0 = sum(ck_bit0) / len(ck_bit0)
        mean1 = sum(ck_bit1) / len(ck_bit1)
        
        # Normalize relative to p
        diff_ratio = abs(mean1 - mean0) / p
        
        # Simple statistical test: are the means significantly different?
        # Under H0 (no correlation), both means should be ≈ p/2
        expected_mean = p / 2
        z0 = abs(mean0 - expected_mean) / (p / math.sqrt(12 * len(ck_bit0)))
        z1 = abs(mean1 - expected_mean) / (p / math.sqrt(12 * len(ck_bit1)))
        
        flag = " ⚠️" if diff_ratio > 0.05 else ""
        print(f"    bit_{bit_pos}: n0={len(ck_bit0)}, n1={len(ck_bit1)}, "
              f"mean_diff/p={diff_ratio:.4f}, z0={z0:.2f}, z1={z1:.2f}{flag}")
    
    # --- Test 2: c_k mod 2 vs k mod 2 ---
    print(f"\n  --- Test 2: c_k mod small vs k mod small ---")
    for q in [2, 3, 4, 5, 7, 8]:
        # Cross-tabulation
        table = {}
        for k, c in valid:
            key = (k % q, c % q)
            table[key] = table.get(key, 0) + 1
        
        # Chi-squared test
        N = len(valid)
        chi2 = 0
        for kr in range(q):
            for cr in range(q):
                observed = table.get((kr, cr), 0)
                expected = N / (q * q)
                if expected > 0:
                    chi2 += (observed - expected) ** 2 / expected
        
        df = (q - 1) ** 2
        # Rough significance: chi2 > 2*df is suspicious
        flag = " ⚠️ SIGNIFICANT" if chi2 > 2 * df else ""
        print(f"    c_k mod {q} vs k mod {q}: chi2={chi2:.2f}, df={df}{flag}")
    
    # --- Test 3: c_k predicts NEXT bit? ---
    print(f"\n  --- Test 3: c_k predicts next bit of k ---")
    # In double-and-add: when processing bit i of k (from MSB),
    # if bit=1, we do ADD (creating a branch).
    # Does c_k tell us which bit was just processed?
    
    for bit_pos in range(n_bits):
        # For each k, check if c_k correlates with bit_{bit_pos}(k+1) - bit_{bit_pos}(k)
        corr_count = {(0,0): 0, (0,1): 0, (1,0): 0, (1,1): 0}
        for k, c in valid:
            if k + 1 >= order:
                continue
            bit_k = (k >> bit_pos) & 1
            bit_k1 = ((k + 1) >> bit_pos) & 1
            c_sign = 0 if c < p // 2 else 1
            corr_count[(c_sign, bit_k1)] += 1
        
        total = sum(corr_count.values())
        if total == 0:
            continue
        
        # Check if c_sign predicts bit_k1
        agree = corr_count[(0, 0)] + corr_count[(1, 1)]
        disagree = corr_count[(0, 1)] + corr_count[(1, 0)]
        ratio = agree / total if total > 0 else 0.5
        
        flag = " ⚠️" if abs(ratio - 0.5) > 0.1 else ""
        if bit_pos < 5:  # only show first 5 bits
            print(f"    bit_{bit_pos}: agree={agree}, disagree={disagree}, "
                  f"ratio={ratio:.4f}{flag}")
    
    # --- Test 4: Information theory ---
    print(f"\n  --- Test 4: Mutual information I(c_k mod q; k mod q) ---")
    for q in [2, 3, 5, 7, 11]:
        # Compute I(X;Y) where X = c_k mod q, Y = k mod q
        joint = Counter()
        cx_counts = Counter()
        ky_counts = Counter()
        for k, c in valid:
            x = c % q
            y = k % q
            joint[(x, y)] += 1
            cx_counts[x] += 1
            ky_counts[y] += 1
        
        N = len(valid)
        mi = 0
        for (x, y), count in joint.items():
            p_xy = count / N
            p_x = cx_counts[x] / N
            p_y = ky_counts[y] / N
            if p_xy > 0 and p_x > 0 and p_y > 0:
                mi += p_xy * math.log2(p_xy / (p_x * p_y))
        
        max_mi = math.log2(q)  # maximum possible MI
        normalized = mi / max_mi if max_mi > 0 else 0
        flag = " ** SIGNAL" if normalized > 0.05 else ""
        print(f"    I(c_k mod {q}; k mod {q}) = {mi:.6f} bits "
              f"({normalized:.4f} of max {max_mi:.2f}){flag}")
    
    # --- Test 5: Spectral analysis (DFT) of c_k ---
    print(f"\n  --- Test 5: Spectral analysis of c_k ---")
    ck_seq = [c for _, c in valid]
    N = len(ck_seq)
    
    # Normalize c_k to [0, 1]
    ck_norm = [c / p for c in ck_seq]
    mean_ck = sum(ck_norm) / N
    ck_centered = [c - mean_ck for c in ck_norm]
    
    # Compute DFT magnitudes for first 50 frequencies
    print(f"    N={N}, computing DFT for first 50 frequencies...")
    magnitudes = []
    for freq in range(1, min(51, N // 2)):
        re = sum(ck_centered[i] * math.cos(2 * math.pi * freq * i / N) for i in range(N))
        im = sum(ck_centered[i] * math.sin(2 * math.pi * freq * i / N) for i in range(N))
        mag = math.sqrt(re * re + im * im) / N
        magnitudes.append((freq, mag))
    
    # Sort by magnitude
    magnitudes.sort(key=lambda x: -x[1])
    
    # Report top frequencies
    avg_mag = sum(m for _, m in magnitudes) / len(magnitudes) if magnitudes else 0
    print(f"    Average magnitude: {avg_mag:.6f}")
    print(f"    Top 10 frequencies:")
    for freq, mag in magnitudes[:10]:
        ratio = mag / avg_mag if avg_mag > 0 else 0
        flag = " ⚠️ PEAK" if ratio > 3 else ""
        print(f"      freq={freq:3d} (period={N/freq:.1f}): mag={mag:.6f} ({ratio:.1f}x avg){flag}")
    
    # --- Test 6: c_k distribution ---
    print(f"\n  --- Test 6: Distribution of c_k ---")
    # Divide [0, p) into 10 bins
    n_bins = 10
    bin_size = p // n_bins + 1
    bins = [0] * n_bins
    for _, c in valid:
        bins[min(c // bin_size, n_bins - 1)] += 1
    
    expected = len(valid) / n_bins
    chi2 = sum((b - expected) ** 2 / expected for b in bins)
    df = n_bins - 1
    flag = " ⚠️ NON-UNIFORM" if chi2 > 2 * df else " (uniform)"
    print(f"    chi2={chi2:.2f}, df={df}{flag}")
    for i, b in enumerate(bins):
        bar = "█" * int(b / expected * 20)
        print(f"    [{i*bin_size:4d}-{(i+1)*bin_size-1:4d}]: {b:3d} {bar}")
    
    # --- Test 7: c_k vs double-and-add step type ---
    print(f"\n  --- Test 7: c_k at ADD vs DOUBLE steps ---")
    # In the standard double-and-add for computing kG:
    # Processing bits of k from MSB to LSB
    # bit=0 → DOUBLE only
    # bit=1 → DOUBLE + ADD
    # The "add" step is where F± branching happens
    # Question: does c_k differ at k values where bit changes vs not?
    
    add_ck = []  # c_k where k has a 1-bit (i.e., k is odd, or more generally, popcount changes)
    dbl_ck = []  # c_k where k has a 0-bit
    
    for k, c in valid:
        if k & 1:  # odd k → last bit is ADD
            add_ck.append(c)
        else:       # even k → last bit is DOUBLE
            dbl_ck.append(c)
    
    if add_ck and dbl_ck:
        mean_add = sum(add_ck) / len(add_ck)
        mean_dbl = sum(dbl_ck) / len(dbl_ck)
        diff = abs(mean_add - mean_dbl) / p
        print(f"    ADD steps (k odd):    n={len(add_ck)}, mean/p={mean_add/p:.4f}")
        print(f"    DOUBLE steps (k even): n={len(dbl_ck)}, mean/p={mean_dbl/p:.4f}")
        print(f"    Difference: {diff:.4f}" + (" ⚠️" if diff > 0.05 else " (no signal)"))
    
    # --- Test 8: Consecutive c_k differences ---
    print(f"\n  --- Test 8: Structure in Δc_k = c_{k+1} - c_k ---")
    dc = []
    for i in range(len(valid) - 1):
        k1, c1 = valid[i]
        k2, c2 = valid[i + 1]
        if k2 == k1 + 1:
            dc.append((c2 - c1) % p)
    
    if dc:
        # Check if Δc_k has lower entropy than c_k
        dc_bins = [0] * n_bins
        for d in dc:
            dc_bins[min(d // bin_size, n_bins - 1)] += 1
        
        expected_dc = len(dc) / n_bins
        chi2_dc = sum((b - expected_dc) ** 2 / expected_dc for b in dc_bins)
        flag = " ⚠️ NON-UNIFORM" if chi2_dc > 2 * df else " (uniform)"
        print(f"    Δc_k: n={len(dc)}, chi2={chi2_dc:.2f}{flag}")

# =============================================
# Run on multiple curves
# =============================================
primes_to_test = [1009, 2003, 5003]

for p in primes_to_test:
    if p % 4 != 3 and p % 8 != 5:
        # Need Tonelli-Shanks for sqrt, which we have
        pass
    
    G, order, orbit, lambdas, ck = compute_orbit_and_ck(p)
    test_ck_vs_bits(p, G, order, orbit, lambdas, ck)
    
    print(f"\n{'='*60}")
    print(f"SUMMARY for p={p}")
    print(f"{'='*60}")

print("\n\n" + "="*60)
print("FINAL VERDICT")
print("="*60)
print("""
If ANY test above shows ⚠️ SIGNAL or ⚠️ SIGNIFICANT:
  → There IS structure in c_k that correlates with k
  → This is a potential ECDLP shortcut
  → Next: exploit the correlation to reduce search space

If ALL tests show no signal:
  → c_k is statistically independent of k
  → The barrier "mod p destroys positional info" holds
  → Must try other approaches (N2, N3, or accept O(√n))
""")
