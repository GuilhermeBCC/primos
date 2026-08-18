#!/usr/bin/env python3
"""Deep regression: find ALL invariants in c₄(Γ) for c₆."""
import numpy as np

# Data with c4_gamma verified integer
data = [
    (97,  70, 9,4,65,380,1528),
    (109, 70, 3,10,-91,1884,-9800),
    (113, 105, 7,8,-15,828,24184),
    (137, 420, 11,4,105,-1764,-7112),
    (149, 420, 7,10,-51,-452,33400),
    (157, 700, 11,6,85,-3300,19768),
    (173, 1470, 13,2,165,2652,-49736),
    (181, 1310, 9,10,-19,2236,63352),
    (193, 1470, 7,12,-95,-3076,37624),
    (197, 1470, 1,14,-195,-1284,-75272),
    (229, 4900, 15,2,221,1404,-91400),
    (233, 4620, 13,8,105,668,63544),
    (241, 5600, 15,4,209,-5060,-59528),
    (257, 5355, 1,16,-255,-1028,-129032),
    (269, 8820, 13,10,69,2524,124600),
    (277, 8890, 9,14,-115,1596,99448),
    (281, 8400, 5,16,-231,-3620,-56648),
    (293, 13770, 17,2,285,-5508,-154376),
    (313, 16520, 13,12,25,-2468,192184),
    (317, 17430, 11,14,-75,7068,177208),
    (337, 21035, 9,16,-175,3004,103288),
    (349, 23870, 5,18,-299,6172,-115400),
    (353, 30975, 17,8,225,10876,45304),
    (373, 31290, 7,18,-275,-6724,-25736),
    (389, 44100, 17,10,189,-9220,158200),
    (397, 49840, 19,6,325,-10276,-108872),
    (401, 43680, 1,20,-399,12732,-316808),
]

# p, c4g, a, b, u, M2tw, M3tw
ps = np.array([d[0] for d in data], dtype=np.float64)
c4g = np.array([d[1] for d in data], dtype=np.float64)
a_arr = np.array([d[2] for d in data], dtype=np.float64)
b_arr = np.array([d[3] for d in data], dtype=np.float64)
us = np.array([d[4] for d in data], dtype=np.float64)
M2tw = np.array([d[5] for d in data], dtype=np.float64)
M3tw = np.array([d[6] for d in data], dtype=np.float64)
n = len(data)

# For c5 formula: 3072*c3(G) = p^3 -54p^2 +866p -3579 +12u(p-19) +15*T5
# T5 = M2tw + (p-3)
T5 = M2tw + (ps - 3)

# Try: K*c4(G) = poly(p,u) + alpha*T5 + beta*NEW_TERM
# First find what K*c4(G) - poly(p,u) - alpha*T5 looks like

print("=" * 60)
print("STEP 1: Fit c4(G) = poly(p,u) + alpha*T5")
print("=" * 60)

X1 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5
])
c1, _, _, _ = np.linalg.lstsq(X1, c4g, rcond=None)
resid1 = c4g - X1 @ c1

print(f"Max |resid| = {np.max(np.abs(resid1)):.4f}")
print(f"Residuals: {[f'{r:.1f}' for r in resid1]}")
print()

# Try with more poly terms: u^2*p, u^3
print("=" * 60)
print("STEP 2: Add more polynomial terms")
print("=" * 60)

X2 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2, us**2*ps,
    T5, T5*ps, T5*us
])
c2, _, _, _ = np.linalg.lstsq(X2, c4g, rcond=None)
resid2 = c4g - X2 @ c2
print(f"Max |resid| = {np.max(np.abs(resid2)):.4f}")
print()

# Try with T5^2 (second power of Frobenius moment)
print("=" * 60)
print("STEP 3: Add T5² (second power)")
print("=" * 60)

T5sq = T5 * T5
X3 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5, T5sq
])
c3, _, _, _ = np.linalg.lstsq(X3, c4g, rcond=None)
resid3 = c4g - X3 @ c3
print(f"Max |resid| = {np.max(np.abs(resid3)):.4f}")
print(f"T5 coeff = {c3[-2]:.8f}")
print(f"T5² coeff = {c3[-1]:.10f}")
print()

# For c5: 3072*c3(G) had 15*T5. Let's try multiplying c4(G) by various K
# and checking if the T5 coefficient becomes a nice integer
print("=" * 60)
print("STEP 4: Find K such that K*c4(G) has integer coefficients")
print("=" * 60)

for K in [1, 2, 3, 5, 6, 7, 10, 14, 15, 20, 21, 30, 35, 42, 70, 105, 210, 
          384, 420, 840, 1680, 3072, 3360, 5040, 7680, 10080, 15360, 20160,
          30720, 40320, 46080, 92160, 184320, 245760, 368640]:
    Kc4g = K * c4g
    
    # Fit with poly + T5
    X_k = np.column_stack([
        ps**4, ps**3, ps**2, ps, np.ones(n),
        us*ps**2, us*ps, us, us**2,
        T5
    ])
    ck, _, _, _ = np.linalg.lstsq(X_k, Kc4g, rcond=None)
    predk = X_k @ ck
    residk = Kc4g - predk
    max_r = np.max(np.abs(residk))
    
    # Check if T5 coefficient is near-integer
    t5_coeff = ck[-1]
    t5_int = abs(t5_coeff - round(t5_coeff)) < 0.1
    
    # Check if poly coefficients are near-integer
    poly_int = all(abs(c - round(c)) < 0.5 for c in ck[:-1])
    
    if t5_int and max_r < K * 300:
        print(f"  K={K:>6}: T5_coeff={t5_coeff:>12.2f} ({'INT' if t5_int else '   '}), max|r|={max_r:>10.1f}, poly_int={poly_int}")
        if poly_int and max_r < K * 50:
            print(f"    >>> CANDIDATE! Coefficients:")
            names = ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5']
            for nm, c in zip(names, ck):
                if abs(c) > 0.5:
                    print(f"        {int(round(c)):>12} × {nm}")
            print()

print()
print("=" * 60)
print("STEP 5: What's missing? Analyze residual after poly+T5")
print("=" * 60)

# Use K=1 and examine residual structure
X_best = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5
])
c_best, _, _, _ = np.linalg.lstsq(X_best, c4g, rcond=None)
residual = c4g - X_best @ c_best

print(f"\nResidual after poly(p,u) + alpha*T5:")
print(f"  Max: {np.max(np.abs(residual)):.2f}")
print(f"  Mean: {np.mean(residual):.2f}")
print()

# Show residual for each prime
print(f"  {'p':>5} | {'c4(G)':>8} | {'pred':>10} | {'resid':>10} | {'resid/p':>8}")
print(f"  {'-'*52}")
for i in range(n):
    pred = float(X_best[i] @ c_best)
    r = c4g[i] - pred
    print(f"  {int(ps[i]):>5} | {int(c4g[i]):>8} | {pred:>10.1f} | {r:>10.1f} | {r/ps[i]:>8.3f}")
