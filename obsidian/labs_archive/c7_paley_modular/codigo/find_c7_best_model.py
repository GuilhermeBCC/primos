#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
find_c7_best_model.py — Grid search for the exact 34-term model in LOG.md
"""
import os
import json
import numpy as np
from itertools import combinations

BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def load_data():
    with open(C7_DATA_PATH, 'r') as f:
        return json.load(f)

def main():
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
    
    # Generate all candidate polynomial terms p^a * u^b where a+b <= 4, or a <= 4, b <= 3
    poly_candidates = {}
    for a in range(6):
        for b in range(4):
            name = f"p^{a}*u^{b}"
            poly_candidates[name] = (ps**a) * (us**b)
            
    # We want to select 16 polynomial terms
    # Let's start with a standard set and optimize it using stepwise selection
    print(f"Total polynomial candidate features: {len(poly_candidates)}")
    
    # Standard modular terms (18 terms)
    modular_terms = {
        'c5': c5s, 'c5*p': c5s*ps, 'c5*p^2': c5s*ps**2, 'c5*u': c5s*us, 'c5*u^2': c5s*us**2,
        'invA': invAs, 'invB': invBs, 'invC': invCs,
        'invA*p': invAs*ps, 'invB*p': invBs*ps, 'invC*p': invCs*ps,
        'invA*u': invAs*us, 'invB*u': invBs*us, 'invC*u': invCs*us,
        'P1_sq*u': P1_sqs*us,
        'Tq2': Tq2s, 'Tq2*p': Tq2s*ps,
        'invH*u': invHs*us
    }
    
    # We will run stepwise selection for the polynomial part
    # to select 16 polynomial terms that minimize the max residual of the combined 34-term model
    selected_poly = []
    remaining_poly = list(poly_candidates.keys())
    
    # Target is c7s - X_mod @ c_mod (roughly)
    # Let's do a joint stepwise selection
    print("Running stepwise selection to find the optimal 16 polynomial terms...")
    for step in range(16):
        best_name = None
        best_max_resid = float('inf')
        
        for name in remaining_poly:
            trial_poly = selected_poly + [name]
            X = np.column_stack(
                [poly_candidates[p] for p in trial_poly] + 
                list(modular_terms.values())
            )
            
            c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
            resid = c7s - X @ c
            max_resid = np.max(np.abs(resid))
            
            if max_resid < best_max_resid:
                best_max_resid = max_resid
                best_name = name
                
        selected_poly.append(best_name)
        remaining_poly.remove(best_name)
        
        # Calculate growth rate
        X_curr = np.column_stack(
            [poly_candidates[p] for p in selected_poly] + 
            list(modular_terms.values())
        )
        c, _, _, _ = np.linalg.lstsq(X_curr, c7s, rcond=None)
        resid = c7s - X_curr @ c
        max_resid = np.max(np.abs(resid))
        log_p = np.log(ps)
        log_r = np.log(np.maximum(1.0, np.abs(resid)))
        growth, _ = np.polyfit(log_p, log_r, 1)
        
        print(f"Step {step+1:2d}: Added {best_name:<12} | Max Resid: {max_resid:12.2f} | Growth: p^{growth:.2f}")

    print("\nOptimal 16 polynomial terms found:")
    print(selected_poly)

if __name__ == "__main__":
    main()
