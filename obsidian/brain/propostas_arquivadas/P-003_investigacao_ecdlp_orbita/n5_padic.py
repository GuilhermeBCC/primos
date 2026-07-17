"""
P-ADIC ANALYSIS OF THE ECDLP ORBIT
====================================
The Abel equation Delta(a_k) = c_k * Delta(L_k) was verified in F_p.
Over Q_p, the p-adic numbers, the same equation holds but with
INFINITE precision — the p-adic expansion may reveal structure.

Approach: Compute the orbit MODULO p^n for increasing n.
If the p-adic digits of lambda_k or c_k have structure
(e.g., periodicity, low entropy), this would be exploitable.

Key tests:
1. Lift EC arithmetic to Z/p^n Z (Hensel lifting)
2. Track p-adic digits of lambda_k: lambda_k = d_0 + d_1*p + d_2*p^2 + ...
3. Check if digit sequences d_i(k) have patterns across k
4. Check if the Abel equation simplifies p-adically
"""
import math
from collections import Counter

# =============================================
# EC Arithmetic over Z/p^n (p-adic precision n)
# =============================================
def inv_mod_pn(a, p, n):
    """Inverse of a mod p^n using Hensel lifting.
    Requires gcd(a, p) = 1."""
    mod = p**n
    # Use extended Euclidean or just pow(a, -1, mod) in Python 3.8+
    return pow(a, -1, mod)

def ec_add_pn(P, Q, p, n):
    """Add two points on y^2 = x^3 + 7 mod p^n"""
    mod = p**n
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P[0] % mod, P[1] % mod
    x2, y2 = Q[0] % mod, Q[1] % mod
    
    if x1 == x2:
        if (y1 + y2) % mod == 0:
            return None
        lam = (3 * x1 * x1) * inv_mod_pn(2 * y1, p, n) % mod
    else:
        lam = (y2 - y1) * inv_mod_pn((x2 - x1) % mod, p, n) % mod
    
    x3 = (lam * lam - x1 - x2) % mod
    y3 = (lam * (x1 - x3) - y1) % mod
    return (x3, y3)

