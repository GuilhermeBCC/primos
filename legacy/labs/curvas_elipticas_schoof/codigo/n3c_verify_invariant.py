"""
VERIFICATION: h = L*(Gx - x) + y = const along orbit
======================================================
L_k = slope from (k-1)G to G  = (Gy - y_{k-1}) / (Gx - x_{k-1})
x = x_{k-1}
y = y_{k-1}

h = L*(Gx - x) + y
  = [(Gy - y) / (Gx - x)] * (Gx - x) + y
  = (Gy - y) + y
  = Gy

h = Gy for ALL k!

THIS IS A TAUTOLOGY! 
L*(Gx - x) + y = Gy is just the definition of L (the slope).
"""

# Verify algebraically
print("="*60)
print("ALGEBRAIC VERIFICATION")
print("="*60)
print()
print("h(L, x, y) = L*(Gx - x) + y")
print()
print("But L = (Gy - y) / (Gx - x)")
print()
print("So h = [(Gy - y)/(Gx - x)] * (Gx - x) + y")
print("     = (Gy - y) + y")
print("     = Gy")
print()
print("=> h = Gy ALWAYS (tautology from definition of slope)")
print()
print("This is NOT a useful invariant — it's the definition of L itself.")
print()

# Now check the degree-3 polynomial invariant more carefully
print("="*60)
print("ANALYZING DEGREE-3 INVARIANT")
print("="*60)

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
    x3 = (lam * lam - x1 - x2) % p; y3 = (lam * (x1 - x3) - y1) % p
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

# The degree-3 invariant was:
# h = L^2*x - x^2 - x + alpha*L - L^2 
# = L^2*(x - 1) - x*(x + 1) + alpha*L
#
# Let's substitute L = (Gy - y)/(Gx - x) and see what h simplifies to
# L^2 = (Gy - y)^2 / (Gx - x)^2
# L^2*x = x*(Gy-y)^2 / (Gx-x)^2
# alpha*L = alpha*(Gy-y)/(Gx-x)
#
# h = [x*(Gy-y)^2 - x^2*(Gx-x)^2 - x*(Gx-x)^2 + alpha*(Gy-y)*(Gx-x) - (Gy-y)^2] / (Gx-x)^2
#
# Numerator = (Gy-y)^2*(x-1) - x*(x+1)*(Gx-x)^2 + alpha*(Gy-y)*(Gx-x)
#
# For this to be constant, the numerator / (Gx-x)^2 must be the same for all orbit points.
# Since (x,y) is on the curve: y^2 = x^3 + 7, so (Gy-y)^2 = Gy^2 - 2*Gy*y + y^2 = Gy^2 - 2*Gy*y + x^3 + 7

