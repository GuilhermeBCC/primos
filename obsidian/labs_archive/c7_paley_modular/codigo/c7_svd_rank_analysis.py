#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_svd_rank_analysis.py — Rigid Singular Value Decomposition (SVD) spectral analysis
on the residual space of c5(Gamma) across multiple N slices to determine physical rank stability.
"""
import os
import json
import numpy as np

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
LAB_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular"

def get_chi(p):
    chi = [0] * p
    for x in range(1, p):
        val = pow(x, (p - 1) // 2, p)
        chi[x] = -1 if val == p - 1 else 1
    return chi

def compute_invariants(p):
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
    
    return invA, invB, invC, invH, P1_sq, Tq2

def main():
    if not os.path.exists(W5_ORBITS_PATH):
        print(f"Error: Orbit dataset not found at {W5_ORBITS_PATH}")
        return
        
    print(f"Loading orbits data from {W5_ORBITS_PATH}...")
    with open(W5_ORBITS_PATH, 'r') as f:
        data = json.load(f)
        
    primes = np.array(data['primes'], dtype=float)
    u_vals = np.array(data['uValues'], dtype=float)
    orbit_sums = data['orbitSums']
    num_p = len(primes)
    
    print(f"Loaded {num_p} primes: {primes.astype(int)}")
    
    # Compute base invariants
    print("Computing baseline invariants for the primes...")
    invAs, invBs, invCs, invHs, P1_sqs, Tq2s = [], [], [], [], [], []
    for p in primes:
        a, b, c, h, p1, tq2 = compute_invariants(int(p))
        invAs.append(a)
        invBs.append(b)
        invCs.append(c)
        invHs.append(h)
        P1_sqs.append(p1)
        Tq2s.append(tq2)
        
    invAs = np.array(invAs, dtype=float)
    invBs = np.array(invBs, dtype=float)
    invCs = np.array(invCs, dtype=float)
    invHs = np.array(invHs, dtype=float)
    P1_sqs = np.array(P1_sqs, dtype=float)
    Tq2s = np.array(Tq2s, dtype=float)
    
    c5_key = "0_rep0x0_sz1"
    c5s = np.array(orbit_sums[c5_key], dtype=float)
    
    # Slices to test rank stability
    N_slices = [16, 20, 24, 28, 29]
    N_slices = [n for n in N_slices if n <= num_p]
    
    print("\n" + "="*85)
    print("SVD SPECTRAL RESIDUAL SPACE STABILITY ANALYSIS:")
    print("="*85)
    
    for n in N_slices:
        sub_primes = primes[:n]
        sub_u = u_vals[:n]
        sub_c5 = c5s[:n]
        sub_invA = invAs[:n]
        sub_invB = invBs[:n]
        sub_invC = invCs[:n]
        sub_invH = invHs[:n]
        sub_P1_sq = P1_sqs[:n]
        sub_Tq2 = Tq2s[:n]
        
        # 23-term baseline design matrix
        poly_terms = [sub_primes**5, sub_primes**3, (sub_primes**3)*(sub_u**2), sub_primes, np.ones(n)]
        base_modular = [
            sub_c5, sub_c5*sub_primes, sub_c5*sub_primes**2, sub_c5*sub_u, sub_c5*sub_u**2,
            sub_invA, sub_invB, sub_invC,
            sub_invA*sub_primes, sub_invB*sub_primes, sub_invC*sub_primes,
            sub_invA*sub_u, sub_invB*sub_u, sub_invC*sub_u
        ]
        verticals = [sub_P1_sq*sub_u, sub_Tq2, sub_Tq2*sub_primes, sub_invH*sub_u]
        
        X_base = np.column_stack(poly_terms + base_modular + verticals)
        
        # Orthogonal projection matrix onto the column space of X_base
        # P = X (X^T X)^-1 X^T
        # We compute it stably using QR decomposition of X_base: X_base = Q R.
        # Then projection is Q Q^T.
        q_proj, _ = np.linalg.qr(X_base)
        
        # Project residuals for all orbits
        resids = []
        for key, val in orbit_sums.items():
            y = np.array(val[:n], dtype=float)
            y_norm = np.linalg.norm(y)
            if y_norm < 1e-5:
                continue
                
            # Projection: proj = q_proj @ (q_proj^T @ y)
            proj = q_proj @ (q_proj.T @ y)
            r = y - proj
            r_norm = np.linalg.norm(r)
            
            # Select significant residuals to form the matrix
            if r_norm > 1e-5 * y_norm and r_norm > 0.5:
                resids.append(r)
                
        if not resids:
            print(f"N={n:2d} primes | No significant residuals found.")
            continue
            
        R = np.array(resids) # Matrix of size M x n
        
        # Singular Value Decomposition of the residual matrix R
        _, s_vals, _ = np.linalg.svd(R, full_matrices=False)
        
        # Filter values singulares physically significant (normalizados pela soma total ou por threshold absoluto)
        # SVD singular values are ordered desc.
        # Scale s_vals relative to the largest singular value to see the spectral gap
        s_max = s_vals[0]
        s_rel = s_vals / s_max
        
        # Physical Rank threshold (relative singular value > 0.001)
        physical_rank = np.sum(s_rel > 0.001)
        
        print(f"\nN = {n:2d} primes | Num Residual Orbits = {R.shape[0]:5d} | Design Matrix Rank = {X_base.shape[1]:2d}")
        print(f"  Physical Residual Rank (Gap > 10^-3) : {physical_rank:2d}")
        
        # Print the spectrum of relative singular values
        print("  Spectrum of Relative Singular Values:")
        spec_str = "    "
        for idx, val in enumerate(s_rel[:15]):
            spec_str += f"s{idx+1}={val:.6f}  "
            if (idx + 1) % 5 == 0:
                print(spec_str)
                spec_str = "    "
        if len(s_rel) > 15:
            print(f"    ... and {len(s_rel)-15} more very small singular values.")
        elif (len(s_rel) % 5) != 0:
            print(spec_str)
            
    print("="*85 + "\n")

if __name__ == "__main__":
    main()
