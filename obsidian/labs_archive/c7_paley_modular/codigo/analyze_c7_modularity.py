#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
analyze_c7_modularity.py — Regression analysis and residual growth for c7(P_p)
=============================================================================
Loads the 134-prime dataset from the modular lab, runs the hierarchical
regression models, and reports the residual growth exponents.
"""
import os
import json
import numpy as np

# Absolute paths to data
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def load_data():
    if not os.path.exists(C7_DATA_PATH):
        raise FileNotFoundError(f"Source file not found at: {C7_DATA_PATH}")
    with open(C7_DATA_PATH, 'r') as f:
        data = json.load(f)
    return data

def fit_regression(y, X):
    # Solve linear least squares
    c, _, _, _ = np.linalg.lstsq(X, y, rcond=None)
    pred = X @ c
    resid = y - pred
    max_resid = np.max(np.abs(resid))
    return c, resid, max_resid

def compute_growth_exponent(ps, resid):
    # Fit log|resid| = alpha * log(p) + beta
    # Avoid log(0) by using max(1, |resid|)
    log_p = np.log(ps)
    log_r = np.log(np.maximum(1.0, np.abs(resid)))
    
    # Simple linear fit
    slope, _ = np.polyfit(log_p, log_r, 1)
    return slope

def main():
    print("Loading c7 modular dataset...")
    data = load_data()
    n = len(data)
    print(f"Loaded {n} primes in range p = {data[0]['p']} .. {data[-1]['p']}\n")
    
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
    
    # 1. Base polynomial pool (16 terms in p, u, u^2, u^3, p^5)
    poly_terms = {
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
        'p^4*u^2': (ps**4)*(us**2)
    }
    
    # 2. Elliptic curves moment pool (5 terms: c5 * poly)
    c5_terms = {
        'c5': c5s, 'c5*p': c5s*ps, 'c5*p^2': c5s*ps**2,
        'c5*u': c5s*us, 'c5*u^2': c5s*us**2
    }
    
    # 3. Symmetric Square / Rankin-Selberg products (9 terms: invA/B/C + invA/B/C*p + invA/B/C*u)
    abc_terms = {
        'invA': invAs, 'invB': invBs, 'invC': invCs,
        'invA*p': invAs*ps, 'invB*p': invBs*ps, 'invC*p': invCs*ps,
        'invA*u': invAs*us, 'invB*u': invBs*us, 'invC*u': invCs*us
    }
    
    # 4. Vertical twisted moments (4 terms: P1_sq*u, Tq2, Tq2*p, invH*u)
    vertical_terms = {
        'P1_sq*u': P1_sqs*us,
        'Tq2': Tq2s, 'Tq2*p': Tq2s*ps,
        'invH*u': invHs*us
    }
    
    # Set up hierarchical models
    models = []
    
    # Layer 0: Polynomial only (16 terms)
    X_poly = np.column_stack(list(poly_terms.values()))
    models.append(('Model 0: Polynomial base', X_poly))
    
    # Layer 1: + c5 moments (16 + 5 = 21 terms)
    X_c5 = np.column_stack(list(poly_terms.values()) + list(c5_terms.values()))
    models.append(('Model 1: + c5 moments', X_c5))
    
    # Layer 2: + Sym^2 / Rankin-Selberg products (21 + 9 = 30 terms)
    X_abc = np.column_stack(list(poly_terms.values()) + list(c5_terms.values()) + list(abc_terms.values()))
    models.append(('Model 2: + Sym^2/Rankin-Selberg', X_abc))
    
    # Layer 3: + Vertical moments (30 + 4 = 34 terms)
    X_vert = np.column_stack(
        list(poly_terms.values()) + 
        list(c5_terms.values()) + 
        list(abc_terms.values()) + 
        list(vertical_terms.values())
    )
    models.append(('Model 3: + Vertical moments (Tq2)', X_vert))
    
    # Run regressions and print results
    print("=" * 80)
    print(f"{'Hierarchical Model':<35} | {'Terms':<5} | {'Max Residual':<15} | {'Growth Rate':<10}")
    print("-" * 80)
    
    for name, X in models:
        _, resid, max_resid = fit_regression(c7s, X)
        growth = compute_growth_exponent(ps, resid)
        print(f"{name:<35} | {X.shape[1]:<5d} | {max_resid:<15.2f} | p^{growth:.2f}")
        
    print("=" * 80)
    
    # Print the coefficients of the final model to inspect stability
    c_final, resid_final, max_final = fit_regression(c7s, X_vert)
    all_names = (
        list(poly_terms.keys()) + 
        list(c5_terms.keys()) + 
        list(abc_terms.keys()) + 
        list(vertical_terms.keys())
    )
    
    print("\nFinal Model Coefficients (34 terms):")
    for nm, coef in zip(all_names, c_final):
        print(f"  {nm:<15} : {coef:15.6f}")
        
    print(f"\nFinal Model Max Residual: {max_final:.2f}")
    print(f"Final Model Residual Growth Rate: p^{compute_growth_exponent(ps, resid_final):.2f}")

if __name__ == "__main__":
    main()
