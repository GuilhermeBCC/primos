"""
Experiment 9: Smoothness of x(k*G) — The Index Calculus Connection

Our CRT/primorial analysis showed that x(k*G) mod q is ~uniform.
But there's one MORE thing the wheel can tell us:

When is x(k*G) itself SMOOTH (all prime factors <= B)?

If we can find enough k values where x(k*G) is B-smooth,
we get RELATIONS in the index calculus sense.

This is the Semaev/Gaudry approach adapted to our context.

Also: instead of looking at x(k*G) on the real secp256k1,
let's look at SMALL curves where we can see the full picture.
"""
import os
from math import gcd, log2
from functools import reduce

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

def factor_small(n, bound=100):
    """Factor n using trial division up to bound"""
    if n == 0: return [(0, 1)]
    if n < 0: n = -n
    factors = []
    for p in range(2, bound+1):
        while n % p == 0:
            factors.append(p)
            n //= p
    if n > 1:
        factors.append(n)  # remaining large factor
    return factors

def is_smooth(n, B):
    """Check if n is B-smooth (all prime factors <= B)"""
    if n == 0: return True
    if n < 0: n = -n
    for p in range(2, B+1):
        while n % p == 0:
            n //= p
    return n == 1

print("=" * 70)
print("EXP 9: SMOOTHNESS & INDEX CALCULUS CONNECTION")
print("=" * 70)

# =================================================================
# PART 1: Smoothness of x(k*G) on small curves
# =================================================================
print("\n[1] SMOOTHNESS ON SMALL CURVES")
print("-" * 50)

# Use a medium-sized prime to have interesting factorizations
p = 1009  # Small enough to brute-force generators

# Find points on y^2 = x^3 + 7 mod p
pts = []
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs:
            pts.append((x, y))

n_pts = len(pts) + 1  # group order
print(f"p = {p}, |E(F_p)| = {n_pts}, points on curve: {len(pts)}")

# Find generator
G = None
for pt in pts:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p)
        order += 1
        if order > n_pts: break
    if order == n_pts:
        G = pt
        break

if G is None:
    print("No generator found, trying subgroup...")
    # Use first point with large order
    best_order = 0
    for pt in pts[:50]:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p)
            order += 1
            if order > n_pts: break
        if order > best_order:
            best_order = order
            G = pt
    n_pts = best_order

print(f"Generator G = {G}, order = {n_pts}")

# Compute full orbit
orbit = []
P = G
for k in range(1, min(n_pts, 1001)):
    orbit.append((k, P[0], P[1]))
    P = ec_add(P, G, p)

# Check smoothness for various bounds B
print(f"\nSmoothness analysis of x(k*G) for k=1..{len(orbit)}:")
for B in [5, 10, 20, 50, 100]:
    smooth_count = 0
    smooth_ks = []
    for k, x, y in orbit:
        if is_smooth(x, B):
            smooth_count += 1
            if len(smooth_ks) < 8:
                smooth_ks.append((k, x, factor_small(x, B)))
    
    # Expected: prob that random number in [0, p) is B-smooth
    # Dickman's rho: roughly u^{-u} where u = log(p)/log(B)
    u = log2(p) / log2(B) if B > 1 else float('inf')
    # Rough approximation
    
    print(f"\n  B={B:3d}: {smooth_count}/{len(orbit)} are B-smooth "
          f"({smooth_count/len(orbit):.1%})")
    print(f"    u = log(p)/log(B) = {u:.2f}")
    for k, x, facts in smooth_ks:
        print(f"    k={k:4d}: x={x:4d} = {' * '.join(str(f) for f in facts)}")

# =================================================================
# PART 2: The FULL relation matrix for index calculus
# =================================================================
print(f"\n\n[2] INDEX CALCULUS RELATION MATRIX")
print("-" * 50)

B = 20  # smoothness bound
factor_base = [q for q in range(2, B+1) if all(q % i != 0 for i in range(2, q))]
print(f"Factor base (primes <= {B}): {factor_base}")
print(f"|FB| = {len(factor_base)}")

# Find all k where x(k*G) is B-smooth
relations = []
for k, x, y in orbit:
    if x == 0: continue
    if is_smooth(x, B):
        # Express x as product of factor base primes
        exponents = []
        temp = x
        for q in factor_base:
            e = 0
            while temp % q == 0:
                temp //= q
                e += 1
            exponents.append(e)
        if temp == 1:  # fully factored
            relations.append((k, x, exponents))

print(f"\nFound {len(relations)} relations (need >= {len(factor_base)} = |FB|)")
print(f"\nFirst 15 relations:")
print(f"  {'k':>5s} {'x':>5s} | {' '.join(f'{q:>3d}' for q in factor_base)}")
print(f"  {'---':>5s} {'---':>5s} | {' '.join('---' for _ in factor_base)}")
for k, x, exp in relations[:15]:
    print(f"  {k:5d} {x:5d} | {' '.join(f'{e:3d}' for e in exp)}")

