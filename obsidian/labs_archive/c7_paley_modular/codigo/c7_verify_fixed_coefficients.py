#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_verify_fixed_coefficients.py — Rigorously tests the 2/3 O256 - 10/3 O11 formula.
Fits the baseline terms on the 30 training primes, and performs out-of-sample validation
on p=353 (and other primes if present in the results file).
Also prints individual residuals for each prime to locate potential issues.
"""
import os
import json
import numpy as np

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

    V = [x for x in range(2, p) if chi[x] == 1 and chi[x-1] == 1]
            
    # Baselines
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
    
    # Sdisc2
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
        
    primes = np.array(data['primes'], dtype=float)
    u_vals = np.array(data['uValues'], dtype=float)
    orbit_sums = data['orbitSums']
    
    num_p = len(primes)
    print(f"Found {num_p} primes in the database: {list(map(int, primes))}")
    
    # Compute all invariants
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
        
    invAs = np.array(invAs, dtype=float)
    invBs = np.array(invBs, dtype=float)
    invCs = np.array(invCs, dtype=float)
    invHs = np.array(invHs, dtype=float)
    P1_sqs = np.array(P1_sqs, dtype=float)
    Tq2s = np.array(Tq2s, dtype=float)
    Sdisc2s = np.array(Sdisc2s, dtype=float)
    
    c5s = np.array(orbit_sums["0_rep0x0_sz1"], dtype=float)
    o256 = np.array(orbit_sums["256_rep0xc00_sz30"], dtype=float)
    o11 = np.array(orbit_sums["11_rep0x16_sz30"], dtype=float)
    
    # Build X_base (19 baseline columns)
    poly_terms = [primes**5, primes**3, (primes**3)*(u_vals**2), primes, np.ones(num_p)]
    base_modular = [
        invAs, invBs, invCs,
        invAs*primes, invBs*primes, invCs*primes,
        invAs*u_vals, invBs*u_vals, invCs*u_vals
    ]
    verticals = [P1_sqs*u_vals, Tq2s, Tq2s*primes, invHs*u_vals, Sdisc2s]
    
    X_base = np.column_stack(poly_terms + base_modular + verticals)
    
    # Let's split into Train (first 30 primes, index 0 to 29) and Test (primes from index 30 onwards)
    train_idx = primes < 353
    test_idx = primes >= 353
    
    primes_train = primes[train_idx]
    primes_test = primes[test_idx]
    
    print(f"\nTraining set size: {len(primes_train)} (up to p={int(primes_train[-1]) if len(primes_train) > 0 else 'None'})")
    print(f"Testing set size: {len(primes_test)} (from p={int(primes_test[0]) if len(primes_test) > 0 else 'None'})")
    
    # target = c5s - (2/3)*o256 + (10/3)*o11
    target = c5s - (2.0 / 3.0) * o256 + (10.0 / 3.0) * o11
    
    # Fit X_base on Train
    X_train = X_base[train_idx]
    target_train = target[train_idx]
    
    coef_base, _, _, _ = np.linalg.lstsq(X_train, target_train, rcond=None)
    
    # Residuals on Train
    resid_train = target_train - X_train @ coef_base
    max_resid_train = np.max(np.abs(resid_train))
    print(f"\n--- Train Results (Fixed 2/3 O256, -10/3 O11) ---")
    print(f"Max Residual on Train: {max_resid_train:.8f}")
    
    # Print individual train residuals
    for idx, p in enumerate(primes_train):
        print(f"  p = {int(p):3d} : resid = {resid_train[idx]:12.8f}  (c5s = {int(c5s[train_idx][idx])})")
        
    # Validation on Test (out-of-sample)
    if len(primes_test) > 0:
        X_test = X_base[test_idx]
        target_test = target[test_idx]
        resid_test = target_test - X_test @ coef_base
        
        print(f"\n--- Out-of-Sample Test Results ---")
        for idx, p in enumerate(primes_test):
            print(f"  p = {int(p):3d} : resid = {resid_test[idx]:12.8f}  (c5s = {int(c5s[test_idx][idx])})")
            
        print(f"Max Out-of-Sample Residual: {np.max(np.abs(resid_test)):.8f}")
        
        # Also fit on ALL primes to see what happens to the residual when including p=353 in training
        coef_all, _, _, _ = np.linalg.lstsq(X_base, target, rcond=None)
        resid_all = target - X_base @ coef_all
        print(f"\n--- Fit on All {num_p} Primes (Train+Test Combined) ---")
        print(f"Max Residual: {np.max(np.abs(resid_all)):.8f}")
        for idx, p in enumerate(primes):
            status = "TEST" if p >= 353 else "TRAIN"
            print(f"  [{status}] p = {int(p):3d} : resid = {resid_all[idx]:12.8f}")
    else:
        print("\nNo out-of-sample primes found in results file to test.")

if __name__ == "__main__":
    main()
