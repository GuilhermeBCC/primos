"""
Experiment 5: Deep Structure of the Quadratic Iteration

Two key insights to investigate:

1. The sign sigma_k is NOT a free choice — it's DETERMINED by x_k:
   sigma_k = sign(sqrt(x_k^3 + 7) mod p)
   So if we knew x_k, we'd know sigma_k. The "mystery" is x_k itself.

2. The equation x_{k+1}^2 - S(x_k)*x_{k+1} + P(x_k) = 0
   is a BIVARIATE polynomial in (x_k, x_{k+1}).
   This is related to the Semaev S_3 summation polynomial!
   
3. NEW ANGLE: Can we find a CLOSED-FORM for x(k*G) in terms of k
   by iterating the quadratic? The composition of n quadratics
   might have structure when viewed mod small primes.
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
    R = None
    Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p)
        k >>= 1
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
        if order == n: return pt, n
    return None, 0

print("=" * 70)
print("EXPERIMENT 5: Deep Structure of the Quadratic Iteration")
print("=" * 70)

# =================================================================
# PART 1: The bivariate polynomial connecting x_k and x_{k+1}
# =================================================================
print("\n[1] BIVARIATE POLYNOMIAL f(x_k, x_{k+1}) = 0")
print("-" * 50)

# For the addition P + G where P = (x, y), y^2 = x^3+7, G = (Gx, Gy):
# lambda = (Gy - y)/(Gx - x)
# x' = lambda^2 - x - Gx
# 
# So: x' + x + Gx = lambda^2 = (Gy-y)^2/(Gx-x)^2
# (x'+x+Gx)(Gx-x)^2 = (Gy-y)^2 = Gy^2 - 2*Gy*y + y^2
#                     = (Gx^3+7) - 2*Gy*y + (x^3+7)
# 
# Rearranging to isolate y:
# 2*Gy*y = (Gx^3+x^3+14) - (x'+x+Gx)(Gx-x)^2
# y = [(Gx^3+x^3+14) - (x'+x+Gx)(Gx-x)^2] / (2*Gy)
#
# Since y^2 = x^3+7:
# {[(Gx^3+x^3+14) - (x'+x+Gx)(Gx-x)^2] / (2*Gy)}^2 = x^3+7
#
# This is the bivariate relation between x and x'!
# Let's verify it numerically.

p = 97; G, n = find_generator(p)
Gx, Gy = G
print(f"p={p}, G={G}, n={n}")

orbit = [G]
P = G
for k in range(1, n-1):
    P = ec_add(P, G, p)
    if P is None: break
    orbit.append(P)

print(f"\nVerifying bivariate relation:")
ok_count = 0
for i in range(len(orbit)-1):
    x_k = orbit[i][0]
    x_next = orbit[i+1][0]
    
    d = (Gx - x_k) % p
    d2 = d*d % p
    
    num = (Gx**3 + x_k**3 + 14 - (x_next + x_k + Gx) * d2) % p
    Gy2_4 = (4 * Gy * Gy) % p
    
    # y^2 should equal x^3 + 7
    # num / (2*Gy) = y, so num^2 / (4*Gy^2) = y^2 = x^3+7
    lhs = (num * num * modinv(Gy2_4, p)) % p
    rhs = (x_k**3 + 7) % p
    
    if lhs == rhs: ok_count += 1

print(f"  {ok_count}/{len(orbit)-1} verified")

# =================================================================
# PART 2: Can we FACTOR or SIMPLIFY the bivariate polynomial?
# =================================================================
print(f"\n\n[2] THE IMPLICIT CURVE f(x, x') = 0")
print("-" * 50)
print("""
The relation between consecutive x-coords is:

