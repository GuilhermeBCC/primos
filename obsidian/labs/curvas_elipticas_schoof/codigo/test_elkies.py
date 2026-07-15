"""
Test Elkies classification for secp256k1 (j=0) using modular polynomials.
For j=0, Phi_l(0, Y) = c_{0,0} + sum_{m>=1} c_{m,0} * Y^m
We find roots of this polynomial in F_p to classify l as Elkies or Atkin.
"""
import os, re, time

def load_phi_at_j0(filepath, p):
    """Load Phi_l(0, Y) mod p from Sutherland file."""
    coeffs = {}
    with open(filepath) as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            m = re.match(r'\[(\d+),(\d+)\]\s+([-\d]+)', line)
            if not m:
                continue
            xpow, ypow, coeff = int(m.group(1)), int(m.group(2)), int(m.group(3))
            # Symmetry: [m,n] means c * (X^m*Y^n + X^n*Y^m) for m>n, c * X^m*Y^m for m=n
            # For X=0: X^m = 0 for m>0, X^0 = 1
            # Term [m, 0] with m>0: contributes c * X^0 * Y^m = c * Y^m (from the symmetric part)
            # Also contributes c * X^m * Y^0 = 0 (since X=0 and m>0)
            # Term [0, 0]: contributes c * X^0 * Y^0 = c (but we store m>=n, so this is just c_{0,0})
            # Actually [0,0] is not listed if coeff is 0
            if ypow == 0:
                coeffs[xpow] = coeffs.get(xpow, 0) + coeff
    max_deg = max(coeffs.keys()) if coeffs else 0
    poly = [0] * (max_deg + 1)
    for deg, c in coeffs.items():
        poly[deg] = c % p
    # Strip leading zeros
    while len(poly) > 1 and poly[-1] == 0:
        poly.pop()
    return poly

def poly_mod(a, b, p):
    a = list(a)
    while len(a) >= len(b):
        if a[-1] != 0:
            coeff = (a[-1] * pow(b[-1], p - 2, p)) % p
            for i in range(len(b)):
                a[len(a) - len(b) + i] = (a[len(a) - len(b) + i] - coeff * b[i]) % p
        a.pop()
    while a and a[-1] == 0:
        a.pop()
    return a if a else [0]

def poly_mul_mod(a, b, mod, p):
    n = len(a) + len(b) - 1
    r = [0] * n
    for i in range(len(a)):
        for j in range(len(b)):
            r[i + j] = (r[i + j] + a[i] * b[j]) % p
    return poly_mod(r, mod, p)

def poly_powmod(base, exp, mod, p):
    result = [1]
    b = list(base)
    while exp > 0:
        if exp & 1:
            result = poly_mul_mod(result, b, mod, p)
        exp >>= 1
        if exp > 0:
            b = poly_mul_mod(b, b, mod, p)
    return result

def poly_gcd(a, b, p):
    while b and b != [0]:
        a, b = b, poly_mod(a, b, p)
    if a and a[-1] != 0:
        inv = pow(a[-1], p - 2, p)
        a = [(c * inv) % p for c in a]
    return a

def find_roots_count(poly, p):
    """Count roots of poly in F_p using gcd(x^p - x, poly)."""
    x = [0, 1]
    xp = poly_powmod(x, p, poly, p)
    xp_minus_x = list(xp)
    while len(xp_minus_x) < 2:
        xp_minus_x.append(0)
    xp_minus_x[1] = (xp_minus_x[1] - 1) % p
    while xp_minus_x and xp_minus_x[-1] == 0:
        xp_minus_x.pop()
    if not xp_minus_x or xp_minus_x == [0]:
        return len(poly) - 1  # all roots
    g = poly_gcd(list(poly), xp_minus_x, p)
    return len(g) - 1 if g else 0

# secp256k1
p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
modpolys_dir = r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo\modpolys'

primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]

print("Elkies/Atkin classification for secp256k1 (j=0)")
print("=" * 60)
for l in primes:
    filepath = os.path.join(modpolys_dir, f'phi_{l}.txt')
    if not os.path.exists(filepath):
        print(f'l={l}: file not found')
        continue
    poly = load_phi_at_j0(filepath, p)
    t0 = time.time()
    nroots = find_roots_count(poly, p)
    elapsed = time.time() - t0
    elkies = 'ELKIES' if nroots > 0 else 'ATKIN'
    predicted = 'ELKIES' if l % 3 == 1 else 'ATKIN' if l % 3 == 2 else 'RAMIFIED'
    match = 'OK' if elkies == predicted or l == 3 else 'MISMATCH!'
    print(f'  l={l:3d}: deg={len(poly)-1:3d}, roots={nroots}, '
          f'{elkies:7s} (predicted: {predicted:8s}) {match}  [{elapsed:.3f}s]')
