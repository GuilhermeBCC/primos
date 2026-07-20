#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_lll_with_weight4_invariants.py — Lattice reduction search for exact formula of c7(P_p)
using dynamically computed baseline and weight-4 candidate invariants across 29 primes.
"""
import os
import json
import numpy as np
from sympy import Matrix
import time

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")

def get_chi(p):
    chi = [0] * p
    for x in range(1, p):
        val = pow(x, (p - 1) // 2, p)
        chi[x] = -1 if val == p - 1 else 1
    return chi

def compute_c5_gamma(p):
    chi = get_chi(p)
    V = [x for x in range(2, p) if chi[x] == 1 and chi[x-1] == 1]
    adj = {x: set() for x in V}
    for i in range(len(V)):
        for j in range(i+1, len(V)):
            if chi[(V[i] - V[j] + p) % p] == 1:
                adj[V[i]].add(V[j])
                adj[V[j]].add(V[i])
                
    c5 = 0
    len_v = len(V)
    for i in range(len_v):
        v1 = V[i]
        for j in range(i+1, len_v):
            v2 = V[j]
            if v2 not in adj[v1]: continue
            common12 = adj[v1].intersection(adj[v2])
            common_list = sorted(list(common12))
            len_c = len(common_list)
            for k in range(len_c):
                v3 = common_list[k]
                if v3 <= v2: continue
                for l in range(k+1, len_c):
                    v4 = common_list[l]
                    if v4 <= v3: continue
                    if v4 not in adj[v3]: continue
                    for m in range(l+1, len_c):
                        v5 = common_list[m]
                        if v5 <= v4: continue
                        if v5 not in adj[v3] or v5 not in adj[v4]: continue
                        c5 += 1
    return c5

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
    
    # ─── WEIGHT 4 CANDIDATES ───
    T_sym3 = sum(ap[v]**3 for v in V)
    T_sym3_pure = sum(ap[v]**3 - 2 * p * ap[v] for v in V)
    
    T_sym3_all = 0
    T_sym3_pure_all = 0
    for v in range(2, p):
        pref = chi[v] * chi[(v - 1 + p) % p]
        if pref != 0:
            T_sym3_all += pref * (ap[v]**3)
            T_sym3_pure_all += pref * (ap[v]**3 - 2 * p * ap[v])
            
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
            
            ap_xy = 0
            for t in range(p):
                term = (t * (t - x) * (t - y)) % p
                if term != 0:
                    ap_xy += chi[term]
            ap_xy = -ap_xy
            
            T_sym3_2d += cxy * (ap_xy**3)
            T_mixed += cxy * ap_xy * ax * ay
            
    T_g2 = 0
    T_g2_all = 0
    for v in range(2, p):
        v2 = (v * v) % p
        if v2 == 0 or v2 == 1 or v2 == v:
            continue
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

def main():
    if not os.path.exists(W5_ORBITS_PATH):
        print(f"Error: Orbit dataset not found at {W5_ORBITS_PATH}")
        return
        
    with open(W5_ORBITS_PATH, 'r') as f:
        data = json.load(f)
    primes = np.array(data['primes'], dtype=float)
    u_vals = np.array(data['uValues'], dtype=float)
    num_p = len(primes)
    
    print(f"Loaded {num_p} primes. Computing target c5(Gamma) and invariants...")
    
    c5_gammas = []
    invAs, invBs, invCs, invHs, P1_sqs, Tq2s = [], [], [], [], [], []
    wt4_features = {
        "T_sym3": [], "T_sym3_pure": [], "T_sym3_all": [], "T_sym3_pure_all": [],
        "T_triple": [], "T_sym3_2d": [], "T_mixed": [], "T_g2": [], "T_g2_all": []
    }
    
    for idx, p in enumerate(primes):
        c5_gammas.append(compute_c5_gamma(int(p)))
        res = compute_all_p_invariants(int(p))
        
        invAs.append(res[0])
        invBs.append(res[1])
        invCs.append(res[2])
        invHs.append(res[3])
        P1_sqs.append(res[4])
        Tq2s.append(res[5])
        
        wt4_features["T_sym3"].append(res[6])
        wt4_features["T_sym3_pure"].append(res[7])
        wt4_features["T_sym3_all"].append(res[8])
        wt4_features["T_sym3_pure_all"].append(res[9])
        wt4_features["T_triple"].append(res[10])
        wt4_features["T_sym3_2d"].append(res[11])
        wt4_features["T_mixed"].append(res[12])
        wt4_features["T_g2"].append(res[13])
        wt4_features["T_g2_all"].append(res[14])
        
    c5_gammas = np.array(c5_gammas, dtype=float)
    invAs = np.array(invAs, dtype=float)
    invBs = np.array(invBs, dtype=float)
    invCs = np.array(invCs, dtype=float)
    invHs = np.array(invHs, dtype=float)
    P1_sqs = np.array(P1_sqs, dtype=float)
    Tq2s = np.array(Tq2s, dtype=float)
    for k in wt4_features:
        wt4_features[k] = np.array(wt4_features[k], dtype=float)
        
    print("Invariants ready. Running LLL with multiple denominators...")
    
    # Denominadores para testar
    denominators = [5040, 125829120] # 7! and 2^20 * 5!
    
    for D in denominators:
        Y = c5_gammas * D
        
        # Build features dictionary
        features = {
            # 5 Polynomials
            "p^5": primes**5,
            "p^3": primes**3,
            "p^3*u^2": (primes**3)*(u_vals**2),
            "p": primes,
            "1": np.ones(num_p),
            
            # 5 c5 moments
            "c5": c5_gammas, # in this context c5_gammas is the target itself
            # We must exclude the target itself from the predictors to avoid trivial leakage!
            
            # invA/B/C terms
            "invA": invAs,
            "invB": invBs,
            "invC": invCs,
            "invA*p": invAs*primes,
            "invB*p": invBs*primes,
            "invC*p": invCs*primes,
            "invA*u": invAs*u_vals,
            "invB*u": invBs*u_vals,
            "invC*u": invCs*u_vals,
            
            # Vertical twisted
            "P1_sq*u": P1_sqs*u_vals,
            "Tq2": Tq2s,
            "Tq2*p": Tq2s*primes,
            "invH*u": invHs*u_vals
        }
        
        # Add the dynamically calculated weight-4 candidates
        for name, vals in wt4_features.items():
            features[name] = vals
            features[f"{name}*p"] = vals * primes
            features[f"{name}*u"] = vals * u_vals
            
        feat_names = list(features.keys())
        # Make sure "c5" is NOT in the features to prevent leakage!
        if "c5" in feat_names:
            feat_names.remove("c5")
            
        m = len(feat_names)
        
        print(f"\nBuilding LLL lattice for D = {D} with {m} features...")
        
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
            
        row_Y = [0] * (m + 1)
        row_Y[m] = -1
        norm_Y = np.sqrt(np.sum(Y**2))
        K_Y = K / norm_Y if norm_Y > 0 else K
        penalties.append(K_Y)
        row_Y.extend([int(round(v * K_Y)) for v in Y])
        base_rows.append(row_Y)
        
        L = Matrix(base_rows)
        L_reduced = L.lll()
        
        relations = []
        for i in range(L_reduced.rows):
            row = list(L_reduced.row(i))
            coeff_Y = int(row[m])
            if coeff_Y != 0:
                coeffs = [int(c) for c in row[:m]]
                pred = np.zeros(num_p)
                for j in range(m):
                    pred += (-coeffs[j] / coeff_Y) * features[feat_names[j]]
                resid = c5_gammas - pred
                max_res = np.max(np.abs(resid))
                rms_res = np.sqrt(np.mean(resid**2))
                
                relations.append({
                    'coeff_Y': coeff_Y,
                    'coeffs': coeffs,
                    'max_resid': max_res,
                    'rms_resid': rms_res
                })
                
        if not relations:
            print(f"No relations found for D = {D}")
            continue
            
        relations.sort(key=lambda r: r['max_resid'])
        
        print(f"Found {len(relations)} relations for D = {D}. Top 2 results:")
        for rank, rel in enumerate(relations[:2]):
            cy = rel['coeff_Y']
            print(f"  Relation #{rank+1} (Max Residual: {rel['max_resid']:.4f}, RMS: {rel['rms_resid']:.4f}, Y-coeff: {cy}):")
            eq_terms = []
            for j in range(m):
                cj = rel['coeffs'][j]
                if cj != 0:
                    val = -cj / cy
                    eq_terms.append(f"    {val:+15.6f} * {feat_names[j]}")
            print("\n".join(eq_terms))
            
            # Check if this relation is EXACT (max residual < 1e-5)
            if rel['max_resid'] < 1e-4:
                print(f"\n>>> SUCCESS! EXACT FORMULA FOUND FOR D = {D}! <<<")
                print("Exact Coefficients (integer form):")
                for j in range(m):
                    cj = rel['coeffs'][j]
                    if cj != 0:
                        sgn = -1 if cy < 0 else 1
                        val_int = sgn * cj
                        print(f"    {feat_names[j]:<25} : {val_int:+d}")
                print(f"    {'c5(Gamma) target':<25} : {abs(cy):+d}")
                return

if __name__ == "__main__":
    main()
