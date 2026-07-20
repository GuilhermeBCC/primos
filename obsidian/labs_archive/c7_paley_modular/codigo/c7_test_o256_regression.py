#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_test_o256_regression.py — Test if adding orbit 256_rep0xc00_sz30 to the baseline
yields an exact rational coefficient and reduces target residual to zero.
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
    with open(W5_ORBITS_PATH, 'r') as f:
        data = json.load(f)
    primes = np.array(data['primes'], dtype=float)
    u_vals = np.array(data['uValues'], dtype=float)
    orbit_sums = data['orbitSums']
    num_p = len(primes)
    
    print(f"Loading invariants for {num_p} primes...")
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
    
    # Baseline features
    poly_terms = [primes**5, primes**3, (primes**3)*(u_vals**2), primes, np.ones(num_p)]
    base_modular = [
        invAs, invBs, invCs,
        invAs*primes, invBs*primes, invCs*primes,
        invAs*u_vals, invBs*u_vals, invCs*u_vals
    ]
    verticals = [P1_sqs*u_vals, Tq2s, Tq2s*primes, invHs*u_vals, Sdisc2s]
    
    X_base = np.column_stack(poly_terms + base_modular + verticals)
    
    # Fit base model
    c_base, _, _, _ = np.linalg.lstsq(X_base, c5s, rcond=None)
    resid_base = c5s - X_base @ c_base
    print(f"Base Max Residual (no orbit): {np.max(np.abs(resid_base)):.6f}")
    
    # Fit base + o256
    X_o256 = np.column_stack([X_base, o256])
    c_o256, _, _, _ = np.linalg.lstsq(X_o256, c5s, rcond=None)
    resid_o256 = c5s - X_o256 @ c_o256
    print(f"\nModel with o256:")
    print(f"  o256 coefficient: {c_o256[-1]:.10f}")
    print(f"  Max Residual: {np.max(np.abs(resid_o256)):.6f}")
    
    # Fit base + o256 + o11
    X_both = np.column_stack([X_base, o256, o11])
    c_both, _, _, _ = np.linalg.lstsq(X_both, c5s, rcond=None)
    resid_both = c5s - X_both @ c_both
    print(f"\nModel with both o256 and o11:")
    print(f"  o256 coefficient: {c_both[-2]:.10f}")
    print(f"  o11 coefficient : {c_both[-1]:.10f}")
    print(f"  Max Residual: {np.max(np.abs(resid_both)):.6f}")

if __name__ == "__main__":
    main()
