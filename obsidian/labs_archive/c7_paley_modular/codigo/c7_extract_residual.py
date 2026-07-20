#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_extract_residual.py — Extract the pure weight-4 Hecke residual W_5(p) from c_7(P_p)
"""
import os
import json
import numpy as np

# Paths
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")
OUTPUT_PATH = os.path.join(r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular", "c7_w5_residual.json")

def load_data():
    with open(C7_DATA_PATH, 'r') as f:
        return json.load(f)

def main():
    print("Loading 134-prime dataset...")
    data = load_data()
    n = len(data)
    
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
    
    # 23-term parsimonious model features
    features_23 = {
        "p^5": ps**5,
        "p^3": ps**3,
        "p^3*u^2": (ps**3)*(us**2),
        "p": ps,
        "1": np.ones(n),
        
        "c5": c5s,
        "c5*p": c5s*ps,
        "c5*p^2": c5s*ps**2,
        "c5*u": c5s*us,
        "c5*u^2": c5s*us**2,
        
        "invA": invAs,
        "invB": invBs,
        "invC": invCs,
        "invA*p": invAs*ps,
        "invB*p": invBs*ps,
        "invC*p": invCs*ps,
        "invA*u": invAs*us,
        "invB*u": invBs*us,
        "invC*u": invCs*us,
        
        "P1_sq*u": P1_sqs*us,
        "Tq2": Tq2s,
        "Tq2*p": Tq2s*ps,
        "invH*u": invHs*us
    }
    
    feat_names = list(features_23.keys())
    X_23 = np.column_stack([features_23[name] for name in feat_names])
    
    # Run regression for 23-term parsimonious model
    c_23, _, _, _ = np.linalg.lstsq(X_23, c7s, rcond=None)
    pred_23 = X_23 @ c_23
    resid_23 = c7s - pred_23
    max_res_23 = np.max(np.abs(resid_23))
    
    log_p = np.log(ps)
    log_r_23 = np.log(np.maximum(1.0, np.abs(resid_23)))
    slope_23, _ = np.polyfit(log_p, log_r_23, 1)
    
    print("\n" + "="*80)
    print("EXTRACTING C7 PARSIMONIOUS RESIDUAL (23 terms):")
    print(f"  Max Residual on c7: {max_res_23:.4f}")
    print(f"  Residual Growth Rate: p^{slope_23:.4f}")
    print("="*80)
    
    # Save the residuals alongside p, u, c7, c5 to JSON
    output_data = []
    for i in range(n):
        output_data.append({
            'p': int(ps[i]),
            'u': int(us[i]),
            'c7': int(c7s[i]),
            'c5': int(c5s[i]),
            'w5_resid_23': float(resid_23[i])
        })
        
    with open(OUTPUT_PATH, 'w') as f:
        json.dump(output_data, f, indent=2)
        
    print(f"\nSuccessfully saved residual dataset for 134 primes to:\n  {OUTPUT_PATH}")

if __name__ == "__main__":
    main()
