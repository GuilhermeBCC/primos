#!/usr/bin/env python3
"""
verify_W3_exact.py — Verify W₃ is truly integer
===================================================
Use exact integer arithmetic to find the formula.
"""
import json
import numpy as np
from fractions import Fraction
from itertools import combinations

with open('c6_data_corrected.json') as f:
    data = json.load(f)

entries = [d for d in data if d['c6'] > 0]
n = len(entries)

ps = [d['p'] for d in entries]
c4gs = [d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries]
us = [d['u'] for d in entries]
M2tw = [d['M2_twisted'] for d in entries]
T5s = [m + (p - 3) for m, p in zip(M2tw, ps)]

# Use exact rational arithmetic with Fraction
# Try to find K such that K·c₄(Γ) = integer poly(p, u, T₅)
# with MINIMUM number of features

# Start with the proven fact from c₅:
# For c₅: 3072·c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15·T₅
# The denominator 3072 = 2⁹ × 3 = 2^(number_of_factors) × k!/k

# For c₆: 16384 = 2¹⁴
# So try: 16384 · c₄(Γ)
# We know from WHT that 16384·c₄(Γ) = Σ T_S where T_S are integers

# Compute 16384 · c₄(Γ) for all primes
Kc4g = [16384 * c for c in c4gs]

print("16384 · c₄(Γ) values:")
for i in range(n):
    print(f"  p={ps[i]:>4}: 16384·c₄(Γ) = {Kc4g[i]:>12}")

# All are integers? (they should be since c₄(Γ) are integers and 16384 is integer)
print(f"\nAll 16384·c₄(Γ) integer: {all(isinstance(x, int) or x == int(x) for x in Kc4g)}")
Kc4g = [int(x) for x in Kc4g]

# Now: 16384·c₄(Γ) = poly(p, u) + α·T₅ + W₃_int
# We need to find: which poly and which α give integer W₃

# Use RATIONAL least squares with Fraction for the FIRST few primes
# to pin down exact coefficients, then verify on ALL primes

# Feature set: p⁴, p³, p², p, 1, u·p², u·p, u, u², T₅
# 10 unknowns → need 10 primes minimum
# Use first 10 primes (with c4g > 0) as "training"

print("\n" + "=" * 70)
print("EXACT RATIONAL FIT (first 15 primes)")
print("=" * 70)

# Use numpy for fast approximate solution
ps_np = np.array(ps[:15], dtype=np.float64)
us_np = np.array(us[:15], dtype=np.float64)
T5_np = np.array(T5s[:15], dtype=np.float64)
Kc4g_np = np.array(Kc4g[:15], dtype=np.float64)

X_np = np.column_stack([
    ps_np**4, ps_np**3, ps_np**2, ps_np, np.ones(15),
    us_np*ps_np**2, us_np*ps_np, us_np, us_np**2,
    T5_np
])

c_approx, _, _, _ = np.linalg.lstsq(X_np, Kc4g_np, rcond=None)

print("\nApproximate coefficients:")
names = ['p⁴', 'p³', 'p²', 'p', '1', 'u·p²', 'u·p', 'u', 'u²', 'T₅']
for nm, ci in zip(names, c_approx):
    frac = Fraction(ci).limit_denominator(100)
    print(f"  {ci:>20.10f} × {nm}  ≈ {frac}")

# Rationalize and test
print("\n  Testing rounded coefficients:")
c_int_try = [int(round(ci)) for ci in c_approx]
print(f"  Rounded: {c_int_try}")

# Compute residuals with integer coefficients
print(f"\n  Residuals (16384·c₄(Γ) - integer_poly):")
for i in range(n):
    pred = sum(c_int_try[j] * [ps[i]**4, ps[i]**3, ps[i]**2, ps[i], 1,
                                us[i]*ps[i]**2, us[i]*ps[i], us[i], us[i]**2,
                                T5s[i]][j] for j in range(10))
    W3 = Kc4g[i] - pred
    print(f"  p={ps[i]:>4}: W₃ = {W3:>10}")
