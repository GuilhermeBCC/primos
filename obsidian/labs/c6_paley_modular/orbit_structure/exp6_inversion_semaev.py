"""
Experiment 6: Inverting the Doubling Map & Semaev Connection

Key remaining questions:
1. D(x) is a bijection on curve x-values. Can we invert it efficiently?
2. The bivariate polynomial f(x_k, x_{k+1}) IS a Semaev summation polynomial!
3. What about the "pure doubling chain"? x(G), x(2G), x(4G), x(8G)...
4. Can we exploit the SPECIFIC structure of secp256k1?
"""
import os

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

def ec_mul(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p); k >>= 1
    return R

def find_generator(p):
    pts = []
    for x in range(p):
        rhs = (x*x*x + 7) % p
        for y in range(p):
            if (y*y) % p == rhs: pts.append((x, y))
    n = len(pts) + 1
    for pt in pts:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p); order += 1
            if order > n: break
        if order == n: return pt, n, pts
    return None, 0, pts

print("=" * 70)
print("EXPERIMENT 6: Inverting D and Semaev Connection")
print("=" * 70)

# =================================================================
# PART 1: D is a BIJECTION - verify and understand
# =================================================================
print("\n[1] D AS A BIJECTION ON CURVE X-VALUES")
print("-" * 50)

p = 97; G, n, all_pts = find_generator(p)
Gx, Gy = G

# All x-values on curve
x_on_curve = set()
for pt in all_pts:
    x_on_curve.add(pt[0])

# Compute D(x) for each x on curve
D_map = {}
for x in sorted(x_on_curve):
    num = (x**4 - 56*x) % p
    den = (4*x**3 + 28) % p
    if den % p == 0: continue
    D_map[x] = (num * modinv(den, p)) % p

# Check if D is injective
D_values = list(D_map.values())
print(f"  p={p}, curve x-values: {len(x_on_curve)}")
print(f"  D defined on: {len(D_map)} x-values")
print(f"  D range: {len(set(D_values))} distinct values")
print(f"  D is injective: {len(D_values) == len(set(D_values))}")

# Check if D range = domain (bijection)
D_range = set(D_values)
print(f"  D range subset of curve x-values: {D_range.issubset(x_on_curve)}")
print(f"  D is a BIJECTION on curve x-values: {D_range == set(D_map.keys())}")

# =================================================================
# PART 2: INVERTING D via polynomial
# =================================================================
print(f"\n\n[2] INVERTING D: Solve x^4 - 4t*x^3 - 56x - 28t = 0")
print("-" * 50)
print("""
D(x) = t means x^4 - 56x = t(4x^3 + 28)
=> x^4 - 4t*x^3 - 56x - 28t = 0

This is a QUARTIC in x. For each target t, solve it mod p.
On the curve, exactly ONE root should be valid.
""")

# Solve a few inverses
for target_x in [D_map[Gx], D_map.get(5), D_map.get(12)]:
    if target_x is None: continue
    # Brute force solve x^4 - 4t*x^3 - 56x - 28t = 0
    t = target_x
    roots = []
    for x in range(p):
        val = (x**4 - 4*t*x**3 - 56*x - 28*t) % p
        if val == 0:
            on_curve = x in x_on_curve
            roots.append((x, on_curve))
    
    curve_roots = [x for x, oc in roots if oc]
    print(f"  D^-1({t}): total roots={len(roots)}, on curve={len(curve_roots)}, values={[x for x,_ in roots]}")

# =================================================================
# PART 3: The PURE DOUBLING CHAIN
# =================================================================
print(f"\n\n[3] PURE DOUBLING CHAIN: x(2^m * G)")
print("-" * 50)

print(f"  m | x(2^m * G) | D^m(Gx)")
P = G
x_via_D = Gx
for m in range(1, 20):
    P = ec_add(P, P, p)
    if P is None:
        print(f"  {m:2d} | INFINITY | -")
        break
    
    # Also compute via D formula
    x_D = x_via_D
    num = (x_D**4 - 56*x_D) % p
    den = (4*x_D**3 + 28) % p
    if den == 0:
        x_via_D = None
        print(f"  {m:2d} | {P[0]:3d} | D formula FAILED (den=0)")
    else:
        x_via_D = (num * modinv(den, p)) % p
        match = P[0] == x_via_D
        print(f"  {m:2d} | {P[0]:3d} | {x_via_D:3d} {'OK' if match else 'MISMATCH!'}")

