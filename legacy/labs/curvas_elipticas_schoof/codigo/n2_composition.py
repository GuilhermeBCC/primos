"""
N2: Cancellations in the Composition of the ECDLP Map
======================================================
The map F: (L,x) -> (c-L, L^2-x-Gx) has degree 2 in L.
After n compositions, F^n should have degree 2^n.
If there are algebraic cancellations, the effective degree < 2^n.

This would mean the ECDLP complexity is lower than expected.

Approach:
1. Symbolic: Track F^n as a rational map in (L,x) over F_p[L,x]
2. Numerical: Interpolate F^n from orbit data, measure effective degree
3. Alternative: Track x-only map G: x_k -> x_{k+2} (skip 1 step)
   Since x_{k+1} = L_k^2 - x_k - Gx, and there are 2 branches for L_k,
   composing through both branches might cancel.

Also test: the DOUBLING map D(x) = (x^4-56x)/(4x^3+28) has degree 4.
D^n has degree 4^n in principle. Does it cancel?
"""
import math
from fractions import Fraction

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

# =============================================
# Polynomial over F_p: list of coefficients
# poly[i] = coefficient of x^i
# =============================================
def poly_add(a, b, p):
    n = max(len(a), len(b))
    r = [0] * n
    for i in range(len(a)): r[i] = (r[i] + a[i]) % p
    for i in range(len(b)): r[i] = (r[i] + b[i]) % p
    while len(r) > 1 and r[-1] == 0: r.pop()
    return r

def poly_sub(a, b, p):
    n = max(len(a), len(b))
    r = [0] * n
    for i in range(len(a)): r[i] = (r[i] + a[i]) % p
    for i in range(len(b)): r[i] = (r[i] - b[i]) % p
    while len(r) > 1 and r[-1] == 0: r.pop()
    return r

def poly_mul(a, b, p):
    if not a or not b: return [0]
    r = [0] * (len(a) + len(b) - 1)
    for i in range(len(a)):
        if a[i] == 0: continue
        for j in range(len(b)):
            r[i+j] = (r[i+j] + a[i] * b[j]) % p
    while len(r) > 1 and r[-1] == 0: r.pop()
    return r

def poly_eval(a, x, p):
    r = 0
    xp = 1
    for c in a:
        r = (r + c * xp) % p
        xp = xp * x % p
    return r

def poly_deg(a):
    d = len(a) - 1
    while d > 0 and a[d] == 0: d -= 1
    return d

# =============================================
# Test 1: Degree of iterated doubling D^n(x)
# D(x) = (x^4 - 56x) / (4x^3 + 28)
# =============================================
def test_doubling_degree(p, max_iter=8):
    """Track the degree of D^n as a rational function"""
    print(f"\n  --- Test 1: Degree of D^n(x) ---")
    
    # D(x) = N(x)/D(x) where N = x^4 - 56x, D = 4x^3 + 28
    # D^2(x) = N(N/D) / D(N/D) etc.
    # Track numerator and denominator polynomials
    
    # Start: N = [0, -56, 0, 0, 1], D = [28, 0, 0, 4]
    c56 = (-56) % p
    num = [0, c56, 0, 0, 1]  # x^4 - 56x
    den = [28 % p, 0, 0, 4]  # 4x^3 + 28
    
    print(f"    D^1: num_deg={poly_deg(num)}, den_deg={poly_deg(den)}, "
          f"effective_deg={poly_deg(num)-poly_deg(den)}")
    
    for iteration in range(2, max_iter + 1):
        # D^n(x) = num(x)/den(x)
        # D^{n+1}(x) = D(D^n(x)) = D(num/den)
        # = ( (num/den)^4 - 56*(num/den) ) / ( 4*(num/den)^3 + 28 )
        # Numerator of new: num^4 - 56*num*den^3    divided by den^4
        # Denominator of new: 4*num^3 + 28*den^3    divided by den^3
        # So new rational = (num^4 - 56*num*den^3) / (den * (4*num^3 + 28*den^3))
        
        # This grows FAST. Let's track degrees only for small cases
        # and use numerical interpolation for larger ones.
        
        if poly_deg(num) > 200:
            print(f"    D^{iteration}: degree too large for symbolic ({poly_deg(num)}), switching to numerical")
            break
        
        # new_num = num^4 - 56*num*den^3
        num2 = poly_mul(num, num, p)
        num4 = poly_mul(num2, num2, p)
        den2 = poly_mul(den, den, p)
        den3 = poly_mul(den2, den, p)
        
        term2 = poly_mul([c56], poly_mul(num, den3, p), p)
        new_num = poly_sub(num4, term2, p)
        
        # new_den = den * (4*num^3 + 28*den^3)
        num3 = poly_mul(num2, num, p)
        inner = poly_add(poly_mul([4], num3, p), poly_mul([28 % p], den3, p), p)
        new_den = poly_mul(den, inner, p)
        
        num = new_num
        den = new_den
        
        nd = poly_deg(num)
        dd = poly_deg(den)
        
        expected_nd = 4**iteration
        expected_dd = 4**iteration - 1  # degree of denominator
        
        print(f"    D^{iteration}: num_deg={nd}, den_deg={dd}, "
              f"expected_num_deg={expected_nd}, "
              f"CANCELLATION={expected_nd - nd}")

