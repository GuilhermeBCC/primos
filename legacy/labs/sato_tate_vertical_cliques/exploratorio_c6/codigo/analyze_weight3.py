#!/usr/bin/env python3
"""
analyze_weight3.py — Identify the weight-3 character sum
==========================================================
The NEW component has residual after poly+T5 ≈ 10^6.
This residual IS the weight-3 invariant.

We need to:
1. Understand the structure of the 104 POLY subsets
2. Compute what character sum the NEW subsets represent
3. Find if it matches a known K3 surface trace
"""
import json
import numpy as np

with open('full_wh_extended.json') as f:
    data = json.load(f)

results = data['results']
n = len(results)
ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
T_all = np.array([r['T'] for r in results], dtype=np.float64)

X_poly = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2])

# Classify
poly_subs = []
new_subs = []
for S in range(16384):
    vals = T_all[:, S]
    c, _, _, _ = np.linalg.lstsq(X_poly, vals, rcond=None)
    resid = np.max(np.abs(vals - X_poly @ c))
    if resid < 0.5:
        poly_subs.append(S)
    else:
        new_subs.append(S)

print(f"POLY subsets: {len(poly_subs)}")
print(f"NEW subsets: {len(new_subs)}")
print()

# Analyze POLY subsets: what do they have in common?
print("=" * 70)
print("STRUCTURE OF POLY SUBSETS (104)")
print("=" * 70)
print()

# Count popcount distribution
from collections import Counter
pc_dist = Counter()
for S in poly_subs:
    pc_dist[bin(S).count('1')] += 1
print(f"Popcount distribution: {dict(sorted(pc_dist.items()))}")

# Which factors appear/don't appear?
# Factor i appears in subset S iff bit i of S is set
factor_freq = [0] * 14
for S in poly_subs:
    for i in range(14):
        if S & (1 << i):
            factor_freq[i] += 1

factor_names = ['χ(x)', 'χ(x-1)', 'χ(y)', 'χ(y-1)', 'χ(z)', 'χ(z-1)',
                'χ(w)', 'χ(w-1)', 'χ(x-y)', 'χ(x-z)', 'χ(x-w)', 
                'χ(y-z)', 'χ(y-w)', 'χ(z-w)']

print("\nFactor frequency in POLY subsets:")
for i in range(14):
    print(f"  {factor_names[i]:>12}: {factor_freq[i]:>4}/104 = {factor_freq[i]/104*100:.1f}%")

# The EMPTY subset (S=0) should always be POLY (it's just C(p-2,4))
print(f"\n  S=0 (empty) is POLY: {0 in poly_subs}")
print(f"  S=0 value: {T_all[0, 0]} = C({int(ps[0])-2},4) = {int(ps[0]-2)*(int(ps[0])-3)*(int(ps[0])-4)*(int(ps[0])-5)//24}")

# List all POLY subsets
print("\n  POLY subsets (binary):")
for S in poly_subs[:30]:
    bits = bin(S)[2:].zfill(14)
    # Group: [vx,vx-1, vy,vy-1, vz,vz-1, vw,vw-1 | exy,exz,exw,eyz,eyw,ezw]
    vertex = bits[:8]
    edge = bits[8:]
    
    vals = T_all[:, S]
    c, _, _, _ = np.linalg.lstsq(X_poly, vals, rcond=None)
    coeff_str = " + ".join(f"{int(round(c)):>6}×{nm}" for c, nm in 
        zip(c, ['p³','p²','p','1','up','u','u²']) if abs(c) > 0.5)
    print(f"  S={S:>5} [{vertex}|{edge}] : {coeff_str}")

print()

# NOW: analyze the NEW component
# The sum of NEW T_S values has the structure:
# new_sum = poly_part + T5_part + WEIGHT3_RESIDUAL
print("=" * 70)
print("NEW COMPONENT ANALYSIS")
print("=" * 70)

new_sum = np.sum(T_all[:, new_subs], axis=1)
poly_sum = np.sum(T_all[:, poly_subs], axis=1)

# The total is 16384 * c4g
# poly_sum is polynomial
# new_sum = 16384 * c4g - poly_sum

# Fit new_sum with poly + T5 + T5^2 and more
X_ext = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s, T5s*ps, T5s*us
])

c_ext, _, _, _ = np.linalg.lstsq(X_ext, new_sum, rcond=None)
resid_ext = new_sum - X_ext @ c_ext
print(f"\nnew_sum fit with poly(p,u,T5,cross): max|resid| = {np.max(np.abs(resid_ext)):.2f}")

# The residual IS the weight-3 invariant × coefficient
weight3 = resid_ext
print(f"\nWeight-3 invariant (residual):")
for i in range(n):
    print(f"  p={int(ps[i]):>4}: W₃ = {weight3[i]:>12.2f}")

# Check: is weight3 correlated with any known quantity?
# Try: Σ χ(x)·aₓ² = M2tw (already part of T5)
# Try: Σ χ(x)·aₓ·a_{1-x} (convolution)
# These were already tested and gave 0 correlation...

# The key question: what is the DENOMINATOR?
# new_sum ≈ K * something_integer
# Let's look at GCD
new_int = [int(round(x)) for x in new_sum]
from math import gcd
from functools import reduce
g = reduce(gcd, [abs(x) for x in new_int if x != 0])
print(f"\nGCD of new_sum values: {g}")
print(f"new_sum / {g}: {[x//g for x in new_int]}")

# Also check: is 16384·c4g - poly_sum = new_sum exactly?
verify = 16384 * np.array([r['c4g'] for r in results]) - poly_sum
print(f"\nVerify: 16384·c4g - poly_sum = new_sum? max diff = {np.max(np.abs(verify - new_sum)):.6f}")

# Key: the formula should be
# 16384·c₄(Γ) = [-2p³ + 29p² - 138p + 214] + NEW_SUM
# where NEW_SUM contains T5 terms AND the weight-3 invariant
# 
# So: 16384·c₄(Γ) + 2p³ - 29p² + 138p - 214 = NEW_SUM
#
# And NEW_SUM = further_poly(p,u) + α·T5 + β·W3
# where W3 is the weight-3 invariant

print("\n" + "=" * 70)
print("FORMULA SEARCH: 16384·c₄(Γ) = poly(p,u) + α·T₅ + β·W₃")
print("=" * 70)

target = 16384 * np.array([r['c4g'] for r in results])

# Try finding integer coefficients with various normalizations
for K_mult in [1, 2, 4, 8, 16, 24]:
    Kt = K_mult * target
    X_k = np.column_stack([
        ps**4, ps**3, ps**2, ps, np.ones(n),
        us*ps**2, us*ps, us, us**2,
        T5s
    ])
    ck, _, _, _ = np.linalg.lstsq(X_k, Kt, rcond=None)
    pred = X_k @ ck
    resid = Kt - pred
    max_r = np.max(np.abs(resid))
    
    # Check integer coefficients
    all_int = all(abs(c - round(c)) < 0.5 for c in ck)
    
    if all_int:
        print(f"\n  K={K_mult}: all integer coefficients!")
        names_k = ['p⁴','p³','p²','p','1','u·p²','u·p','u','u²','T₅']
        for nm, c in zip(names_k, ck):
            if abs(c) > 0.5:
                print(f"    {int(round(c)):>10} × {nm}")
        print(f"    max|resid| = {max_r:.2f}")
        print(f"    resid / K = {max_r/K_mult:.2f}")