# =================================================================
# PART 3: NOW on secp256k1 — how smooth are x(k*G)?
# =================================================================
print(f"\n\n[3] SMOOTHNESS ON SECP256K1")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G256 = (Gx, Gy)

# Compute first 500 orbit points and check smoothness
print(f"Computing first 500 orbit points on secp256k1...")
orbit256 = []
P = G256
for k in range(1, 501):
    orbit256.append((k, P[0]))
    P = ec_add(P, G256, p256)

# Factor the smallest x values
print(f"\n  Smallest x(k*G) values:")
sorted_by_x = sorted(orbit256, key=lambda t: t[1])[:10]
for k, x in sorted_by_x:
    bits = x.bit_length()
    # Try to factor with small primes
    factors = []
    temp = x
    for q in range(2, 1000):
        while temp % q == 0:
            factors.append(q)
            temp //= q
    remaining_bits = temp.bit_length()
    print(f"  k={k:4d}: x has {bits} bits, "
          f"small factors: {factors if factors else 'NONE'}, "
          f"remaining: {remaining_bits} bits")

# How many have small factors at all?
print(f"\n  How many x(k*G) are divisible by small primes?")
for q in [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]:
    count = sum(1 for _, x in orbit256 if x % q == 0)
    print(f"    div by {q:2d}: {count}/500 ({count/500:.1%}), expected: {1/q:.1%}")

# Smoothness check
print(f"\n  B-smoothness of x(k*G) (256-bit numbers!):")
for B in [100, 1000]:
    smooth = 0
    for k, x in orbit256:
        temp = x
        for q in range(2, B+1):
            while temp % q == 0:
                temp //= q
        if temp == 1:
            smooth += 1
    
    u = 256 / log2(B) if B > 1 else 0
    print(f"    B={B}: {smooth}/500 smooth (u={u:.1f})")
    print(f"    (For 256-bit numbers with B={B}, probability ~ 2^{-int(u*log2(u)) if u > 1 else 0})")

# =================================================================
# PART 4: BABY-STEP GIANT-STEP with CRT acceleration
# =================================================================
print(f"\n\n[4] CRT-ASSISTED SEARCH: Can CRT narrow the search?")
print("-" * 50)
print("""
The CRT tells us that for a target Q = k*G:
  k mod 2 is determined by x(Q) mod ... (but it's not!)

Actually, since x(k*G) mod q is ~uniform in k:
  Knowing x(Q) mod q gives NO information about k mod q.
  
This is because the map k -> x(k*G) mod q is NOT a homomorphism.
It's a complex nonlinear map.

BUT: what if we build a LOOKUP TABLE?
For each prime q, compute the map f_q: Z/nZ -> Z/qZ defined by
f_q(k) = x(k*G) mod q.

This map has period dividing n. If we store f_q for all k mod m
(for small m), we can use CRT to narrow the search.

The problem: storing f_q for k mod m requires computing m multiples of G.
For m = 2^67, this is exactly as hard as the original problem!
""")

# But let's see if the map has SHORT PERIOD in k
# i.e., is there m << n such that x(k*G) mod q = x((k+m)*G) mod q for all k?
print("Testing: does x(k*G) mod q have short period in k?")

# Use the first 500 orbit points
for q in [2, 3, 5, 7, 11, 13]:
    seq = [x % q for _, x in orbit256]
    
    # Check for period
    found = None
    for per in range(1, 251):
        is_per = True
        for i in range(per, min(per + 200, len(seq))):
            if seq[i] != seq[i - per]:
                is_per = False
                break
        if is_per:
            found = per
            break
    
    if found:
        print(f"  mod {q:2d}: PERIOD = {found} in k!")
    else:
        print(f"  mod {q:2d}: no period <= 250 in k")

print(f"\n\n{'='*70}")
print("EXPERIMENT 9 CONCLUSIONS")
print(f"{'='*70}")
print("""
1. SMALL CURVES: x(k*G) CAN be B-smooth, and we CAN build
   an index calculus relation matrix. This works when p is small.

2. SECP256K1: x(k*G) is a 256-bit number. Finding B-smooth values
   requires B ~ 2^20+ and the probability is astronomically small
   (Dickman's rho with u ~ 256/20 ~ 13 gives ~2^{-50}).

3. CRT NARROWING: The map k -> x(k*G) mod q has NO short period
   in k. Cannot use CRT to narrow the ECDLP search space.

4. THE FUNDAMENTAL BARRIER:
   - For PRIMES: the sieve IS the structure (primorial works)
   - For EC ORBITS: the group law is nonlinear in coordinates
     → projections to small moduli lose all information about k
     → only the FULL 256-bit value carries information
     
5. WHAT COULD WORK:
   - Index calculus with Semaev polynomials (sub-exponential for F_{2^n})
   - p-adic methods (formal group linearization)
   - Quantum computing (Shor's algorithm)
   - None of these use the primorial structure
""")
