#!/usr/bin/env python3
"""
analyze_W3_sum.py — Analyze the W₃ sum directly
==================================================
Since W₃ involves 16275/16384 subsets, the COMPLEMENT (L0 + L3 = 109 subsets)
is simpler! 

Key insight: W₃ = 16384·c₄(Γ) - (L0_sum + L3_sum)
           = 16384·c₄(Γ) - (-2p³+29p²-138p+214) - (-4u·p + 8u)
           = 16384·c₄(Γ) + 2p³ - 29p² + 138p - 214 + 4up - 8u

So: W₃_sum = 16384·c₄(Γ) + 2p³ - 29p² + (138+4u)p - 214 - 8u

THIS IS THE EXACT FORMULA for the W₃ component!
"""
import json
import numpy as np

with open('full_TS_data.json') as f:
    data = json.load(f)

results = data['results']
n = len(results)
ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in results], dtype=np.float64)

# The complement approach:
# 16384·c₄(Γ) = L0_sum + L3_sum + W3_sum
# L0_sum = -2p³ + 29p² - 138p + 214
# L3_sum = -4up + 8u
# W3_sum = 16384·c₄(Γ) + 2p³ - 29p² + 138p - 214 + 4up - 8u

L0_sum = -2*ps**3 + 29*ps**2 - 138*ps + 214
L3_sum = -4*us*ps + 8*us
W3_sum_formula = 16384*c4gs - L0_sum - L3_sum

print("EXACT W₃ SUM = 16384·c₄(Γ) + 2p³ - 29p² + (138+4u)p - 214 - 8u")
print("=" * 70)
print()
for i in range(n):
    print(f"  p={int(ps[i]):>4}: W₃_sum = {W3_sum_formula[i]:>12.0f}, "
          f"c₄(Γ)={int(c4gs[i]):>6}, u={int(us[i]):>5}")

# This IS c₄(Γ) times 16384 plus a simple polynomial correction.
# So the W₃ component is essentially c₄(Γ) itself (plus corrections).
# Not useful for decomposition...

# Better approach: look at INDIVIDUAL T_S values.
# For c₅, each T_S value was polynomial in (p, u) OR exactly T₅.
# For c₆, 99.4% of T_S are "NEW" — meaning they can't be expressed with
# our feature set.

# The real question is: what CHARACTER SUM does each T_S represent?
# Each T_S corresponds to a product of specific Legendre symbols summed
# over ordered 4-tuples (x < y < z < w).

# Let me look at the SIMPLEST NEW subsets — those with low popcount.

print()
print("=" * 70)
print("SIMPLEST NEW SUBSETS (popcount = 0 and 1)")
print("=" * 70)

T_all = np.array([r['T'] for r in results], dtype=np.float64)

factor_names = ['χ(x)', 'χ(x-1)', 'χ(y)', 'χ(y-1)', 'χ(z)', 'χ(z-1)',
                'χ(w)', 'χ(w-1)', 'χ(x-y)', 'χ(x-z)', 'χ(x-w)', 
                'χ(y-z)', 'χ(y-w)', 'χ(z-w)']

# S=0: empty product → counting 4-tuples → C(p-2, 4)
S = 0
vals0 = T_all[:, 0]
print(f"\n  S=0 (empty product):")
for i in range(n):
    expected = int(ps[i]-2) * int(ps[i]-3) * int(ps[i]-4) * int(ps[i]-5) // 24
    print(f"    p={int(ps[i])}: T₀ = {vals0[i]:.0f}, C(p-2,4) = {expected}, "
          f"diff = {vals0[i] - expected:.0f}")

print()

# S = 2^i (single factor): Σ χ(f_i) over 4-tuples
for bit in range(14):
    S = 1 << bit
    vals = T_all[:, S]
    # Fit as polynomial
    X_rich = np.column_stack([ps**4, ps**3, ps**2, ps, np.ones(n),
                               us*ps**2, us*ps, us, us**2,
                               T5s*ps, T5s, T5s*us])
    c, _, _, _ = np.linalg.lstsq(X_rich, vals, rcond=None)
    resid = np.max(np.abs(vals - X_rich @ c))
    
    print(f"  S={S:>5} ({factor_names[bit]:>12}): max|resid| = {resid:>10.2f}")

# The key: which single-factor sums are NOT polynomial?
# For c₅: single-factor sums with vertex factors were polynomial,
# but the 7-factor products gave T₅.

print()
print("=" * 70)
print("EDGE-ONLY SUBSETS (bits 8-13)")
print("=" * 70)

# Edge factors: bits 8-13 are χ(x-y), χ(x-z), χ(x-w), χ(y-z), χ(y-w), χ(z-w)
# These are the "cross-terms" that create interactions.
# In c₅, the key was that vertex×edge products gave Frobenius traces.
# In c₆, the analog involves 4-vertex products.

# Check subsets using ONLY edge bits
edge_subsets = []
for S in range(16384):
    # Check if S only has bits in positions 8-13
    if S & 0xFF == 0:  # no vertex bits
        edge_subsets.append(S)

print(f"\n  Edge-only subsets: {len(edge_subsets)} = 2^6 = {2**6}")

for S in edge_subsets:
    vals = T_all[:, S]
    # Fit as polynomial in (p, u)
    X_pu = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2])
    c, _, _, _ = np.linalg.lstsq(X_pu, vals, rcond=None)
    resid = np.max(np.abs(vals - X_pu @ c))
    
    if resid < 0.5:
        status = "POLY"
    else:
        X_T5 = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2, T5s])
        c5, _, _, _ = np.linalg.lstsq(X_T5, vals, rcond=None)
        resid5 = np.max(np.abs(vals - X_T5 @ c5))
        status = f"T5(r={resid5:.1f})" if resid5 < 0.5 else f"NEW(r={resid:.1f})"
    
    edge_bits = bin(S >> 8)[2:].zfill(6)
    popcount = bin(S).count('1')
    if popcount <= 3 or status != "NEW(r={:.1f})".format(resid):
        print(f"  S={S:>5} [edge={edge_bits}] pop={popcount}: {status}")
