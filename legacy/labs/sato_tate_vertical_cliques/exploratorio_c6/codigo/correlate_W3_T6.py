#!/usr/bin/env python3
"""correlate_W3_T6.py — Correlate W₃ with genus-2 invariants"""
import json, numpy as np

with open('c6_data_corrected.json') as f: c6data = json.load(f)
with open('genus2_extended.json') as f: g2data = json.load(f)

c6_map = {d['p']: d for d in c6data}
g2 = g2data['results']

# Fit W₃ from ALL 33 primes
entries33 = [d for d in c6data if d['c6'] > 0]
n33 = len(entries33)
ps33 = np.array([d['p'] for d in entries33], dtype=float)
c4gs33 = np.array([d.get('c4_gamma', 0) for d in entries33], dtype=float)
us33 = np.array([d['u'] for d in entries33], dtype=float)
M2tw33 = np.array([d['M2_twisted'] for d in entries33], dtype=float)
T5s33 = M2tw33 + (ps33 - 3)

X33 = np.column_stack([ps33**4, ps33**3, ps33**2, ps33, np.ones(n33),
                        us33*ps33**2, us33*ps33, us33, us33**2, T5s33])
c33, _, _, _ = np.linalg.lstsq(X33, c4gs33, rcond=None)

# W₃ for the 7 genus-2 primes
W3_list = []
T6b_list = []
T6e_list = []
T6f_list = []
T6g_list = []

for r in g2:
    p = r['p']
    d = c6_map[p]
    c4g = d.get('c4_gamma', 0)
    u = d['u']
    T5 = r['T5']
    
    x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
    pred = x @ c33
    W3 = c4g - pred
    W3_list.append(round(W3))
    T6b_list.append(r['T6b'])
    T6e_list.append(r['T6e'])
    T6f_list.append(r['T6f'])
    
    print(f"p={p:>4}: W3={W3:>8.1f}, T6b={r['T6b']:>6}, T6e={r['T6e']:>6}, T6f={r['T6f']:>6}")

W3 = np.array(W3_list, dtype=float)
T6b = np.array(T6b_list, dtype=float)
T6e = np.array(T6e_list, dtype=float)
T6f = np.array(T6f_list, dtype=float)

print()
print("Correlations with W3:")
print(f"  corr(W3, T6b) = {np.corrcoef(W3, T6b)[0,1]:.4f}")
print(f"  corr(W3, T6e) = {np.corrcoef(W3, T6e)[0,1]:.4f}")
print(f"  corr(W3, T6f) = {np.corrcoef(W3, T6f)[0,1]:.4f}")

# Linear fits
for name, vals in [("T6b", T6b), ("T6e", T6e), ("T6f", T6f)]:
    slope, intercept = np.polyfit(vals, W3, 1)
    resid = np.max(np.abs(W3 - (slope * vals + intercept)))
    print(f"  W3 ~ {slope:.6f}*{name} + {intercept:.2f}, max|resid| = {resid:.2f}")

# W3 ~ α*T6b + β*T6e + γ*T6f?
X_t6 = np.column_stack([T6b, T6e, T6f, np.ones(len(W3))])
c_t6, _, _, _ = np.linalg.lstsq(X_t6, W3, rcond=None)
resid_t6 = np.max(np.abs(W3 - X_t6 @ c_t6))
print(f"\n  W3 ~ a*T6b + b*T6e + c*T6f + d: max|resid| = {resid_t6:.2f}")
print(f"  coeffs: {[f'{c:.6f}' for c in c_t6]}")
