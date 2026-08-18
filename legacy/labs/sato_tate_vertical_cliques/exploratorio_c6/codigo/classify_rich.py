#!/usr/bin/env python3
"""
classify_rich.py — Rich classification of all 16384 T_S subsets
================================================================
For each subset S, try to express T_S as a function of:
  Level 0: polynomial in (p) only
  Level 1: polynomial in (p, u)
  Level 2: polynomial in (p, u) + linear in T₅
  Level 3: polynomial in (p, u) + linear in T₅ + cross-terms
  Level X: NONE of the above → W₃ contribution

This will identify the EXACT subsets that generate W₃, enabling
analytic derivation.
"""
import json
import numpy as np
from math import gcd
from functools import reduce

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
print(f"c₄(Γ) values: {[int(c) for c in c4gs]}")
print()

# Feature matrices for each level
X_L0 = np.column_stack([ps**3, ps**2, ps, np.ones(n)])  # 4 features
X_L1 = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2])  # 7 features
X_L2 = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2, T5s])  # 8 features
X_L3 = np.column_stack([ps**3, ps**2, ps, np.ones(n), 
                         us*ps**2, us*ps, us, us**2, us**2*ps, us**3,
                         T5s*ps, T5s, T5s*us])  # 13 features

TOL = 0.5  # Integer tolerance

# Classify
L0_subs, L1_subs, L2_subs, L3_subs, W3_subs = [], [], [], [], []
L0_sum = np.zeros(n)
L1_sum = np.zeros(n)
L2_sum = np.zeros(n)
L3_sum = np.zeros(n)
W3_sum = np.zeros(n)

for S in range(16384):
    vals = T_all[:, S]
    
    # Level 0: polynomial in p only
    c0, _, _, _ = np.linalg.lstsq(X_L0, vals, rcond=None)
    if np.max(np.abs(vals - X_L0 @ c0)) < TOL:
        L0_subs.append(S)
        L0_sum += vals
        continue
    
    # Level 1: polynomial in (p, u)
    c1, _, _, _ = np.linalg.lstsq(X_L1, vals, rcond=None)
    if np.max(np.abs(vals - X_L1 @ c1)) < TOL:
        L1_subs.append(S)
        L1_sum += vals
        continue
    
    # Level 2: polynomial + T₅
    c2, _, _, _ = np.linalg.lstsq(X_L2, vals, rcond=None)
    if np.max(np.abs(vals - X_L2 @ c2)) < TOL:
        L2_subs.append(S)
        L2_sum += vals
        continue
    
    # Level 3: rich polynomial + T₅ + cross-terms
    c3, _, _, _ = np.linalg.lstsq(X_L3, vals, rcond=None)
    if np.max(np.abs(vals - X_L3 @ c3)) < TOL:
        L3_subs.append(S)
        L3_sum += vals
        continue
    
    # Level X: W₃ contribution!
    W3_subs.append(S)
    W3_sum += vals

print("=" * 70)
print("CLASSIFICATION RESULTS")
print("=" * 70)
print(f"  Level 0 (poly p only):    {len(L0_subs):>6} ({100*len(L0_subs)/16384:.1f}%)")
print(f"  Level 1 (poly p,u):       {len(L1_subs):>6} ({100*len(L1_subs)/16384:.1f}%)")
print(f"  Level 2 (poly + T₅):      {len(L2_subs):>6} ({100*len(L2_subs)/16384:.1f}%)")
print(f"  Level 3 (rich + T₅·x):    {len(L3_subs):>6} ({100*len(L3_subs)/16384:.1f}%)")
print(f"  Level X (W₃ — NEW):       {len(W3_subs):>6} ({100*len(W3_subs)/16384:.1f}%)")
print(f"  Total:                    {len(L0_subs)+len(L1_subs)+len(L2_subs)+len(L3_subs)+len(W3_subs):>6} / 16384")
print()

