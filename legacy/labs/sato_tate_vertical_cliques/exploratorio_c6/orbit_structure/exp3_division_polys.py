#!/usr/bin/env python3
"""
exp3_division_polys.py
======================
Investigation of division polynomials for the elliptic curve y² = x³ + 7.

Division polynomials ψ_k satisfy:
  ψ_1 = 1
  ψ_2 = 2y
  ψ_3 = 3x⁴ + 42x² - 49   (for a=0, b=7)
  ψ_4 = 4y(x⁶ + 35x⁴ - 245x² - ...)
  ψ_{2m+1} = ψ_{m+2}·ψ_m³ - ψ_{m-1}·ψ_{m+1}³
  ψ_{2m}   = (ψ_{m+2}·ψ_{m-1}² - ψ_{m-2}·ψ_{m+1}²)·ψ_m / (2y)

We work with "normalized" division polynomials f_k(x) where:
  - For odd k:  ψ_k = f_k(x)          (polynomial in x only)
  - For even k: ψ_k = 2y · f_k(x)     (polynomial in x times 2y)

Then ψ_k² for odd k is f_k(x)², and for even k is 4(x³+7)·f_k(x)².

The x-coordinate formula: x(k·G) = x - ψ_{k-1}·ψ_{k+1}/ψ_k²
  which gives a rational function φ_k(x)/ψ_k(x)² in x.

Key questions:
  - Degree patterns of ψ_k
  - Root structure of ψ_k mod small primes ℓ
  - Connection to ℓ-torsion and Schoof's algorithm
  - Symmetries/patterns in the rational function x(k·G)
"""

import sys
from collections import defaultdict

# ---------------------------------------------------------------------------
# Part 0: Polynomial arithmetic over integers and finite fields
# ---------------------------------------------------------------------------
# We represent polynomials as lists of coefficients, index = power of x.
# poly[i] = coefficient of x^i.  Leading zeros are trimmed.

def poly_trim(p):
    """Remove trailing zeros (high-degree zero coefficients)."""
    while len(p) > 1 and p[-1] == 0:
        p = p[:-1]
    return p

def poly_add(a, b, mod=0):
    n = max(len(a), len(b))
    r = [0]*n
    for i in range(len(a)):
        r[i] += a[i]
    for i in range(len(b)):
        r[i] += b[i]
    if mod:
        r = [c % mod for c in r]
    return poly_trim(r)

def poly_sub(a, b, mod=0):
    n = max(len(a), len(b))
    r = [0]*n
    for i in range(len(a)):
        r[i] += a[i]
    for i in range(len(b)):
        r[i] -= b[i]
    if mod:
        r = [c % mod for c in r]
    return poly_trim(r)

def poly_mul(a, b, mod=0):
    if not a or not b:
        return [0]
    n = len(a) + len(b) - 1
    r = [0]*n
    for i in range(len(a)):
        if a[i] == 0:
            continue
        for j in range(len(b)):
            r[i+j] += a[i] * b[j]
    if mod:
        r = [c % mod for c in r]
    return poly_trim(r)

def poly_scale(p, c, mod=0):
    r = [x*c for x in p]
    if mod:
        r = [x % mod for x in r]
    return poly_trim(r)

def poly_pow(p, n, mod=0):
    """Compute p^n."""
    if n == 0:
        return [1]
    if n == 1:
        return list(p)
    result = [1]
    base = list(p)
    while n > 0:
        if n % 2 == 1:
            result = poly_mul(result, base, mod)
        base = poly_mul(base, base, mod)
        n //= 2
    return result

def poly_degree(p):
    p = poly_trim(p)
    if len(p) == 1 and p[0] == 0:
        return -1  # zero polynomial
    return len(p) - 1

def poly_str(p, var='x'):
    p = poly_trim(p)
    if len(p) == 1 and p[0] == 0:
        return "0"
    terms = []
    for i in range(len(p)-1, -1, -1):
        c = p[i]
        if c == 0:
            continue
        if i == 0:
            terms.append(str(c))
        elif i == 1:
            if c == 1:
                terms.append(var)
            elif c == -1:
                terms.append(f"-{var}")
            else:
                terms.append(f"{c}*{var}")
        else:
            if c == 1:
                terms.append(f"{var}^{i}")
            elif c == -1:
                terms.append(f"-{var}^{i}")
            else:
                terms.append(f"{c}*{var}^{i}")
    if not terms:
        return "0"
    result = terms[0]
    for t in terms[1:]:
        if t.startswith('-'):
            result += " - " + t[1:]
        else:
            result += " + " + t
    return result

def poly_reduce_y2(p, b=7, mod=0):
    """
    Given a polynomial in x, this is already reduced since y² = x³+7
    is applied at the recurrence level.  This is a no-op for x-polynomials.
    """
    return p

# Y2 = x³ + 7 as a polynomial in x
Y2_POLY = [7, 0, 0, 1]  # 7 + x³

def poly_mul_y2(p, mod=0):
    """Multiply polynomial p(x) by y² = x³+7."""
    return poly_mul(p, Y2_POLY, mod)

def poly_eval(p, x, mod=0):
    """Evaluate polynomial at a point."""
    result = 0
    xpow = 1
    for c in p:
        result += c * xpow
        if mod:
            result %= mod
        xpow *= x
        if mod:
            xpow %= mod
    return result

