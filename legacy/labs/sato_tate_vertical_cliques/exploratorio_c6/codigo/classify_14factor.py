#!/usr/bin/env python3
"""
classify_14factor.py — Classify all 2^14 T_S patterns
========================================================
For each of the 16384 subsets S, classify T_S as:
  (A) Polynomial in (p, u)          → "POLY" 
  (B) Polynomial + linear in T5     → "T5"
  (C) Neither (A) nor (B)           → "NEW" ← the weight-3 invariant!

Then extract the NEW invariant T₆ and verify the formula:
  16384 · c₄(Γ) = Σ_{poly} T_S + Σ_{T5} T_S + Σ_{NEW} T_S
"""
import json
import numpy as np
from collections import Counter

# Load data
with open('wht_bigrun.json') as f:
    data = json.load(f)

results = data['results']
n = len(results)
primes = [r['p'] for r in results]
ps = np.array(primes, dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in results], dtype=np.float64)

# All T_S values: shape (n_primes, 16384)
T_all = np.array([r['T'] for r in results], dtype=np.float64)

print(f"Loaded {n} primes: {primes[0]}..{primes[-1]}")
print(f"c₄(Γ) values: {[int(c) for c in c4gs]}")
print()

# Build feature matrices
# Polynomial features (in p and u), degree appropriate for T_S
# T_S should be O(p^3) or less (since 4 vertices contribute at most p^3 to each sum)
X_poly = np.column_stack([
    ps**3, ps**2, ps, np.ones(n),
    us * ps, us, us**2
])

X_t5 = np.column_stack([
    ps**3, ps**2, ps, np.ones(n),
    us * ps, us, us**2,
    T5s
])

# Classify each subset
num_subsets = 1 << 14
poly_count = 0
t5_count = 0
new_count = 0

poly_sum = np.zeros(n)
t5_sum = np.zeros(n)
new_sum = np.zeros(n)

poly_subsets = []
t5_subsets = []
new_subsets = []

TOL = 0.5  # Residual tolerance for integer fit

for S in range(num_subsets):
    vals = T_all[:, S]
    
    # Test polynomial fit
    try:
        c_poly, _, _, _ = np.linalg.lstsq(X_poly, vals, rcond=None)
        resid_poly = np.max(np.abs(vals - X_poly @ c_poly))
    except:
        resid_poly = 1e10
    
    if resid_poly < TOL:
        poly_count += 1
        poly_sum += vals
        poly_subsets.append(S)
        continue
    
    # Test polynomial + T5
    try:
        c_t5, _, _, _ = np.linalg.lstsq(X_t5, vals, rcond=None)
        resid_t5 = np.max(np.abs(vals - X_t5 @ c_t5))
    except:
        resid_t5 = 1e10
    
    if resid_t5 < TOL:
        t5_count += 1
        t5_sum += vals
        t5_subsets.append(S)
        continue
    
    # NEW pattern!
    new_count += 1
    new_sum += vals
    new_subsets.append(S)

print("=" * 70)
print("CLASSIFICATION RESULTS")
print("=" * 70)
print(f"  POLY patterns: {poly_count} ({100*poly_count/num_subsets:.1f}%)")
print(f"  T5   patterns: {t5_count} ({100*t5_count/num_subsets:.1f}%)")
print(f"  NEW  patterns: {new_count} ({100*new_count/num_subsets:.1f}%)")
print(f"  Total:         {poly_count + t5_count + new_count} / {num_subsets}")
print()

# Verify decomposition
total_sum = poly_sum + t5_sum + new_sum
expected = 16384 * c4gs
print(f"  Verification: Σ T_S = 16384 · c₄(Γ)")
for i in range(n):
    diff = abs(total_sum[i] - expected[i])
    print(f"    p={primes[i]}: sum={total_sum[i]:.0f}, expected={expected[i]:.0f}, diff={diff:.4f}")

print()

# Analyze POLY component
print("=" * 70)
print(f"POLY COMPONENT ({poly_count} patterns)")
print("=" * 70)
print(f"  Poly sum / 16384 for each prime:")
for i in range(n):
    print(f"    p={primes[i]}: {poly_sum[i]/16384:.6f}")

# Fit poly_sum as polynomial
c_ps, _, _, _ = np.linalg.lstsq(X_poly, poly_sum, rcond=None)
resid_ps = poly_sum - X_poly @ c_ps
print(f"\n  Poly sum fit max|resid| = {np.max(np.abs(resid_ps)):.4f}")
names = ['p³', 'p²', 'p', '1', 'u·p', 'u', 'u²']
print("  Coefficients:")
for nm, c in zip(names, c_ps):
    if abs(c) > 0.5:
        print(f"    {int(round(c)):>10} × {nm}")

print()

# Analyze T5 component  
print("=" * 70)
print(f"T5 COMPONENT ({t5_count} patterns)")
print("=" * 70)
print(f"  T5 sum for each prime:")
for i in range(n):
    print(f"    p={primes[i]}: {t5_sum[i]:.0f}")

# Fit t5_sum = poly + alpha * T5
c_ts, _, _, _ = np.linalg.lstsq(X_t5, t5_sum, rcond=None)
resid_ts = t5_sum - X_t5 @ c_ts
print(f"\n  T5 sum fit max|resid| = {np.max(np.abs(resid_ts)):.4f}")
names_t5 = ['p³', 'p²', 'p', '1', 'u·p', 'u', 'u²', 'T5']
print("  Coefficients:")
for nm, c in zip(names_t5, c_ts):
    if abs(c) > 0.5:
        print(f"    {int(round(c)):>10} × {nm}")

print()

# Analyze NEW component — THE WEIGHT-3 INVARIANT
print("=" * 70)
print(f"*** NEW COMPONENT = T₆ ({new_count} patterns) ***")  
print("=" * 70)
print(f"\n  T₆ (raw) for each prime:")
for i in range(n):
    print(f"    p={primes[i]}: T₆ = {new_sum[i]:.0f}")

# Check: does T6 = new_sum explain the residual of c₄(Γ)?
# After subtracting poly + T5 parts, the remainder should be new_sum/16384
print(f"\n  T₆ / 16384:")
for i in range(n):
    print(f"    p={primes[i]}: {new_sum[i]/16384:.6f}")

# Test if new_sum is polynomial + T5
c_new, _, _, _ = np.linalg.lstsq(X_t5, new_sum, rcond=None)
resid_new_t5 = new_sum - X_t5 @ c_new
print(f"\n  T₆ fit with poly+T5: max|resid| = {np.max(np.abs(resid_new_t5)):.4f}")

if np.max(np.abs(resid_new_t5)) > 1.0:
    print("  >>> T₆ has a genuinely NEW component!")
    print(f"  >>> This is the WEIGHT-3 INVARIANT!")
    print(f"\n  Residual T₆ - poly(p,u) - α·T5:")
    residual_T6 = new_sum - X_t5 @ c_new
    for i in range(n):
        print(f"    p={primes[i]}: {residual_T6[i]:.2f}")
    
    # This residual IS the weight-3 invariant (up to scaling)
    # Save it
    print(f"\n  Saving weight-3 invariant values...")
    with open('weight3_invariant.json', 'w') as f:
        json.dump({
            'primes': primes,
            'T6_raw': [float(x) for x in new_sum],
            'T6_residual': [float(x) for x in residual_T6],
            'poly_sum': [float(x) for x in poly_sum],
            't5_sum': [float(x) for x in t5_sum],
        }, f, indent=2)
else:
    print("  T₆ is fully explained by poly + T5.")
    print("  NO new weight-3 invariant needed!")
