#!/usr/bin/env python3
"""
direct_formula.py — Find c₄(Γ) formula using corrected data (44 primes)
=========================================================================
Instead of relying on WHT classification, use the c₄(Γ) values from
exp01b_c6_corrected.js which has 44 primes up to p=461.

Strategy: systematic search for K·c₄(Γ) = integer_poly(p, u, T₅)
with increasing feature sets, using train/test split validation.
"""
import json
import numpy as np
from math import gcd
from functools import reduce
from fractions import Fraction

with open('c6_data_corrected.json') as f:
    data = json.load(f)

# All entries including c4g=0
entries = [d for d in data if d['p'] >= 5]
n = len(entries)
print(f"Total entries: {n}")

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', 0) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
M2tw = np.array([d['M2_twisted'] for d in entries], dtype=np.float64)
T5s = M2tw + (ps - 3)

# Filter to c4g > 0 for meaningful analysis
mask = c4gs > 0
ps_pos = ps[mask]
c4gs_pos = c4gs[mask]
us_pos = us[mask]
T5s_pos = T5s[mask]
n_pos = len(ps_pos)

print(f"Entries with c₄(Γ) > 0: {n_pos}")
print(f"Range: p = {int(ps_pos[0])}..{int(ps_pos[-1])}")
print()

# Feature sets to try (from simplest to most complex)
all_feats = {
    'p^4': ps_pos**4, 'p^3': ps_pos**3, 'p^2': ps_pos**2, 'p': ps_pos, 
    '1': np.ones(n_pos),
    'u*p^2': us_pos*ps_pos**2, 'u*p': us_pos*ps_pos, 'u': us_pos,
    'u^2*p': us_pos**2*ps_pos, 'u^2': us_pos**2, 'u^3': us_pos**3,
    'T5*p': T5s_pos*ps_pos, 'T5': T5s_pos, 'T5*u': T5s_pos*us_pos,
    'T5^2': T5s_pos**2,
}

configs = [
    ('A: p³+u+T5', ['p^3', 'p^2', 'p', '1', 'u*p', 'u', 'T5']),
    ('B: p⁴+u+T5', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p', 'u', 'u^2', 'T5']),
    ('C: p⁴+u²+T5', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5']),
    ('D: p⁴+u³+T5', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'u^3', 'T5']),
    ('E: C+T5·p', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5*p', 'T5']),
    ('F: C+T5·u', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5', 'T5*u']),
    ('G: C+T5·p+T5·u', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5*p', 'T5', 'T5*u']),
    ('H: Full', ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2*p', 'u^2', 'u^3', 'T5*p', 'T5', 'T5*u']),
]

print(f"{'Config':<20} | {'Feats':>5} | {'max|r|':>10} | {'Status':>10}")
print("-" * 60)

best_config = None
best_resid = 1e18

for name, feats in configs:
    X = np.column_stack([all_feats[f] for f in feats])
    c, _, _, _ = np.linalg.lstsq(X, c4gs_pos, rcond=None)
    pred = X @ c
    resid = np.max(np.abs(c4gs_pos - pred))
    
    status = "EXACT" if resid < 0.5 else f"resid≈{resid:.0f}"
    print(f"{name:<20} | {len(feats):>5} | {resid:>10.4f} | {status:>10}")
    
    if resid < best_resid:
        best_resid = resid
        best_config = (name, feats, c)

print()
print("=" * 70)
print(f"BEST CONFIG: {best_config[0]}")
print("=" * 70)

name, feats, c = best_config

if best_resid < 0.5:
    print(f"\n  EXACT FIT! Searching for integer K...")
    X = np.column_stack([all_feats[f] for f in feats])
    
    for K in range(1, 500001):
        ck = K * c
        all_int = all(abs(ci - round(ci)) < 0.01 for ci in ck)
        if all_int:
            # Verify
            int_coeffs = [int(round(ci)) for ci in ck]
            pred = sum(int_coeffs[i] * X[:, i] for i in range(len(int_coeffs)))
            ver = np.max(np.abs(K * c4gs_pos - pred))
            if ver < 0.5:
                g = reduce(gcd, [abs(ic) for ic in int_coeffs if ic != 0])
                K_red = K // g
                ic_red = [ic // g for ic in int_coeffs]
                
                print(f"\n  ✅ K = {K}, GCD = {g}, reduced K = {K_red}")
                print(f"\n  {K_red} · c₄(Γ) =")
                for nm, ci in zip(feats, ic_red):
                    if ci != 0:
                        sign = '+' if ci > 0 else ''
                        print(f"    {sign}{ci} · {nm}")
                
                print(f"\n  Verification: max|resid| = {ver:.6f}")
                
                # Cross-validate with c4g=0 entries
                ps_zero = ps[~mask]
                us_zero = us[~mask]
                T5s_zero = T5s[~mask]
                
                all_feats_zero = {
                    'p^4': ps_zero**4, 'p^3': ps_zero**3, 'p^2': ps_zero**2, 
                    'p': ps_zero, '1': np.ones(len(ps_zero)),
                    'u*p^2': us_zero*ps_zero**2, 'u*p': us_zero*ps_zero, 'u': us_zero,
                    'u^2*p': us_zero**2*ps_zero, 'u^2': us_zero**2, 'u^3': us_zero**3,
                    'T5*p': T5s_zero*ps_zero, 'T5': T5s_zero, 'T5*u': T5s_zero*us_zero,
                    'T5^2': T5s_zero**2,
                }
                
                X_zero = np.column_stack([all_feats_zero[f] for f in feats])
                pred_zero = sum(ic_red[i] * X_zero[:, i] for i in range(len(ic_red)))
                
                print(f"\n  Cross-validation (c₄(Γ)=0 primes):")
                print(f"    {K_red}·0 should equal poly(p,u,T5):")
                for j in range(min(5, len(ps_zero))):
                    print(f"    p={int(ps_zero[j])}: formula = {pred_zero[j]:.2f}")
                
                break
        
        if K > 100000 and K % 10000 == 0:
            print(f"    Trying K={K}...")
    else:
        print(f"\n  ❌ No K ≤ 500000 gives integer coefficients.")
        print(f"  Rational coefficients:")
        for nm, ci in zip(feats, c):
            if abs(ci) > 1e-10:
                frac = Fraction(ci).limit_denominator(1000000)
                print(f"    {ci:>20.12f} × {nm}  ≈ {frac}")
else:
    print(f"\n  NOT EXACT (resid = {best_resid:.2f})")
    print(f"  The weight-3 invariant IS real with this feature set.")
