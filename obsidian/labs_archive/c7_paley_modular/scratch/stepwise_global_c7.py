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

pool = {}

# 1. Polynomials (25 terms)
for a in range(5):
    for b in range(5):
        pool[f"poly_p{a}u{b}"] = (ps**a) * (us**b)

# 2. c5 terms (9 terms)
for a in range(3):
    for b in range(3):
        pool[f"c5_p{a}u{b}"] = c5s * (ps**a) * (us**b)

# 3. invA/B/C terms (12 terms)
for name, val in [("invA", invAs), ("invB", invBs), ("invC", invCs)]:
    for a in range(2):
        for b in range(2):
            pool[f"{name}_p{a}u{b}"] = val * (ps**a) * (us**b)

# 4. P1_sq terms (4 terms)
for a in range(2):
    for b in range(2):
        pool[f"P1sq_p{a}u{b}"] = P1_sqs * (ps**a) * (us**b)

# 5. invH terms (4 terms)
for a in range(2):
    for b in range(2):
        pool[f"invH_p{a}u{b}"] = invHs * (ps**a) * (us**b)

# 6. Tq2 terms (4 terms)
for a in range(2):
    for b in range(2):
        pool[f"Tq2_p{a}u{b}"] = Tq2s * (ps**a) * (us**b)

print(f"Total candidate pool size: {len(pool)}")

selected = []
remaining = list(pool.keys())

print("\nRunning stepwise selection for 34 terms...")
for step in range(34):
    best_name = None
    best_max = float('inf')
    for name in remaining:
        trial = selected + [name]
        X = np.column_stack([pool[f] for f in trial])
        c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
        res = c7s - X @ c
        m = np.max(np.abs(res))
        if m < best_max:
            best_max = m
            best_name = name
    selected.append(best_name)
    remaining.remove(best_name)
    
    # Calculate growth of current model
    X_curr = np.column_stack([pool[f] for f in selected])
    c_c, _, _, _ = np.linalg.lstsq(X_curr, c7s, rcond=None)
    res_c = c7s - X_curr @ c_c
    log_p = np.log(ps)
    log_r = np.log(np.maximum(1.0, np.abs(res_c)))
    slope, _ = np.polyfit(log_p, log_r, 1)
    
    print(f"Step {step+1:2d}: Added {best_name:<20} | Max Resid: {best_max:12.2f} | Growth: p^{slope:.2f}")

print("\nBest 34 terms selected:")
print(selected)
