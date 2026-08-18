#!/usr/bin/env python3
"""Classify each of the 40 Walsh-Hadamard patterns for c₄(Γ)."""
import json
import numpy as np

with open('c4gamma_patterns.json') as f:
    pdata = json.load(f)

primes = pdata['primes']
n = len(primes)
ps = np.array(primes, dtype=np.float64)

# Get u values from surface traces
with open('surface_traces.json') as f:
    sdata = json.load(f)

# Match by prime
u_map = {d['p']: d['u'] for d in sdata}
us = np.array([u_map[p] for p in primes], dtype=np.float64)

# Get T5 from surface traces
T5_map = {d['p']: d['T5'] for d in sdata}
T5 = np.array([T5_map[p] for p in primes], dtype=np.float64)

# Get the 64 T_S values for each prime
T_vals = np.zeros((n, 64))
for i, r in enumerate(pdata['results']):
    T_vals[i, :] = r['T']

patterns = pdata['patterns']

print(f"Primes: {n}, Patterns: {len(patterns)}")
print()

# For each pattern, try to classify as:
# (A) Polynomial in (p, u)  — max residual < 0.5
# (B) Polynomial + T5       — max residual < 0.5
# (C) Neither               — the NEW invariant!

print(f"{'Pat#':>4} | {'Mult':>4} | {'|S|':>3} | {'Type':>8} | {'Poly maxR':>10} | {'+T5 maxR':>10} | Example values")
print("-" * 100)

new_invariant_patterns = []
t5_patterns = []
poly_patterns = []

for pidx, pat in enumerate(patterns):
    vals = np.array(pat['values'], dtype=np.float64)
    subsets = pat['subsets']
    mult = len(subsets)
    
    # Popcount of first subset
    s0 = subsets[0]
    pc = bin(s0).count('1')
    
    # Try polynomial fit (p, u)
    X_poly = np.column_stack([
        ps**3, ps**2, ps, np.ones(n),
        us*ps, us, us**2
    ])
    c_poly, _, _, _ = np.linalg.lstsq(X_poly, vals, rcond=None)
    resid_poly = vals - X_poly @ c_poly
    max_r_poly = np.max(np.abs(resid_poly))
    
    # Try polynomial + T5
    X_t5 = np.column_stack([
        ps**3, ps**2, ps, np.ones(n),
        us*ps, us, us**2,
        T5
    ])
    c_t5, _, _, _ = np.linalg.lstsq(X_t5, vals, rcond=None)
    resid_t5 = vals - X_t5 @ c_t5
    max_r_t5 = np.max(np.abs(resid_t5))
    
    if max_r_poly < 0.5:
        ptype = "POLY"
        poly_patterns.append(pidx)
    elif max_r_t5 < 0.5:
        ptype = "T5"
        t5_patterns.append(pidx)
    else:
        ptype = "*** NEW"
        new_invariant_patterns.append(pidx)
    
    example = f"[{vals[0]:.0f}, {vals[1]:.0f}, {vals[2]:.0f}, ...]"
    print(f"{pidx:>4} | {mult:>4} | {pc:>3} | {ptype:>8} | {max_r_poly:>10.2f} | {max_r_t5:>10.2f} | {example}")

print()
print(f"Summary: {len(poly_patterns)} POLY + {len(t5_patterns)} T5 + {len(new_invariant_patterns)} NEW = {len(patterns)}")
print()

if new_invariant_patterns:
    print("=" * 70)
    print(f"THE NEW INVARIANT (from {len(new_invariant_patterns)} patterns)")
    print("=" * 70)
    print()
    
    # Extract the new invariant: sum of all NEW pattern contributions
    T6_contributions = np.zeros(n)
    for pidx in new_invariant_patterns:
        pat = patterns[pidx]
        vals = np.array(pat['values'], dtype=np.float64)
        mult = len(pat['subsets'])
        T6_contributions += vals * mult
    
    print(f"T₆ (raw sum of NEW patterns × mult):")
    for i in range(n):
        print(f"  p={primes[i]:>4}: T₆ = {T6_contributions[i]:>10.0f}")
    
    # Check if T₆ explains the c₄(Γ) residual
    c4g = np.array([r['c4g'] for r in pdata['results']], dtype=np.float64)
    
    X_full = np.column_stack([
        ps**3, ps**2, ps, np.ones(n),
        us*ps, us, us**2,
        T5, T6_contributions
    ])
    c_full, _, _, _ = np.linalg.lstsq(X_full, 64*c4g, rcond=None)
    resid_full = 64*c4g - X_full @ c_full
    print(f"\n  64·c₄(Γ) with poly + T5 + T6: max|resid| = {np.max(np.abs(resid_full)):.4f}")
    
    names = ['p^3', 'p^2', 'p', '1', 'u·p', 'u', 'u²', 'T5', 'T6']
    print("  Coefficients:")
    for nm, c in zip(names, c_full):
        if abs(c) > 1e-6:
            print(f"    {c:>14.6f} × {nm}")
