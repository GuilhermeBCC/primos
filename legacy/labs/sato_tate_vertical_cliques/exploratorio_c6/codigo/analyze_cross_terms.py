#!/usr/bin/env python3
"""
analyze_cross_terms.py — Find which cross-terms explain W₃
============================================================
With 19 primes and 10 cross-term features, we have 9+ DOF.
If any combination of 4-5 features gives residual < 1, we found the formula!
"""
import json, numpy as np
from itertools import combinations

# Load data
with open('c6_data_corrected.json') as f: c6data = json.load(f)
with open('cross_terms_data.json') as f: ctdata = json.load(f)

c6_map = {d['p']: d for d in c6data}
results = ctdata['results']
n = len(results)

# Build W₃ from the full 33-prime fit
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

# Extract W₃ for the cross-term primes
W3 = []
ps_ct = []
for r in results:
    p = r['p']
    d = c6_map.get(p)
    if d is None or d.get('c4_gamma', 0) == 0:
        continue
    c4g = d['c4_gamma']
    u = d['u']
    T5 = r['T5']
    x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
    W3.append(c4g - x @ c33)
    ps_ct.append(p)

# Filter results to match
valid_ps = set(ps_ct)
results = [r for r in results if r['p'] in valid_ps]
n = len(results)

W3 = np.array(W3)
print(f"Data: {n} primes, p = {int(min(ps_ct))}..{int(max(ps_ct))}")
print(f"W₃ range: [{min(W3):.1f}, {max(W3):.1f}]")
print()

# Build feature dictionary
ct_names = ['CT1','CT2','CT3','CT4','CT5','CT6','CT7','CT8','CT9','CT10','T6b']
features = {}
for name in ct_names:
    features[name] = np.array([r[name] for r in results], dtype=float)

ps_np = np.array(ps_ct, dtype=float)

# Also add normalized versions
features['CT3/p'] = features['CT3'] / ps_np
features['CT4/p'] = features['CT4'] / ps_np
features['CT7/p'] = features['CT7'] / ps_np
features['CT8/p'] = features['CT8'] / ps_np
features['CT5/p'] = features['CT5'] / ps_np

# Individual correlations
print("=" * 60)
print("INDIVIDUAL CORRELATIONS")
print("=" * 60)
for fname in sorted(features.keys(), key=lambda kk: -abs(np.corrcoef(W3, features[kk])[0,1])):
    cc = np.corrcoef(W3, features[fname])[0,1]
    stars = '*' * min(5, int(abs(cc) * 10))
    print(f"  {cc:>8.4f}  {stars:>5}  {fname}")

# Best single feature
print()
print("=" * 60)
print("BEST SUBSETS")
print("=" * 60)

keys = list(features.keys())
nf = len(keys)

# Best pair
best = {'1': (999, ''), '2': (999, ''), '3': (999, ''), '4': (999, ''), '5': (999, '')}

for k in range(nf):
    X = np.column_stack([features[keys[k]], np.ones(n)])
    c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
    resid = np.max(np.abs(W3 - X @ c))
    if resid < best['1'][0]:
        best['1'] = (resid, keys[k])

for combo in combinations(range(nf), 2):
    X = np.column_stack([features[keys[c]] for c in combo] + [np.ones(n)])
    c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
    resid = np.max(np.abs(W3 - X @ c))
    if resid < best['2'][0]:
        best['2'] = (resid, '+'.join(keys[c] for c in combo))

for combo in combinations(range(nf), 3):
    X = np.column_stack([features[keys[c]] for c in combo] + [np.ones(n)])
    c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
    resid = np.max(np.abs(W3 - X @ c))
    if resid < best['3'][0]:
        best['3'] = (resid, '+'.join(keys[c] for c in combo))

for combo in combinations(range(nf), 4):
    X = np.column_stack([features[keys[c]] for c in combo] + [np.ones(n)])
    c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
    resid = np.max(np.abs(W3 - X @ c))
    if resid < best['4'][0]:
        best['4'] = (resid, '+'.join(keys[c] for c in combo))

for combo in combinations(range(nf), 5):
    X = np.column_stack([features[keys[c]] for c in combo] + [np.ones(n)])
    c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
    resid = np.max(np.abs(W3 - X @ c))
    if resid < best['5'][0]:
        best['5'] = (resid, '+'.join(keys[c] for c in combo))

for k in ['1', '2', '3', '4', '5']:
    resid, names = best[k]
    dof = n - (int(k) + 1)
    print(f"  Best {k}: max|resid| = {resid:>8.2f} ({dof} DOF)")
    print(f"    {names}")
    if resid < 0.5:
        print(f"    *** EXACT FORMULA WITH {k} FEATURES! ***")
        # Show coefficients
        feat_names = names.split('+')
        X = np.column_stack([features[fn] for fn in feat_names] + [np.ones(n)])
        c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
        for fn, ci in zip(feat_names + ['const'], c):
            from fractions import Fraction
            fr = Fraction(ci).limit_denominator(100000)
            print(f"      {ci:>18.10f} × {fn}  ≈ {fr}")
    print()