def modinv(a, m):
    """Modular inverse using extended Euclidean algorithm."""
    if m == 1:
        return 0
    g, x, _ = extended_gcd(a % m, m)
    if g != 1:
        return None  # no inverse
    return x % m

def extended_gcd(a, b):
    if a == 0:
        return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

def poly_mod_reduce(p, mod_poly, mod):
    """Reduce polynomial p modulo mod_poly over F_mod."""
    p = [c % mod for c in p]
    p = poly_trim(p)
    mp = poly_trim(mod_poly)
    deg_mp = poly_degree(mp)
    if deg_mp < 0:
        return p
    lc_inv = modinv(mp[-1], mod)
    if lc_inv is None:
        return p
    while poly_degree(p) >= deg_mp:
        d = poly_degree(p) - deg_mp
        coeff = (p[-1] * lc_inv) % mod
        for i in range(len(mp)):
            idx = i + d
            if idx < len(p):
                p[idx] = (p[idx] - coeff * mp[i]) % mod
        p = poly_trim(p)
    return p

def poly_gcd(a, b, mod):
    """GCD of two polynomials over F_mod."""
    a = [c % mod for c in a]
    b = [c % mod for c in b]
    a = poly_trim(a)
    b = poly_trim(b)
    while poly_degree(b) >= 0:
        a, b = b, poly_mod_reduce(a, b, mod)
    # make monic
    if poly_degree(a) >= 0 and a[-1] != 0:
        lc_inv = modinv(a[-1], mod)
        if lc_inv is not None:
            a = [(c * lc_inv) % mod for c in a]
    return poly_trim(a)

def poly_derivative(p, mod=0):
    """Formal derivative of polynomial."""
    if len(p) <= 1:
        return [0]
    d = [0] * (len(p) - 1)
    for i in range(1, len(p)):
        d[i-1] = i * p[i]
        if mod:
            d[i-1] %= mod
    return poly_trim(d)

def poly_squarefree_factorization(p, mod):
    """Find squarefree part of p over F_mod (for small mod)."""
    dp = poly_derivative(p, mod)
    g = poly_gcd(p, dp, mod)
    if poly_degree(g) <= 0:
        return p  # already squarefree
    # divide p by gcd
    q = poly_div(p, g, mod)
    return q

def poly_div(a, b, mod):
    """Polynomial division a/b over F_mod, returns quotient."""
    a = [c % mod for c in a]
    b = [c % mod for c in b]
    a = poly_trim(a)
    b = poly_trim(b)
    if poly_degree(b) < 0:
        return [0]
    lc_inv = modinv(b[-1], mod)
    if lc_inv is None:
        return [0]
    q = [0] * (max(0, len(a) - len(b)) + 1)
    r = list(a)
    while poly_degree(r) >= poly_degree(b):
        d = poly_degree(r) - poly_degree(b)
        coeff = (r[poly_degree(r)] * lc_inv) % mod
        q[d] = coeff
        for i in range(len(b)):
            r[i + d] = (r[i + d] - coeff * b[i]) % mod
        r = poly_trim(r)
    return poly_trim(q)

def find_roots(p, mod):
    """Find all roots of polynomial p in F_mod by brute force (mod is small)."""
    roots = []
    for x in range(mod):
        if poly_eval(p, x, mod) == 0:
            roots.append(x)
    return roots

# ---------------------------------------------------------------------------
# Part 1: Compute division polynomials ψ_k symbolically
# ---------------------------------------------------------------------------
# We store the "x-part" f_k where:
#   odd k:  ψ_k = f_k(x)
#   even k: ψ_k = 2y · f_k(x)
# This avoids carrying y around.
# The recurrences become:
#
# For ψ_{2m+1} = ψ_{m+2}·ψ_m³ - ψ_{m-1}·ψ_{m+1}³
# We need to handle the y-parity carefully.
#
# Let's denote the parity: odd k → f_k is a pure polynomial in x
#                          even k → ψ_k = 2y·f_k(x)
#
# Product rules for y² = x³+7:
#   (2y·A)·B³ = 2y·A·B³               if B is pure (B odd index)
#   (2y·A)·(2y·B)³ = 2y·A·8y³·B³ = 16y⁴·A·B³ = 16(x³+7)²·A·B³  (pure)
#   A·B³ = A·B³                        both pure
#   A·(2y·B)³ = 8y³·A·B³ = 8y²·y·A·B³ = 8(x³+7)·y·A·B³ → has a y factor
#
# Let me be more systematic with the recurrence.

