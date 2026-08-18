import json
import numpy as np
from math import gcd
from functools import reduce

with open('wht_bigrun.json') as f:
    data = json.load(f)

results = data['results']
entries = [r for r in results if r['c4g'] > 0]
n = len(entries)
print(f"Loaded {n} primes with c₄(Γ) > 0")

with open('modular_eigenvalues.json') as f:
    moddata = json.load(f)

ps = np.array([r['p'] for r in entries], dtype=np.float64)
c4gs = np.array([r['c4g'] for r in entries], dtype=np.float64)
us = np.array([r['u'] for r in entries], dtype=np.float64)
T5s = np.array([r['T5'] for r in entries], dtype=np.float64)

a_20 = np.array([moddata['20.3.d.a'][str(int(p))] for p in ps], dtype=np.float64)
a_24 = np.array([moddata['24.3.h.a'][str(int(p))] for p in ps], dtype=np.float64)

# Define feature values
feature_vals = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us,
    'u^2*p': us**2*ps, 'u^2': us**2, 'u^3': us**3,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us,
    'a_20': a_20, 'a_24': a_24
}

# Try different combinations of polynomial + modular features
feature_sets = {
    'poly_only': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5'],
    'poly_plus_20': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5', 'a_20'],
    'poly_plus_24': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5', 'a_24'],
    'poly_plus_both': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5', 'a_20', 'a_24'],
    'full_plus_both': ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2*p', 'u^2', 'u^3', 'T5*p', 'T5', 'T5*u', 'a_20', 'a_24'],
}

for name, fset in feature_sets.items():
    X = np.column_stack([feature_vals[f] for f in fset])
    c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
    resid = np.max(np.abs(c4gs - X @ c))
    print(f"[{name}] ({len(fset)} feats): max|resid| = {resid:.6f}")
