#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_compute_and_test_invariants.py — Compute candidate weight-4 invariants dynamically 
for all 29 primes and test their ability to reduce residual rank in the Rankin class 
and the target c5(Gamma) residual.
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

    # V is eligible set: chi(x)=1 and chi(x-1)=1
    V = []
    for x in range(2, p):
        if chi[x] == 1 and chi[x-1] == 1:
            V.append(x)
            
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
    
    # ─── WEIGHT 4 CANDIDATES ───
    # 1. Sym3 1-param over V
    T_sym3 = sum(ap[v]**3 for v in V)
    
    # 2. Pure Sym3 trace (a^3 - 2pa) over V
    T_sym3_pure = sum(ap[v]**3 - 2 * p * ap[v] for v in V)
    
    # 3. Sym3 over all with prefix chi(v)*chi(v-1)
    T_sym3_all = 0
    T_sym3_pure_all = 0
    for v in range(2, p):
        pref = chi[v] * chi[(v - 1 + p) % p]
        if pref != 0:
            T_sym3_all += pref * (ap[v]**3)
            T_sym3_pure_all += pref * (ap[v]**3 - 2 * p * ap[v])
            
    # 4. Triple Rankin-Selberg over V
    T_triple = 0
    len_v = len(V)
    for i in range(len_v):
        x = V[i]
        ax = ap[x]
        for j in range(i+1, len_v):
            y = V[j]
            cxy = chi[(x - y + p) % p]
            if cxy == 0:
                continue
            ay = ap[y]
            prod_xy = cxy * ax * ay
            for k in range(j+1, len_v):
                z = V[k]
                cxz = chi[(x - z + p) % p]
                if cxz == 0:
                    continue
                cyz = chi[(y - z + p) % p]
                if cyz == 0:
                    continue
                T_triple += prod_xy * cxz * cyz * ap[z]
                
    # 5. Sym3 2-param over V: sum_{x<y ∈ V} chi(x-y) a_p(E_{x,y})^3
    # 6. Mixed over V: sum_{x<y ∈ V} chi(x-y) a_p(E_{x,y}) a_p(x) a_p(y)
    T_sym3_2d = 0
    T_mixed = 0
    for i in range(len_v):
        x = V[i]
        ax = ap[x]
        for j in range(i+1, len_v):
            y = V[j]
            cxy = chi[(x - y + p) % p]
            if cxy == 0:
                continue
            ay = ap[y]
            
            # Compute a_p(E_{x,y}) = -sum_t chi(t(t-x)(t-y))
            ap_xy = 0
            for t in range(p):
                term = (t * (t - x) * (t - y)) % p
                if term != 0:
                    ap_xy += chi[term]
            ap_xy = -ap_xy
            
            T_sym3_2d += cxy * (ap_xy**3)
            T_mixed += cxy * ap_xy * ax * ay
            
    # 7. Genus 2 traces: S^2 = T(T-1)(T-v)(T-v^2)
    T_g2 = 0
    T_g2_all = 0
    for v in range(2, p):
        v2 = (v * v) % p
        if v2 == 0 or v2 == 1 or v2 == v:
            continue
        # Compute a1 = -sum_t chi(t(t-1)(t-v)(t-v^2))
        a1 = 0
        for t in range(p):
            term = (t * (t - 1) * (t - v) * (t - v2)) % p
            if term != 0:
                a1 += chi[term]
        a1 = -a1
        
        pref = chi[v] * chi[(v - 1 + p) % p]
        if pref != 0:
            T_g2_all += pref * a1
            if chi[v] == 1 and chi[(v - 1 + p) % p] == 1:
                T_g2 += a1
                
    return (invA, invB, invC, invH, P1_sq, Tq2, 
            T_sym3, T_sym3_pure, T_sym3_all, T_sym3_pure_all, 
            T_triple, T_sym3_2d, T_mixed, T_g2, T_g2_all)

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
    
    # ─── 1. Dynamically Compute All Invariants ───
    print("Dynamically computing invariants and weight-4 candidates for all 29 primes...")
    t0 = time.time()
    
    # Baselines
    invAs, invBs, invCs, invHs, P1_sqs, Tq2s = [], [], [], [], [], []
    # Weight-4 candidates
    wt4_data = {
        "T_sym3": [], "T_sym3_pure": [], "T_sym3_all": [], "T_sym3_pure_all": [],
        "T_triple": [], "T_sym3_2d": [], "T_mixed": [], "T_g2": [], "T_g2_all": []
    }
    
    for idx, p in enumerate(primes):
        t_start = time.time()
        res = compute_all_p_invariants(int(p))
        
        invAs.append(res[0])
        invBs.append(res[1])
        invCs.append(res[2])
        invHs.append(res[3])
        P1_sqs.append(res[4])
        Tq2s.append(res[5])
        
        wt4_data["T_sym3"].append(res[6])
        wt4_data["T_sym3_pure"].append(res[7])
        wt4_data["T_sym3_all"].append(res[8])
        wt4_data["T_sym3_pure_all"].append(res[9])
        wt4_data["T_triple"].append(res[10])
        wt4_data["T_sym3_2d"].append(res[11])
        wt4_data["T_mixed"].append(res[12])
        wt4_data["T_g2"].append(res[13])
        wt4_data["T_g2_all"].append(res[14])
        
        t_elapsed = time.time() - t_start
        print(f"  Computed p={int(p):3d} ({idx+1:2d}/{num_p}) in {t_elapsed:.2f}s")
        
    t_tot = time.time() - t0
    print(f"All invariants computed in {t_tot:.2f}s.\n")
    
    # Convert all to numpy arrays
    invAs = np.array(invAs, dtype=float)
    invBs = np.array(invBs, dtype=float)
    invCs = np.array(invCs, dtype=float)
    invHs = np.array(invHs, dtype=float)
    P1_sqs = np.array(P1_sqs, dtype=float)
    Tq2s = np.array(Tq2s, dtype=float)
    
    for k in wt4_data:
        wt4_data[k] = np.array(wt4_data[k], dtype=float)
        
    # Get c5(Gamma) target
    c5_key = "0_rep0x0_sz1"
    c5s = np.array(orbit_sums[c5_key], dtype=float)
    
    # Build the 23-term baseline design matrix for N=29
    poly_terms = [primes**5, primes**3, (primes**3)*(u_vals**2), primes, np.ones(num_p)]
    base_modular = [
        c5s, c5s*primes, c5s*primes**2, c5s*u_vals, c5s*u_vals**2,
        invAs, invBs, invCs,
        invAs*primes, invBs*primes, invCs*primes,
        invAs*u_vals, invBs*u_vals, invCs*u_vals
    ]
    verticals = [P1_sqs*u_vals, Tq2s, Tq2s*primes, invHs*u_vals]
    
    X_base = np.column_stack(poly_terms + base_modular + verticals)
    q_proj, _ = np.linalg.qr(X_base)
    
    # Extract orbits of Rankin class
    rankin_orbits = []
    for key, val in orbit_sums.items():
        parts = key.split('_')
        rep_hex = parts[1].replace('rep0x', '')
        rep = int(rep_hex, 16)
        vertices, edges = decode_bitmask(rep)
        if classify_geometric_signature(vertices, edges) == "Rankin":
            rankin_orbits.append((key, np.array(val, dtype=float)))
            
    print(f"Loaded {len(rankin_orbits)} orbits in the Rankin class.")
    
    # ─── 2. Build Rankin Residual Matrix and inspect Singular Values ───
    resids_rankin = []
    for key, y in rankin_orbits:
        y_norm = np.linalg.norm(y)
        if y_norm < 1e-5:
            continue
        proj = q_proj @ (q_proj.T @ y)
        r = y - proj
        if np.linalg.norm(r) > 1e-5 * y_norm and np.linalg.norm(r) > 0.5:
            resids_rankin.append(r)
            
    R_rankin = np.array(resids_rankin)
    _, s_vals, _ = np.linalg.svd(R_rankin, full_matrices=False)
    s_rel = s_vals / s_vals[0]
    rank_original = np.sum(s_rel > 0.0001)
    
    print("\n" + "="*80)
    print("RANKIN CLASS RESIDUAL SPECTRAL ANALYSIS (N=29):")
    print("-" * 80)
    print(f"Original Rankin Residual Rank (Gap > 10^-4) : {rank_original:d}")
    print(f"Original Spectrum (top 6): {s_rel[:6]}")
    print("="*80)
    
    # ─── 3. Test Each Weight-4 Candidate on the Rankin Residual Space ───
    # We build the candidate features pool: each candidate F, F*p, F*u
    candidate_pool = {}
    for name, vals in wt4_data.items():
        candidate_pool[name] = vals
        candidate_pool[f"{name}*p"] = vals * primes
        candidate_pool[f"{name}*u"] = vals * u_vals
        
    print(f"\nTesting {len(candidate_pool)} candidate features for Rankin rank reduction...")
    print(f"{'Candidate Feature':<25} | {'Rank (Gap > 10^-4)':<20} | {'Spectrum (top 5)'}")
    print("-" * 85)
    
    rank_reduction_results = []
    
    for name, vals in candidate_pool.items():
        # Add to the design matrix
        X_trial = np.column_stack([X_base, vals])
        q_proj_trial, _ = np.linalg.qr(X_trial)
        
        # Project new residuals
        resids_trial = []
        for key, y in rankin_orbits:
            y_norm = np.linalg.norm(y)
            if y_norm < 1e-5:
                continue
            proj = q_proj_trial @ (q_proj_trial.T @ y)
            r = y - proj
            if np.linalg.norm(r) > 1e-5 * y_norm and np.linalg.norm(r) > 0.5:
                resids_trial.append(r)
                
        if not resids_trial:
            continue
            
        R_trial = np.array(resids_trial)
        _, s_vals_t, _ = np.linalg.svd(R_trial, full_matrices=False)
        s_rel_t = s_vals_t / s_vals_t[0]
        rank_trial = np.sum(s_rel_t > 0.0001)
        
        print(f"{name:<25} | {rank_trial:<20d} | {s_rel_t[:5]}")
        
        if rank_trial < rank_original:
            rank_reduction_results.append((name, rank_trial, s_rel_t[0]))
            
    print("-" * 85)
    if rank_reduction_results:
        print("\nSUCCESS! The following features reduced the residual rank of Rankin class:")
        for name, rank_trial, s_max_val in rank_reduction_results:
            print(f"  * {name:<25} reduces rank from {rank_original} to {rank_trial} (s_max = {s_max_val:.2f})")
    else:
        print("\nNo single candidate feature reduced the Rankin residual rank.")
        
    # ─── 4. Target Residual Reduction on c5(Gamma) ───
    print("\n" + "="*80)
    print("TARGET RESIDUAL REDUCTION ON c5(Gamma):")
    print("-" * 80)
    
    # Calculate baseline residual on c5(Gamma)
    c_p, _, _, _ = np.linalg.lstsq(X_base, c5s, rcond=None)
    resid_c5_base = c5s - X_base @ c_p
    max_res_base = np.max(np.abs(resid_c5_base))
    print(f"Baseline c5(Gamma) Max Residual: {max_res_base:.4f}")
    
    # Test each candidate on c5(Gamma)
    best_cands = []
    for name, vals in candidate_pool.items():
        X_trial = np.column_stack([X_base, vals])
        c_t, _, _, _ = np.linalg.lstsq(X_trial, c5s, rcond=None)
        resid_t = c5s - X_trial @ c_t
        max_res_t = np.max(np.abs(resid_t))
        improvement = (max_res_base - max_res_t) / max_res_base * 100
        best_cands.append((name, max_res_t, improvement))
        
    best_cands.sort(key=lambda x: x[1])
    print("\nTop 15 single features for c5(Gamma) residual reduction:")
    for name, max_res_t, improvement in best_cands[:15]:
        print(f"  {name:<25} | Max Resid: {max_res_t:12.4f} | Improvement: {improvement:.2f}%")
        
    print("="*80 + "\n")

if __name__ == "__main__":
    main()