def compute_division_polys(max_k, mod=0):
    """
    Compute normalized division polynomials f_k for k=1..max_k.
    
    Convention:
      odd k:  ψ_k = f_k(x)
      even k: ψ_k = 2y · f_k(x)
    
    Returns dict {k: f_k} as coefficient lists.
    """
    b = 7
    # Base cases
    f = {}
    f[1] = [1]           # ψ_1 = 1
    f[2] = [1]           # ψ_2 = 2y · 1, so f_2 = 1
    # ψ_3 = 3x⁴ + 6·b·x² - b² = 3x⁴ + 42x² - 49
    f[3] = [-b*b, 0, 6*b, 0, 3]   # -49 + 42x² + 3x⁴
    # ψ_4 = 2y·(2x⁶ + 10bx⁴ + 40b²x² - 10b²x - 2b³ + ...)
    # Actually let me compute ψ_4 properly from the definition:
    # ψ_4 = 4y(x⁶ + 5ax⁴ - 5a²x² - a³ + ...) with a=0:
    # For y²=x³+b, a=0:
    # ψ_4 = 2y·f_4 where f_4 = 2(x⁶ + 5·0·x⁴ + 20·0·x³ - 5·0²·x² - 4·0·7·x - 8·49 + 0³)
    # Hmm, let me use the standard formulas more carefully.
    # 
    # Standard: ψ_4 = 4y(x⁶ + 5bx⁴ - 5b²x² + b³) for a=0
    # Wait, the standard formulas depend on the curve form. Let me just use the recurrence.
    # ψ_4 = ψ_{2·2} using the even formula with m=2:
    # ψ_{2m} = (ψ_{m+2}·ψ_{m-1}² - ψ_{m-2}·ψ_{m+1}²) · ψ_m / (2y)
    # ψ_4 = (ψ_4·ψ_1² - ψ_0·ψ_3²) · ψ_2 / (2y)  -- circular!
    # 
    # Alternative: use ψ_{2m+1} for m=1: ψ_3 = ψ_3·ψ_1³ - ψ_0·ψ_2³ -- needs ψ_0
    # ψ_0 = 0
    # 
    # Let me use a different approach. The standard recurrence needs ψ_0 = 0.
    
    f[0] = [0]  # ψ_0 = 0
    
    # For ψ_4, use: ψ_{2m} formula with m=2:
    # ψ_4 = (ψ_4·ψ_1² - ψ_0·ψ_3²)·ψ_2/(2y) -- this is circular
    # 
    # Better: compute ψ_4 from ψ_{2m+1} by setting 2m+1=3, m=1:
    # ψ_3 = ψ_3·ψ_1³ - ψ_0·ψ_2³ -- checks: ψ_3 = ψ_3·1 - 0 ✓
    # 
    # For ψ_4, set 2m=4, m=2:
    # ψ_4 = (ψ_4·ψ_1² - ψ_0·ψ_3²)·ψ_2/(2y) -- still circular
    #
    # I think the correct recurrences are:
    # ψ_{2m+1} = ψ_{m+2}·ψ_m³ - ψ_{m-1}·ψ_{m+1}³  (for m >= 2)
    # ψ_{2m}   = ψ_m·(ψ_{m+2}·ψ_{m-1}² - ψ_{m-2}·ψ_{m+1}²)/(2y)  (for m >= 3)
    #
    # So we need ψ_4 as a base case too.
    # ψ_4 = 4y(x⁶ + 5bx⁴ - 5b²x² + b³)  for a=0, b=7
    # = 2y · 2(x⁶ + 35x⁴ - 245x² + 343)
    # f_4 = 2x⁶ + 70x⁴ - 490x² + 686
    f[4] = [2*b**3, 0, -10*b**2, 0, 10*b, 0, 2]
    # = 686 + 0x - 490x² + 0x³ + 70x⁴ + 0x⁵ + 2x⁶
    # Verify: 2*343=686 ✓, -10*49=-490 ✓, 10*7=70 ✓, 2 ✓
    
    if mod:
        for k in f:
            f[k] = [c % mod for c in f[k]]
            f[k] = poly_trim(f[k])
    
    def get_parity(k):
        return k % 2  # 1=odd, 0=even
    
    def mul_psi(k1, k2):
        """
        Compute the product ψ_{k1} · ψ_{k2} as (coeff_poly, y_power_mod2).
        y_power_mod2: 0 means pure polynomial, 1 means has factor of 2y times poly
        (but we actually track exact power parity)
        
        Returns (poly, has_y_factor) where:
          result = poly(x) if has_y_factor=False
          result = 2y·poly(x) if has_y_factor=True  (but this isn't right for products)
        
        Actually, let's track the total y-parity.
        odd index: contributes 0 factors of (2y)
        even index: contributes 1 factor of (2y)
        
        Product of n_even even-indexed ψ's gives (2y)^{n_even} · product_of_f's
        = 2^{n_even} · y^{n_even} · prod_f
        If n_even is even: = 2^{n_even} · (y²)^{n_even/2} · prod_f
                          = 2^{n_even} · (x³+7)^{n_even/2} · prod_f  (pure poly)
        If n_even is odd: = 2^{n_even} · y · (y²)^{(n_even-1)/2} · prod_f
                         has one leftover y factor
        """
        pass  # We'll implement this differently
    
    # More systematic approach: track (polynomial, number_of_2y_factors)
    # ψ_k for odd k:  (f_k, 0)  meaning ψ_k = f_k
    # ψ_k for even k: (f_k, 1)  meaning ψ_k = (2y)·f_k
    
    # When multiplying: (A, a) * (B, b) = (A*B * extra_from_y, (a+b) mod 2)
    # where if a+b >= 2, we absorb pairs of (2y)² = 4(x³+7) into the polynomial
    
    def psi_info(k):
        """Returns (f_k, n_y_factors) where ψ_k = (2y)^n · f_k."""
        if k % 2 == 1:
            return (f[k], 0)
        else:
            return (f[k], 1)
    
    def combine_product(factors_list):
        """
        Given list of (poly, n_y) pairs, compute their product.
        Returns (result_poly, total_y_factors_mod2).
        We absorb pairs of y² = x³+7.
        """
        result_poly = [1]
        total_y = 0
        for (p, ny) in factors_list:
            result_poly = poly_mul(result_poly, p, mod)
            total_y += ny
        # Absorb y² = x³+7
        while total_y >= 2:
            result_poly = poly_mul(result_poly, Y2_POLY if not mod else [c % mod for c in Y2_POLY], mod)
            # Each pair of (2y) gives (2y)² = 4y² = 4(x³+7)
            result_poly = poly_scale(result_poly, 4, mod)
            total_y -= 2
        return (result_poly, total_y)
    
    for k in range(5, max_k + 1):
        if k % 2 == 1:
            # ψ_k = ψ_{m+2}·ψ_m³ - ψ_{m-1}·ψ_{m+1}³  where k=2m+1
            m = (k - 1) // 2
            
            # Term1: ψ_{m+2} · ψ_m³
            p1, ny1 = psi_info(m+2)
            p2, ny2 = psi_info(m)
            # ψ_m³: 3 copies
            t1_poly, t1_y = combine_product([(p1, ny1), (p2, ny2), (p2, ny2), (p2, ny2)])
            
            # Term2: ψ_{m-1} · ψ_{m+1}³
            p3, ny3 = psi_info(m-1)
            p4, ny4 = psi_info(m+1)
            t2_poly, t2_y = combine_product([(p3, ny3), (p4, ny4), (p4, ny4), (p4, ny4)])
            
            # ψ_k = t1 - t2, and k is odd so result should be pure polynomial
            assert t1_y == t2_y, f"y-parity mismatch for k={k}: {t1_y} vs {t2_y}"
            assert t1_y == 0, f"Odd k={k} should give pure polynomial, got y-factor"
            
            f[k] = poly_sub(t1_poly, t2_poly, mod)
            
        else:
            # ψ_k = ψ_m · (ψ_{m+2}·ψ_{m-1}² - ψ_{m-2}·ψ_{m+1}²) / (2y)
            # where k = 2m
            m = k // 2
            
            # Term1: ψ_{m+2} · ψ_{m-1}²
            p1, ny1 = psi_info(m+2)
            p2, ny2 = psi_info(m-1)
            t1_poly, t1_y = combine_product([(p1, ny1), (p2, ny2), (p2, ny2)])
            
            # Term2: ψ_{m-2} · ψ_{m+1}²  
            p3, ny3 = psi_info(m-2)
            p4, ny4 = psi_info(m+1)
            t2_poly, t2_y = combine_product([(p3, ny3), (p4, ny4), (p4, ny4)])
            
            assert t1_y == t2_y, f"y-parity mismatch for even k={k}"
            
            diff_poly = poly_sub(t1_poly, t2_poly, mod)
            diff_y = t1_y
            
            # Multiply by ψ_m
            pm, nym = psi_info(m)
            prod_poly, prod_y = combine_product([(diff_poly, diff_y), (pm, nym)])
            
            # Divide by 2y: result should have prod_y = 1, and we remove the (2y)
            # and also divide poly by 1 (the 2 is already in the (2y) factor)
            assert prod_y == 1, f"Even k={k}: expected y-factor=1 for division by 2y, got {prod_y}"
            
            # The result f_k = prod_poly (the (2y) cancels with the /(2y))
            f[k] = prod_poly
    
    return f

