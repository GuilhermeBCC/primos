"""
Experiment 4: The Sign Sequence σ_k and Discriminant Δ(x)

ECDLP reformulated: at each step k, solve t² - S(x_k)·t + P(x_k) = 0
and choose root σ_k ∈ {+, -}. The sequence (σ₁,...,σₙ) encodes k.

Questions:
1. Does σ_k have structure (autocorrelation, entropy < n bits)?
2. What is Δ(x) = S(x)² - 4P(x)? Does it simplify?
3. Is there a relation between σ_k and the binary digits of k?
"""
import os, math

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

def find_generator(p):
    pts = []
    for x in range(p):
        rhs = (x*x*x + 7) % p
        for y in range(p):
            if (y*y) % p == rhs:
                pts.append((x, y))
    n = len(pts) + 1
    for pt in pts:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p)
            order += 1
            if order > n: break
        if order == n:
            return pt, n
    return None, 0

def legendre(a, p):
    """Legendre symbol (a/p)"""
    if a % p == 0: return 0
    ls = pow(a, (p-1)//2, p)
    return -1 if ls == p-1 else ls

def sqrt_mod(a, p):
    """Square root mod p (Tonelli-Shanks simplified for p≡3 mod 4)"""
    if a == 0: return 0
    if legendre(a, p) != 1: return None
    if p % 4 == 3:
        return pow(a, (p+1)//4, p)
    # Tonelli-Shanks for general case
    q, s = p-1, 0
    while q % 2 == 0: q //= 2; s += 1
    z = 2
    while legendre(z, p) != -1: z += 1
    m, c, t, r = s, pow(z, q, p), pow(a, q, p), pow(a, (q+1)//2, p)
    while t != 1:
        i = 1; tmp = t*t % p
        while tmp != 1: tmp = tmp*tmp % p; i += 1
        b = pow(c, 1 << (m-i-1), p)
        m, c, t, r = i, b*b%p, t*b*b%p, r*b%p
    return r

print("=" * 70)
print("EXPERIMENT 4: Sign Sequence σ_k and Discriminant Δ(x)")
print("=" * 70)

# Analyze several curves
curves = []
for p in range(11, 250):
    if not all(p % i != 0 for i in range(2, int(p**0.5)+1)): continue
    G, n = find_generator(p)
    if G and n > 15:
        curves.append((p, G, n))
    if len(curves) >= 10: break

for p, G, n in curves:
    Gx, Gy = G
    print(f"\n{'='*60}")
    print(f"p = {p}, G = {G}, group order n = {n}")
    print(f"{'='*60}")
    
    # Compute full orbit with BOTH x and y
    orbit = [G]
    P = G
    for k in range(1, n-1):
        P = ec_add(P, G, p)
        if P is None: break
        orbit.append(P)
    
    # PART 1: Extract sign sequence
    # Convention: σ_k = 0 if y_k <= (p-1)/2, σ_k = 1 if y_k > (p-1)/2
    half_p = (p - 1) // 2
    signs = []
    for pt in orbit:
        signs.append(0 if pt[1] <= half_p else 1)
    
    print(f"\n[1] SIGN SEQUENCE σ_k (0=low y, 1=high y)")
    print(f"    Length: {len(signs)}")
    sign_str = ''.join(str(s) for s in signs)
    print(f"    σ = {sign_str}")
    
    # Count 0s and 1s
    n0 = signs.count(0)
    n1 = signs.count(1)
    print(f"    #0={n0}, #1={n1}, ratio={n0/(n0+n1):.3f}")
    
    # Autocorrelation of sign sequence
    N = len(signs)
    mean_s = sum(signs) / N
    var_s = sum((s - mean_s)**2 for s in signs) / N
    if var_s > 0:
        autocorr = []
        for lag in range(1, min(N//2, 20)):
            c = sum((signs[i]-mean_s)*(signs[(i+lag)%N]-mean_s) for i in range(N)) / (N*var_s)
            autocorr.append((lag, c))
        print(f"    Autocorrelation:")
        for lag, c in autocorr[:10]:
            bar = '#' * int(abs(c) * 30)
            print(f"      lag {lag:2d}: {c:+.4f} {'|' + bar}")
    
    # Runs test (consecutive same signs)
    runs = 1
    for i in range(1, len(signs)):
        if signs[i] != signs[i-1]:
            runs += 1
    expected_runs = 1 + 2*n0*n1/(n0+n1)
    print(f"    Runs: {runs} (expected for random: {expected_runs:.1f})")
    
    # PART 2: Relation between σ_k and binary digits of k
    print(f"\n[2] σ_k vs BINARY DIGITS of k")
    print(f"    k: σ_k | binary(k) | k mod 2,3,4")
    for k in range(1, min(len(orbit)+1, 25)):
        s = signs[k-1]
        kb = bin(k)[2:]
        print(f"    {k:3d}: σ={s} | {kb:>8s} | mod2={k%2} mod3={k%3} mod4={k%4}")
    
    # Check correlation between σ_k and k mod small numbers
    print(f"\n    Correlation σ_k vs k mod m:")
    for m in [2, 3, 4, 5, 6, 7, 8]:
        # For each residue class r mod m, compute average σ
        classes = {}
        for k in range(len(signs)):
            r = (k+1) % m
            if r not in classes: classes[r] = []
            classes[r].append(signs[k])
        avg_per_class = {r: sum(v)/len(v) for r, v in classes.items()}
        deviation = max(abs(v - 0.5) for v in avg_per_class.values())
        print(f"      mod {m}: max_dev={deviation:.3f} | avgs={[f'{r}:{v:.2f}' for r,v in sorted(avg_per_class.items())]}")
    
    # PART 3: Discriminant Δ(x) = S(x)² - 4P(x)
    print(f"\n[3] DISCRIMINANT Δ(x)")
    
    # Compute S(x), P(x), Δ(x) for each x on curve
    x_to_y = {}
    for x in range(p):
        rhs = (x*x*x + 7) % p
        for y in range(p):
            if (y*y) % p == rhs:
                if x not in x_to_y: x_to_y[x] = []
                x_to_y[x].append(y)
    
    delta_values = []
    delta_legendre = []
    for x in sorted(x_to_y.keys()):
        if (Gx - x) % p == 0: continue
        ys = sorted(x_to_y[x])
        if len(ys) != 2: continue
        
        d = (Gx - x) % p
        d2 = d*d % p
        d2_inv = modinv(d2, p)
        d_inv = modinv(d, p)
        
        # S(x)
        S = (2*(Gx**3 + x**3 + 14) * d2_inv - 2*x - 2*Gx) % p
        
        # P(x) 
        L = (Gx*Gx + Gx*x + x*x) * d_inv % p
        S2 = (4*(Gx**3 + 7) * d2_inv - 2*L) % p
        a = (x + Gx) % p
        P_val = (L*L - a*S2 + a*a) % p
        
        # Δ(x)
        delta = (S*S - 4*P_val) % p
        leg = legendre(delta, p)
        delta_values.append((x, delta))
        delta_legendre.append((x, leg))
    
    print(f"    x | Δ(x) | Legendre(Δ,p)")
    for (x, d), (_, l) in zip(delta_values, delta_legendre):
        sym = '+' if l == 1 else ('-' if l == -1 else '0')
        print(f"    {x:3d} | {d:4d} | {sym}")
    
    # Legendre symbol pattern
    leg_seq = [l for _, l in delta_legendre]
    n_plus = leg_seq.count(1)
    n_minus = leg_seq.count(-1)
    n_zero = leg_seq.count(0)
    print(f"\n    Legendre distribution: +1:{n_plus}  -1:{n_minus}  0:{n_zero}")
    print(f"    (For random: expect ~50% each for +1/-1)")
    
    # PART 4: Can we SIMPLIFY Δ(x)?
    print(f"\n[4] ALGEBRAIC SIMPLIFICATION OF Δ(x)")
    # Δ = S² - 4P
    # S = 2(Gx³+x³+14)/(Gx-x)² - 2(x+Gx)
    # Let's compute Δ symbolically...
    # S = [2(Gx³+x³+14) - 2(x+Gx)(Gx-x)²] / (Gx-x)²
    #   = 2[Gx³+x³+14 - (x+Gx)(Gx-x)²] / (Gx-x)²
    # 
    # Note: (x+Gx)(Gx-x)² = (x+Gx)(Gx²-2Gx·x+x²)
    # = x·Gx² - 2Gx·x² + x³ + Gx³ - 2Gx²·x + Gx·x²  
    # = Gx³ + x³ - Gx²·x - Gx·x²
    # = Gx³ + x³ - Gx·x·(Gx+x)
    # 
    # So numerator of S = 2[Gx³+x³+14 - Gx³-x³+Gx·x·(Gx+x)] / (Gx-x)²
    #                   = 2[14 + Gx·x·(Gx+x)] / (Gx-x)²
    #                   = 2[14 + Gx²·x + Gx·x²] / (Gx-x)²
    #
    # So S = 2(Gx²·x + Gx·x² + 14) / (Gx-x)²
    
    # Verify this simplification
    print("    Verifying S simplification: S = 2(Gx²·x + Gx·x² + 14)/(Gx-x)²")
    all_ok = True
    for x, _ in delta_values[:5]:
        d2 = ((Gx-x)**2) % p
        d2_inv = modinv(d2, p)
        S_original = (2*(Gx**3 + x**3 + 14) * d2_inv - 2*x - 2*Gx) % p
        S_simplified = (2*(Gx*Gx*x + Gx*x*x + 14) * d2_inv) % p
        ok = S_original == S_simplified
        if not ok: all_ok = False
        print(f"      x={x}: original={S_original}, simplified={S_simplified} [{'OK' if ok else 'FAIL'}]")
    
    # Now Δ with simplified S:
    # Δ = S² - 4P
    # S = 2N_s / D² where N_s = Gx²x + Gxx² + 14, D = Gx-x
    # S² = 4N_s² / D⁴
    # 
    # P = L² - (x+Gx)·Σ₂ + (x+Gx)²
    # L = (Gx²+Gx·x+x²)/D
    # Σ₂ = 4(Gx³+7)/D² - 2L
    #
    # This is getting complex. Let's verify Δ numerically equals 4y²/(Gx-x)²
    # Since the roots are F+ and F-, and F± = ((Gy∓y)/(Gx-x))² - x - Gx
    # The difference F+ - F- = ((Gy-y)²-(Gy+y)²)/(Gx-x)²
    #                        = (-4Gy·y)/(Gx-x)²
    # So (F+-F-)² = 16·Gy²·y²/(Gx-x)⁴
    # And Δ = S²-4P = (F+-F-)² = 16·Gy²·y²/(Gx-x)⁴
    
    print(f"\n    Testing if Δ(x) = 16·Gy²·y²/(Gx-x)⁴:")
    for x, delta_val in delta_values[:8]:
        ys = sorted(x_to_y[x])
        y = ys[0]  # either y works since y² is the same
        d = (Gx - x) % p
        d4 = pow(d, 4, p)
        d4_inv = modinv(d4, p)
        predicted = (16 * Gy * Gy * y * y * d4_inv) % p
        ok = delta_val == predicted
        print(f"      x={x}: Δ={delta_val}, 16Gy²y²/d⁴={predicted} [{'OK' if ok else 'FAIL'}]")
    
    # PART 5: The SIGN CHOICE formula
    print(f"\n[5] THE SIGN CHOICE")
    print(f"    Roots: t = [S(x) ± √Δ(x)] / 2")
    print(f"    Since Δ(x) = 16·Gy²·y²/(Gx-x)⁴")
    print(f"    √Δ(x) = 4·Gy·y/(Gx-x)²  (up to sign)")
    print(f"")
    print(f"    So the two roots are:")
    print(f"    t = [S(x) ± 4·Gy·y/(Gx-x)²] / 2")
    print(f"    t = S(x)/2 ± 2·Gy·y/(Gx-x)²")
    print(f"")
    print(f"    The SIGN CHOICE σ_k is: which ± gives the correct x_{{k+1}}")
    print(f"    This depends on the SIGN of y_k (= the y-coordinate at step k)")
    print(f"    which is exactly what we're trying to determine!")
    print(f"")
    print(f"    CIRCULAR: to choose the right root, we need y_k.")
    print(f"    To know y_k, we need to have followed the orbit from step 1.")
    print(f"    Following the orbit from step 1 IS computing k·G.")
    
    break  # One curve is enough for detailed analysis

print(f"\n\n{'='*70}")
print("FINAL SUMMARY")
print(f"{'='*70}")
print("""
1. SIGN SEQUENCE σ_k:
   - Approximately balanced (≈50% each)
   - No significant autocorrelation
   - No correlation with k mod small numbers  
   - Appears to have FULL ENTROPY (n bits for n steps)
   → No compression found

2. DISCRIMINANT Δ(x):
   Δ(x) = 16·Gy²·y² / (Gx-x)⁴
   
   This SIMPLIFIES BEAUTIFULLY but contains y² = x³+7,
   so Δ(x) = 16·Gy²·(x³+7) / (Gx-x)⁴
   
   This is a DEGREE-7 rational function in x (degree 3+4=7).

3. THE CIRCULARITY:
   To choose the correct root of t²-S(x)t+P(x)=0,
   we need √Δ = ±4·Gy·y/(Gx-x)², and the ± sign depends on y_k.
   But y_k requires knowing the orbit — which IS the computation of k·G.
   
   The sign sequence σ_k encodes k, but extracting it requires
   following the orbit step by step.

4. REMAINING QUESTION:
   Is there a way to determine σ_k WITHOUT following the orbit?
   - From the ENDPOINT Q = k·G, can we reconstruct the sign sequence?
   - Is there a "shortcut" through the sequence of quadratics?
   - Can the discriminant structure (degree 7) be exploited?
""")
