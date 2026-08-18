#!/usr/bin/env python3
"""
classify_rich_fixed.py — Fixed classification of all 16384 T_S subsets with degree 4 features
"""
import json
import numpy as np

# Load full T_S data
with open('full_TS_data.json') as f:
    data = json.load(f)

results = data['results']
n = len(results)
ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in results], dtype=np.float64)

# All T_S values
T_all = np.array([r['T'] for r in results], dtype=np.float64)

print(f"Loaded {n} primes × 16384 T_S, p = {int(ps[0])}..{int(ps[-1])}")
print()

# Feature matrices for each level
# Level 0: polynomial in p only (up to degree 4)
X_L0 = np.column_stack([ps**4, ps**3, ps**2, ps, np.ones(n)])  # 5 features

# Level 1: polynomial in p and u (degree 4)
X_L1 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us * ps**2, us * ps, us, us**2
])  # 9 features

# Level 2: poly in p, u + T5 (degree 4)
X_L2 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us * ps**2, us * ps, us, us**2,
    T5s * ps, T5s, T5s * us
])  # 12 features

TOL = 0.5  # Integer tolerance

# Classify
L0_subs, L1_subs, L2_subs, W3_subs = [], [], [], []
L0_sum = np.zeros(n)
L1_sum = np.zeros(n)
L2_sum = np.zeros(n)
W3_sum = np.zeros(n)

for S in range(16384):
    vals = T_all[:, S]
    
    # Level 0
    c0, _, _, _ = np.linalg.lstsq(X_L0, vals, rcond=None)
    if np.max(np.abs(vals - X_L0 @ c0)) < TOL:
        L0_subs.append(S)
        L0_sum += vals
        continue
    
    # Level 1
    c1, _, _, _ = np.linalg.lstsq(X_L1, vals, rcond=None)
    if np.max(np.abs(vals - X_L1 @ c1)) < TOL:
        L1_subs.append(S)
        L1_sum += vals
        continue
    
    # Level 2
    c2, _, _, _ = np.linalg.lstsq(X_L2, vals, rcond=None)
    if np.max(np.abs(vals - X_L2 @ c2)) < TOL:
        L2_subs.append(S)
        L2_sum += vals
        continue
    
    # Level X: W3
    W3_subs.append(S)
    W3_sum += vals

print("=" * 70)
print("CLASSIFICATION RESULTS (FIXED)")
print("=" * 70)
print(f"  Level 0 (poly p only):    {len(L0_subs):>6} ({100*len(L0_subs)/16384:.1f}%)")
print(f"  Level 1 (poly p,u):       {len(L1_subs):>6} ({100*len(L1_subs)/16384:.1f}%)")
print(f"  Level 2 (poly + T5):      {len(L2_subs):>6} ({100*len(L2_subs)/16384:.1f}%)")
print(f"  Level X (W3 — NEW):       {len(W3_subs):>6} ({100*len(W3_subs)/16384:.1f}%)")
print(f"  Total:                    {len(L0_subs)+len(L1_subs)+len(L2_subs)+len(W3_subs):>6} / 16384")
print()

# Show first few Level 0/1/2 summaries
for name, subs, vals_sum, X_fit, fnms in [
    ("L0", L0_subs, L0_sum, X_L0, ['p^4', 'p^3', 'p^2', 'p', '1']),
    ("L1", L1_subs, L1_sum, X_L1, ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2']),
    ("L2", L2_subs, L2_sum, X_L2, ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5*p', 'T5', 'T5*u']),
]:
    if len(subs) == 0:
        continue
    c_s, _, _, _ = np.linalg.lstsq(X_fit, vals_sum, rcond=None)
    resid = np.max(np.abs(vals_sum - X_fit @ c_s))
    print(f"{name} ({len(subs)} subsets) sum fit max|resid| = {resid:.4f}")
    for nm, ci in zip(fnms, c_s):
        if abs(ci) > 0.1:
            print(f"  {ci:>15.4f} × {nm}")
    print()

if W3_subs:
    print(f"Level X (W3): {len(W3_subs)} subsets")
    print(f"  First 20 Level X subsets:")
    for S in W3_subs[:20]:
        bits = bin(S)[2:].zfill(14)
        vals = T_all[:, S]
        print(f"    S={S:>5} [{bits[:8]}|{bits[8:]}] vals: {[int(v) for v in vals[:5]]}")
