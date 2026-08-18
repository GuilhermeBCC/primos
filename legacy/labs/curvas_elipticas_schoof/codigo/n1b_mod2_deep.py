"""
N1b: Deep dive into c_k mod 2 vs k mod 2 correlation
=====================================================
The N1 experiment found a PERSISTENT signal:
  c_k mod 2 correlates with k mod 2, chi2 GROWS with p

This script tests this rigorously across many primes.
"""
import math
from collections import Counter

def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0:
            return None
        lam = (3 * x1 * x1) * inv_mod(2 * y1, p) % p
    else:
        lam = (y2 - y1) * inv_mod(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def tonelli_shanks(n, p):
    if p % 4 == 3:
        return pow(n, (p + 1) // 4, p)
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
        if t == 1: return R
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

def find_generator(p):
    best_G = None
    best_order = 0
    for x in range(min(p, 200)):
        rhs = (x * x * x + 7) % p
        if pow(rhs, (p - 1) // 2, p) != 1:
            continue
        y = tonelli_shanks(rhs, p)
        if y is None:
            continue
        G = (x, y % p)
        Q = G
        for n in range(1, p + 2):
            Q = ec_add(Q, G, p)
            if Q is None:
                order = n + 1
                if order > best_order:
                    best_G = G
                    best_order = order
                break
        if best_order > p // 2:
            break
    return best_G, best_order

def compute_ck_mod_correlation(p):
    """Compute c_k and test mod-q correlation with k"""
    G, order = find_generator(p)
    if G is None or order < 20:
        return None
    
    Gx, Gy = G
    
    # Compute orbit
    orbit = [None] * (order + 1)
    orbit[0] = None
    orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    # Compute c_k = 2*Gy / (Gx - x_{k+1})
    valid = []
    for k in range(2, order - 1):
        if orbit[k+1] is None:
            continue
        x_next = orbit[k+1][0]
        denom = (Gx - x_next) % p
        if denom == 0:
            continue
        c = (2 * Gy) * inv_mod(denom, p) % p
        valid.append((k, c))
    
    results = {'p': p, 'order': order, 'n': len(valid)}
    
    # Test mod q for q = 2, 3, 5, 7
    for q in [2, 3, 5, 7]:
        table = Counter()
        for k, c in valid:
            table[(k % q, c % q)] += 1
        
        N = len(valid)
        chi2 = 0
        for kr in range(q):
            for cr in range(q):
                observed = table.get((kr, cr), 0)
                expected = N / (q * q)
                if expected > 0:
                    chi2 += (observed - expected) ** 2 / expected
        
        df = (q - 1) ** 2
        results[f'chi2_mod{q}'] = chi2
        results[f'df_mod{q}'] = df
    
    # Also test: is c_k itself even/odd dependent on k even/odd?
    c_even_k = [c % 2 for k, c in valid if k % 2 == 0]
    c_odd_k = [c % 2 for k, c in valid if k % 2 == 1]
    
    if c_even_k and c_odd_k:
        frac_even_in_even = sum(1 for x in c_even_k if x == 0) / len(c_even_k)
        frac_even_in_odd = sum(1 for x in c_odd_k if x == 0) / len(c_odd_k)
        results['frac_ck_even_when_k_even'] = frac_even_in_even
        results['frac_ck_even_when_k_odd'] = frac_even_in_odd
        results['parity_bias'] = abs(frac_even_in_even - frac_even_in_odd)
    
    # Test: c_k mod order vs k
    # More subtle: does c_k carry information about the GROUP STRUCTURE?
    # c_k = 2*Gy / (Gx - x_{k+1}) = 2*Gy * (Gx - x_{k+1})^{-1}
    # x_{k+1} = x((k+1)*G)
    # So c_k is determined by x((k+1)*G), which is determined by k+1
    # The question is whether c_k mod q reveals anything about k mod q
    # that isn't just "c_k is a function of k"
    
    # Key insight test: c_k is a DETERMINISTIC function of k
    # (because x_{k+1} is deterministic)
    # So c_k mod q IS a function of k.
    # The question is whether this function has structure (not uniform)
    
    # Let's directly look at the contingency table
    print(f"\np={p}, order={order}, n={len(valid)}")
    
    # Detailed mod 2 table
    t = Counter()
    for k, c in valid:
        t[(k % 2, c % 2)] += 1
    total = len(valid)
    print(f"  mod 2 contingency table:")
    print(f"    k even, c even: {t.get((0,0),0)} ({t.get((0,0),0)/total*100:.1f}%)")
    print(f"    k even, c odd:  {t.get((0,1),0)} ({t.get((0,1),0)/total*100:.1f}%)")
    print(f"    k odd,  c even: {t.get((1,0),0)} ({t.get((1,0),0)/total*100:.1f}%)")
    print(f"    k odd,  c odd:  {t.get((1,1),0)} ({t.get((1,1),0)/total*100:.1f}%)")
    print(f"    chi2={results['chi2_mod2']:.2f} (df=1, critical_5%=3.84)")
    
    # Detailed mod 3 table
    t3 = Counter()
    for k, c in valid:
        t3[(k % 3, c % 3)] += 1
    print(f"  mod 3 chi2={results['chi2_mod3']:.2f} (df=4, critical_5%=9.49)")
    
    # Parity bias
    if 'parity_bias' in results:
        print(f"  Parity bias: {results['parity_bias']:.4f}")
        print(f"    P(c_k even | k even) = {results['frac_ck_even_when_k_even']:.4f}")
        print(f"    P(c_k even | k odd)  = {results['frac_ck_even_when_k_odd']:.4f}")
    
    return results

# Test across many primes
print("="*70)
print("N1b: c_k mod q vs k mod q — Systematic test across primes")
print("="*70)

test_primes = [101, 211, 503, 1009, 2003, 3001, 5003, 7001]

all_results = []
for p in test_primes:
    r = compute_ck_mod_correlation(p)
    if r:
        all_results.append(r)

# Summary table
print("\n" + "="*70)
print("SUMMARY TABLE")
print("="*70)
print(f"{'p':>6} {'order':>6} {'n':>5} | {'chi2_2':>7} {'sig?':>5} | {'chi2_3':>7} {'sig?':>5} | {'bias':>6}")
print("-"*70)
for r in all_results:
    sig2 = "YES" if r['chi2_mod2'] > 3.84 else "no"
    sig3 = "YES" if r['chi2_mod3'] > 9.49 else "no"
    bias = r.get('parity_bias', 0)
    print(f"{r['p']:>6} {r['order']:>6} {r['n']:>5} | "
          f"{r['chi2_mod2']:>7.2f} {sig2:>5} | "
          f"{r['chi2_mod3']:>7.2f} {sig3:>5} | "
          f"{bias:>6.4f}")

# Check if chi2 grows with order (would indicate REAL signal vs noise)
print("\n" + "="*70)
print("GROWTH ANALYSIS: Does chi2_mod2 grow with sample size?")
print("="*70)
print("If chi2 grows ~ n, the correlation is REAL (not noise)")
print("If chi2 stays ~ O(1), it's just statistical fluctuation")
for r in all_results:
    normalized = r['chi2_mod2'] / r['n'] * 1000
    print(f"  p={r['p']:>5}, n={r['n']:>5}: chi2/n*1000 = {normalized:.2f}")

# Check the NATURE of the bias
print("\n" + "="*70)
print("NATURE OF BIAS: What pattern does c_k mod 2 follow?")
print("="*70)
print("If c_k is always determined by k, then c_k mod 2 = f(k) for some f")
print("The question: does f have EXPLOITABLE structure?")
