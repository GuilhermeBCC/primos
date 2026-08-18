#!/usr/bin/env python3
"""Try higher-degree polynomial and cross-terms to kill the residual."""
import json
import numpy as np

with open('surface_traces.json') as f:
    data = json.load(f)

n = len(data)
ps = np.array([d['p'] for d in data], dtype=np.float64)
c4g = np.array([d['c4g'] for d in data], dtype=np.float64)
us = np.array([d['u'] for d in data], dtype=np.float64)
T5 = np.array([d['T5'] for d in data], dtype=np.float64)

print(f"Data: {n} primes")
print()

# The c5 formula had 3072·c3(G) with integer coefficients.
# For c4(G), maybe we need a LARGER multiplier.
# The GCD of c4g values was 5. Let's try K·c4(G)/5 and find which K clears fractions.

# Actually, let me think about this differently.
# For c5: the Walsh-Hadamard has 2^9 = 512 terms. The denominator is 2^9 × 6 = 3072.
# For c6: the Walsh-Hadamard has 2^14 = 16384 terms. Maybe denominator = 2^14 × something?

# But first: the 4-clique in Gamma has (1+chi)(1+chi)... = 2^14 in the denominator
# times 4! = 24 for ordered→unordered

# Actually the edge-transitivity gives c6 = p(p-1)/60 · c4(G)
# And c4(G) = Sum_{ordered 4-tuples} Prod((1+chi_i)/2) / 4!
# The prod has 14 factors of (1+chi)/2 → denominator 2^14
# Divided by 4! = 24
# So c4(G) × 2^14 × 24 = Sum T_S (integers)

K = 2**14 * 24  # = 393216
print(f"Trying K = 2^14 × 24 = {K}")
Kc4g = K * c4g

# Extended polynomial basis with T5 and cross terms
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    us**2*ps, us**3,
    T5, T5*ps, T5*us
])

c, _, _, _ = np.linalg.lstsq(X, Kc4g, rcond=None)
pred = X @ c
resid = Kc4g - pred
max_r = np.max(np.abs(resid))

names = ['p^4', 'p^3', 'p^2', 'p', '1', 'u·p^2', 'u·p', 'u', 'u^2', 'u^2·p', 'u^3', 'T5', 'T5·p', 'T5·u']

print(f"  max|resid| = {max_r:.2f}")
all_int = all(abs(ci - round(ci)) < 0.5 for ci in c)
print(f"  All coeffs integer: {all_int}")
if all_int:
    for nm, ci in zip(names, c):
        if abs(ci) > 0.5:
            print(f"    {int(round(ci)):>12} × {nm}")

print()

# Try various K values systematically
print("=" * 70)
print("SYSTEMATIC K SEARCH")
print("=" * 70)

for K in [5, 10, 14, 35, 70, 105, 210, 420, 840, 1680, 3360, 5040,
          7680, 15360, 30720, 46080, 92160, 184320, 245760, 368640,
          393216, 737280, 786432, 1474560, 1572864]:
    Kc4g = K * c4g
    
    # Try multiple feature sets
    for feat_name, X_k in [
        ("poly5+T5", np.column_stack([
            ps**5, ps**4, ps**3, ps**2, ps, np.ones(n),
            us*ps**3, us*ps**2, us*ps, us, us**2*ps, us**2,
            T5, T5*ps
        ])),
        ("poly4+T5+cross", np.column_stack([
            ps**4, ps**3, ps**2, ps, np.ones(n),
            us*ps**2, us*ps, us, us**2, us**2*ps,
            T5, T5*ps, T5*us
        ])),
    ]:
        ck, _, _, _ = np.linalg.lstsq(X_k, Kc4g, rcond=None)
        pred_k = X_k @ ck
        resid_k = Kc4g - pred_k
        max_r = np.max(np.abs(resid_k))
        
        # Integer check
        int_tol = max(1, K * 0.001)
        all_int = all(abs(ci - round(ci)) < int_tol for ci in ck)
        near_int = all(abs(ci - round(ci)) < 0.5 for ci in ck)
        
        if near_int and max_r < K * 2:
            print(f"  K={K:>8} [{feat_name}]: max|r|={max_r:>10.2f}, all_int={near_int}")
            for nm, ci in zip(
                (['p^5','p^4','p^3','p^2','p','1','u·p^3','u·p^2','u·p','u','u²·p','u²','T5','T5·p'] if 'poly5' in feat_name else
                 ['p^4','p^3','p^2','p','1','u·p²','u·p','u','u²','u²·p','T5','T5·p','T5·u']), ck):
                if abs(ci) > 0.5:
                    print(f"      {int(round(ci)):>12} × {nm}")
            print()
