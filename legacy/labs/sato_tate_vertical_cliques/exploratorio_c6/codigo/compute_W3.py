#!/usr/bin/env python3
"""
compute_W3.py — Extract and analyze the weight-3 invariant
============================================================
Goal: find what character sum W₃ represents.

Key observations:
1. W₃ ~ O(p²), consistent with surface Frobenius trace
2. 16384·c₄(Γ) = poly(p,u) + 352·T₅ + W₃
3. The POLY subsets are few (104), the NEW subsets (16280) contain W₃

Strategy: compute W₃ = 16384·c₄(Γ) - poly(p,u) - 352·T₅ 
for ALL primes in our dataset, then match against known quantities.
"""
import json
import numpy as np

# Load corrected c6 data (has more primes)
with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

# Filter to p with c6 > 0 (c4g > 0)
entries = [d for d in c6data if d['c6'] > 0]
print(f"Entries with c6 > 0: {len(entries)}")

# For each entry, compute W₃ = 16384·c₄(Γ) - poly(p,u) - 352·T₅
# But we need the exact integer polynomial first.
# From the regression: 16384·c₄(Γ) ≈ 138p³ - 32401p² + 3203302p - 115170217 + ...
# However these coefficients have residual 527413 → NOT exact.
# 
# The issue: we've been fitting with ONLY 14 primes but need more features.
# The polynomial might have higher-order terms in u or cross-terms.
#
# Better approach: compute W₃ directly from the WHT data.
# W₃ = Σ_{S ∈ NEW} T_S(p)
# For primes not in the WHT dataset, we can't compute T_S directly.
#
# Alternative: use more primes in the WHT to nail down the exact formula.

# Load WHT data
with open('full_wh_extended.json') as f:
    wht_data = json.load(f)

results = wht_data['results']
n = len(results)
ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in results], dtype=np.float64)

# Target: 16384 * c4g
target = 16384 * c4gs

# Try more polynomial features
# For c₅: 3072·c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15·T₅
# That's degree 3 in p with cross-terms u·p, u, and T₅.
# 
# For c₆: we expect degree 4 in p (one more vertex)
# Let's add p^4 and u^2·p, u^3 terms

X_rich = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, 
    us**2*ps, us**2, us**3,
    T5s*ps, T5s, T5s*us
])

c_rich, _, _, _ = np.linalg.lstsq(X_rich, target, rcond=None)
pred = X_rich @ c_rich
resid = target - pred
max_r = np.max(np.abs(resid))

names = ['p⁴','p³','p²','p','1','u·p²','u·p','u','u²·p','u²','u³','T₅·p','T₅','T₅·u']
print(f"\nRich fit (14 features, {n} primes):")
print(f"  max|resid| = {max_r:.2f}")
for nm, c in zip(names, c_rich):
    if abs(c) > 0.1:
        close = abs(c - round(c)) < 0.01
        print(f"    {c:>14.4f} × {nm}  {'← INT' if close else ''}")

# Check which feature set gives integer coefficients
# Based on c₅ structure, the terms should be:
# K·c₄(Γ) = P(p) + Q(u)·R(p) + α·T₅ + β·W₃
#
# where P, Q, R are integer polynomials and W₃ is the new thing.

# For c₅: K=3072, P = p³-54p²+866p-3579, Q·R = 12u(p-19), α=15
# Denominators: 3072 = 2⁹·3 = 2·(2⁸)·3
# For c₆: K=16384=2¹⁴. 

print(f"\n{'='*70}")
print(f"RESIDUAL W₃ (the weight-3 invariant)")
print(f"{'='*70}")

W3 = resid
print(f"\n  p   |    c₄(Γ)  |    W₃        | W₃/p²    | W₃/p^1.5")
print(f"  {'-'*60}")
for i in range(n):
    w = W3[i]
    print(f"  {int(ps[i]):>4} | {int(c4gs[i]):>8} | {w:>12.0f} | {w/ps[i]**2:>8.2f} | {w/ps[i]**1.5:>8.2f}")

# Key question: is W₃ a CHARACTER SUM?
# A weight-3 modular form on Γ₀(N) has Fourier coefficients a_n
# For p prime, the Frobenius trace would give values O(p^(3/2-1)) = O(p^(1/2))
# for a curve (dim 1). For a surface (dim 2): O(p).
# 
# But W₃ ~ 527413 for p ~ 240 → W₃/p² ≈ 9
# That's too small for p² and too big for p. Let's check growth.

# Fit W₃ growth rate
valid = np.abs(W3) > 10
if np.sum(valid) > 3:
    log_p = np.log(ps[valid])
    log_W3 = np.log(np.abs(W3[valid]))
    slope, intercept = np.polyfit(log_p, log_W3, 1)
    print(f"\n  Growth rate: |W₃| ~ p^{slope:.2f}")
    print(f"  (p^1.5 = weight-2 surface, p^2 = weight-3 curve)")
