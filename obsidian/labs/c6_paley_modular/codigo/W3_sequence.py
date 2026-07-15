#!/usr/bin/env python3
"""
W3_sequence.py — Extract the complete W₃ integer sequence and match
=====================================================================
"""
import json
import numpy as np
from math import gcd
from functools import reduce

with open('c6_data_corrected.json') as f:
    data = json.load(f)

entries = [d for d in data if d['c6'] > 0]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
M2tw = np.array([d['M2_twisted'] for d in entries], dtype=np.float64)
T5s = M2tw + (ps - 3)

# Fit with p⁴, p³, p², p, 1, u·p², u·p, u, u², T₅
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])

c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
W3 = np.round(c4gs - X @ c).astype(int)

print("THE WEIGHT-3 INVARIANT W₃(p)")
print("=" * 50)
print()
print(f"  {'p':>5} | {'a':>3} {'b':>3} | {'W₃':>6}")
print(f"  {'-'*30}")
for i in range(n):
    d = entries[i]
    print(f"  {int(ps[i]):>5} | {d['a']:>3} {d['b']:>3} | {W3[i]:>6}")

print()

# Properties of W₃
print(f"  Max |W₃| = {np.max(np.abs(W3))}")
print(f"  GCD = {reduce(gcd, [abs(v) for v in W3 if v != 0])}")

# Check growth: W₃ ~ O(p^α)?
valid = np.abs(W3) > 5
log_p = np.log(ps[valid])
log_W3 = np.log(np.abs(W3[valid]).astype(float))
from numpy.polynomial import polynomial as P
slope = np.polyfit(log_p, log_W3, 1)[0]
print(f"  Growth: |W₃| ~ O(p^{slope:.2f})")
print()

# Search for pattern in W₃
# Weight-3 modular form has a(p) ~ O(p) (Deligne bound for weight 3)
# Weight-2 has a(p) ~ O(√p)
# Our W₃ ~ O(p^{slope})

# Check: is W₃ related to a² or b²?
print("Correlations:")
as_ = np.array([d['a'] for d in entries], dtype=float)
bs_ = np.array([d['b'] for d in entries], dtype=float)
W3f = W3.astype(float)

print(f"  corr(W₃, a)    = {np.corrcoef(W3f, as_)[0,1]:.4f}")
print(f"  corr(W₃, b)    = {np.corrcoef(W3f, bs_)[0,1]:.4f}")
print(f"  corr(W₃, a*b)  = {np.corrcoef(W3f, as_*bs_)[0,1]:.4f}")
print(f"  corr(W₃, u)    = {np.corrcoef(W3f, us)[0,1]:.4f}")
print(f"  corr(W₃, a³)   = {np.corrcoef(W3f, as_**3)[0,1]:.4f}")
print(f"  corr(W₃, a·b²) = {np.corrcoef(W3f, as_*bs_**2)[0,1]:.4f}")
print(f"  corr(W₃, T₅)   = {np.corrcoef(W3f, T5s)[0,1]:.4f}")
print(f"  corr(W₃, M2tw) = {np.corrcoef(W3f, M2tw)[0,1]:.4f}")
print()

# The crucial question: is W₃ a function of ONLY (a, b)?
# Or does it depend on the specific Frobenius traces?
print("Test: is W₃ a function of (a, b)?")
X_ab = np.column_stack([as_**3, as_**2*bs_, as_*bs_**2, bs_**3, 
                         as_**2, as_*bs_, bs_**2, as_, bs_, np.ones(n)])
c_ab, _, _, _ = np.linalg.lstsq(X_ab, W3f, rcond=None)
resid_ab = np.max(np.abs(W3f - X_ab @ c_ab))
print(f"  poly(a,b) fit max|resid| = {resid_ab:.4f}")

if resid_ab < 0.5:
    print(f"  ✅ YES! W₃ is polynomial in (a, b)!")
    ab_names = ['a³', 'a²b', 'ab²', 'b³', 'a²', 'ab', 'b²', 'a', 'b', '1']
    print("  Formula:")
    for nm, ci in zip(ab_names, c_ab):
        if abs(ci) > 0.5:
            print(f"    {int(round(ci)):>6} · {nm}")
else:
    print(f"  ❌ NO. W₃ depends on more than just (a, b).")
    
    # Try: W₃ = f(a, b, u) where u = a²-b²
    X_abu = np.column_stack([as_**3, as_*bs_**2, bs_**3, 
                              as_**2, bs_**2, as_, bs_, np.ones(n),
                              us*as_, us*bs_])
    c_abu, _, _, _ = np.linalg.lstsq(X_abu, W3f, rcond=None)
    resid_abu = np.max(np.abs(W3f - X_abu @ c_abu))
    print(f"  poly(a,b,u) fit max|resid| = {resid_abu:.4f}")