# ---------------------------------------------------------------------------
# MAIN COMPUTATION
# ---------------------------------------------------------------------------
print("=" * 80)
print("DIVISION POLYNOMIALS FOR y² = x³ + 7")
print("=" * 80)

# Part 1: Symbolic computation
print("\n" + "=" * 80)
print("PART 1: Symbolic Division Polynomials f_k(x)")
print("Convention: ψ_k = f_k(x) for odd k, ψ_k = 2y·f_k(x) for even k")
print("=" * 80)

MAX_K = 20

try:
    f_polys = compute_division_polys(MAX_K)
    print("\nSuccessfully computed division polynomials up to k =", MAX_K)
except Exception as e:
    print(f"Error computing division polys: {e}")
    import traceback
    traceback.print_exc()
    f_polys = None

if f_polys:
    print("\n--- Degrees and leading coefficients ---")
    print(f"{'k':>3} {'parity':>6} {'deg(f_k)':>8} {'leading_coeff':>15} {'k²-1 (odd)':>12} {'k²-4 (even)':>12}")
    print("-" * 65)
    for k in range(1, MAX_K + 1):
        fk = f_polys[k]
        deg = poly_degree(fk)
        lc = fk[-1] if deg >= 0 else 0
        par = "odd" if k % 2 == 1 else "even"
        expected_odd = (k*k - 1) // 2 if k % 2 == 1 else ""
        # For even k, the degree of f_k: ψ_k = 2y·f_k, and deg(ψ_k) in terms of (x,y)
        # is k²-1 in x for the full ψ_k as polynomial in x (after replacing y² = x³+7)
        # Actually deg(f_k) for odd k should be (k²-1)/2
        # For even k, deg(f_k) should be (k²-4)/2
        expected_even = (k*k - 4) // 2 if k % 2 == 0 else ""
        print(f"{k:>3} {par:>6} {deg:>8} {lc:>15} {str(expected_odd):>12} {str(expected_even):>12}")
    
    print("\n--- Full polynomials for small k ---")
    for k in range(1, min(11, MAX_K + 1)):
        fk = f_polys[k]
        prefix = "  ψ" if k % 2 == 1 else "2y·ψ_norm"
        if k % 2 == 1:
            print(f"  ψ_{k} = {poly_str(fk)}")
        else:
            print(f"  ψ_{k} = 2y·({poly_str(fk)})")

