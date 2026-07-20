#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_orbital_correlation_search.py — Replicate and scale Claude's residual search.
Projects all 12,208 orbits and calculates Pearson correlation with the target c5(Gamma) residual.
"""
import os
import json
import numpy as np
import time

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
LAB_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular"

EDGE_PAIRS = [
    (0, 1), (0, 2), (0, 3), (0, 4),
    (1, 2), (1, 3), (1, 4),
    (2, 3), (2, 4),
    (3, 4)
]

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
    
    # Sdisc2 = sum chi(v^3-v) * ap(v)^2
    Sdisc2 = 0
    for v in range(2, p):
        term = (v * (v - 1) * (v + 1)) % p
        if term != 0:
            Sdisc2 += chi[term] * (ap[v]**2)
            
    return invA, invB, invC, invH, P1_sq, Tq2, Sdisc2

def decode_bitmask(rep):
    vertex_terms = []
    edges = []
    # Decode Vertices
    for i in range(5):
        v_chi = (rep & (1 << (2 * i))) != 0
        v_m1_chi = (rep & (1 << (2 * i + 1))) != 0
        term = ""
        if v_chi and v_m1_chi:
            term = f"chi(v_{i})chi(v_{i}-1)"
        elif v_chi:
            term = f"chi(v_{i})"
        elif v_m1_chi:
            term = f"chi(v_{i}-1)"
        if term:
            vertex_terms.append(term)
    # Decode Edges
    for e, (i, j) in enumerate(EDGE_PAIRS):
        edge_chi = (rep & (1 << (10 + e))) != 0
        if edge_chi:
            edges.append((i, j))
    return vertex_terms, edges

def classify_geometric_signature(vertices, edges):
    n_e = len(edges)
    edge_nodes = set()
    for u, v in edges:
        edge_nodes.add(u)
        edge_nodes.add(v)
    n_edge_v = len(edge_nodes)
    if n_e == 0:
        return "poly"
    if n_e <= 2:
        return "GL2"
    if n_e == 3:
        if n_edge_v == 3:
            return "Rankin"
        else:
            return "GL2"
    if n_e in [4, 5]:
        if n_edge_v == 4:
            return "GSp4/genus2"
        else:
            return "mixed"
    if n_e >= 6:
        if n_edge_v == 5:
            return "GSp4/genus2"
        else:
            return "unknown"
    return "unknown"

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
    
    # 1. Compute Invariants including Tq2 and Sdisc2
    print("Computing baseline invariants (including Sato-Tate vertical Tq2 & Sdisc2)...")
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
    
    # Target c5(Gamma)
    c5_key = "0_rep0x0_sz1"
    c5s = np.array(orbit_sums[c5_key], dtype=float)
    
    # 2. Build design matrix (35 terms matching Claude's model)
    poly_terms = [
        primes**5, primes**3, (primes**3)*(u_vals**2), primes, np.ones(num_p)
    ]
    base_modular = [
        c5s, c5s*primes, c5s*primes**2, c5s*u_vals, c5s*u_vals**2,
        invAs, invBs, invCs,
        invAs*primes, invBs*primes, invCs*primes,
        invAs*u_vals, invBs*u_vals, invCs*u_vals
    ]
    verticals = [P1_sqs*u_vals, Tq2s, Tq2s*primes, invHs*u_vals, Sdisc2s]
    
    # Exclude c5s from predictors to avoid leakage!
    # Design matrix for baseline model (without target c5s)
    X_base = np.column_stack(poly_terms + base_modular[1:] + verticals)
    
    # 3. Project target residual (c5(Gamma))
    print("Projecting c5(Gamma) target onto orthogonal complement...")
    q_proj, _ = np.linalg.qr(X_base)
    proj_target = q_proj @ (q_proj.T @ c5s)
    resid_target = c5s - proj_target
    target_norm = np.linalg.norm(resid_target)
    print(f"Target residual norm (N={num_p}): {target_norm:.4f}")
    
    # 4. Loop through all 12,207 other orbits to find correlation
    print("Scanning all orbits for correlation in the orthogonal space...")
    correlations = []
    
    for key, val in orbit_sums.items():
        if key == c5_key:
            continue
            
        y = np.array(val, dtype=float)
        y_norm = np.linalg.norm(y)
        if y_norm < 1e-5:
            continue
            
        # Project orbit y onto the base
        proj_y = q_proj @ (q_proj.T @ y)
        resid_y = y - proj_y
        resid_y_norm = np.linalg.norm(resid_y)
        
        # We need a significant residual to compute correlation
        if resid_y_norm > 1e-5 * y_norm and resid_y_norm > 0.5:
            # Compute Pearson correlation coefficient
            # r = cov(X,Y) / (std(X)*std(Y))
            # Since the residuals are projected orthogonally, their means are 0.
            # Thus cov = dot(X,Y)/N, std = norm/sqrt(N) -> r = dot(X,Y) / (norm(X)*norm(Y))
            r = np.dot(resid_target, resid_y) / (target_norm * resid_y_norm)
            correlations.append((key, r, resid_y_norm, y))
            
    # Sort by absolute correlation
    correlations.sort(key=lambda x: abs(x[1]), reverse=True)
    
    print("\n" + "="*85)
    print("TOP 30 CORRELATED ORBITS WITH THE TARGET RESIDUAL:")
    print("-" * 85)
    print(f"{'Rank':<4} | {'Orbit Key':<25} | {'Corr (r)':<9} | {'Resid Norm':<12} | {'Class':<12} | {'Signature'}")
    print("-" * 85)
    
    for idx, (key, r, res_norm, y) in enumerate(correlations[:30]):
        parts = key.split('_')
        rep_hex = parts[1].replace('rep0x', '')
        rep = int(rep_hex, 16)
        
        # Decode and classify
        vertices, edges = decode_bitmask(rep)
        geo_class = classify_geometric_signature(vertices, edges)
        
        sig_str = " · ".join(vertices + [f"chi(v_{u}-v_{v})" for u, v in edges])
        if not sig_str:
            sig_str = "1"
            
        print(f"{idx+1:<4d} | {key:<25} | {r:+9.5f} | {res_norm:<12.2f} | {geo_class:<12} | {sig_str}")
        
    print("="*85 + "\n")
    
    # 5. Let's test if a small subset of the top correlated orbits can completely explain the residual!
    # We will run forward stepwise selection on the top 100 correlated orbits
    print("Running stepwise selection on the top 100 correlated orbits to explain the residual...")
    top_candidates = correlations[:100]
    selected_cands = []
    remaining_cands = list(top_candidates)
    
    current_resid = resid_target.copy()
    current_norm = target_norm
    
    for step in range(5):
        best_cand = None
        best_norm = current_norm
        
        for cand in remaining_cands:
            key, r, res_norm, y = cand
            # Project y onto current_resid direction
            # We want to minimize the norm of current_resid after subtracting proj_y
            X_trial = np.column_stack([X_base] + [c[3] for c in selected_cands] + [y])
            q_trial, _ = np.linalg.qr(X_trial)
            trial_resid = c5s - q_trial @ (q_trial.T @ c5s)
            trial_norm = np.linalg.norm(trial_resid)
            
            if trial_norm < best_norm:
                best_norm = trial_norm
                best_cand = cand
                
        if best_cand is None or (current_norm - best_norm) / current_norm < 1e-4:
            print(f"No further significant improvement at step {step+1}.")
            break
            
        selected_cands.append(best_cand)
        remaining_cands.remove(best_cand)
        current_norm = best_norm
        print(f"  Step {step+1:d}: Added {best_cand[0]:<25} | Residual Norm: {current_norm:.6f} | Corr (r): {best_cand[1]:+9.5f}")
        
    print("\nStepwise Selection Finished.")
    if selected_cands:
        print("\nOrbits explaining the residual:")
        for idx, cand in enumerate(selected_cands):
            key = cand[0]
            parts = key.split('_')
            rep_hex = parts[1].replace('rep0x', '')
            rep = int(rep_hex, 16)
            vertices, edges = decode_bitmask(rep)
            geo_class = classify_geometric_signature(vertices, edges)
            print(f"  {idx+1}. {key:<25} | Class: {geo_class:<12}")

if __name__ == "__main__":
    main()
