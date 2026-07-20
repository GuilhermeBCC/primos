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
        poly_pool[f"p^{a}*u^{b}"] = (ps**a) * (us**b)

# Run stepwise selection to MINIMIZE GROWTH EXPONENT rather than max residual!
# We keep 18 modular terms.
selected_poly = []
remaining_poly = list(poly_pool.keys())

# We start with p^5*u^0 because we need it to represent the dominant p^5 scale
selected_poly.append("p^5*u^0")
remaining_poly.remove("p^5*u^0")

print("Stepwise selection to minimize growth exponent (keeping max_resid < 300,000):")
for step in range(15):
    best_name = None
    best_slope = float('inf')
    best_max = float('inf')
    
    for name in remaining_poly:
        trial = selected_poly + [name]
        X = np.column_stack([poly_pool[p] for p in trial] + modular_terms)
        c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
        res = c7s - X @ c
        m = np.max(np.abs(res))
        
        # Calculate slope
        log_p = np.log(ps)
        log_r = np.log(np.maximum(1.0, np.abs(res)))
        slope, _ = np.polyfit(log_p, log_r, 1)
        
        if m < 300000.0: # Keep residual within reasonable bounds
            if slope < best_slope:
                best_slope = slope
                best_name = name
                best_max = m
                
    if best_name is None:
        print("No term keeps max residual < 300,000")
        break
        
    selected_poly.append(best_name)
    remaining_poly.remove(best_name)
    print(f"Step {step+2:2d}: Added {best_name:<12} | Max Resid: {best_max:12.2f} | Growth: p^{best_slope:.4f}")

print("\nBest 16 Polynomial terms for growth minimization:")
print(selected_poly)
