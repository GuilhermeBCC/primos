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

modular_terms = [
    c5s, c5s*ps, c5s*ps**2, c5s*us, c5s*us**2,
    invAs, invBs, invCs,
    invAs*ps, invBs*ps, invCs*ps,
    invAs*us, invBs*us, invCs*us,
    P1_sqs*us,
    Tq2s, Tq2s*ps,
    invHs*us
]

# Generate polynomial pool with a<=5, b<=3 (24 terms)
poly_pool = {}
for a in range(6):
    for b in range(4):
        poly_pool[f"p^ {a} * u^ {b}"] = (ps**a) * (us**b)

# Select 16 polynomial terms
selected_poly = []
remaining_poly = list(poly_pool.keys())

for step in range(16):
    best_name = None
    best_max = float('inf')
    for name in remaining_poly:
        trial = selected_poly + [name]
        X = np.column_stack([poly_pool[p] for p in trial] + modular_terms)
        c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
        res = c7s - X @ c
        m = np.max(np.abs(res))
        if m < best_max:
            best_max = m
            best_name = name
    selected_poly.append(best_name)
    remaining_poly.remove(best_name)
    
    # Calculate stats of current selection
    X_curr = np.column_stack([poly_pool[p] for p in selected_poly] + modular_terms)
    c_curr, _, _, _ = np.linalg.lstsq(X_curr, c7s, rcond=None)
    res_curr = c7s - X_curr @ c_curr
    max_res = np.max(np.abs(res_curr))
    log_p = np.log(ps)
    log_r = np.log(np.maximum(1.0, np.abs(res_curr)))
    slope, _ = np.polyfit(log_p, log_r, 1)
    
    print(f"Step {step+1:2d}: Added {best_name:<12} | Max Resid: {max_res:12.2f} | Growth: p^{slope:.2f}")

print("\nBest 16 Polynomial terms:")
print(selected_poly)
