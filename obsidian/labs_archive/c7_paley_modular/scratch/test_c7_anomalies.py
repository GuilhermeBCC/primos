import json
import os
import numpy as np

path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\c7_full_analysis.json"
with open(path, "r") as f:
    data = json.load(f)

# Primos com anomalias mod 7
anomalies = {701, 1093, 1289, 1373}
filtered_data = [d for d in data if d['p'] not in anomalies]

print(f"Total primes: {len(data)}, after filtering anomalies: {len(filtered_data)}")

def test_model(d_list):
    ps = np.array([d['p'] for d in d_list], dtype=float)
    us = np.array([d['u'] for d in d_list], dtype=float)
    c7s = np.array([d['c7'] for d in d_list], dtype=float)

    c5s = np.array([d['c5'] for d in d_list], dtype=float)
    invAs = np.array([d['invA'] for d in d_list], dtype=float)
    invBs = np.array([d['invB'] for d in d_list], dtype=float)
    invCs = np.array([d['invC'] for d in d_list], dtype=float)
    invHs = np.array([d['invH'] for d in d_list], dtype=float)
    Tq2s = np.array([d['Tq2'] for d in d_list], dtype=float)
    P1_sqs = np.array([d['P1_sq'] for d in d_list], dtype=float)

    poly_terms = [
        np.ones(len(d_list)), ps, ps**2, ps**3, ps**4,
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
    log_p = np.log(ps)
    log_r = np.log(np.maximum(1.0, np.abs(resid)))
    slope, _ = np.polyfit(log_p, log_r, 1)

    print("  Max Residual:", max_resid)
    print("  Growth Rate: p^", slope)

print("Without filtering:")
test_model(data)

print("With filtering anomalies:")
test_model(filtered_data)