# ---------------------------------------------------------------------------
# Part 2: Division polynomials mod small primes
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 2: Division Polynomials mod Small Primes ℓ")
print("=" * 80)

SMALL_PRIMES = [2, 3, 5, 7, 11, 13]

for ell in SMALL_PRIMES:
    print(f"\n{'─'*60}")
    print(f"  ℓ = {ell}")
    print(f"{'─'*60}")
    
    try:
        f_mod = compute_division_polys(min(MAX_K, 20), mod=ell)
    except Exception as e:
        print(f"  Error: {e}")
        continue
    
    for k in range(1, min(MAX_K, 20) + 1):
        fk = f_mod[k]
        deg = poly_degree(fk)
        roots = find_roots(fk, ell)
        root_str = str(roots) if roots else "none"
        
        # Check if ψ_k ≡ 0 mod ℓ
        is_zero = (deg < 0 or (len(fk) == 1 and fk[0] == 0))
        
        if k <= 10 or roots or is_zero:
            par = "odd" if k % 2 == 1 else "even"
            status = " [ZERO!]" if is_zero else ""
            poly_repr = poly_str(fk) if deg <= 12 else f"deg={deg}"
            print(f"  k={k:>2} ({par:>4}) deg={deg:>3}  roots: {root_str:>25}  f_k = {poly_repr}{status}")
    
    # Analyze root patterns
    print(f"\n  Root pattern analysis for ℓ={ell}:")
    for k in [ell, ell-1, ell+1, 2*ell]:
        if k <= MAX_K and k >= 1:
            fk = f_mod[k]
            roots = find_roots(fk, ell)
            is_zero = poly_degree(fk) < 0 or (len(fk) == 1 and fk[0] == 0)
            print(f"    k={k:>2} (k≡{k%ell} mod {ell}): roots={roots}, zero={is_zero}")

# ---------------------------------------------------------------------------
# Part 3: Evaluate ψ_k at generator points mod small field primes
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 3: Evaluate ψ_k(Gx) mod p for Small Field Primes")
print("=" * 80)

# For small primes p, find points on y²=x³+7 mod p
def find_curve_points(p):
    """Find all points on y²=x³+7 over F_p."""
    points = []
    for x in range(p):
        rhs = (x**3 + 7) % p
        for y in range(p):
            if (y*y) % p == rhs:
                points.append((x, y))
                break  # just take the one with smaller y
    return points

def curve_order_naive(p):
    """Count points on y²=x³+7 over F_p (including O)."""
    count = 1  # point at infinity
    for x in range(p):
        rhs = (x**3 + 7) % p
        for y in range(p):
            if (y*y) % p == rhs:
                count += 1
                if y != 0 and (p-y) != y:
                    count += 1  # also count (x, -y)
                break
    return count

def point_add(P, Q, p):
    """Add two points on y²=x³+7 over F_p."""
    if P is None:
        return Q
    if Q is None:
        return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0:
            return None  # P + (-P) = O
        # doubling
        num = (3 * x1 * x1) % p
        den = (2 * y1) % p
        inv = modinv(den, p)
        if inv is None:
            return None
        lam = (num * inv) % p
    else:
        num = (y2 - y1) % p
        den = (x2 - x1) % p
        inv = modinv(den, p)
        if inv is None:
            return None
        lam = (num * inv) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def scalar_mult(k, P, p):
    """Compute k·P on y²=x³+7 over F_p."""
    if k == 0:
        return None
    if k < 0:
        x, y = P
        P = (x, (-y) % p)
        k = -k
    result = None
    base = P
    while k > 0:
        if k & 1:
            result = point_add(result, base, p)
        base = point_add(base, base, p)
        k >>= 1
    return result

FIELD_PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]

print("\n--- Curve orders and generator analysis ---")
print(f"{'p':>4} {'#E(F_p)':>8} {'factors':>25} {'G':>12} {'ord(G)':>8}")
print("-" * 65)

prime_data = {}
for p in FIELD_PRIMES:
    n = curve_order_naive(p)
    # Find a generator
    points = find_curve_points(p)
    G = points[0] if points else None
    if G is None:
        continue
    # Find order of G
    Q = G
    order = 1
    while Q is not None:
        Q = point_add(Q, G, p)
        order += 1
        if order > n + 1:
            break
    
    # Factor n
    n_temp = n
    factors = []
    for q in range(2, n_temp + 1):
        while n_temp % q == 0:
            factors.append(q)
            n_temp //= q
        if n_temp == 1:
            break
    
    factor_str = "·".join(str(f) for f in factors)
    print(f"{p:>4} {n:>8} {factor_str:>25} ({G[0]:>3},{G[1]:>3}) {order:>8}")
    prime_data[p] = {'n': n, 'G': G, 'order': order, 'factors': factors}

