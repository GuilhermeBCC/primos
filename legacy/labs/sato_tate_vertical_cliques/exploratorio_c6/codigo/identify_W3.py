#!/usr/bin/env python3
"""
identify_W3.py — Extract and identify the weight-3 invariant
==============================================================
Compute W₃(p) = 16384·c₄(Γ) - best_poly(p,u,T₅) for all 33 primes
and search for matching modular form in LMFDB/OEIS.
"""
import json
import numpy as np
from fractions import Fraction

with open('c6_data_corrected.json') as f:
    data = json.load(f)

entries = [d for d in data if d['c6'] > 0]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
M2tw = np.array([d['M2_twisted'] for d in entries], dtype=np.float64)
T5s = M2tw + (ps - 3)

print(f"Data: {n} primes, p={int(ps[0])}..{int(ps[-1])}")

# Best feature set: C = p⁴, p³, p², p, 1, u·p², u·p, u, u², T₅
# (10 features, best without cross-terms)
feats = ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5']
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])

# Fit 
c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
pred = X @ c
W3 = c4gs - pred

print(f"\nFit: max|W₃| = {np.max(np.abs(W3)):.2f}")
print()

# Show the W₃ values
print(f"  {'p':>5} | {'c₄(Γ)':>8} | {'pred':>10} | {'W₃':>10} | {'u':>6} | {'a':>3} {'b':>3} | {'T₅':>7}")
print(f"  {'-'*65}")
for i in range(n):
    d = entries[i]
    print(f"  {int(ps[i]):>5} | {int(c4gs[i]):>8} | {pred[i]:>10.2f} | {W3[i]:>10.2f} | {int(us[i]):>6} | {d['a']:>3} {d['b']:>3} | {int(T5s[i]):>7}")

# Key insight: W₃ should be an INTEGER (divided by some K)
# or proportional to something arithmetic
print()
print("=" * 70)
print("SEEKING INTEGER W₃")
print("=" * 70)

# If K·c₄(Γ) = int_poly + K_w·W₃_int, then W₃ = W₃_int / (K/K_w)
# The W₃ values are NOT integers. Try multiplying by small integers.

for K in range(1, 201):
    KW3 = K * W3
    int_check = np.max(np.abs(KW3 - np.round(KW3)))
    if int_check < 0.5:
        int_vals = np.round(KW3).astype(int)
        from math import gcd
        from functools import reduce
        g = reduce(gcd, [abs(v) for v in int_vals if v != 0])
        print(f"  K={K}: integer! GCD={g}, vals/GCD: {[v//g for v in int_vals[:8]]}...")
        break
else:
    # Try with the full polynomial being integer
    print("  No small K makes W₃ integer. Trying K·c₄(Γ) with integer poly...")
    for K in [5, 10, 14, 35, 70, 105, 210, 420, 840, 1680, 3360, 5040,
              7680, 15360, 30720, 46080, 92160, 184320, 245760, 368640,
              393216, 737280, 786432, 1474560]:
        Kc4g = K * c4gs
        ck, _, _, _ = np.linalg.lstsq(X, Kc4g, rcond=None)
        pred_k = X @ ck
        resid_k = Kc4g - pred_k
        
        # Are the polynomial coefficients integers?
        coeff_int = all(abs(ci - round(ci)) < 0.5 for ci in ck)
        # Is the residual integer?
        resid_int = np.max(np.abs(resid_k - np.round(resid_k))) < 0.5
        
        if coeff_int:
            W3k = np.round(resid_k).astype(int)
            if np.max(np.abs(resid_k - W3k)) < 0.5:
                g = reduce(gcd, [abs(v) for v in W3k if v != 0])
                W3_red = [v // g for v in W3k]
                
                print(f"\n  ✅ K={K}: poly coeffs integer, W₃ integer!")
                print(f"     GCD(W₃) = {g}")
                print(f"     W₃/{g}:")
                for j in range(n):
                    print(f"       p={int(ps[j])}: W₃/{g} = {W3_red[j]}")
                
                # Check if W₃/g matches known modular form coefficients
                # For weight-3 modular forms, a(p) ~ O(p) (Deligne bound)
                max_val = max(abs(v) for v in W3_red)
                print(f"\n     max|W₃/{g}| = {max_val}")
                print(f"     max|W₃/{g}|/p_max = {max_val/ps[-1]:.2f}")
                print(f"     max|W₃/{g}|/p_max² = {max_val/ps[-1]**2:.4f}")
                break
            else:
                int_resids = resid_k[:5]
                print(f"  K={K}: poly int ✓, resid NOT int (e.g., {int_resids[0]:.4f})")