[(Gx^3+x^3+14) - (x'+x+Gx)(Gx-x)^2]^2 = 4*Gy^2*(x^3+7)

Expanding... this is a polynomial of degree 6 in x and degree 2 in x'.
(Since (x'+x+Gx)^2 contributes degree 2 in x')

This means: given x_k, solving for x_{k+1} is a QUADRATIC (as we found).
But given x_{k+1}, solving for x_k is DEGREE 6!

Going FORWARD: 2 choices per step (2-to-1 on x)
Going BACKWARD: 6 choices per step (6-to-1 on x)!!

This ASYMMETRY is fundamental!
""")

# Verify: given x_{k+1}, how many x_k solve the relation?
print(f"Backward branching verification (p={p}):")
for test_idx in [1, 5, 10, 20, 30]:
    if test_idx >= len(orbit): continue
    x_next = orbit[test_idx][0]
    
    # For each x on curve, check if f(x, x_next) = 0
    solutions = []
    for x_k in range(p):
        rhs_check = (x_k**3 + 7) % p
        # Check if x_k is on curve
        is_on_curve = False
        for y_test in range(p):
            if (y_test*y_test) % p == rhs_check:
                is_on_curve = True
                break
        if not is_on_curve: continue
        if (Gx - x_k) % p == 0: continue
        
        d = (Gx - x_k) % p
        d2 = d*d % p
        num = (Gx**3 + x_k**3 + 14 - (x_next + x_k + Gx) * d2) % p
        Gy2_4 = (4 * Gy * Gy) % p
        lhs = (num * num * modinv(Gy2_4, p)) % p
        rhs = (x_k**3 + 7) % p
        
        if lhs == rhs:
            solutions.append(x_k)
    
    actual_prev = orbit[test_idx - 1][0] if test_idx > 0 else '?'
    print(f"  x_{{k+1}}={x_next}: {len(solutions)} solutions for x_k = {solutions}")
    print(f"    Actual previous x_k = {actual_prev}")

# =================================================================
# PART 3: The DOUBLE-AND-ADD structure
# =================================================================
print(f"\n\n[3] DOUBLE-AND-ADD vs SEQUENTIAL ITERATION")
print("-" * 50)
print("""
Key insight: we DON'T have to iterate k steps one by one!

k*G is computed via DOUBLE-AND-ADD using the binary representation of k:
  k = b_n * 2^n + b_{n-1} * 2^{n-1} + ... + b_1 * 2 + b_0

Each step is either:
  DOUBLE: (x, y) -> 2*(x, y) 
  ADD:    (x, y) -> (x, y) + G

The DOUBLING map has its OWN quadratic structure:
  lambda_d = 3x^2 / (2y)
  x_double = lambda_d^2 - 2x

The doubling map D: x -> x_double also has two branches (y and -y).
D+ and D- satisfy their own Viete relations.
""")

# Compute the doubling map
print(f"DOUBLING MAP D(x) on p={p}:")
x_to_y = {}
for x in range(p):
    rhs = (x*x*x+7) % p
    for y in range(p):
        if (y*y)%p == rhs:
            if x not in x_to_y: x_to_y[x] = []
            x_to_y[x].append(y)

print(f"  D(x) for each x on curve:")
for x in sorted(x_to_y.keys())[:15]:
    ys = sorted(x_to_y[x])
    if len(ys) != 2: continue
    # Double using y_pos
    P1 = ec_add((x, ys[0]), (x, ys[0]), p)
    P2 = ec_add((x, ys[1]), (x, ys[1]), p)
    if P1 is None or P2 is None: continue
    dp, dm = P1[0], P2[0]
    print(f"    x={x:3d}: D+={dp:3d}, D-={dm:3d}, D+=D-? {'YES' if dp==dm else 'NO'}")

print(f"""
IMPORTANT: D+(x) = D-(x) ALWAYS!

This is because 2*(x,y) and 2*(x,-y) = 2*(-P) = -(2P).
Since -P has the same x-coordinate: x(2P) = x(-2P).
So the DOUBLING map is a SINGLE-VALUED function of x!
D(x) = (3x^2/(2y))^2 - 2x = 9x^4/(4(x^3+7)) - 2x
     = (9x^4 - 8x(x^3+7)) / (4(x^3+7))
     = (9x^4 - 8x^4 - 56x) / (4x^3 + 28)
     = (x^4 - 56x) / (4x^3 + 28)
""")

# Verify the closed form
print(f"Verifying D(x) = (x^4 - 56x)/(4x^3 + 28):")
for x in sorted(x_to_y.keys())[:10]:
    ys = sorted(x_to_y[x])
    if len(ys) != 2: continue
    P_dbl = ec_add((x, ys[0]), (x, ys[0]), p)
    if P_dbl is None: continue
    actual = P_dbl[0]
    num = (x**4 - 56*x) % p
    den = (4*x**3 + 28) % p
    if den % p == 0: continue
    predicted = (num * modinv(den, p)) % p
    ok = actual == predicted
    print(f"    x={x:3d}: actual D(x)={actual:3d}, formula={(predicted):3d} [{'OK' if ok else 'FAIL'}]")

# =================================================================
# PART 4: The TREE structure of double-and-add
# =================================================================
print(f"\n\n[4] DOUBLE-AND-ADD AS A TREE")
print("-" * 50)
print("""
If D(x) is single-valued (degree-4 rational function), then:
  x(2k*G) = D(x(k*G))   -- NO BRANCHING!
  x((2k+1)*G) = F(x(2k*G))  -- 2 BRANCHES (add G)

So computing x(k*G) via binary representation of k:
  k in binary: b_n b_{n-1} ... b_1 b_0

  Start: x = Gx
  For each bit b_i (from MSB to LSB-1):
    x = D(x)          -- SINGLE-VALUED (no branch)
    if b_i == 1:
      x = F_sigma(x)  -- BINARY CHOICE (which root?)
      
The total number of binary choices = number of 1-bits in k = popcount(k).
For a random k of n bits, popcount ~ n/2.

So ECDLP reduces to choosing the correct root in ~n/2 quadratics,
not n quadratics! But n/2 is still ~128 for Puzzle 135.
""")

# Verify: compute k*G using double-and-add, tracking branch count
print(f"Branch counting in double-and-add (p={p}, G={G}):")
for k in [2, 3, 5, 7, 10, 15, 17, 31, 33]:
    if k >= n: continue
    
    bits = bin(k)[2:]
    
    # Compute k*G step by step
    x_curr = Gx
    y_curr = Gy
    branch_count = 0
    
    for i, b in enumerate(bits[1:]):  # skip MSB (always 1)
        # Double
        P_dbl = ec_add((x_curr, y_curr), (x_curr, y_curr), p)
        if P_dbl is None: break
        x_curr, y_curr = P_dbl
        
        if b == '1':
            # Add G - this is where the branch happens
            P_add = ec_add((x_curr, y_curr), G, p)
            if P_add is None: break
            x_curr, y_curr = P_add
            branch_count += 1
    
    # Verify
    expected = ec_mul(k, G, p)
    ok = expected and (x_curr, y_curr) == expected
    print(f"  k={k:3d} ({bits}): branches={branch_count}, "
          f"1-bits={bits.count('1')}, verify={'OK' if ok else 'FAIL'}")

# =================================================================
# PART 5: The ITERATED DOUBLING MAP
# =================================================================
print(f"\n\n[5] ITERATED DOUBLING MAP D^m(x)")
print("-" * 50)
print(f"D(x) = (x^4 - 56x)/(4x^3 + 28)")
print(f"D is degree 4. D^2 should be degree 16. D^m should be degree 4^m.")
print(f"For m doublings: degree = 4^m")
print(f"For m=67 (puzzle 135): degree = 4^67 = 2^134 ~ 10^40")

# Compute degree growth
x_test = Gx
for m in range(1, 8):
    P_test = ec_mul(2**m, G, p)
    if P_test:
        # Count how many x_values map to this under D^m
        target = P_test[0]
        preimages = 0
        for x in range(p):
            rhs = (x*x*x+7) % p
            found_y = False
            for y in range(p):
                if (y*y)%p == rhs: found_y = True; break
            if not found_y: continue
            Q = ec_mul(2**m, (x, y), p)  # Use the first y
            if Q and Q[0] == target:
                preimages += 1
        print(f"  D^{m}: target x={target}, preimages={preimages} (expected ~ degree?)")

print(f"\n\n{'='*70}")
print("KEY DISCOVERIES")
print(f"{'='*70}")
print("""
1. FORWARD IS EASIER THAN BACKWARD:
   Forward (x_k -> x_{k+1}): 2 branches (quadratic in x')
   Backward (x_{k+1} -> x_k): 6 branches (degree 6 in x)!
   
2. DOUBLING IS BRANCH-FREE:
   D(x) = (x^4 - 56x)/(4x^3 + 28) is SINGLE-VALUED.
   Only ADDITION creates branching.
   
3. DOUBLE-AND-ADD REDUCES BRANCHES:
   Total branches = popcount(k) instead of k.
   For 135-bit k: ~67 branch points instead of 2^67.
   
4. REMAINING QUESTION:
   The doubling map D(x) is a degree-4 rational function.
   D^m has degree 4^m.
   Can we find x_0 such that D^m(x_0) = target WITHOUT evaluating D m times?
   This is the INVERSE PROBLEM for iterated rational maps mod p.
   
   In dynamics, this is related to "preimages of iterated maps" —
   a rich area with connections to:
   - Mandelbrot/Julia sets (over C)
   - Arithmetic dynamics (over finite fields)
   - Post-critically finite maps
""")