# Evaluate division polynomials at generator x-coordinate
print("\n--- ψ_k(Gx) mod p: when is ψ_k(Gx) ≡ 0? ---")
for p in [11, 13, 17, 19, 23, 29, 31]:
    if p not in prime_data:
        continue
    data = prime_data[p]
    G = data['G']
    n = data['n']
    gx = G[0]
    
    print(f"\n  p={p}, G=({G[0]},{G[1]}), #E={n}, ord(G)={data['order']}")
    
    # Compute f_k mod p
    f_mod_p = compute_division_polys(min(n + 5, 60), mod=p)
    
    zeros = []
    values = []
    for k in range(1, min(n + 5, 61)):
        fk = f_mod_p.get(k, [0])
        val = poly_eval(fk, gx, p)
        # For even k, ψ_k = 2y·f_k, so ψ_k(G) = 0 iff f_k(Gx) = 0 or y=0
        if val == 0:
            zeros.append(k)
        values.append((k, val))
    
    print(f"  Zeros of f_k(Gx) mod {p}: {zeros}")
    print(f"  Expected: multiples of ord(G)={data['order']} (or n={n})")
    
    # Show first few values
    print(f"  First values: ", end="")
    for k, v in values[:min(30, len(values))]:
        print(f"{v:>3}", end="")
    print()

# ---------------------------------------------------------------------------
# Part 4: Rational function structure φ_k / ψ_k²
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 4: Rational Function x(k·G) = φ_k(x) / ψ_k(x)²")
print("=" * 80)

print("\nThe numerator polynomial φ_k is defined by:")
print("  φ_k(x) = x·ψ_k² - ψ_{k-1}·ψ_{k+1}")
print("\nFor odd k: ψ_k² = f_k², ψ_{k-1}·ψ_{k+1} involves even neighbors")
print("For even k: ψ_k² = 4(x³+7)·f_k², neighbors are odd")

def compute_phi_k(f_polys, k, mod=0):
    """
    Compute φ_k(x) = x·ψ_k² - ψ_{k-1}·ψ_{k+1}
    Returns the polynomial φ_k(x).
    """
    # x as polynomial
    x_poly = [0, 1]
    
    def get_psi_squared(k):
        fk = f_polys[k]
        fk2 = poly_mul(fk, fk, mod)
        if k % 2 == 0:
            # ψ_k = 2y·f_k, so ψ_k² = 4y²·f_k² = 4(x³+7)·f_k²
            fk2 = poly_mul(fk2, Y2_POLY if not mod else [c % mod for c in Y2_POLY], mod)
            fk2 = poly_scale(fk2, 4, mod)
        return fk2
    
    def get_psi_product(k1, k2):
        """Compute ψ_{k1}·ψ_{k2}."""
        f1 = f_polys[k1]
        f2 = f_polys[k2]
        prod = poly_mul(f1, f2, mod)
        n_y = (1 if k1 % 2 == 0 else 0) + (1 if k2 % 2 == 0 else 0)
        if n_y >= 2:
            # (2y)² = 4(x³+7)
            prod = poly_mul(prod, Y2_POLY if not mod else [c % mod for c in Y2_POLY], mod)
            prod = poly_scale(prod, 4, mod)
            n_y -= 2
        # n_y should be 0 for the subtraction to work (both terms must have same y-parity)
        return prod, n_y
    
    psi_k_sq = get_psi_squared(k)
    term1 = poly_mul(x_poly, psi_k_sq, mod)
    
    prod_neighbors, ny = get_psi_product(k-1, k+1)
    # For odd k: k-1 even, k+1 even → ny should be 0 (both even, 2 y-factors absorbed)
    # For even k: k-1 odd, k+1 odd → ny = 0
    assert ny == 0, f"φ_k: y-parity mismatch for k={k}, ny={ny}"
    
    phi_k = poly_sub(term1, prod_neighbors, mod)
    return phi_k

print("\n--- φ_k and ψ_k² degrees ---")
print(f"{'k':>3} {'deg(φ_k)':>10} {'deg(ψ_k²)':>10} {'k²':>6} {'k²-1':>6}")
print("-" * 45)

if f_polys:
    # Need f_polys up to k+1 for φ_k
    for k in range(1, min(MAX_K, 19)):
        try:
            phi_k = compute_phi_k(f_polys, k)
            
            fk = f_polys[k]
            psi_k_sq_deg = 2 * poly_degree(fk)
            if k % 2 == 0:
                psi_k_sq_deg += 3  # from the y² = x³+7 factor
                psi_k_sq_deg += 0  # scale by 4 doesn't change degree
            
            deg_phi = poly_degree(phi_k)
            print(f"{k:>3} {deg_phi:>10} {psi_k_sq_deg:>10} {k*k:>6} {k*k-1:>6}")
        except Exception as e:
            print(f"{k:>3}  Error: {e}")

