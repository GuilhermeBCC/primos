#!/usr/bin/env python3
"""Quick analysis of c4(Gamma) data from corrected computation."""
import numpy as np

# Data from corrected computation (complete so far)
data = [
    # p, c6, c4_gamma, a, b, u, M2_twisted, M3_twisted
    (97,  10864,     70, 9,  4,   65,    380,    1528),
    (109, 13734,     70, 3,  10, -91,   1884,   -9800),
    (113, 22148,    105, 7,   8, -15,    828,   24184),
    (137, 130424,   420, 11,  4, 105,  -1764,   -7112),
    (149, 154364,   420, 7,  10, -51,   -452,   33400),
    (157, 285740,   700, 11,  6,  85,  -3300,   19768),
    (173, 729022,  1470, 13,  2, 165,   2652,  -49736),
    (181, 711330,  1310, 9,  10, -19,   2236,   63352),
    (193, 907872,  1470, 7,  12, -95,  -3076,   37624),
    (197, 945994,  1470, 1,  14,-195,  -1284,  -75272),
    (229, 4263980, 4900, 15,  2, 221,   1404,  -91400),
    (233, 4162312, 4620, 13,  8, 105,    668,   63544),
    (241, 5398400, 5600, 15,  4, 209,  -5060,  -59528),
    (257, 5871936, 5355, 1,  16,-255,  -1028, -129032),
    (269, 10597524,8820, 13, 10,  69,   2524,  124600),
    (277, 11327638,8890, 9,  14,-115,   1596,   99448),
    (281, 11015200,8400, 5,  16,-231,  -3620,  -56648),
    (293, 19635102,13770,17,  2, 285,  -5508, -154376),
    (313, 26887952,16520,13, 12,  25,  -2468,  192184),
    (317, 29099966,17430,11, 14, -75,   7068,  177208),
    (337, 39697252,21035, 9, 16,-175,   3004,  103288),
    (349, 48317654,23870, 5, 18,-299,   6172, -115400),
    (353, 64147160,30975,17,  8, 225,  10876,   45304),
    (373, 72361254,31290, 7, 18,-275,  -6724,  -25736),
    (389, 110935020,44100,17,10, 189,  -9220,  158200),
    (397, 130590768,49840,19,  6, 325, -10276, -108872),
    (401, 116771200,43680, 1, 20,-399,  12732, -316808),
]

ps = np.array([d[0] for d in data], dtype=np.float64)
c4g = np.array([d[2] for d in data], dtype=np.float64)
us = np.array([d[5] for d in data], dtype=np.float64)
M2tw = np.array([d[6] for d in data], dtype=np.float64)
M3tw = np.array([d[7] for d in data], dtype=np.float64)

n = len(data)
print(f"Data points: {n}")
print()

# Step 1: What multiplier K makes K*c4(Gamma) polynomial?
# For c5: 3072 = 2^10 * 3. Try common multipliers.
# c4(Gamma) values: 70, 70, 105, 420, 420, 700, 1470, ...
# GCD analysis
from math import gcd
from functools import reduce

nonzero_c4g = [int(d[2]) for d in data if d[2] > 0]
g = reduce(gcd, nonzero_c4g)
print(f"GCD of all c4(Gamma): {g}")
print(f"c4(Gamma)/GCD: {[c//g for c in nonzero_c4g]}")
print()

# Factor 35: 70/35=2, 105/35=3, 420/35=12, 700/35=20, 1470/35=42, ...
if g > 1:
    reduced = [c//g for c in nonzero_c4g]
    print(f"c4(Gamma)/{g} sequence: {reduced}")
    print()

# Step 2: Try polynomial fit for c4(Gamma) as function of (p, u)
# Expected: c4(Gamma) ~ p^4/something + lower + u terms + arith
print("=" * 60)
print("POLYNOMIAL FIT: c4(Gamma) = f(p, u)")
print("=" * 60)
print()

# Features: p^4, p^3, p^2, p, 1, u*p^2, u*p, u, u^2
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2
])

coeffs, _, _, _ = np.linalg.lstsq(X, c4g, rcond=None)
pred = X @ coeffs
resid = c4g - pred

r2 = 1 - np.sum(resid**2) / np.sum((c4g - np.mean(c4g))**2)
print(f"R² = {r2:.10f}")
print(f"Max |residual| = {np.max(np.abs(resid)):.4f}")
print(f"RMS residual = {np.sqrt(np.mean(resid**2)):.4f}")
print()

names = ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2']
for nm, c in zip(names, coeffs):
    if abs(c) > 1e-10:
        print(f"  {c:>18.8f} × {nm}")

print()