# Let's verify numerically what the alpha coefficient really is
for p in [101, 503, 1009, 2003, 5003]:
    # Find generator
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
    
    G, order = best_G, best_order
    if G is None: continue
    Gx, Gy = G
    
    # Compute orbit and slopes
    orbit = [None] * (order + 1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    data = []
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        xp, yp = P
        d = (Gx - xp) % p
        if d == 0: continue
        L = (Gy - yp) * inv_mod(d, p) % p
        data.append((k, L, xp, yp))
    
    # The deg-3 polynomial: h = L^2*x - x^2 - x + alpha*L - L^2
    # We know all coefficients except alpha (coeff of L)
    # From first orbit point, compute alpha:
    k0, L0, x0, y0 = data[0]
    k1, L1, x1, y1 = data[1]
    
    # h(L0, x0) = L0^2*x0 - x0^2 - x0 + alpha*L0 - L0^2
    # h(L1, x1) = L1^2*x1 - x1^2 - x1 + alpha*L1 - L1^2
    # Set equal: L0^2*x0 - x0^2 - x0 + alpha*L0 - L0^2 = L1^2*x1 - x1^2 - x1 + alpha*L1 - L1^2
    # alpha*(L0 - L1) = (L1^2*x1 - x1^2 - x1 - L1^2) - (L0^2*x0 - x0^2 - x0 - L0^2)
    
    rhs0 = (L0*L0*x0 - x0*x0 - x0 - L0*L0) % p
    rhs1 = (L1*L1*x1 - x1*x1 - x1 - L1*L1) % p
    
    dL = (L0 - L1) % p
    if dL != 0:
        alpha = (rhs1 - rhs0) * inv_mod(dL, p) % p
    else:
        alpha = 0
    
    print(f"\np={p}, G=({Gx},{Gy}), order={order}")
    print(f"  alpha = {alpha}")
    print(f"  2*Gy = {2*Gy % p}")
    print(f"  Gx + Gx^2 = {(Gx + Gx*Gx) % p}")
    
    # Check: is alpha related to G?
    # alpha = 2*Gy? 
    print(f"  alpha == 2*Gy? {'YES' if alpha == 2*Gy % p else 'NO'}")
    # alpha = Gy?
    print(f"  alpha == Gy? {'YES' if alpha == Gy % p else 'NO'}")
    # alpha = -2*Gy?
    print(f"  alpha == -2*Gy? {'YES' if alpha == (-2*Gy) % p else 'NO'}")
    
    # Verify h is constant for ALL points
    h_val = (L0*L0*x0 - x0*x0 - x0 + alpha*L0 - L0*L0) % p
    verified = 0
    for k, L, x, y in data:
        h = (L*L*x - x*x - x + alpha*L - L*L) % p
        if h == h_val:
            verified += 1
    
    print(f"  h = L^2*(x-1) - x*(x+1) + {alpha}*L = {h_val}")
    print(f"  Verified: {verified}/{len(data)}")
    
    # NOW: substitute L = (Gy - y)/(Gx - x) and simplify
    # h * (Gx - x)^2 = (Gy-y)^2*(x-1) - x*(x+1)*(Gx-x)^2 + alpha*(Gy-y)*(Gx-x)
    # 
    # This is a polynomial in x and y (on the curve y^2 = x^3 + 7)
    # Let's check if it simplifies to something nice
    
    # Verify this expanded form
    for k, L, x, y in data[:5]:
        d = (Gx - x) % p
        num = ((Gy - y) * (Gy - y) % p * ((x - 1) % p) % p - 
               x * (x + 1) % p * d % p * d % p + 
               alpha * (Gy - y) % p * d % p) % p
        h_check = num * inv_mod(d * d % p, p) % p
        print(f"    k={k}: h={h_val}, h_check={h_check}, match={'YES' if h_check == h_val else 'NO'}")
    
    # Expand (Gy-y)^2 = Gy^2 - 2*Gy*y + y^2 = Gy^2 - 2*Gy*y + x^3 + 7
    # So the numerator becomes:
    # (Gy^2 - 2*Gy*y + x^3 + 7)*(x-1) - x*(x+1)*(Gx-x)^2 + alpha*(Gy-y)*(Gx-x)
    # This is a polynomial purely in x and y!
    # Does h * (Gx-x)^2 = f(x, y) where f is known?
    # This means h = f(x,y) / (Gx-x)^2
    # And since h = const, we get: f(x,y) = const * (Gx-x)^2
    # which IS a constraint on x,y — but (x,y) is already on the curve y^2 = x^3 + 7
    # So this constraint is REDUNDANT with the curve equation (tautological)
    
    # Let's check: does h depend on k AT ALL?
    # h = L^2*(x-1) - x*(x+1) + alpha*L
    # L = (Gy - y)/(Gx - x)
    # Both x and y are functions of k (via the orbit).
    # h being constant means there's an algebraic relation between L and x.
    # This is: the pair (L_k, x_k) lies on the curve h(L,x) = const.
    # This IS a constraint, but is it useful?
    
    print(f"\n  The invariant curve h(L,x) = {h_val} is a CUBIC in L-x space.")
    print(f"  It constrains the orbit to a 1D curve in the 2D (L,x) plane.")
    print(f"  BUT: L is defined as (Gy-y)/(Gx-x), so L is already determined by x,y.")
    print(f"  And (x,y) is on the elliptic curve y^2 = x^3 + 7.")
    print(f"  So the invariant may be a CONSEQUENCE of the curve equation.")

print("\n" + "="*60)
print("FINAL ANALYSIS")
print("="*60)
print("""
Two invariants found:

1. h_1 = L*(Gx - x) + y = Gy (TAUTOLOGY - definition of slope)

2. h_2 = L^2*(x-1) - x*(x+1) + alpha*L = const
   This is a CUBIC relation between L and x.
   
   Question: is h_2 also a tautology (consequence of y^2 = x^3 + 7)?
   
   Since L = (Gy-y)/(Gx-x), we have:
   L*(Gx-x) = Gy - y, so y = Gy - L*(Gx-x)
   
   Substituting into y^2 = x^3 + 7:
   [Gy - L*(Gx-x)]^2 = x^3 + 7
   Gy^2 - 2*Gy*L*(Gx-x) + L^2*(Gx-x)^2 = x^3 + 7
   
   Since Gy^2 = Gx^3 + 7:
   (Gx^3 + 7) - 2*Gy*L*(Gx-x) + L^2*(Gx-x)^2 = x^3 + 7
   Gx^3 - x^3 - 2*Gy*L*(Gx-x) + L^2*(Gx-x)^2 = 0
   (Gx-x)(Gx^2+Gx*x+x^2) - 2*Gy*L*(Gx-x) + L^2*(Gx-x)^2 = 0
   
   Divide by (Gx-x) [nonzero for k > 1]:
   (Gx^2+Gx*x+x^2) - 2*Gy*L + L^2*(Gx-x) = 0
   
   => L^2*(Gx-x) - 2*Gy*L + (Gx^2+Gx*x+x^2) = 0
   => L^2*Gx - L^2*x - 2*Gy*L + Gx^2 + Gx*x + x^2 = 0
   
   Rearranging:
   L^2*x = L^2*Gx - 2*Gy*L + Gx^2 + Gx*x + x^2
   L^2*(x-1) - x*(x+1) = L^2*(Gx-1) - 2*Gy*L + Gx^2 + Gx*x + x^2 - x*(x+1) - L^2 + L^2
   
   The degree-3 invariant IS a consequence of the curve equation!
   
   CONCLUSION: Both invariants are TAUTOLOGICAL.
   They follow from y^2 = x^3 + 7 and the definition of L.
   They do NOT provide new information about k.
""")
