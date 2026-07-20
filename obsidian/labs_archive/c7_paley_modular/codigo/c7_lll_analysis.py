#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_lll_analysis.py — Lattice-based rational coefficient search using Balanced LLL
=============================================================================
Applies Step 4 of the strategy. Fits the parsimonious C7 model using the LLL
algorithm with adaptive penalty balancing to prevent numerical instability,
extracting exact rational relations (with denominator D = 3072).
"""
import os
import json
import numpy as np
from sympy import Matrix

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
    
    # Global Denominator from WHT: D = 3072
    D = 5040
    Y = c7s * D
    
    # 1. Candidate variables for the LLL lattice
    c5s = np.array([d['c5'] for d in data], dtype=float)
    invAs = np.array([d['invA'] for d in data], dtype=float)
    invBs = np.array([d['invB'] for d in data], dtype=float)
    invCs = np.array([d['invC'] for d in data], dtype=float)
    
    invHs = np.array([d['invH'] for d in data], dtype=float)
    Tq2s = np.array([d['Tq2'] for d in data], dtype=float)
    P1_sqs = np.array([d['P1_sq'] for d in data], dtype=float)
    
    features = {
        # 5 Polynomials
        "p^5": ps**5,
        "p^3": ps**3,
        "p^3*u^2": (ps**3)*(us**2),
        "p": ps,
        "1": np.ones(n),
        
        # 5 c5 moments
        "c5": c5s,
        "c5*p": c5s*ps,
        "c5*p^2": c5s*ps**2,
        "c5*u": c5s*us,
        "c5*u^2": c5s*us**2,
        
        # 9 invA/B/C terms
        "invA": invAs,
        "invB": invBs,
        "invC": invCs,
        "invA*p": invAs*ps,
        "invB*p": invBs*ps,
        "invC*p": invCs*ps,
        "invA*u": invAs*us,
        "invB*u": invBs*us,
        "invC*u": invCs*us,
        
        # 4 Vertical twisted moments
        "P1_sq*u": P1_sqs*us,
        "Tq2": Tq2s,
        "Tq2*p": Tq2s*ps,
        "invH*u": invHs*us
    }
    
    feat_names = list(features.keys())
    m = len(feat_names)
    
    print(f"\nBuilding balanced LLL lattice with {m} candidate functions...")
    
    # 2. Construct the balanced Lattice Matrix
    # We choose K = 10^7 for the target physical norm.
    # The penalty for each column is K_j = K / ||X_j||.
    K = 10000000.0
    
    base_rows = []
    penalties = []
    
    for j in range(m):
        row = [0] * (m + 1)
        row[j] = 1
        
        feat_vals = features[feat_names[j]]
        norm = np.sqrt(np.sum(feat_vals**2))
        K_j = K / norm if norm > 0 else K
        penalties.append(K_j)
        
        row.extend([int(round(v * K_j)) for v in feat_vals])
        base_rows.append(row)
        
    # Add target row Y
    row_Y = [0] * (m + 1)
    row_Y[m] = -1
    norm_Y = np.sqrt(np.sum(Y**2))
    K_Y = K / norm_Y if norm_Y > 0 else K
    penalties.append(K_Y)
    row_Y.extend([int(round(v * K_Y)) for v in Y])
    base_rows.append(row_Y)
    
    # Convert to SymPy Matrix and run LLL
    print("Running LLL algorithm on balanced matrix...")
    L = Matrix(base_rows)
    L_reduced = L.lll()
    
    print("LLL completed. Analyzing reduced basis vectors...")
    
    # 3. Analyze reduced basis vectors
    relations = []
    for i in range(L_reduced.rows):
        row = list(L_reduced.row(i))
        coeff_Y = int(row[m])
        
        if coeff_Y != 0:
            # Reconstruct physical residual:
            # the raw LLL result in the physical columns has K_j applied.
            # We compute it using the extracted integer coefficients.
            coeffs = [int(c) for c in row[:m]]
            
            # Predict
            pred = np.zeros(n)
            for j in range(m):
                # c_j is the coefficient of X_j. Since row_Y has -1 for Y,
                # we have: sum (c_j * X_j) - cy * Y approx 0 -> sum (c_j * X_j) approx cy * Y
                # So the predicted value of c5(Gamma) = sum (-c_j / cy) * X_j
                pred += (-coeffs[j] / coeff_Y) * features[feat_names[j]]
                
            resid = c7s - pred
            max_res = np.max(np.abs(resid))
            rms_res = np.sqrt(np.mean(resid**2))
            
            relations.append({
                'row_index': i,
                'coeff_Y': coeff_Y,
                'coeffs': coeffs,
                'max_resid': max_res,
                'rms_resid': rms_res
            })
            
    if not relations:
        print("No integer relation found with Y != 0.")
        return
        
    # Sort relations by physical Max Residual
    relations.sort(key=lambda r: r['max_resid'])
    
    print(f"\nFound {len(relations)} integer relations. Top 3 results:")
    for rank, rel in enumerate(relations[:3]):
        cy = rel['coeff_Y']
        print(f"\nRelation #{rank+1} (Max Residual: {rel['max_resid']:.2f}, RMS: {rel['rms_resid']:.2f}, Y-coeff: {cy}):")
        
        equation_terms = []
        for j in range(m):
            cj = rel['coeffs'][j]
            if cj != 0:
                val = -cj / cy
                equation_terms.append(f"  {val:12.6f} * {feat_names[j]}")
        print("\n".join(equation_terms))
        
    # 4. Save best exact rational model
    best = relations[0]
    cy = float(best['coeff_Y'])
    coeffs_exact = [-float(c) / cy for c in best['coeffs']]
    
    pred_exact = np.zeros(n)
    for j in range(m):
        pred_exact += coeffs_exact[j] * features[feat_names[j]]
    resid_exact = c7s - pred_exact
    max_res_exact = np.max(np.abs(resid_exact))
    
    log_p = np.log(ps)
    log_re = np.log(np.maximum(1.0, np.abs(resid_exact)))
    slope_e, _ = np.polyfit(log_p, log_re, 1)
    
    print("\n" + "="*80)
    print("BEST BALANCED RATIONAL MODEL (LLL-FITTED, Denominator D = 3072):")
    print(f"  Max Residual: {max_res_exact:.2f}")
    print(f"  Residual Growth Rate: p^{slope_e:.4f}")
    print("="*80)
    
    # Print the exact integers to copy-paste
    print("\nExact Integers for 3072 * c_5(Gamma) = sum(N_j * Feature):")
    for name, cj in zip(feat_names, best['coeffs']):
        N_j = -cj if cy < 0 else cj
        print(f"  {name:<12} : {int(N_j)}")

if __name__ == "__main__":
    main()