if np.max(np.abs(resid)) > 0.5:
    print(">>> NON-POLYNOMIAL COMPONENT DETECTED <<<")
    print()
    
    # Correlate with Frobenius moments
    print("Correlation of residual with Frobenius moments:")
    if np.std(M2tw) > 0:
        print(f"  corr(resid, M2_twisted) = {np.corrcoef(resid, M2tw)[0,1]:.6f}")
    if np.std(M3tw) > 0:
        print(f"  corr(resid, M3_twisted) = {np.corrcoef(resid, M3tw)[0,1]:.6f}")
    print()
    
    # Add M2tw
    X2 = np.column_stack([X, M2tw])
    c2, _, _, _ = np.linalg.lstsq(X2, c4g, rcond=None)
    pred2 = X2 @ c2
    resid2 = c4g - pred2
    r2_2 = 1 - np.sum(resid2**2) / np.sum((c4g - np.mean(c4g))**2)
    print(f"+ M2_twisted: R²={r2_2:.10f}, max|resid|={np.max(np.abs(resid2)):.4f}, coeff={c2[-1]:.8f}")
    
    # Add M3tw
    X3 = np.column_stack([X, M3tw])
    c3, _, _, _ = np.linalg.lstsq(X3, c4g, rcond=None)
    pred3 = X3 @ c3
    resid3 = c4g - pred3
    r2_3 = 1 - np.sum(resid3**2) / np.sum((c4g - np.mean(c4g))**2)
    print(f"+ M3_twisted: R²={r2_3:.10f}, max|resid|={np.max(np.abs(resid3)):.4f}, coeff={c3[-1]:.8f}")
    
    # Add both
    X4 = np.column_stack([X, M2tw, M3tw])
    c4, _, _, _ = np.linalg.lstsq(X4, c4g, rcond=None)
    pred4 = X4 @ c4
    resid4 = c4g - pred4
    r2_4 = 1 - np.sum(resid4**2) / np.sum((c4g - np.mean(c4g))**2)
    print(f"+ M2+M3:      R²={r2_4:.10f}, max|resid|={np.max(np.abs(resid4)):.4f}")
    print(f"  M2 coeff = {c4[-2]:.8f}")
    print(f"  M3 coeff = {c4[-1]:.8f}")
    
    # Add u*M2tw and u*M3tw cross terms
    X5 = np.column_stack([X, M2tw, M3tw, us*M2tw, us*M3tw])
    c5, _, _, _ = np.linalg.lstsq(X5, c4g, rcond=None)
    pred5 = X5 @ c5
    resid5 = c4g - pred5
    r2_5 = 1 - np.sum(resid5**2) / np.sum((c4g - np.mean(c4g))**2)
    print(f"+ M2+M3+uM2+uM3: R²={r2_5:.10f}, max|resid|={np.max(np.abs(resid5)):.4f}")
    
    # Try T5 = M2tw + (p-3) like in c5
    T5 = M2tw + (ps - 3)
    X6 = np.column_stack([X, T5])
    c6, _, _, _ = np.linalg.lstsq(X6, c4g, rcond=None)
    pred6 = X6 @ c6
    resid6 = c4g - pred6
    r2_6 = 1 - np.sum(resid6**2) / np.sum((c4g - np.mean(c4g))**2)
    print(f"+ T5=M2tw+(p-3): R²={r2_6:.10f}, max|resid|={np.max(np.abs(resid6)):.4f}, coeff={c6[-1]:.8f}")

    print()
    print("Best residuals:")
    best = min([
        (np.max(np.abs(resid2)), "+M2tw"),
        (np.max(np.abs(resid3)), "+M3tw"), 
        (np.max(np.abs(resid4)), "+M2+M3"),
        (np.max(np.abs(resid5)), "+M2+M3+cross"),
        (np.max(np.abs(resid6)), "+T5"),
    ])
    print(f"  Best single: {best}")
    
else:
    print("c4(Gamma) IS purely polynomial in (p, u)!")
    print("No weight-3 contribution needed!")
    
    # Verify with rational coefficients
    print()
    print("Searching for exact rational coefficients...")
    # Try K·c4(Gamma) for K = 1, 2, ..., large
    for K in [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 15, 16, 20, 24, 28, 30, 35, 48, 60, 70, 120, 210, 384, 3072, 7680, 15360, 30720, 46080, 92160]:
        Kc4g = np.array([K * int(d[2]) for d in data], dtype=np.float64)
        X_k = np.column_stack([ps**4, ps**3, ps**2, ps, np.ones(n), us*ps**2, us*ps, us, us**2])
        ck, _, _, _ = np.linalg.lstsq(X_k, Kc4g, rcond=None)
        predk = X_k @ ck
        residk = Kc4g - predk
        max_r = np.max(np.abs(residk))
        # Check if all coefficients look like integers
        all_int = all(abs(c - round(c)) < 0.01 for c in ck)
        if max_r < 1.0 and all_int:
            print(f"  K={K}: all integer coefficients! max|resid|={max_r:.6f}")
            for nm, c in zip(names, ck):
                if abs(c) > 0.5:
                    print(f"    {int(round(c)):>10} × {nm}")
            break
