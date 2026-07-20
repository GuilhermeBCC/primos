#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_arithmetic_decomposition.py
Decompose the TRUE c5(Gamma) into polynomial + arithmetic parts.
The polynomial orbits contribute a known polynomial, and the 11146 
arithmetic orbits carry the interesting signal.
"""
import json
from fractions import Fraction

DATA_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"

with open(DATA_PATH, 'r') as f:
    data = json.load(f)

primes = data['primes']
orbits = data['orbitSums']
N = 1 << 20  # 2^20 = 1048576

# === Step 1: Classify orbits ===
n_fit = 7  # fit degree-6 polynomial from 7 primes
poly_orbits = {}
arith_orbits = {}

for key, vals in orbits.items():
    A = []
    b = []
    for i in range(n_fit):
        p = primes[i]
        A.append([Fraction(p**j) for j in range(6, -1, -1)])
        b.append(Fraction(int(round(vals[i]))))
    
    ok = True
    for col in range(7):
        pivot = None
        for row in range(col, 7):
            if A[row][col] != 0:
                pivot = row
                break
        if pivot is None:
            ok = False
            break
        A[col], A[pivot] = A[pivot], A[col]
        b[col], b[pivot] = b[pivot], b[col]
        for row in range(7):
            if row == col:
                continue
            factor = A[row][col] / A[col][col]
            for c in range(7):
                A[row][c] -= factor * A[col][c]
            b[row] -= factor * b[col]
    
    if not ok:
        arith_orbits[key] = vals
        continue
    
    coeffs = [b[r] / A[r][r] for r in range(7)]
    
    is_poly = True
    for i in range(n_fit, len(primes)):
        p = primes[i]
        poly_vals = [Fraction(p**j) for j in range(6, -1, -1)]
        predicted = sum(coeffs[j] * poly_vals[j] for j in range(7))
        actual = Fraction(int(round(vals[i])))
        if predicted != actual:
            is_poly = False
            break
    
    if is_poly:
        poly_orbits[key] = (vals, coeffs)
    else:
        arith_orbits[key] = vals

print(f"Polynomial orbits: {len(poly_orbits)}")
print(f"Arithmetic orbits: {len(arith_orbits)}")

# === Step 2: Compute contributions ===
print("\n=== DECOMPOSITION: c5(Gamma) = poly_part + arith_part ===")
print(f"{'p':>5} {'c5_true':>12} {'poly_part':>15} {'arith_part':>15} {'ratio':>10}")
print("-" * 60)

c5_true_list = []
poly_part_list = []
arith_part_list = []

for i in range(len(primes)):
    p = primes[i]
    
    total_all = sum(vals[i] for vals in orbits.values())
    c5_true = total_all / (120 * N)
    
    total_poly = sum(vals[i] for vals, _ in poly_orbits.values())
    poly_part = total_poly / (120 * N)
    
    total_arith = sum(vals[i] for vals in arith_orbits.values())
    arith_part = total_arith / (120 * N)
    
    c5_true_list.append(c5_true)
    poly_part_list.append(poly_part)
    arith_part_list.append(arith_part)
    
    ratio = arith_part / c5_true if c5_true != 0 else float('nan')
    print(f"{p:5d} {c5_true:12.1f} {poly_part:15.4f} {arith_part:15.4f} {ratio:10.4f}")

# === Step 3: What is the polynomial part? ===
print("\n=== POLYNOMIAL PART ANALYSIS ===")
# The polynomial part is sum of all polynomial orbit values / (120 * 2^20)
# Let's express this as a polynomial in p
# Fit from the poly_part values
A = []
b = []
for i in range(7):
    p = primes[i]
    A.append([Fraction(p**j) for j in range(6, -1, -1)])
    b.append(Fraction(poly_part_list[i]).limit_denominator(10**15))

for col in range(7):
    pivot = None
    for row in range(col, 7):
        if A[row][col] != 0:
            pivot = row
            break
    A[col], A[pivot] = A[pivot], A[col]
    b[col], b[pivot] = b[pivot], b[col]
    for row in range(7):
        if row == col:
            continue
        factor = A[row][col] / A[col][col]
        for c in range(7):
            A[row][c] -= factor * A[col][c]
        b[row] -= factor * b[col]

poly_coeffs = [b[r] / A[r][r] for r in range(7)]
names = ['p^6', 'p^5', 'p^4', 'p^3', 'p^2', 'p', '1']
print("Polynomial part of c5(Gamma) = sum of poly orbit contributions / (120 * 2^20):")
for i, name in enumerate(names):
    print(f"  {name}: {float(poly_coeffs[i]):.10f}")

# === Step 4: Examine arithmetic part structure ===
print("\n=== ARITHMETIC PART: c5_arith(p) ===")
print("This is the TRUE non-trivial signal related to Frobenius/Legendre.")
print(f"{'p':>5} {'c5_arith':>12} {'c5_arith/p':>12}")
print("-" * 35)
for i in range(len(primes)):
    p = primes[i]
    a = arith_part_list[i]
    print(f"{p:5d} {a:12.4f} {a/p:12.6f}")

# === Step 5: Check if arithmetic part relates to known invariants ===
print("\n=== CORRELATION WITH KNOWN INVARIANTS ===")

# Compute some arithmetic invariants
def get_chi(p):
    chi = [0]*p
    for x in range(1, p):
        val = pow(x, (p-1)//2, p)
        chi[x] = -1 if val == p-1 else 1
    return chi

def decompose_prime(p):
    for a in range(1, int(p**0.5)+1, 2):
        rem = p - a*a
        b = int(round(rem**0.5))
        if b > 0 and b*b == rem and b%2 == 0:
            return a, b
    return None, None

invariants = {}
invariants['u'] = []  # a^2 - b^2
invariants['a_p'] = []  # sum of chi(x*(1-x))
invariants['ap_sq'] = []  # a_p^2

for p in primes:
    chi = get_chi(p)
    a, b = decompose_prime(p)
    u = a*a - b*b if a else 0
    invariants['u'].append(u)
    
    # Frobenius trace for E: y^2 = x(1-x) = x - x^2
    # a_p = -sum_{x=0}^{p-1} chi(x - x^2) = -sum chi(x(1-x))
    ap = 0
    for x in range(p):
        val = (x * (1 - x)) % p
        if val == 0:
            continue
        ap += chi[val]
    invariants['a_p'].append(-ap)
    invariants['ap_sq'].append(ap*ap)

# Compute correlations
for inv_name, inv_vals in invariants.items():
    if all(v == 0 for v in inv_vals):
        continue
    # Pearson correlation with arith_part
    n = len(primes)
    mean_x = sum(inv_vals) / n
    mean_y = sum(arith_part_list) / n
    cov = sum((inv_vals[i] - mean_x) * (arith_part_list[i] - mean_y) for i in range(n))
    var_x = sum((inv_vals[i] - mean_x)**2 for i in range(n))
    var_y = sum((arith_part_list[i] - mean_y)**2 for i in range(n))
    if var_x > 0 and var_y > 0:
        r = cov / (var_x * var_y)**0.5
        print(f"  corr(c5_arith, {inv_name}) = {r:.4f}")

print("\nDone.")
