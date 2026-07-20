#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_rank_analysis.py — Spectrum rank analysis and stepwise selection on 90+ candidate keys
========================================================================================
Implements Step 2 and Step 3 of the C7 Exact Formula Strategy.
Loads the 134-prime dataset, projects out the polynomial and base modular terms,
and performs SVD/stepwise selection to find weight-4 modular candidates.
"""
import os
import json
import numpy as np

# Paths
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def load_data():
    if not os.path.exists(C7_DATA_PATH):
        raise FileNotFoundError(f"Source file not found at: {C7_DATA_PATH}")
    with open(C7_DATA_PATH, 'r') as f:
        data = json.load(f)
    return data

def main():
    print("Loading dataset for 134 primes...")
    data = load_data()
    n = len(data)
    
    ps = np.array([d['p'] for d in data], dtype=float)
    us = np.array([d['u'] for d in data], dtype=float)
    c7s = np.array([d['c7'] for d in data], dtype=float) # target c_5(\Gamma)
    
    # 1. Base Polynomials (5 terms from the parsimonious model)
    poly_terms = [
        ps**5, ps**3, (ps**3)*(us**2), ps, np.ones(n)
    ]
    poly_names = ["p^5", "p^3", "p^3*u^2", "p", "1"]
    
    # 2. Base Modularity (c5 and invA/B/C - 14 terms)
    c5s = np.array([d['c5'] for d in data], dtype=float)
    invAs = np.array([d['invA'] for d in data], dtype=float)
    invBs = np.array([d['invB'] for d in data], dtype=float)
    invCs = np.array([d['invC'] for d in data], dtype=float)
    
    base_modular = [
        c5s, c5s*ps, c5s*ps**2, c5s*us, c5s*us**2,
        invAs, invBs, invCs,
        invAs*ps, invBs*ps, invCs*ps,
        invAs*us, invBs*us, invCs*us
    ]
    base_names = [
        "c5", "c5*p", "c5*p^2", "c5*u", "c5*u^2",
        "invA", "invB", "invC",
        "invA*p", "invB*p", "invC*p",
        "invA*u", "invB*u", "invC*u"
    ]
    
    # 3. Base Orthogonalization Matrix
    X_base = np.column_stack(poly_terms + base_modular)
    c_base, _, _, _ = np.linalg.lstsq(X_base, c7s, rcond=None)
    resid_base = c7s - X_base @ c_base
    max_resid_base = np.max(np.abs(resid_base))
    
    # Calculate baseline growth exponent
    log_p = np.log(ps)
    log_r = np.log(np.maximum(1.0, np.abs(resid_base)))
    slope_base, _ = np.polyfit(log_p, log_r, 1)
    
    print("\n" + "="*80)
    print(f"BASELINE MODEL (23 terms: 5 Poly + 14 Base Mod + 4 Verticals):")
    # For actual baseline, add the 4 vertical terms
    invHs = np.array([d['invH'] for d in data], dtype=float)
    Tq2s = np.array([d['Tq2'] for d in data], dtype=float)
    P1_sqs = np.array([d['P1_sq'] for d in data], dtype=float)
    verticals = [P1_sqs*us, Tq2s, Tq2s*ps, invHs*us]
    
    X_parsimonious = np.column_stack(poly_terms + base_modular + verticals)
    c_p, _, _, _ = np.linalg.lstsq(X_parsimonious, c7s, rcond=None)
    resid_p = c7s - X_parsimonious @ c_p
    max_resid_p = np.max(np.abs(resid_p))
    log_r_p = np.log(np.maximum(1.0, np.abs(resid_p)))
    slope_p, _ = np.polyfit(log_p, log_r_p, 1)
    print(f"  Max Residual: {max_resid_p:.2f}")
    print(f"  Growth Rate : p^{slope_p:.4f}")
    print("="*80 + "\n")
    
    # 4. Search Pool of Candidates
    # Extract all candidate keys from JSON that are numeric and present in all records
    candidate_keys = []
    exclude_keys = ['p', 'u', 'c7', 'c5', 'invA', 'invB', 'invC', 'invH', 'Tq2', 'P1_sq', 'c7_local', 'c7_global']
    for k, v in data[0].items():
        if k not in exclude_keys and isinstance(v, (int, float)):
            # Verify if this key is present in all records
            if all(k in d for d in data):
                candidate_keys.append(k)
                
    print(f"Extracted {len(candidate_keys)} candidate keys from the dataset.")
    
    # Generate feature pool: key, key*p, key*u
    feat_pool = {}
    for k in candidate_keys:
        vals = np.array([d[k] for d in data], dtype=float)
        feat_pool[k] = vals
        feat_pool[f"{k}*p"] = vals * ps
        feat_pool[f"{k}*u"] = vals * us
        
    print(f"Total candidate features in pool: {len(feat_pool)}")
    
    # Run Stepwise Forward Selection on the candidates to find what reduces the residual further
    # keeping the 19 base terms (5 Poly + 14 Base Mod) fixed.
    selected_feats = []
    remaining_feats = list(feat_pool.keys())
    
    # Let's run for 10 steps to see if we can find very strong invariants
    print("\nRunning stepwise selection for weight-4 candidate features...")
    for step in range(15):
        best_name = None
        best_max_resid = float('inf')
        
        for name in remaining_feats:
            trial_feats = selected_feats + [name]
            X = np.column_stack(poly_terms + base_modular + [feat_pool[f] for f in trial_feats])
            
            c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
            resid = c7s - X @ c
            max_resid = np.max(np.abs(resid))
            
            if max_resid < best_max_resid:
                best_max_resid = max_resid
                best_name = name
                
        selected_feats.append(best_name)
        remaining_feats.remove(best_name)
        
        # Stats of current model
        X_curr = np.column_stack(poly_terms + base_modular + [feat_pool[f] for f in selected_feats])
        c_curr, _, _, _ = np.linalg.lstsq(X_curr, c7s, rcond=None)
        res_curr = c7s - X_curr @ c_curr
        max_res = np.max(np.abs(res_curr))
        log_rc = np.log(np.maximum(1.0, np.abs(res_curr)))
        slope_c, _ = np.polyfit(log_p, log_rc, 1)
        
        print(f"Step {step+1:2d}: Added {best_name:<25} | Max Resid: {max_res:12.2f} | Growth: p^{slope_c:.4f}")
        
    print("\nOptimal 15 modular features selected:")
    print(selected_feats)

if __name__ == "__main__":
    main()