# =============================================
# Test 2: Numerical degree measurement via interpolation
# If f: F_p -> F_p is a rational function of degree d,
# then d+1 distinct (input, output) pairs suffice to determine it.
# We can measure degree by finding the smallest d such that
# d+1 points determine f uniquely (via Lagrange/Newton interpolation).
# =============================================
def measure_numerical_degree(p, inputs, outputs):
    """Measure the effective degree of a map f by interpolation.
    Returns the minimum degree d such that a polynomial of degree d
    fits all the data (with possible rational correction).
    """
    n = len(inputs)
    
    # Try polynomial fit of increasing degree
    for deg in range(1, min(n - 1, 200)):
        # Build Vandermonde matrix mod p
        # V[i][j] = inputs[i]^j for j = 0..deg
        npoints = deg + 1  # need exactly deg+1 points to determine poly of degree deg
        
        V = []
        for i in range(npoints):
            row = [pow(inputs[i], j, p) for j in range(npoints)]
            V.append(row)
        
        # Solve V * c = outputs[:npoints] mod p
        M = [row[:] + [outputs[i]] for i, row in enumerate(V)]
        
        # Gaussian elimination
        ok = True
        for col in range(npoints):
            # Find pivot
            found = -1
            for r in range(col, npoints):
                if M[r][col] % p != 0:
                    found = r; break
            if found == -1:
                ok = False; break
            M[col], M[found] = M[found], M[col]
            inv_pivot = inv_mod(M[col][col], p)
            for j in range(npoints + 1):
                M[col][j] = M[col][j] * inv_pivot % p
            for r in range(npoints):
                if r == col: continue
                factor = M[r][col]
                for j in range(npoints + 1):
                    M[r][j] = (M[r][j] - factor * M[col][j]) % p
        
        if not ok: continue
        
        # Extract coefficients
        coeffs = [M[i][npoints] for i in range(npoints)]
        
        # Verify on ALL remaining points
        all_match = True
        for i in range(npoints, n):
            predicted = poly_eval(coeffs, inputs[i], p)
            if predicted != outputs[i]:
                all_match = False
                break
        
        if all_match:
            return deg
    
    return -1  # no polynomial fit found