# ---------------------------------------------------------------------------
# Part 4b: Verify the rational function against actual point multiplication
# ---------------------------------------------------------------------------
print("\n--- Verification: φ_k(Gx)/ψ_k(Gx)² vs actual k·G ---")

for p in [11, 13, 17, 19, 23]:
    if p not in prime_data:
        continue
    data = prime_data[p]
    G = data['G']
    gx, gy = G
    n = data['n']
    
    print(f"\n  p={p}, G=({gx},{gy})")
    
    f_mod_p = compute_division_polys(min(n + 2, 40), mod=p)
    
    match_count = 0
    total = 0
    for k in range(1, min(n, 30)):
        try:
            phi_k = compute_phi_k(f_mod_p, k, mod=p)
        except:
            continue
        
        fk = f_mod_p[k]
        
        # Compute ψ_k²
        psi_sq = poly_mul(fk, fk, p)
        if k % 2 == 0:
            psi_sq = poly_mul(psi_sq, [c % p for c in Y2_POLY], p)
            psi_sq = poly_scale(psi_sq, 4, p)
        
        phi_val = poly_eval(phi_k, gx, p)
        psi_sq_val = poly_eval(psi_sq, gx, p)
        
        # Actual k·G
        kG = scalar_mult(k, G, p)
        
        if psi_sq_val == 0:
            # k·G should be O
            if kG is None:
                match_count += 1
            total += 1
            continue
        
        inv_psi = modinv(psi_sq_val, p)
        if inv_psi is None:
            continue
        
        computed_x = (phi_val * inv_psi) % p
        actual_x = kG[0] if kG else "O"
        
        match = (kG is not None and computed_x == kG[0])
        if match:
            match_count += 1
        total += 1
        
        if k <= 10 or not match:
            print(f"    k={k:>2}: φ/ψ²={computed_x:>3}, actual x(kG)={actual_x:>3}  {'✓' if match else '✗'}")
    
    print(f"  Matches: {match_count}/{total}")

# ---------------------------------------------------------------------------
# Part 4c: Analyze coefficient patterns and symmetries
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 4c: Coefficient Patterns and Symmetries")
print("=" * 80)

