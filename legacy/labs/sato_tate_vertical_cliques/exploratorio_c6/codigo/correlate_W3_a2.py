#!/usr/bin/env python3
"""
correlate_W3_a2.py — Test if W₃ correlates with genus-2 a₂ invariants
======================================================================
KEY HYPOTHESIS (from Gaitsgory connection):
  W₃ involves the SECOND Frobenius coefficient a₂ of genus-2 Jacobians,
  not just the trace a₁.
  
  For curve C: Y² = w(w-1)(x-w)(y-w)(z-w)
  L(C,T) = 1 - a₁T + a₂T² - pa₁T³ + p²T⁴
  
  We test: W₃ ~ α·Σχ(x)·a₂ + β·Σa₂ + γ·Σχ(x)·a₁·a₂ + ...
"""
import json, numpy as np

# Load data
with open('c6_data_corrected.json') as f: c6data = json.load(f)
with open('genus2_a2_data.json') as f: a2data = json.load(f)

c6_map = {d['p']: d for d in c6data}
g2 = a2data['results']
n = len(g2)

# Fit W₃ from ALL 33 primes (training set)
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

# Extract W₃ and a₂ invariants for the genus-2 primes
W3_list = []
a2_list = []
chi_a2_list = []
edge_a2_list = []
vert_a2_list = []
chi3_a2_list = []
a1a2_list = []
chi_a1a2_list = []

print("=" * 70)
print("W₃ vs GENUS-2 a₂ INVARIANTS")
print("=" * 70)
print()

for r in g2:
    p = r['p']
    d = c6_map[p]
    c4g = d.get('c4_gamma', 0)
    u = d['u']
    T5 = r['T5']
    
    x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
    pred = x @ c33
    W3 = c4g - pred
    
    W3_list.append(W3)
    a2_list.append(r['S_a2'])
    chi_a2_list.append(r['S_chi_a2'])
    edge_a2_list.append(r['S_edge_a2'])
    vert_a2_list.append(r['S_vert_a2'])
    chi3_a2_list.append(r['S_chi3_a2'])
    a1a2_list.append(r['S_a1a2'])
    chi_a1a2_list.append(r['S_chi_a1a2'])
    
    print(f"  p={p:>4}: W3={W3:>8.1f}  "
          f"Σa₂={r['S_a2']:>10}  "
          f"Σχa₂={r['S_chi_a2']:>8}  "
          f"Σedge·a₂={r['S_edge_a2']:>8}")

W3 = np.array(W3_list, dtype=float)
S_a2 = np.array(a2_list, dtype=float)
S_chi_a2 = np.array(chi_a2_list, dtype=float)
S_edge_a2 = np.array(edge_a2_list, dtype=float)
S_vert_a2 = np.array(vert_a2_list, dtype=float)
S_chi3_a2 = np.array(chi3_a2_list, dtype=float)
S_a1a2 = np.array(a1a2_list, dtype=float)
S_chi_a1a2 = np.array(chi_a1a2_list, dtype=float)

print()
print("CORRELATIONS:")
print("-" * 40)
for name, vals in [("Σa₂", S_a2), ("Σχ(x)·a₂", S_chi_a2), 
                    ("Σedge·a₂", S_edge_a2), ("Σvert·a₂", S_vert_a2),
                    ("Σχ(xyz)·a₂", S_chi3_a2),
                    ("Σa₁·a₂", S_a1a2), ("Σχ(x)·a₁·a₂", S_chi_a1a2)]:
    cc = np.corrcoef(W3, vals)[0,1]
    marker = "★★★" if abs(cc) > 0.9 else ("★★" if abs(cc) > 0.7 else ("★" if abs(cc) > 0.5 else ""))
    print(f"  corr(W₃, {name:>15}) = {cc:>8.4f}  {marker}")

# Linear fit: W₃ ~ α·best_candidate
print()
print("LINEAR FITS:")
print("-" * 40)
for name, vals in [("Σχ(x)·a₂", S_chi_a2), ("Σedge·a₂", S_edge_a2),
                    ("Σa₁·a₂", S_a1a2), ("Σχ(x)·a₁·a₂", S_chi_a1a2)]:
    if len(W3) >= 2:
        slope, intercept = np.polyfit(vals, W3, 1)
        resid = np.max(np.abs(W3 - (slope * vals + intercept)))
        print(f"  W₃ ~ {slope:.8f}·{name} + {intercept:.2f}")
        print(f"       max|resid| = {resid:.2f}")

# Multi-variate fit
print()
print("MULTI-VARIATE FIT:")
print("-" * 40)
X_mv = np.column_stack([S_chi_a2, S_edge_a2, S_a1a2, S_chi_a1a2, np.ones(n)])
if n > X_mv.shape[1]:
    c_mv, _, _, _ = np.linalg.lstsq(X_mv, W3, rcond=None)
    resid_mv = np.max(np.abs(W3 - X_mv @ c_mv))
    print(f"  W₃ ~ a·Σχa₂ + b·Σedge_a₂ + c·Σa₁a₂ + d·Σχa₁a₂ + e")
    print(f"  max|resid| = {resid_mv:.4f}")
    names_mv = ["Σχa₂", "Σedge_a₂", "Σa₁a₂", "Σχa₁a₂", "const"]
    for nm, ci in zip(names_mv, c_mv):
        if abs(ci) > 1e-10:
            from fractions import Fraction
            fr = Fraction(ci).limit_denominator(10000)
            print(f"    {ci:>18.10f} × {nm}  ≈ {fr}")
    if resid_mv < 0.5:
        print("\n  🏆 FORMULA FOUND! W₃ IS A LINEAR COMBINATION OF a₂ INVARIANTS!")
    elif resid_mv < 5:
        print("\n  🎯 VERY CLOSE! May need more features or higher precision.")
else:
    print(f"  UNDERDETERMINED: {n} data points < {X_mv.shape[1]} features")
    print(f"  Need at least {X_mv.shape[1]+1} primes for non-trivial test.")
