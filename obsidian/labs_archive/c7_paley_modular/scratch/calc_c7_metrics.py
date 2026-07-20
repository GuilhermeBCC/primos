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

poly_terms = [
    np.ones(len(data)), ps, ps**2, ps**3, ps**4,
    us, us**2, us**3,
    us*ps, us*ps**2, us*ps**3,
    us**2*ps, us**2*ps**2, us**2*ps**3,
    us**3*ps, us**3*ps**2
]

c5_terms = [c5s, c5s*ps, c5s*ps**2, c5s*us, c5s*us**2]

abc_terms = [
    invAs, invBs, invCs,
    invAs*ps, invBs*ps, invCs*ps,
    invAs*us, invBs*us, invCs*us
]

vertical_terms = [P1_sqs*us, Tq2s, Tq2s*ps, invHs*us]

X = np.column_stack(poly_terms + c5_terms + abc_terms + vertical_terms)
c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
resid = c7s - X @ c

max_resid = np.max(np.abs(resid))
rms_resid = np.sqrt(np.mean(resid**2))
std_resid = np.std(resid)

print("Final Model (34 terms):")
print("  Max Residual:", max_resid)
print("  RMS Residual:", rms_resid)
print("  STD Residual:", std_resid)