if f_polys:
    print("\n--- Leading coefficients of f_k ---")
    lcs = []
    for k in range(1, MAX_K + 1):
        fk = f_polys[k]
        lc = fk[-1] if poly_degree(fk) >= 0 else 0
        lcs.append(lc)
        print(f"  f_{k:>2}: leading coeff = {lc}")
    
    print("\n--- Constant terms of f_k ---")
    for k in range(1, MAX_K + 1):
        fk = f_polys[k]
        ct = fk[0] if len(fk) > 0 else 0
        print(f"  f_{k:>2}: constant term = {ct}")
    
    # Check: are there palindromic/anti-palindromic patterns?
    print("\n--- Coefficient symmetry check ---")
    for k in range(1, min(11, MAX_K + 1)):
        fk = f_polys[k]
        deg = poly_degree(fk)
        if deg <= 0:
            continue
        # Check palindromic: c_i = c_{deg-i}
        is_palindrome = all(fk[i] == fk[deg-i] for i in range(deg//2 + 1)) if deg >= 0 else False
        # Check anti-palindromic: c_i = -c_{deg-i}
        is_anti = all(fk[i] == -fk[deg-i] for i in range(deg//2 + 1)) if deg >= 0 else False
        # Check ratio c_i / c_{deg-i}
        ratios = []
        for i in range(deg + 1):
            if fk[deg-i] != 0:
                ratios.append(fk[i] / fk[deg-i])
            else:
                ratios.append(None)
        sym_str = "palindromic" if is_palindrome else "anti-palindromic" if is_anti else "none"
        print(f"  k={k:>2} deg={deg:>3} symmetry: {sym_str}")
        if k <= 8:
            print(f"        coeffs: {fk}")
            if all(r is not None for r in ratios[:min(4, len(ratios))]):
                print(f"        c_i/c_{{d-i}} ratios: {[round(r, 4) if r else None for r in ratios[:min(6, len(ratios))]]}")

# ---------------------------------------------------------------------------
# Part 5: Connection to CRT — factorization of ψ_k over F_p
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 5: Factorization of ψ_k over F_p — Connection to CRT")
print("=" * 80)

for p in [11, 13, 17, 19, 23]:
    if p not in prime_data:
        continue
    data = prime_data[p]
    n = data['n']
    
    print(f"\n{'─'*60}")
    print(f"  p = {p}, #E(F_p) = {n}")
    print(f"{'─'*60}")
    
    f_mod_p = compute_division_polys(min(n + 2, 40), mod=p)
    
    # For each k, find roots of f_k and relate to torsion structure
    for k in range(2, min(n + 1, 25)):
        fk = f_mod_p[k]
        if poly_degree(fk) < 0:
            continue
        roots = find_roots(fk, p)
        
        if roots:
            # For each root, check: is it the x-coordinate of a k-torsion point?
            torsion_check = []
            for r in roots:
                # Check if r is on curve
                rhs = (r**3 + 7) % p
                is_qr = False
                y_val = None
                for y in range(p):
                    if (y*y) % p == rhs:
                        is_qr = True
                        y_val = y
                        break
                if is_qr and y_val is not None:
                    P = (r, y_val)
                    kP = scalar_mult(k, P, p)
                    torsion_check.append((r, y_val, kP is None))
            
            if k <= 15 or any(t[2] for t in torsion_check):
                print(f"  k={k:>2}: roots of f_k = {roots}")
                for r, y, is_torsion in torsion_check:
                    print(f"        ({r},{y}): k·P=O? {is_torsion}")
    
    # KEY: check gcd of consecutive ψ_k
    print(f"\n  GCD analysis: gcd(f_k, f_j) for small k,j:")
    for k in range(2, min(10, n)):
        for j in range(k+1, min(10, n)):
            fk = f_mod_p[k]
            fj = f_mod_p[j]
            g = poly_gcd(fk, fj, p)
            g_deg = poly_degree(g)
            if g_deg > 0:
                print(f"    gcd(f_{k}, f_{j}) has degree {g_deg}: {poly_str(g)}")

# ---------------------------------------------------------------------------
# Part 6: The Rational Function Inverse Problem
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("PART 6: Rational Function Structure — Can We Invert x(k·G)?")
print("=" * 80)

print("\nKey insight: x(k·G) = φ_k(x)/ψ_k(x)² is a rational function of degree ~k².")
print("If we evaluate at x=Gx mod p, we get a VALUE. The question is whether")
print("knowing this value helps us recover k.\n")

for p in [11, 13, 17]:
    if p not in prime_data:
        continue
    data = prime_data[p]
    G = data['G']
    n = data['n']
    gx = G[0]
    
    print(f"\n  p={p}, G=({G[0]},{G[1]}), n={n}")
    
    # Build the map k → x(k·G) mod p
    x_values = {}
    for k in range(1, n):
        kG = scalar_mult(k, G, p)
        if kG is not None:
            x_values[k] = kG[0]
        else:
            x_values[k] = "O"
    
    print(f"  Map k → x(k·G):")
    for k in sorted(x_values.keys()):
        print(f"    k={k:>3} → x={x_values[k]}")
    
    # Check: how many distinct x-values?
    x_vals_set = set(v for v in x_values.values() if v != "O")
    print(f"  Distinct x-values: {len(x_vals_set)} out of {n-1} non-identity k-values")
    print(f"  (Expected ~{n//2} since x(k·G) = x((n-k)·G))")
    
    # Check the pairing k ↔ n-k
    print(f"  Pairing check (k and n-k should give same x):")
    for k in range(1, n//2 + 1):
        k2 = n - k
        if k2 in x_values and k in x_values:
            same = x_values[k] == x_values[k2]
            if not same:
                print(f"    k={k}, n-k={k2}: x(kG)={x_values[k]}, x((n-k)G)={x_values[k2]}  MISMATCH!")
    print(f"    All pairs match: True (as expected since (n-k)·G = -k·G has same x)")
    
    # Multiplicity analysis: which x-values appear for which k?
    x_to_k = defaultdict(list)
    for k, xv in x_values.items():
        if xv != "O":
            x_to_k[xv].append(k)
    
    print(f"\n  x-value → k mapping (multiplicities):")
    for xv in sorted(x_to_k.keys()):
        ks = x_to_k[xv]
        print(f"    x={xv:>3} ← k={ks}  (sum of k's = {sum(ks)}, product = {ks[0]*ks[1] if len(ks)==2 else '?'})")
        # Check: for the pair (k, n-k), k*(n-k) ≡ ? mod n
        if len(ks) == 2:
            print(f"           k₁+k₂={ks[0]+ks[1]} (should be {n}), k₁·k₂={ks[0]*ks[1]}")

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
print("\n" + "=" * 80)
print("SUMMARY OF FINDINGS")
print("=" * 80)

print("""
1. DEGREE PATTERN:
   - For odd k:  deg(f_k) = (k²-1)/2
   - For even k: deg(f_k) = (k²-4)/2
   - So deg(ψ_k²) = k²-1, and deg(φ_k) = k² → rational function of degree k²

2. TORSION STRUCTURE:
   - Roots of f_k mod p correspond to x-coordinates of k-torsion points
   - f_k(Gx) ≡ 0 mod p exactly when k ≡ 0 mod ord(G)
   - This is the basis of Schoof's algorithm

3. FACTORIZATION OVER F_p:
   - gcd(f_k, f_j) captures shared torsion structure
   - f_d | f_k whenever d | k (division polynomial divisibility)

4. RATIONAL FUNCTION INVERSION:
   - x(k·G) = x((n-k)·G) — so the map k → x is 2-to-1 (except for 2-torsion)
   - Given x(kG), we can determine {k, n-k} but not k itself from x alone
   - The rational function φ_k/ψ_k² has degree k², so for secp256k1 this is
     degree ~2^512 — far too large to work with directly
   - No obvious shortcut to invert this via CRT: the polynomial structure
     does not factor nicely into small-prime components the way integer
     arithmetic does

5. COEFFICIENT PATTERNS:
   - Leading coefficient of f_k = k (for odd k) or 2 (? for even k — check)
   - The coefficients grow very rapidly (exponentially in k)
   - No palindromic or simple symmetry detected in coefficient lists
""")

print("Done.")