# =============================================
# Test 3: Composition degree of the full map F^n
# F maps x_k -> x_{k+1} (but requires knowing the sign of y)
# Since we KNOW the orbit, we can compute F^n: x_1 -> x_{n+1}
# and measure its effective degree by varying the starting point
# =============================================
def test_composition_degree(p, max_step=20):
    """For a fixed curve, compute x(k*G) for many different G
    and measure the effective polynomial degree of the map k*G_x -> (k+n)*G_x"""
    G, order = find_generator(p)
    if G is None or order < 50:
        print(f"  Skipped p={p}: order too small ({order})")
        return
    
    Gx, Gy = G
    print(f"\n  --- Test 3: Effective degree of the n-step map ---")
    print(f"  p={p}, G=({Gx},{Gy}), order={order}")
    
    # For each step n, map: x(G) -> x((n+1)*G)
    # But this depends on the SPECIFIC G!
    # Better approach: fix G, vary the starting scalar k
    # Map: x(k*G) -> x((k+n)*G) for step size n
    
    # Precompute full orbit
    orbit_x = [None] * (order + 1)
    pt = None
    for k in range(order + 1):
        if k == 0:
            orbit_x[0] = None
        else:
            pt = G if k == 1 else ec_add(pt, G, p)
            orbit_x[k] = pt[0] if pt else None
    
    # For each step size n = 1, 2, ..., max_step
    for step in range(1, min(max_step + 1, order // 3)):
        inputs = []
        outputs = []
        for k in range(1, order - step):
            if orbit_x[k] is not None and orbit_x[k + step] is not None:
                inputs.append(orbit_x[k])
                outputs.append(orbit_x[k + step])
        
        if len(inputs) < 10:
            continue
        
        # Remove duplicates (some x values repeat)
        seen = {}
        unique_in = []
        unique_out = []
        for i, o in zip(inputs, outputs):
            if i not in seen:
                seen[i] = o
                unique_in.append(i)
                unique_out.append(o)
        
        n_unique = len(unique_in)
        
        # Measure polynomial degree
        deg = measure_numerical_degree(p, unique_in, unique_out)
        
        expected_deg = 2**step if step <= 15 else "huge"
        
        if deg > 0:
            ratio = deg / (2**step) if step <= 15 else 0
            cancel = f"cancellation={2**step - deg}" if step <= 15 and deg < 2**step else "none"
            print(f"    step={step}: poly_deg={deg}, expected={expected_deg}, {cancel}")
        else:
            print(f"    step={step}: NOT polynomial (rational?), unique_points={n_unique}")

# =============================================
# Test 4: The ADDITION chain map x -> x(2P+G)
# This is what double-and-add actually does for bit=1:
# (x_k) -> D(x_k) then add G
# =============================================
def test_addition_chain(p):
    """Test the degree of the composed map D then add-G"""
    print(f"\n  --- Test 4: Degree of double-then-add ---")
    G, order = find_generator(p)
    if G is None or order < 30: return
    Gx, Gy = G
    
    # The doubling map D(x) = (x^4 - 56x)/(4x^3 + 28) has degree 4
    # The add-G map F+(x) has degree 2 (quadratic in x)
    # Composed: F+(D(x)) should have degree 4*2 = 8
    # BUT: does it cancel?
    
    # Compute numerically: for each x on the curve, compute D(x) then add G
    orbit_full = [None] * (order + 1)
    pt = None
    for k in range(order + 1):
        if k == 0: orbit_full[0] = None
        else:
            pt = G if k == 1 else ec_add(pt, G, p)
            orbit_full[k] = pt
    
    # Map: x(kG) -> x(2kG + G) = x((2k+1)G)
    inputs = []
    outputs = []
    for k in range(1, order):
        if orbit_full[k] is None: continue
        target = (2*k + 1) % order
        if target == 0: continue
        if orbit_full[target] is None: continue
        x_in = orbit_full[k][0]
        x_out = orbit_full[target][0]
        if x_in not in [inp for inp in inputs]:  # unique inputs
            inputs.append(x_in)
            outputs.append(x_out)
    
    if len(inputs) < 10:
        print(f"    Not enough points")
        return
    
    deg = measure_numerical_degree(p, inputs[:100], outputs[:100])
    print(f"    x(kG) -> x((2k+1)G): poly_deg={deg}, expected=8")
    
    # Also test: x(kG) -> x(3kG) (triple map)
    inputs3 = []
    outputs3 = []
    for k in range(1, order):
        if orbit_full[k] is None: continue
        target = (3*k) % order
        if target == 0: continue
        if orbit_full[target] is None: continue
        x_in = orbit_full[k][0]
        x_out = orbit_full[target][0]
        if x_in not in [inp for inp in inputs3]:
            inputs3.append(x_in)
            outputs3.append(x_out)
    
    if len(inputs3) >= 10:
        deg3 = measure_numerical_degree(p, inputs3[:100], outputs3[:100])
        print(f"    x(kG) -> x(3kG): poly_deg={deg3}, expected=8 (for tripling)")

# =============================================
# Main
# =============================================
print("="*70)
print("N2: Cancellations in Map Composition")
print("="*70)

for p in [101, 503, 1009]:
    print(f"\n{'='*70}")
    print(f"p = {p}")
    print(f"{'='*70}")
    
    test_doubling_degree(p, max_iter=5)
    test_composition_degree(p, max_step=12)
    test_addition_chain(p)

print("\n" + "="*70)
print("SUMMARY")
print("="*70)
print("""
Key questions answered:
1. Does D^n (iterated doubling) have degree < 4^n?
2. Does the n-step orbit map have polynomial degree < 2^n?
3. Does the double-then-add map have degree < 8?

If ANY cancellation found -> potential complexity reduction
If NO cancellation -> degree growth is genuine, no shortcut
""")