def find_generator_pn(p, n):
    """Find generator on y^2 = x^3 + 7 over Z/p^n.
    First find G mod p, then Hensel lift."""
    mod = p**n
    # Find a point mod p first
    for x in range(min(p, 200)):
        rhs = (x*x*x + 7) % p
        if pow(rhs, (p-1)//2, p) != 1: continue
        # Lift to mod p^n
        y = hensel_sqrt(rhs, p, n)
        if y is None: continue
        x_lifted = x  # x is already small
        G = (x_lifted, y)
        # Find order mod p
        Q = G
        order = 0
        for k in range(1, p+2):
            Q = ec_add_pn(Q, G, p, 1)  # order only depends on mod p
            if Q is None:
                order = k + 1
                break
        if order > p // 2:
            return G, order
    return None, 0

def hensel_sqrt(a, p, n):
    """Compute sqrt(a) mod p^n via Hensel lifting."""
    # Start with sqrt mod p
    if p % 4 == 3:
        r = pow(a, (p+1)//4, p)
    else:
        # Tonelli-Shanks for first digit
        Q_val = p - 1; S = 0
        while Q_val % 2 == 0: Q_val //= 2; S += 1
        z = 2
        while pow(z, (p-1)//2, p) != p - 1: z += 1
        M = S; c = pow(z, Q_val, p); t = pow(a, Q_val, p); r = pow(a, (Q_val+1)//2, p)
        while True:
            if t == 1: break
            i = 1; temp = (t*t) % p
            while temp != 1: temp = (temp*temp) % p; i += 1
            b = pow(c, 1 << (M-i-1), p); M = i
            c = (b*b) % p; t = (t*c) % p; r = (r*b) % p
    
    if r * r % p != a % p:
        return None
    
    # Hensel lift: if r^2 = a mod p^k, then
    # r' = r + (a - r^2) / (2r) mod p^{k+1}
    mod = p
    for k in range(1, n):
        mod_next = mod * p
        residue = (a - r * r) % mod_next
        # residue should be divisible by mod (= p^k)
        if residue % mod != 0:
            return None
        correction = (residue // mod) * inv_mod_pn(2 * r, p, 1) % p
        r = (r + correction * mod) % mod_next
        mod = mod_next
    
    return r

def p_adic_digits(x, p, n):
    """Extract p-adic digits: x = d_0 + d_1*p + ... + d_{n-1}*p^{n-1}"""
    digits = []
    for i in range(n):
        digits.append(x % p)
        x //= p
    return digits

# =============================================
# Main p-adic experiment
# =============================================
def padic_orbit_analysis(p, precision=6):
    """Analyze the orbit p-adically with given precision."""
    n = precision
    mod = p**n
    
    G, order = find_generator_pn(p, n)
    if G is None:
        print(f"  No generator found for p={p}")
        return
    
    Gx, Gy = G
    print(f"\n  p={p}, precision=p^{n}={mod}")
    print(f"  G = ({Gx}, {Gy}), order={order}")
    
    # Compute orbit mod p^n
    orbit = [None] * (order + 1)
    orbit[0] = None
    orbit[1] = (Gx % mod, Gy % mod)
    for k in range(2, order):
        orbit[k] = ec_add_pn(orbit[k-1], (Gx % mod, Gy % mod), p, n)
    
    # Compute slopes lambda_k mod p^n
    lambdas = {}
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        d = (Gx - P[0]) % mod
        if d % p == 0: continue  # not invertible
        try:
            lambdas[k] = ((Gy - P[1]) % mod) * inv_mod_pn(d, p, n) % mod
        except:
            continue
    
    # Compute c_k mod p^n
    ck = {}
    for k in range(2, order-1):
        if k in lambdas and k+1 in lambdas:
            ck[k] = (lambdas[k] + lambdas[k+1]) % mod
    
    print(f"  lambdas computed: {len(lambdas)}, c_k computed: {len(ck)}")
    
    # ---- Test 1: p-adic digits of lambda_k ----
    print(f"\n  --- Test 1: p-adic digits of lambda_k ---")
    
    # For each digit position, track the sequence d_i(k) across k
    digit_sequences = {i: [] for i in range(n)}
    ks_used = []
    for k in sorted(lambdas.keys()):
        digits = p_adic_digits(lambdas[k], p, n)
        for i in range(n):
            digit_sequences[i].append(digits[i])
        ks_used.append(k)
    
    for i in range(n):
        seq = digit_sequences[i]
        if not seq: continue
        unique = len(set(seq))
        total = len(seq)
        entropy = 0
        counts = Counter(seq)
        for c in counts.values():
            prob = c / total
            if prob > 0:
                entropy -= prob * math.log2(prob)
        max_entropy = math.log2(min(p, total))
        
        print(f"    digit_{i} (coeff of p^{i}): {unique} unique values, "
              f"H={entropy:.2f}/{max_entropy:.2f} bits")
    
    # ---- Test 2: p-adic digits of c_k ----
    print(f"\n  --- Test 2: p-adic digits of c_k ---")
    
    ck_digit_seqs = {i: [] for i in range(n)}
    for k in sorted(ck.keys()):
        digits = p_adic_digits(ck[k], p, n)
        for i in range(n):
            ck_digit_seqs[i].append(digits[i])
    
    for i in range(n):
        seq = ck_digit_seqs[i]
        if not seq: continue
        unique = len(set(seq))
        total = len(seq)
        entropy = 0
        counts = Counter(seq)
        for c in counts.values():
            prob = c / total
            if prob > 0:
                entropy -= prob * math.log2(prob)
        max_entropy = math.log2(min(p, total))
        
        print(f"    digit_{i}: {unique} unique values, "
              f"H={entropy:.2f}/{max_entropy:.2f} bits")
    
    # ---- Test 3: Correlation between consecutive p-adic digits ----
    print(f"\n  --- Test 3: Correlation between digits d_i(k) and d_i(k+1) ---")
    
    for i in range(min(n, 3)):
        seq = digit_sequences[i]
        if len(seq) < 10: continue
        
        # Transition matrix: P(d_{i}(k+1) = b | d_i(k) = a)
        transitions = Counter()
        marginal = Counter()
        for j in range(len(seq)-1):
            transitions[(seq[j], seq[j+1])] += 1
            marginal[seq[j]] += 1
        
        # Chi-squared test for independence
        total = len(seq) - 1
        chi2 = 0
        for a in range(p):
            for b in range(p):
                obs = transitions.get((a,b), 0)
                exp_a = marginal.get(a, 0) / total
                exp_b = sum(1 for j in range(1, len(seq)) if seq[j] == b) / total
                exp = exp_a * exp_b * total
                if exp > 0:
                    chi2 += (obs - exp)**2 / exp
        
        df = (min(p, len(set(seq))) - 1)**2
        sig = "SIGNIFICANT" if chi2 > 2 * df else "not significant"
        print(f"    digit_{i}: chi2={chi2:.2f}, df={df}, {sig}")
    
    # ---- Test 4: Abel equation p-adically ----
    print(f"\n  --- Test 4: Abel equation in p-adic digits ---")
    print(f"    Recall: lambda_{{k+1}} = -lambda_k + c_k")
    
    # Verify Abel mod p^i for each precision level
    for prec in range(1, n+1):
        mod_i = p**prec
        verified = 0
        total = 0
        for k in sorted(ck.keys()):
            if k not in lambdas or k+1 not in lambdas: continue
            lhs = lambdas[k+1] % mod_i
            rhs = ((-lambdas[k] + ck[k]) % mod_i + mod_i) % mod_i
            if lhs == rhs:
                verified += 1
            total += 1
        
        print(f"    mod p^{prec} (={mod_i}): {verified}/{total} verified")
    
    # ---- Test 5: Do higher p-adic digits carry LESS entropy? ----
    print(f"\n  --- Test 5: Entropy gradient across digits ---")
    entropies_lambda = []
    entropies_ck = []
    for i in range(n):
        seq_l = digit_sequences[i]
        seq_c = ck_digit_seqs[i]
        
        h_l = 0
        if seq_l:
            counts = Counter(seq_l)
            total = len(seq_l)
            for c in counts.values():
                prob = c / total
                if prob > 0: h_l -= prob * math.log2(prob)
        
        h_c = 0
        if seq_c:
            counts = Counter(seq_c)
            total = len(seq_c)
            for c in counts.values():
                prob = c / total
                if prob > 0: h_c -= prob * math.log2(prob)
        
        max_h = math.log2(p)
        entropies_lambda.append(h_l)
        entropies_ck.append(h_c)
        
        bar_l = "#" * int(h_l / max_h * 30)
        bar_c = "#" * int(h_c / max_h * 30)
        print(f"    p^{i}: lambda H={h_l:.3f}/{max_h:.3f} {bar_l}")
        print(f"         c_k    H={h_c:.3f}/{max_h:.3f} {bar_c}")
    
    # Is there a DECREASING trend? (would indicate structure in higher digits)
    if len(entropies_lambda) >= 3:
        trend = entropies_lambda[-1] - entropies_lambda[0]
        if trend < -0.5:
            print(f"\n    ** ENTROPY DECREASING: delta = {trend:.3f} **")
            print(f"    Higher p-adic digits may carry structure!")
        else:
            print(f"\n    Entropy stable across digits (delta={trend:.3f})")

# Run on several primes with increasing precision
print("="*70)
print("P-ADIC ANALYSIS OF ECDLP ORBIT")
print("="*70)

# Use primes where p ≡ 3 mod 4 for easy square roots
for p in [127, 251, 503, 1019]:
    print(f"\n{'='*70}")
    print(f"p = {p}")
    print(f"{'='*70}")
    padic_orbit_analysis(p, precision=5)

print("\n" + "="*70)
print("SUMMARY")
print("="*70)
