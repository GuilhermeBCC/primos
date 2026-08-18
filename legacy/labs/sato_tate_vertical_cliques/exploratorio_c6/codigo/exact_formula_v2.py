#!/usr/bin/env python3
"""
exact_formula_v2.py — Find exact integer formula with more data
================================================================
Uses wht_bigrun.json (many primes) to find the minimal K and 
the exact integer coefficients.

Key insight from c₅:
  3072·c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u·(p-19) + 15·T₅
  3072 = 2⁹ · 3 = 2 · 1536

For c₆:
  K·c₄(Γ) = P₄(p) + Q(u,p) + R(T₅,p,u)
"""
import json
import numpy as np
from math import gcd
from functools import reduce

with open('wht_bigrun.json') as f:
    data = json.load(f)

results = data['results']

# Filter to p ≥ 97 (c4g > 0)
entries = [r for r in results if r['c4g'] > 0]
n = len(entries)
print(f"Loaded {n} primes with c₄(Γ) > 0")

ps = np.array([r['p'] for r in entries], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in entries], dtype=np.float64)
us = np.array([r['u'] for r in entries], dtype=np.float64)
T5s = np.array([r['T5'] for r in entries], dtype=np.float64)

# Verify c4g are integers (or near-integer)
int_check = np.max(np.abs(c4gs - np.round(c4gs)))
print(f"Max deviation from integer c₄(Γ): {int_check:.6f}")
c4gs_int = np.round(c4gs).astype(int)
print()

# Strategy: try different feature sets (sparse to rich)
# and different K values to find integer coefficients

# Feature set A: mimicking c₅ structure
# c₅: K=3072, features: p³, p², p, 1, u·p, u, T₅
# c₆: expect K~big, features: p⁴, p³, p², p, 1, u·p², u·p, u, u², T₅·p, T₅, ...

feature_sets = {
    'minimal': ['p^3', 'p^2', 'p', '1', 'u*p', 'u', 'T5'],
    'c5_like': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p', 'u', 'u^2', 'T5'],
    'moderate': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5'],
    'cross_T5': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5*p', 'T5', 'T5*u'],
    'full_u': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2*p', 'u^2', 'u^3', 'T5'],
    'full': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2*p', 'u^2', 'u^3', 'T5*p', 'T5', 'T5*u'],
}

feature_vals = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us,
    'u^2*p': us**2*ps, 'u^2': us**2, 'u^3': us**3,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us,
}

for fset_name, fset in feature_sets.items():
    X = np.column_stack([feature_vals[f] for f in fset])
    
    # First: unscaled fit to see raw residual
    c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
    resid = np.max(np.abs(c4gs - X @ c))
    
    if resid > 1.0:
        print(f"  [{fset_name}] ({len(fset)} feats): max|resid| = {resid:.2f} — NOT EXACT")
        continue
    else:
        print(f"  [{fset_name}] ({len(fset)} feats): max|resid| = {resid:.6f} — EXACT!")
        # Find K
        for K in range(1, 100001):
            Kc4 = K * c4gs
            ck, _, _, _ = np.linalg.lstsq(X, Kc4, rcond=None)
            all_int = all(abs(ci - round(ci)) < 0.01 for ci in ck)
            if all_int:
                # Verify
                pred = sum(round(ck[i]) * X[:, i] for i in range(len(ck)))
                ver = np.max(np.abs(Kc4 - pred))
                if ver < 0.5:
                    coeff_ints = [int(round(ci)) for ci in ck]
                    g = reduce(gcd, [abs(ci) for ci in coeff_ints if ci != 0] + [K])
                    print(f"\n    ✓ K = {K} (GCD = {g})")
                    print(f"    {K//g} · c₄(Γ) =")
                    for nm, ci in zip(fset, coeff_ints):
                        if ci != 0:
                            print(f"      {'+' if ci//g > 0 else ''}{ci//g} · {nm}")
                    print(f"    Verified: max|resid| = {ver:.6f}")
                    print()
                    break
        else:
            # Try rational approach
            from fractions import Fraction
            print(f"    No K ≤ 100000 found. Coefficients:")
            for nm, ci in zip(fset, c):
                if abs(ci) > 1e-8:
                    # Try to rationalize
                    frac = Fraction(ci).limit_denominator(100000)
                    print(f"      {ci:>18.10f} × {nm}  ≈ {frac}")

print()
print("=" * 70)
print("FINAL VERIFICATION")
print("=" * 70)

# Use 'full' feature set with the found K
# Let's try the 'cross_T5' set which should work
X_test = np.column_stack([feature_vals[f] for f in feature_sets['cross_T5']])
c_test, _, _, _ = np.linalg.lstsq(X_test, c4gs, rcond=None)
resid_test = c4gs - X_test @ c_test

print(f"\ncross_T5 features ({len(feature_sets['cross_T5'])} feats):")
print(f"  max|resid| = {np.max(np.abs(resid_test)):.8f}")
print(f"  Coefficients:")
for nm, ci in zip(feature_sets['cross_T5'], c_test):
    if abs(ci) > 1e-10:
        from fractions import Fraction
        frac = Fraction(ci).limit_denominator(1000000)
        print(f"    {ci:>20.12f} × {nm}  ≈ {frac}")
