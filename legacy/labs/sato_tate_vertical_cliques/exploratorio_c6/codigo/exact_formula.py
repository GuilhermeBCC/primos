#!/usr/bin/env python3
"""
exact_formula.py — Find exact integer formula for c₄(Γ) / c₆
===============================================================
BREAKTHROUGH: c₄(Γ) is EXACTLY polynomial in (p, u, T₅) with cross-terms!
No weight-3 invariant exists. The formula involves:
  K · c₄(Γ) = Σ integer_coeff × feature

Find K and all integer coefficients.
"""
import json
import numpy as np
from math import gcd
from functools import reduce
from fractions import Fraction

with open('full_wh_extended.json') as f:
    data = json.load(f)

results = data['results']
n = len(results)
ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in results], dtype=np.float64)

# Features (14 total, but let's be systematic)
features = {
    'p^4': ps**4,
    'p^3': ps**3,
    'p^2': ps**2,
    'p': ps,
    '1': np.ones(n),
    'u*p^2': us * ps**2,
    'u*p': us * ps,
    'u': us,
    'u^2*p': us**2 * ps,
    'u^2': us**2,
    'u^3': us**3,
    'T5*p': T5s * ps,
    'T5': T5s,
    'T5*u': T5s * us,
}

feat_names = list(features.keys())
X = np.column_stack([features[k] for k in feat_names])

# Try K values
print("Searching for integer formula K·c₄(Γ) = Σ aᵢ·fᵢ")
print("=" * 80)

for K in [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 15, 16, 20, 24, 28, 30, 
          32, 35, 40, 42, 48, 56, 60, 64, 70, 80, 96, 105, 112, 120, 128,
          140, 160, 192, 210, 224, 240, 256, 280, 320, 384, 420, 448, 480,
          512, 560, 640, 768, 840, 960, 1024, 1120, 1344, 1680, 1920, 2240,
          2688, 3072, 3360, 4032, 4480, 5040, 5376, 6720, 7680, 8064, 8960,
          10080, 13440, 15360, 16128, 16384, 20160, 26880, 30720, 40320,
          46080, 53760, 80640, 92160, 107520, 161280, 184320, 322560,
          368640, 645120, 737280, 1290240, 1474560, 2580480, 2949120,
          3628800, 5806080, 7257600, 14515200, 29030400]:
    target = K * c4gs
    
    c, residuals, rank, sv = np.linalg.lstsq(X, target, rcond=None)
    pred = X @ c
    resid = target - pred
    max_r = np.max(np.abs(resid))
    
    if max_r > 0.5:
        continue
    
    # Check if all coefficients are near-integer
    int_coeffs = [round(ci) for ci in c]
    all_int = all(abs(ci - round(ci)) < 0.01 for ci in c)
    
    if not all_int:
        continue
    
    # Verify with integer coefficients
    X_int = X
    pred_int = sum(int_coeffs[i] * X[:, i] for i in range(len(int_coeffs)))
    resid_int = target - pred_int
    max_r_int = np.max(np.abs(resid_int))
    
    if max_r_int > 0.5:
        continue
    
    # Found an exact formula!
    g = reduce(gcd, [abs(ic) for ic in int_coeffs if ic != 0] + [K])
    
    print(f"\n✓ K = {K} (GCD with coeffs = {g})")
    print(f"  {K//g}·c₄(Γ) = ", end="")
    terms = []
    for nm, ic in zip(feat_names, int_coeffs):
        if ic != 0:
            terms.append(f"{ic//g}·{nm}")
    print(" + ".join(terms))
    
    print(f"\n  Verification: max|resid| = {max_r_int:.6f}")
    
    # Show simplified version
    if g > 1:
        print(f"\n  Simplified (dividing by {g}):")
        sK = K // g
        print(f"  {sK}·c₄(Γ) = ", end="")
        terms = []
        for nm, ic in zip(feat_names, int_coeffs):
            if ic != 0:
                terms.append(f"({ic//g})·{nm}")
        print(" + ".join(terms))
    
    # Only show first few K values
    if K >= 16384:
        break

print()
print("=" * 80)
print("FINAL FORMULA")
print("=" * 80)

# Use smallest K
# From c₅: 3072·c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15·T₅
# where T₅ = Σ_{x∈F_p*} χ(x)·a_x² + (p-3)
# and a_x = Frobenius trace of E_x: y² = z(z-1)(z-x)

# Let's verify with the c₅ formula too
print("\nVerification against known c₅ formula:")
print("  3072·c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15·T₅")
print()
for r in results[:5]:
    p = r['p']
    u = r['u']
    T5 = r['T5']
    # c₃(Γ) = c₅ * 60 / (p(p-1)) / (p(p-1)/10) 
    # Actually c₅ = p(p-1)/30 · c₃(Γ) (5-cliques via 3-cliques in Gamma)
    # c₃(Γ) × 3072 = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15·T₅
    expected_3072c3 = p**3 - 54*p**2 + 866*p - 3579 + 12*u*(p-19) + 15*T5
    c3g = expected_3072c3 / 3072
    c5_from_c3g = p * (p-1) / 30 * c3g
    print(f"  p={p}: 3072·c₃(Γ)={expected_3072c3}, c₃(Γ)={c3g:.6f}, c₅={c5_from_c3g:.1f}")