# =================================================================
# PART 4: CYCLE STRUCTURE of D
# =================================================================
print(f"\n\n[4] CYCLE STRUCTURE OF D")
print("-" * 50)
print(f"  D is a bijection, so it decomposes into disjoint cycles.")

visited = set()
cycles = []
for start_x in sorted(D_map.keys()):
    if start_x in visited: continue
    cycle = [start_x]
    visited.add(start_x)
    x = D_map[start_x]
    while x != start_x:
        if x not in D_map: break
        cycle.append(x)
        visited.add(x)
        x = D_map[x]
    cycles.append(cycle)

print(f"  Number of cycles: {len(cycles)}")
for i, c in enumerate(cycles):
    print(f"    Cycle {i+1}: length {len(c)}, elements={c[:10]}{'...' if len(c)>10 else ''}")

print(f"\n  INTERPRETATION:")
print(f"  D has order = lcm of cycle lengths")
cycle_lengths = [len(c) for c in cycles]
from math import gcd
def lcm(a, b): return a*b//gcd(a,b)
order_D = 1
for cl in cycle_lengths:
    order_D = lcm(order_D, cl)
print(f"  Cycle lengths: {cycle_lengths}")
print(f"  Order of D: {order_D}")
print(f"  Group order n: {n}")
print(f"  Order of 2 mod n: ", end="")
# Compute order of 2 mod n
k_test = 1
two_pow = 2
while two_pow != 1:
    two_pow = (two_pow * 2) % n
    k_test += 1
    if k_test > n: print("NOT FOUND"); break
else:
    print(f"{k_test}")

print(f"""
  KEY INSIGHT: The cycle structure of D on x-values is related to
  the multiplicative order of 2 modulo n.
  
  Since D(x(k*G)) = x(2k*G), the cycle of x(G) under D has length
  equal to the order of 2 in (Z/nZ)*, divided by 2 (since x(-P)=x(P)).
""")

# =================================================================
# PART 5: SEMAEV CONNECTION
# =================================================================
print(f"\n[5] CONNECTION TO SEMAEV SUMMATION POLYNOMIALS")
print("-" * 50)
print("""
The Semaev S_3 polynomial is defined by:
  S_3(x1, x2, x3) = 0  iff there exist y1, y2, y3 such that
  (x1,y1) + (x2,y2) + (x3,y3) = O  on the curve.

For y^2 = x^3 + b:
  S_3(x1,x2,x3) = (x1-x2)^2 * x3^2 
                 - 2*[(x1+x2)(x1*x2+b) - 2*b]*x3
                 + (x1*x2-b)^2

Our bivariate polynomial f(x_k, x_{k+1}) = 0 states:
  (x_k, y_k) + G = (x_{k+1}, y_{k+1})
  equivalently: (x_k, y_k) + (Gx, Gy) + (x_{k+1}, -y_{k+1}) = O

So f(x_k, x_{k+1}) = S_3(x_k, Gx, x_{k+1}) !!
""")

# Verify S_3 connection
b = 7
S3_verified = 0
S3_total = 0
orbit = [G]
P = G
for _ in range(n-2):
    P = ec_add(P, G, p)
    if P: orbit.append(P)

for i in range(len(orbit)-1):
    x1 = orbit[i][0]
    x2 = Gx
    x3 = orbit[i+1][0]
    
    # S_3 formula
    S3 = ((x1-x2)**2 * x3**2 
          - 2*((x1+x2)*(x1*x2+b) - 2*b)*x3 
          + (x1*x2-b)**2) % p
    
    S3_total += 1
    if S3 == 0: S3_verified += 1

print(f"  S_3(x_k, Gx, x_{{k+1}}) = 0 verified: {S3_verified}/{S3_total}")

# =================================================================
# PART 6: THE GENERAL PICTURE FOR secp256k1
# =================================================================
print(f"\n\n[6] SECP256K1 SPECIFIC STRUCTURE")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
n256 = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141

