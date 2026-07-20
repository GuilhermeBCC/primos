#!/usr/bin/env python3
"""Find which surface trace explains the c₆ residual."""
import json
import numpy as np

with open('surface_traces.json') as f:
    data = json.load(f)

n = len(data)
ps = np.array([d['p'] for d in data], dtype=np.float64)
c4g = np.array([d['c4g'] for d in data], dtype=np.float64)
us = np.array([d['u'] for d in data], dtype=np.float64)
T5 = np.array([d['T5'] for d in data], dtype=np.float64)
S1 = np.array([d['S1'] for d in data], dtype=np.float64)
S2 = np.array([d['S2'] for d in data], dtype=np.float64)
S3 = np.array([d['S3'] for d in data], dtype=np.float64)
S4 = np.array([d['S4'] for d in data], dtype=np.float64)
S5 = np.array([d['S5'] for d in data], dtype=np.float64)
S6 = np.array([d['S6'] for d in data], dtype=np.float64)
S7 = np.array([d['S7'] for d in data], dtype=np.float64)

print(f"Data: {n} primes, p = {int(ps[0])}..{int(ps[-1])}")
print()

# Base polynomial + T5
X_base = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5
])
c_base, _, _, _ = np.linalg.lstsq(X_base, c4g, rcond=None)
resid_base = c4g - X_base @ c_base
print(f"Base (poly+T5): max|resid| = {np.max(np.abs(resid_base)):.2f}")
print()

# Test each candidate
candidates = {
    'S1: Σχ(x)·aₓ·a_{1-x}': S1,
    'S2: Σaₓ·a_{1-x}': S2,
    'S3: Σχ(x-y)·aₓ·aᵧ': S3,
    'S4: Σχ(x)·aₓ·a_{x/(x-1)}': S4,
    'S5: Σa³ₓ·χ(x(x-1))': S5,
    'S6: Σa²ₓ·a_{1-x}': S6,
    'S7: |Γ∩Γ| count': S7,
    'T5²': T5**2,
    'S1·p': S1*ps,
    'S3/p': S3/ps,
}

print(f"{'Candidate':<30} | {'corr':>8} | {'max|r|':>10} | {'coeff':>12} | {'R²':>12}")
print("-" * 85)

for name, cand in candidates.items():
    # Correlation with base residual
    if np.std(cand) > 0:
        corr = np.corrcoef(resid_base, cand)[0, 1]
    else:
        corr = 0
    
    # Add to regression
    X_full = np.column_stack([X_base, cand])
    c_full, _, _, _ = np.linalg.lstsq(X_full, c4g, rcond=None)
    pred = X_full @ c_full
    resid = c4g - pred
    max_r = np.max(np.abs(resid))
    r2 = 1 - np.sum(resid**2) / np.sum((c4g - np.mean(c4g))**2)
    
    print(f"{name:<30} | {corr:>8.4f} | {max_r:>10.2f} | {c_full[-1]:>12.6f} | {r2:>12.10f}")

# Try combinations
print()
print("=" * 85)
print("COMBINATIONS")
print("=" * 85)
print()

combos = [
    ('T5 + S3', [T5, S3]),
    ('T5 + S6', [T5, S6]),
    ('T5 + S2', [T5, S2]),
    ('T5 + S5', [T5, S5]),
    ('T5 + S3 + S6', [T5, S3, S6]),
    ('T5 + S2 + S3', [T5, S2, S3]),
    ('T5 + S2 + S5', [T5, S2, S5]),
    ('T5 + S2 + S6', [T5, S2, S6]),
    ('T5 + S3 + S5', [T5, S3, S5]),
    ('T5 + S2 + S3 + S5', [T5, S2, S3, S5]),
    ('T5 + S2 + S3 + S6', [T5, S2, S3, S6]),
    ('S2 + S3', [S2, S3]),
    ('S3 + S5 + S6', [S3, S5, S6]),
]

for name, cands in combos:
    X_c = np.column_stack([
        ps**4, ps**3, ps**2, ps, np.ones(n),
        us*ps**2, us*ps, us, us**2,
        *cands
    ])
    cc, _, _, _ = np.linalg.lstsq(X_c, c4g, rcond=None)
    pred = X_c @ cc
    resid = c4g - pred
    max_r = np.max(np.abs(resid))
    r2 = 1 - np.sum(resid**2) / np.sum((c4g - np.mean(c4g))**2)
    
    if max_r < 100:
        print(f"  *** {name:<30}: max|r|={max_r:>8.4f}, R²={r2:.10f}")
        n_arith = len(cands)
        arith_coeffs = cc[-(n_arith):]
        for i, c in enumerate(arith_coeffs):
            print(f"      coeff[{i}] = {c:.8f}")
    elif max_r < 200:
        print(f"  *   {name:<30}: max|r|={max_r:>8.2f}")
    else:
        print(f"      {name:<30}: max|r|={max_r:>8.0f}")

# The BIG test: try S3 alone (cross Frobenius sum)
print()
print("=" * 85)
print("DETAILED: poly(p,u) + α·T5 + β·S3")
print("=" * 85)

X_s3 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5, S3
])
cs3, _, _, _ = np.linalg.lstsq(X_s3, c4g, rcond=None)
pred_s3 = X_s3 @ cs3
resid_s3 = c4g - pred_s3
print(f"max|resid| = {np.max(np.abs(resid_s3)):.4f}")
print(f"Residuals: {[f'{r:.1f}' for r in resid_s3]}")

names = ['p^4', 'p^3', 'p^2', 'p', '1', 'u·p^2', 'u·p', 'u', 'u^2', 'T5', 'S3']
print()
for nm, c in zip(names, cs3):
    if abs(c) > 1e-8:
        print(f"  {c:>18.10f} × {nm}")
