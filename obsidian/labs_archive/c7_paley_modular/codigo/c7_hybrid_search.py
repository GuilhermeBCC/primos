#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_hybrid_search.py — Hybrid grid search + LS to find exact rational relations for c_7
"""
import os
import json
import numpy as np

# Paths
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def load_data():
    with open(C7_DATA_PATH, 'r') as f:
        return json.load(f)

def main():
    print("Loading dataset...")
    data = load_data()
    n = len(data)
    
    ps = np.array([d['p'] for d in data], dtype=float)
    us = np.array([d['u'] for d in data], dtype=float)
    c7s = np.array([d['c7'] for d in data], dtype=float)
    
    D = 5040
    Y = c7s * D
    
    c5s = np.array([d['c5'] for d in data], dtype=float)
    invAs = np.array([d['invA'] for d in data], dtype=float)
    invBs = np.array([d['invB'] for d in data], dtype=float)
    invCs = np.array([d['invC'] for d in data], dtype=float)
    invHs = np.array([d['invH'] for d in data], dtype=float)
    Tq2s = np.array([d['Tq2'] for d in data], dtype=float)
    P1_sqs = np.array([d['P1_sq'] for d in data], dtype=float)
    
    # All 34 features
    features = {
        'p^5': ps**5,
        'p^2*u': (ps**2)*us,
        'p*u': ps*us,
        'p^4': ps**4,
        '1': np.ones(n),
        'u': us,
        'p': ps,
        'p^4*u': (ps**4)*us,
        'u^2': us**2,
        'p^2': ps**2,
        'p^3': ps**3,
        'p*u^2': ps*(us**2),
        'p^5*u': (ps**5)*us,
        'p^3*u': (ps**3)*us,
        'p^2*u^2': (ps**2)*(us**2),
        'p^4*u^2': (ps**4)*(us**2),
        
        'c5': c5s,
        'c5*p': c5s*ps,
        'c5*p^2': c5s*ps**2,
        'c5*u': c5s*us,
        'c5*u^2': c5s*us**2,
        
        'invA': invAs,
        'invB': invBs,
        'invC': invCs,
        'invA*p': invAs*ps,
        'invB*p': invBs*ps,
        'invC*p': invCs*ps,
        'invA*u': invAs*us,
        'invB*u': invBs*us,
        'invC*u': invCs*us,
        
        'P1_sq*u': P1_sqs*us,
        'Tq2': Tq2s,
        'Tq2*p': Tq2s*ps,
        'invH*u': invHs*us
    }
    
    # We choose 5 major high-scale features to fix
    high_scale_feats = ['c5*p^2', 'p^2*u', 'p^3', 'p*u^2', 'c5*p']
    
    # Remaining 29 features to fit
    low_scale_feats = [name for name in features.keys() if name not in high_scale_feats]
    
    X_low = np.column_stack([features[name] for name in low_scale_feats])
    
    # Grid search candidate ranges for the 5 high scale coefficients (as integers N_j)
    # The LS coefficients * 5040 were:
    # c5*p^2: ~3.16 -> try [3]
    # p^2*u: ~0.68 -> try [0, 1]
    # p^3: ~-0.44 -> try [0, -1]
    # p*u^2: ~-0.92 -> try [-1, 0]
    # c5*p: ~0.03 -> try [0]
    
    print("\nStarting hybrid search over high-scale integer coefficients...")
    
    best_score = float('inf')
    best_high_coeffs = None
    best_low_coeffs = None
    best_max_resid = float('inf')
    
    # Grid loop
    for n1 in [3]: # c5*p^2
        for n2 in [0, 1]: # p^2*u
            for n3 in [0, -1, -2]: # p^3
                for n4 in [-1, 0, -2]: # p*u^2
                    for n5 in [0]: # c5*p
                        
                        # Subtract high scale part from Y
                        Y_resid = Y - (
                            n1 * features['c5*p^2'] +
                            n2 * features['p^2*u'] +
                            n3 * features['p^3'] +
                            n4 * features['p*u^2'] +
                            n5 * features['c5*p']
                        )
                        
                        # Fit remaining 29 features
                        c, _, _, _ = np.linalg.lstsq(X_low, Y_resid, rcond=None)
                        
                        # Calculate distance to integers for the low scale coefficients
                        # We want c to be as close to integers as possible (since we are scaling by D = 5040, c is already in the D scale)
                        # We compute the sum of squared differences to nearest integers
                        diffs = c - np.round(c)
                        score = np.sum(diffs**2)
                        
                        # Calculate physical max residual on c7 if we round the coefficients
                        c_rounded = np.round(c)
                        pred_Y = (
                            n1 * features['c5*p^2'] +
                            n2 * features['p^2*u'] +
                            n3 * features['p^3'] +
                            n4 * features['p*u^2'] +
                            n5 * features['c5*p'] +
                            X_low @ c_rounded
                        )
                        max_res = np.max(np.abs(c7s - pred_Y / D))
                        
                        if score < best_score:
                            best_score = score
                            best_high_coeffs = (n1, n2, n3, n4, n5)
                            best_low_coeffs = c_rounded
                            best_max_resid = max_res
                            print(f"New best integers: {best_high_coeffs} | Int-dist score: {score:.4f} | Max Resid on c7: {max_res:.2f}")

    print("\n" + "="*80)
    print("BEST HYBRID RELATION FOUND:")
    print("="*80)
    n1, n2, n3, n4, n5 = best_high_coeffs
    print(f"Fixed High Scale Integers:")
    print(f"  c5*p^2       : {n1:+d}")
    print(f"  p^2*u        : {n2:+d}")
    print(f"  p^3          : {n3:+d}")
    print(f"  p*u^2        : {n4:+d}")
    print(f"  c5*p         : {n5:+d}")
    
    print(f"\nFitted Low Scale Integers:")
    pred_Y = (
        n1 * features['c5*p^2'] +
        n2 * features['p^2*u'] +
        n3 * features['p^3'] +
        n4 * features['p*u^2'] +
        n5 * features['c5*p']
    )
    for name, cj in zip(low_scale_feats, best_low_coeffs):
        val = int(round(cj))
        pred_Y += val * features[name]
        if val != 0:
            print(f"  {name:<12} : {val:+d}")
            
    # Calculate final physical residual
    resid_c7 = c7s - (pred_Y / D)
    max_res = np.max(np.abs(resid_c7))
    rms_res = np.sqrt(np.mean(resid_c7**2))
    
    log_p = np.log(ps)
    log_re = np.log(np.maximum(1.0, np.abs(resid_c7)))
    slope, _ = np.polyfit(log_p, log_re, 1)
    
    print("-" * 80)
    print(f"Max Residual on c7: {max_res:.4f}")
    print(f"RMS Residual on c7: {rms_res:.4f}")
    print(f"Growth Exponent alpha: {slope:.4f}")
    print("=" * 80)

if __name__ == "__main__":
    main()
