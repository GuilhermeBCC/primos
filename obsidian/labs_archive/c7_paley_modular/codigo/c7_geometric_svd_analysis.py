#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_geometric_svd_analysis.py — SVD spectral analysis partitioned by geometric classes
to investigate if specific geometric families (genus 2, Rankin, GL2) exhibit rank saturation.
"""
import os
import json
import numpy as np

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

def decode_bitmask(rep):
    vertex_terms = []
    edge_terms = []
    edges = []
    
    # 1. Decode Vertices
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
            
    # 2. Decode Edges
    for e, (i, j) in enumerate(EDGE_PAIRS):
        edge_chi = (rep & (1 << (10 + e))) != 0
        if edge_chi:
            edge_terms.append(f"chi(v_{i}-v_{j})")
            edges.append((i, j))
            
    return vertex_terms, edge_terms, edges

def classify_geometric_signature(vertices, edges):
    n_v = len(vertices)
    n_e = len(edges)
    
    edge_nodes = set()
    for u, v in edges:
        edge_nodes.add(u)
        edge_nodes.add(v)
    n_edge_v = len(edge_nodes)
    
    # 1. Poly
    if n_e == 0:
        return "poly"
            
    # 2. GL(2) modularity
    if n_e <= 2:
        return "GL2"
        
    # 3. Rankin-Selberg triple of weight 4
    if n_e == 3:
        if n_edge_v == 3:
            return "Rankin"
        else:
            return "GL2"
            
    # 4. GSp(4) / genus 2 (curves with 4 or 5 edges)
    if n_e in [4, 5]:
        if n_edge_v == 4:
            return "GSp4/genus2"
        else:
            return "mixed"
            
    # 5. Symmetric Cube of weight 4
    has_double_twist = any("v_" in v and "v_" + v.split("v_")[1][0] + "-1" in v for v in vertices)
    if n_e == 3 and has_double_twist:
        return "Sym3"
        
    # 6. Rankin-Selberg complete on K5 (GL(4) or Siegel)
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
    print(f"Loaded {len(orbit_sums)} orbits.")
    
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
    
    # Partition orbits into classes
    print("Classifying orbits geometrically...")
    geometric_partition = {}
    for key, val in orbit_sums.items():
        # Parse hex representation from key
        parts = key.split('_')
        rep_hex = parts[1].replace('rep0x', '')
        rep = int(rep_hex, 16)
        
        # Decode & Classify
        vertices, _, edges = decode_bitmask(rep)
        geo_class = classify_geometric_signature(vertices, edges)
        
        if geo_class not in geometric_partition:
            geometric_partition[geo_class] = []
        geometric_partition[geo_class].append((key, val))
        
    print("\nOrbits per geometric class:")
    for gc, list_o in geometric_partition.items():
        print(f"  {gc:<15} : {len(list_o)} orbits")
        
    # We will test rank stability for classes: GL2, Rankin, GSp4/genus2
    classes_to_test = ["GL2", "Rankin", "GSp4/genus2"]
    
    N_slices = [20, 24, 28, 29]
    N_slices = [n for n in N_slices if n <= num_p]
    
    print("\n" + "="*95)
    print("GEOMETRIC-PARTITIONED SVD SPECTRAL RESIDUAL ANALYSIS:")
    print("="*95)
    
    for gc in classes_to_test:
        if gc not in geometric_partition:
            continue
            
        print(f"\n>>> CLASS: {gc} ({len(geometric_partition[gc])} orbits) <<<")
        print("-" * 95)
        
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
            
            # Orthogonal projection matrix onto the column space of X_base using QR
            q_proj, _ = np.linalg.qr(X_base)
            
            # Project residuals for the orbits in this class
            resids = []
            for key, val in geometric_partition[gc]:
                y = np.array(val[:n], dtype=float)
                y_norm = np.linalg.norm(y)
                if y_norm < 1e-5:
                    continue
                    
                proj = q_proj @ (q_proj.T @ y)
                r = y - proj
                r_norm = np.linalg.norm(r)
                
                # Significant residuals filter
                if r_norm > 1e-5 * y_norm and r_norm > 0.5:
                    resids.append(r)
                    
            if not resids:
                print(f"  N = {n:2d} primes | No significant residuals found.")
                continue
                
            R = np.array(resids)
            _, s_vals, _ = np.linalg.svd(R, full_matrices=False)
            
            s_max = s_vals[0]
            s_rel = s_vals / s_max
            
            # Physical Rank thresholds
            physical_rank_3 = np.sum(s_rel > 0.001)
            physical_rank_4 = np.sum(s_rel > 0.0001)
            
            print(f"  N = {n:2d} primes | Orbits with residuals = {R.shape[0]:5d}")
            print(f"    Residual Rank (Gap > 10^-3) : {physical_rank_3:2d} | (Gap > 10^-4) : {physical_rank_4:2d}")
            
            # Print the spectrum
            spec_str = "      Spectrum: "
            for idx, val in enumerate(s_rel[:8]):
                spec_str += f"s{idx+1}={val:.5f}  "
            if len(s_rel) > 8:
                spec_str += f"... ({len(s_rel)-8} more)"
            print(spec_str)
            
    print("="*95 + "\n")

if __name__ == "__main__":
    main()