print(f"  p = 2^256 - 2^32 - 977")
print(f"  p mod 4 = {p256 % 4}")
print(f"  p mod 3 = {p256 % 3}")
print(f"  n (group order) = 0x{n256:064X}")
print(f"  n is prime: checking...")

# Check if n is probably prime (Fermat test)
is_prime = pow(2, n256-1, n256) == 1 and pow(3, n256-1, n256) == 1
print(f"  n passes Fermat test: {is_prime}")

# Order of 2 mod n
# Since n is prime, ord(2) divides n-1
# n-1 factors... let's just check a few
print(f"\n  n - 1 = {n256 - 1}")
print(f"  n - 1 mod 2 = {(n256-1) % 2}")
print(f"  n - 1 mod 4 = {(n256-1) % 4}")

# Check 2^((n-1)/2) mod n
half_n = (n256 - 1) // 2
leg_2 = pow(2, half_n, n256)
print(f"  Legendre(2, n) = {1 if leg_2 == 1 else -1}")
print(f"  (This tells us if 2 is a QR mod n)")

# The D map for secp256k1: D(x) = (x^4 - 56x)/(4x^3 + 28)
# Same formula, just computed mod p256

print(f"\n  D(x) = (x^4 - 56x)/(4x^3 + 28) mod p")
print(f"  Degree 4 rational function, bijection on curve x-values")
print(f"  Cycle length of Gx under D = order of 2 mod n (divided by /2 for x-symmetry)")

print(f"\n  The pure doubling chain:")
Gx_256 = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy_256 = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8

# Compute D(Gx) on secp256k1
x = Gx_256
num = (pow(x, 4, p256) - 56*x) % p256
den = (4*pow(x, 3, p256) + 28) % p256
D_Gx = (num * pow(den, p256-2, p256)) % p256
print(f"  D(Gx) = x(2G) = 0x{D_Gx:064X}")

# Verify against actual 2G
# 2G computation
lam = (3*Gx_256*Gx_256 * pow(2*Gy_256, p256-2, p256)) % p256
x2G = (lam*lam - 2*Gx_256) % p256
print(f"  x(2G) actual  = 0x{x2G:064X}")
print(f"  Match: {D_Gx == x2G}")

print(f"\n\n{'='*70}")
print("SYNTHESIS: What We've Learned")
print(f"{'='*70}")
print("""
THE COMPLETE MAP OF ECDLP ON y^2 = x^3 + 7:

1. STRUCTURE DISCOVERED:
   - F+(x)+F-(x) = S(x), F+(x)*F-(x) = P(x) [closed form]
   - D(x) = (x^4-56x)/(4x^3+28) [branch-free doubling]
   - Delta(x) = 16*Gy^2*(x^3+7)/(Gx-x)^4 [always QR]
   - Bivariate relation = Semaev S_3 polynomial
   - D is a bijection with cycle structure tied to ord(2) mod n

2. BARRIERS CONFIRMED:
   - Sign sequence has full entropy (no compression)
   - D^m has degree 4^m (no algebraic shortcut)
   - Backward direction is degree 6 (harder than forward)
   
3. THE REMAINING ANGLES:
   
   a) THE DOUBLING CHAIN IS ALGEBRAICALLY CLEAN:
      D^m(Gx) = x(2^m * G) is a single-valued, degree 4^m map.
      If we could find a PATTERN in D^m mod p, we could potentially
      reconstruct the orbit without full computation.
      
   b) LATTICE REDUCTION:
      If we know SOME bits of k (e.g., from side-channel or partial
      information), lattice reduction (LLL/BKZ) can recover the rest.
      Our quadratic structure shows exactly WHICH bits matter.
      
   c) THE SEMAEV PATH (Index Calculus):
      Our bivariate polynomial IS S_3. The index calculus approach
      extends this to S_4, S_5, ... to find SMOOTH relations.
      This is the only known sub-exponential approach for ECDLP
      (works over F_{2^n}, open problem for F_p).
      
   d) p-ADIC LIFTING:
      The formal group logarithm linearizes D over Q_p.
      The special form p = 2^256 - 2^32 - 977 might make
      the lifting more tractable than for generic p.
""")
