import json
import os
import numpy as np

path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\c7_full_analysis.json"
with open(path, "r") as f:
    data = json.load(f)

ps = np.array([d['p'] for d in data], dtype=float)
us = np.array([d['u'] for d in data], dtype=float)
c7s = np.array([d['c7'] for d in data], dtype=float)

c5s = np.array([d['c5'] for d in data], dtype=float)
invAs = np.array([d['invA'] for d in data], dtype=float)
invBs = np.array([d['invB'] for d in data], dtype=float)
invCs = np.array([d['invC'] for d in data], dtype=float)
invHs = np.array([d['invH'] for d in data], dtype=float)
Tq2s = np.array([d['Tq2'] for d in data], dtype=float)
P1_sqs = np.array([d['P1_sq'] for d in data], dtype=float)

# Test 1: Cartesian polynomial pool (a<=3, b<=3) -> 16 terms
poly_cartesian = []
poly_names = []
for a in range(4):
    for b in range(4):
        poly_cartesian.append((ps**a) * (us**b))
        poly_names.append(f"p^{a}*u^{b}")

modular_terms = [
    c5s, c5s*ps, c5s*ps**2, c5s*us, c5s*us**2,
    invAs, invBs, invCs,
    invAs*ps, invBs*ps, invCs*ps,
    invAs*us, invBs*us, invCs*us,
    P1_sqs*us,
    Tq2s, Tq2s*ps,
    invHs*us
]

X = np.column_stack(poly_cartesian + modular_terms)
c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
resid = c7s - X @ c
max_resid = np.max(np.abs(resid))
log_p = np.log(ps)
log_r = np.log(np.maximum(1.0, np.abs(resid)))
slope, _ = np.polyfit(log_p, log_r, 1)

print("Cartesian (a<=3, b<=3):")
print("  Max Residual:", max_resid)
print("  Growth Rate: p^", slope)

# Test 2: Let's run a stepwise selection to find the BEST 16 polynomial terms from a wider pool
# Pool of p^a * u^b for a<=4, b<=4 (25 terms)
poly_pool = {}
for a in range(5):
    for b in range(5):
        poly_pool[f"p^{a}*u^{b}"] = (ps**a) * (us**b)

selected_poly = []
remaining_poly = list(poly_pool.keys())

for step in range(16):
    best_name = None
    best_max = float('inf')
    for name in remaining_poly:
        trial = selected_poly + [name]
        X_trial = np.column_stack([poly_pool[p] for p in trial] + modular_terms)
        c_t, _, _, _ = np.linalg.lstsq(X_trial, c7s, rcond=None)
        res_t = c7s - X_trial @ c_t
        max_t = np.max(np.abs(res_t))
        if max_t < best_max:
            best_max = max_t
            best_name = name
    selected_poly.append(best_name)
    remaining_poly.remove(best_name)

X_best = np.column_stack([poly_pool[p] for p in selected_poly] + modular_terms)
c_best, _, _, _ = np.linalg.lstsq(X_best, c7s, rcond=None)
res_best = c7s - X_best @ c_best
max_best = np.max(np.abs(res_best))
log_r_best = np.log(np.maximum(1.0, np.abs(res_best)))
slope_best, _ = np.polyfit(log_p, log_r_best, 1)

print("\nBest 16 Polynomials from larger pool:")
print("  Selected:", selected_poly)
print("  Max Residual:", max_best)
print("  Growth Rate: p^", slope_best)
