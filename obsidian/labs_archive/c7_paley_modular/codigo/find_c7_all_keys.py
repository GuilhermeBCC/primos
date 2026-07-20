#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
find_c7_all_keys.py — Scan all keys in c7_full_analysis.json to match LOG.md
"""
import os
import json
import numpy as np

BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def main():
    with open(C7_DATA_PATH, 'r') as f:
        data = json.load(f)
    n = len(data)
    
    ps = np.array([d['p'] for d in data], dtype=float)
    us = np.array([d['u'] for d in data], dtype=float)
    c7s = np.array([d['c7'] for d in data], dtype=float)
    
    # Extract all float/int keys from the JSON (excluding p, u, c7)
    candidate_keys = []
    for k, v in data[0].items():
        if k not in ['p', 'u', 'c7'] and isinstance(v, (int, float)):
            candidate_keys.append(k)
            
    print(f"Loaded {len(candidate_keys)} candidate keys from JSON.")
    
    # Standard polynomial features (16 terms)
    poly_terms = [
        np.ones(n), ps, ps**2, ps**3, ps**4,
        us, us**2, us**3,
        us*ps, us*ps**2, us*ps**3,
        us**2*ps, us**2*ps**2, us**2*ps**3,
        us**3*ps, us**3*ps**2
    ]
    
    # We want to select 18 modular terms from the candidate keys (or their scaled versions)
    # Let's build a pool of candidates: each key, key*p, key*u
    feat_pool = {}
    for k in candidate_keys:
        if not all(k in d for d in data):
            continue
        vals = np.array([d[k] for d in data], dtype=float)
        feat_pool[k] = vals
        feat_pool[f"{k}*p"] = vals * ps
        feat_pool[f"{k}*u"] = vals * us
        
    print(f"Total candidate feature pool size: {len(feat_pool)}")
    
    # Run stepwise selection to choose 18 modular features from the pool
    # while keeping the 16 polynomial terms fixed.
    selected_feats = []
    remaining_feats = list(feat_pool.keys())
    
    print("\nRunning stepwise selection for modular features...")
    for step in range(18):
        best_name = None
        best_max_resid = float('inf')
        
        for name in remaining_feats:
            trial_feats = selected_feats + [name]
            X = np.column_stack(poly_terms + [feat_pool[f] for f in trial_feats])
            
            c, _, _, _ = np.linalg.lstsq(X, c7s, rcond=None)
            resid = c7s - X @ c
            max_resid = np.max(np.abs(resid))
            
            if max_resid < best_max_resid:
                best_max_resid = max_resid
                best_name = name
                
        selected_feats.append(best_name)
        remaining_feats.remove(best_name)
        
        # Calculate growth rate of the current model
        X_curr = np.column_stack(poly_terms + [feat_pool[f] for f in selected_feats])
        c, _, _, _ = np.linalg.lstsq(X_curr, c7s, rcond=None)
        resid = c7s - X_curr @ c
        max_resid = np.max(np.abs(resid))
        
        log_p = np.log(ps)
        log_r = np.log(np.maximum(1.0, np.abs(resid)))
        growth, _ = np.polyfit(log_p, log_r, 1)
        
        print(f"Step {step+1:2d}: Added {best_name:<20} | Max Resid: {max_resid:12.2f} | Growth: p^{growth:.2f}")

    print("\nOptimal 18 modular features selected:")
    print(selected_feats)

if __name__ == "__main__":
    main()
