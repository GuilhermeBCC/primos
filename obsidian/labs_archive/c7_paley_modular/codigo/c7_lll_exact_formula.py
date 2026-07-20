#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_lll_exact_formula.py — LLL search on the 31 primes using SymPy Matrix (exact integer arithmetic).
Finds the exact integer relation between 3 * c5(Gamma) - 2 * O256 + 10 * O11 and the 19 baseline invariants.
"""
import os
import json
import numpy as np
from sympy import Matrix

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")

def get_chi(p):
    chi = [0] * p
    for x in range(1, p):
        val = pow(x, (p - 1) // 2, p)
        chi[x] = -1 if val == p - 1 else 1
    return chi

def compute_all_p_invariants(p):
    chi = get_chi(p)
    ap = [0] * p
    for x in range(p):
        s = 0
        for t in range(p):
            term = (t * (t - 1) * (t - x)) % p
            if term == 0:
                s += 0
            else:
                s += chi[term]
        ap[x] = -s

    # Baseline invariants
    invA = 0
    invB = 0
    invC = 0
    for x in range(2, p):
        cx = chi[x]
        cx1 = chi[x-1]
        if cx == 0 or cx1 == 0:
            continue
        for y in range(x+1, p):
            cy = chi[y]
            cy1 = chi[y-1]
            if cy == 0 or cy1 == 0:
                continue
            cxy = chi[(x - y + p) % p]
            if cxy == 0:
                continue
            prefix = cx * cx1 * cy * cy1 * cxy
            invA += prefix * ap[x] * ap[y]
            invB += prefix * (ap[x] + ap[y])
            invC += prefix * ap[x] * ap[y] * (ap[x] + ap[y])
            
    invH = 0
    for v in range(2, p):
        cv1 = chi[(v - 1 + p) % p]
        cvp1 = chi[(v + 1) % p]
        if cv1 != 0 and cvp1 != 0:
            invH += cv1 * cvp1 * ap[v]
            
    P1_sq = 0
    for v in range(2, p):
        cvp1 = chi[(v + 1) % p]
        if cvp1 != 0:
            P1_sq += cvp1 * ap[v] * ap[v]
            
    Tq2 = sum(chi[(x**2 - 1) % p] * (ap[x]**2) for x in range(2, p))
    
    Sdisc2 = 0
    for v in range(2, p):
        term = (v * (v - 1) * (v + 1)) % p
        if term != 0:
            Sdisc2 += chi[term] * (ap[v]**2)
            
    return invA, invB, invC, invH, P1_sq, Tq2, Sdisc2

def main():
    if not os.path.exists(W5_ORBITS_PATH):
        print(f"Error: {W5_ORBITS_PATH} not found.")
        return
        
    with open(W5_ORBITS_PATH, 'r') as f:
        data = json.load(f)
        
    primes = np.array(data['primes'], dtype=int)
    u_vals = np.array(data['uValues'], dtype=int)
    orbit_sums = data['orbitSums']
    num_p = len(primes)
    
    print(f"Loaded {num_p} primes: {list(primes)}")
    
    # Compute all invariants as integers
    invAs, invBs, invCs, invHs, P1_sqs, Tq2s, Sdisc2s = [], [], [], [], [], [], []
    for p in primes:
        a, b, c, h, p1, tq2, sd2 = compute_all_p_invariants(int(p))
        invAs.append(a)
        invBs.append(b)
        invCs.append(c)
        invHs.append(h)
        P1_sqs.append(p1)
        Tq2s.append(tq2)
        Sdisc2s.append(sd2)
        
    invAs = np.array(invAs, dtype=object)
    invBs = np.array(invBs, dtype=object)
    invCs = np.array(invCs, dtype=object)
    invHs = np.array(invHs, dtype=object)
    P1_sqs = np.array(P1_sqs, dtype=object)
    Tq2s = np.array(Tq2s, dtype=object)
    Sdisc2s = np.array(Sdisc2s, dtype=object)
    
    # Target c5s (orbit 0) and the two active orbits, rounded to nearest integer
    c5s = np.array([int(round(x)) for x in orbit_sums["0_rep0x0_sz1"]], dtype=object)
    o256 = np.array([int(round(x)) for x in orbit_sums["256_rep0xc00_sz30"]], dtype=object)
    o11 = np.array([int(round(x)) for x in orbit_sums["11_rep0x16_sz30"]], dtype=object)
    
    # Define features to use as integers
    features = {
        "p^5": primes**5,
        "p^3": primes**3,
        "p^3*u^2": (primes**3)*(u_vals**2),
        "p": primes,
        "1": np.ones(num_p, dtype=object),
        "invA": invAs,
        "invB": invBs,
        "invC": invCs,
        "invA*p": invAs*primes,
        "invB*p": invBs*primes,
        "invC*p": invCs*primes,
        "invA*u": invAs*u_vals,
        "invB*u": invBs*u_vals,
        "invC*u": invCs*u_vals,
        "P1_sq*u": P1_sqs*u_vals,
        "Tq2": Tq2s,
        "Tq2*p": Tq2s*primes,
        "invH*u": invHs*u_vals,
        "Sdisc2": Sdisc2s
    }
    
    feat_names = list(features.keys())
    m = len(feat_names)
    
    # Target with exact integer coefficients: 3 * c5s - 2 * o256 + 10 * o11
    # Check if target is perfectly divisible by something or if it matches exactly
    target = 3 * c5s - 2 * o256 + 10 * o11
    
    # LLL Lattice setup
    # We want to find a relation of the form:
    # Sum_{j} c_j * feature_j + c_target * target = 0
    # Where c_target is ideally 1 or a small integer.
    # The lattice will have rows for each feature and one row for the target.
    # The columns will contain the identity matrix on the left (to keep track of coefficients)
    # and the feature values multiplied by a large constant K on the right (to force the sum to 0).
    
    K = 10**25  # Large constant for integer weight
    
    base_rows = []
    # Add rows for features
    for j in range(m):
        row = [0] * (m + 1)
        row[j] = 1
        feat_vals = features[feat_names[j]]
        row.extend([int(v) * K for v in feat_vals])
        base_rows.append(row)
        
    # Add row for target
    row_target = [0] * (m + 1)
    row_target[m] = 1
    row_target.extend([int(v) * K for v in target])
    base_rows.append(row_target)
    
    print("\nRunning LLL lattice reduction on SymPy (Exact Integer)...")
    L = Matrix(base_rows)
    L_reduced = L.lll()
    
    # Analyze the reduced lattice for relations where the target coefficient is non-zero
    found_exact = False
    for i in range(L_reduced.rows):
        row = list(L_reduced.row(i))
        coeff_target = int(row[m])
        # If the target coefficient is non-zero, let's check if the residual is indeed zero
        if coeff_target != 0:
            coeffs = [int(c) for c in row[:m]]
            # Check the sum: Sum_{j} c_j * feature_j + coeff_target * target
            errors = []
            for idx in range(num_p):
                val = sum(coeffs[j] * features[feat_names[j]][idx] for j in range(m)) + coeff_target * target[idx]
                errors.append(val)
                
            errors = np.array(errors, dtype=object)
            if np.all(errors == 0):
                found_exact = True
                print(f"\n>>> SUCCESS! FOUND RIGOROUSLY EXACT RELATION (ALL RESIDUALS = 0) <<<")
                print(f"Target Multiplier (c_target): {coeff_target}")
                print("Exact Coefficients:")
                for j in range(m):
                    if coeffs[j] != 0:
                        # Print in format: feature_j = -c_j / coeff_target
                        # Since Sum c_j * X_j + c_t * Y = 0 => Y = Sum (-c_j / c_t) * X_j
                        val_str = f"{-coeffs[j]:+d}"
                        if coeff_target != 1 and coeff_target != -1:
                            val_str = f"{-coeffs[j]:+d} / {coeff_target}"
                        print(f"  {feat_names[j]:<25} : {val_str}")
                print("-" * 50)
                # Show the resulting formula in nice mathematical terms
                sgn = -1 if coeff_target < 0 else 1
                c_target_abs = abs(coeff_target)
                terms_str = []
                for j in range(m):
                    c_val = sgn * (-coeffs[j])
                    if c_val != 0:
                        terms_str.append(f"{c_val:+d}*{feat_names[j]}")
                formula_str = " ".join(terms_str)
                print(f"Resulting Exact Equation for 3 * c5(Gamma) - 2 * O256 + 10 * O11:")
                print(f"  {c_target_abs} * (3 * c5(Gamma) - 2 * O256 + 10 * O11) = {formula_str}")
                break
                
    if not found_exact:
        print("\nCould not find a relation with 0 error across all primes using these baseline invariants.")
        print("This suggests that the baseline invariants do not form a complete basis for the target, or the formula requires different invariants.")

if __name__ == "__main__":
    main()