# Verify decomposition
total = L0_sum + L1_sum + L2_sum + L3_sum + W3_sum
expected = 16384 * c4gs
print(f"  Verify Σ = 16384·c₄(Γ): max diff = {np.max(np.abs(total - expected)):.6f}")
print()

# Analyze each level
for name, subs, vals_sum, X_fit in [
    ("L0 (poly p)", L0_subs, L0_sum, X_L0),
    ("L1 (poly p,u)", L1_subs, L1_sum, X_L1),
    ("L2 (poly+T5)", L2_subs, L2_sum, X_L2),
    ("L3 (rich)", L3_subs, L3_sum, X_L3),
]:
    if len(subs) == 0:
        continue
    print(f"  {name}: {len(subs)} subsets")
    c_s, _, _, _ = np.linalg.lstsq(X_fit, vals_sum, rcond=None)
    resid = np.max(np.abs(vals_sum - X_fit @ c_s))
    print(f"    Sum fit max|resid| = {resid:.4f}")
    
    # Show integer coefficients
    feat_names_map = {
        4: ['p³','p²','p','1'],
        7: ['p³','p²','p','1','u·p','u','u²'],
        8: ['p³','p²','p','1','u·p','u','u²','T₅'],
        13: ['p³','p²','p','1','u·p²','u·p','u','u²','u²·p','u³','T₅·p','T₅','T₅·u'],
    }
    fnames = feat_names_map.get(X_fit.shape[1], [f'f{i}' for i in range(X_fit.shape[1])])
    for nm, ci in zip(fnames, c_s):
        if abs(ci) > 0.5:
            print(f"      {int(round(ci)):>10} × {nm}")
    print()

# THE KEY: analyze W₃ subsets
if W3_subs:
    print("=" * 70)
    print(f"*** W₃ COMPONENT: {len(W3_subs)} SUBSETS ***")
    print("=" * 70)
    print()
    
    # W₃ sum
    print(f"  W₃ sum / 16384:")
    for i in range(n):
        print(f"    p={int(ps[i])}: {W3_sum[i]/16384:.6f}")
    
    # Structure of W₃ subsets
    from collections import Counter
    
    # Popcount distribution
    pc_dist = Counter(bin(S).count('1') for S in W3_subs)
    print(f"\n  Popcount distribution: {dict(sorted(pc_dist.items()))}")
    
    # Factor frequency
    factor_names = ['χ(x)', 'χ(x-1)', 'χ(y)', 'χ(y-1)', 'χ(z)', 'χ(z-1)',
                    'χ(w)', 'χ(w-1)', 'χ(x-y)', 'χ(x-z)', 'χ(x-w)', 
                    'χ(y-z)', 'χ(y-w)', 'χ(z-w)']
    freq = [sum(1 for S in W3_subs if S & (1 << i)) for i in range(14)]
    print(f"\n  Factor frequency in W₃ subsets:")
    for i in range(14):
        print(f"    {factor_names[i]:>12}: {freq[i]:>6}/{len(W3_subs)} = {100*freq[i]/len(W3_subs):.1f}%")
    
    # Show first few W₃ subsets
    print(f"\n  First 20 W₃ subsets:")
    for S in W3_subs[:20]:
        bits = bin(S)[2:].zfill(14)
        vals = T_all[:, S]
        vertex = bits[:8]
        edge = bits[8:]
        print(f"    S={S:>5} [{vertex}|{edge}]  vals: {[int(v) for v in vals[:5]]}")
    
    # Save for detailed analysis
    with open('W3_subsets.json', 'w') as f:
        json.dump({
            'W3_subsets': W3_subs,
            'W3_sum': [float(x) for x in W3_sum],
            'L0_count': len(L0_subs),
            'L1_count': len(L1_subs),
            'L2_count': len(L2_subs),
            'L3_count': len(L3_subs),
            'W3_count': len(W3_subs),
        }, f)
    print(f"\n  Saved W₃ subsets to W3_subsets.json")
else:
    print("  NO W₃ SUBSETS FOUND — W₃ is fully explained by rich features!")
