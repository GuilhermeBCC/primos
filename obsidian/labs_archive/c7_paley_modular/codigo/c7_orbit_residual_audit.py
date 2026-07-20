#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_orbit_residual_audit.py — Audit and classify top residual orbits of c5(Gamma) for c7(P_p).
Implements spectral rank stability across different N and classifications of orbit signatures.
"""
import os
import json
import numpy as np
import time

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
LAB_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular"
REPORT_PATH = os.path.join(LAB_DIR, "c7_orbit_residual_audit_report.md")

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
        if n_v == 0:
            return "poly", "Polynomial / Degenerate"
        else:
            return "poly", "Legendre Product (Disconnected)"
            
    # 2. GL(2) modularity
    if n_e <= 2:
        return "GL2", f"Rankin-Selberg Double ({n_e} edges)"
        
    # 3. Rankin-Selberg triple of weight 4
    if n_e == 3:
        if n_edge_v == 3:
            return "Rankin", "Rankin-Selberg Triple (Triangle)"
        else:
            return "GL2", "Rankin-Selberg Double (3 disconnected edges)"
            
    # 4. GSp(4) / genus 2 (curves with 4 or 5 edges)
    if n_e in [4, 5]:
        if n_edge_v == 4:
            return "GSp4/genus2", f"Legendre Genus 2 ({n_e} edges on 4 vertices)"
        else:
            return "mixed", f"Mixed Motives ({n_e} edges)"
            
    # 5. Symmetric Cube of weight 4
    has_double_twist = any("v_" in v and "v_" + v.split("v_")[1][0] + "-1" in v for v in vertices)
    if n_e == 3 and has_double_twist:
        return "Sym3", "Symmetric Cube / Twisted Rankin"
        
    # 6. Rankin-Selberg complete on K5 (GL(4) or Siegel)
    if n_e >= 6:
        if n_edge_v == 5:
            return "GSp4/genus2", f"High-order Siegel Genus-2/GL(4) ({n_e} edges on K5)"
        else:
            return "unknown", f"High-order Residual ({n_e} edges)"
            
    return "unknown", "Unclassified Signature"

def qr_orthogonalize(columns, m, rel_tol=1e-10):
    Q = []
    col_norms = [np.linalg.norm(c) for c in columns]
    max_norm = max(col_norms) if col_norms else 0.0
    abs_tol = rel_tol * max_norm
    for c in columns:
        v = c.copy()
        for q in Q:
            dot = np.dot(q, v)
            v -= dot * q
        norm = np.linalg.norm(v)
        if norm > abs_tol:
            Q.append(v / norm)
    return Q

def project_residual(Q, y):
    proj = np.zeros_like(y)
    for q in Q:
        proj += np.dot(q, y) * q
    resid = y - proj
    return resid, np.linalg.norm(resid)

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
    print(f"Loaded {len(orbit_sums)} non-zero orbits.")
    
    # Compute base invariants for all primes
    print("Computing invariants for all primes in dataset...")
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
    
    # S = empty orbit sum is exactly local c5(Gamma)
    # The key is "0_rep0x0_sz1"
    c5_key = "0_rep0x0_sz1"
    c5s = np.array(orbit_sums[c5_key], dtype=float)
    
    # ─── Spectral Rank Analysis ──────────────────────────────────────────────────
    # Build 23-term baseline matrix for projection
    poly_terms = [
        primes**5, primes**3, (primes**3)*(u_vals**2), primes, np.ones(num_p)
    ]
    base_modular = [
        c5s, c5s*primes, c5s*primes**2, c5s*u_vals, c5s*u_vals**2,
        invAs, invBs, invCs,
        invAs*primes, invBs*primes, invCs*primes,
        invAs*u_vals, invBs*u_vals, invCs*u_vals
    ]
    verticals = [P1_sqs*u_vals, Tq2s, Tq2s*primes, invHs*u_vals]
    
    base_cols = poly_terms + base_modular + verticals
    
    # Evaluate rank stability for different subset of primes (N = 16, 20, 24, 28, 32...)
    N_steps = [n for n in [16, 20, 24, 28, 32] if n <= num_p]
    tols = [1e-8, 1e-10, 1e-12]
    
    stability_report = []
    print("\n" + "="*80)
    print("SPECTRAL RANK STABILITY EVALUATION:")
    print("="*80)
    for n in N_steps:
        sub_primes = primes[:n]
        sub_u = u_vals[:n]
        sub_c5 = c5s[:n]
        sub_invA = invAs[:n]
        sub_invB = invBs[:n]
        sub_invC = invCs[:n]
        sub_invH = invHs[:n]
        sub_P1_sq = P1_sqs[:n]
        sub_Tq2 = Tq2s[:n]
        
        sub_poly = [sub_primes**5, sub_primes**3, (sub_primes**3)*(sub_u**2), sub_primes, np.ones(n)]
        sub_mod = [
            sub_c5, sub_c5*sub_primes, sub_c5*sub_primes**2, sub_c5*sub_u, sub_c5*sub_u**2,
            sub_invA, sub_invB, sub_invC,
            sub_invA*sub_primes, sub_invB*sub_primes, sub_invC*sub_primes,
            sub_invA*sub_u, sub_invB*sub_u, sub_invC*sub_u
        ]
        sub_vert = [sub_P1_sq*sub_u, sub_Tq2, sub_Tq2*sub_primes, sub_invH*sub_u]
        
        sub_base_cols = sub_poly + sub_mod + sub_vert
        
        # SVD/QR Rank on base features
        Q_base = qr_orthogonalize(sub_base_cols, n, 1e-10)
        rank_base = len(Q_base)
        
        # Project residuals for all orbits and compute rank of residuals
        for tol in tols:
            Q_base_t = qr_orthogonalize(sub_base_cols, n, tol)
            
            resid_vectors = []
            for key, val in orbit_sums.items():
                y = np.array(val[:n], dtype=float)
                _, r_norm = project_residual(Q_base_t, y)
                y_norm = np.linalg.norm(y)
                # Filter residual vector if it's significant
                if r_norm > 1e-6 * y_norm and r_norm > 0.5:
                    res_vec, _ = project_residual(Q_base_t, y)
                    resid_vectors.append(res_vec)
                    
            Q_res = qr_orthogonalize(resid_vectors, n, tol) if resid_vectors else []
            dim_res = len(Q_res)
            print(f"  N={n:2d} primes | tol={tol:e} | Base Rank={len(Q_base_t):2d} | Residual Dim={dim_res:2d}")
            stability_report.append((n, tol, len(Q_base_t), dim_res))
            
    print("="*80 + "\n")
    
    # ─── Top Residual Orbits Audit and Classification ───────────────────────────
    # We run the projection using the full dataset primes
    Q_full = qr_orthogonalize(base_cols, num_p, 1e-10)
    
    orbit_residuals = []
    for key, val in orbit_sums.items():
        y = np.array(val, dtype=float)
        res_vec, r_norm = project_residual(Q_full, y)
        orbit_residuals.append((key, r_norm, y, res_vec))
        
    # Sort orbits decrescently by residual norm
    orbit_residuals.sort(key=lambda x: x[1], reverse=True)
    
    print("TOP 30 RESIDUAL ORBITS AUDIT:")
    print("-" * 120)
    print(f"{'Orbit Key':<25} | {'Resid Norm':<12} | {'Edges':<5} | {'Class':<12} | {'Assinatura Analítica'}")
    print("-" * 120)
    
    report_rows = []
    class_counts = {}
    
    for idx, (key, r_norm, y, res) in enumerate(orbit_residuals[:100]):
        # Parse hex representation from key
        parts = key.split('_')
        rep_hex = parts[1].replace('rep0x', '')
        rep = int(rep_hex, 16)
        
        # Decode
        vertices, edge_terms, edges = decode_bitmask(rep)
        n_edges = len(edges)
        
        # Classify
        geo_class, geo_desc = classify_geometric_signature(vertices, edges)
        class_counts[geo_class] = class_counts.get(geo_class, 0) + 1
        
        sig_str = " · ".join(vertices + edge_terms)
        if not sig_str:
            sig_str = "1 (Polynomial)"
            
        if idx < 30:
            print(f"{key:<25} | {r_norm:<12.2f} | {n_edges:<5d} | {geo_class:<12} | {sig_str}")
            
        report_rows.append({
            'rank': idx + 1,
            'key': key,
            'norm': r_norm,
            'edges': n_edges,
            'class': geo_class,
            'desc': geo_desc,
            'signature': sig_str
        })
        
    print("-" * 120)
    print("\nOrbits classification summary (Top 100):")
    for geo_class, count in class_counts.items():
        print(f"  {geo_class:<12} : {count} orbits")
        
    # ─── Write Markdown Report ───
    print(f"\nWriting audit report to {REPORT_PATH}...")
    with open(REPORT_PATH, 'w', encoding='utf-8') as f:
        f.write(f"# Relatório de Auditoria Orbital de $c_7(P_p)$ - {time.strftime('%Y-%m-%d')}\n\n")
        f.write("## 1. Estabilidade do Rank Espectral (PCA/SVD)\n\n")
        f.write("Avaliamos a dimensão do espaço residual após a projeção ortogonal dos 23 termos de base conhecidos (Polinômios, C5/Frobenius de peso 2, e Invariantes Verticais Torcidos). ")
        f.write("O rank residual estável indica o número de invariantes modulares de peso 4 independentes atuando na contagem:\n\n")
        
        f.write("| N (Primos) | Tolerância | Rank da Base | Dimensão Residual (W5 Invariants) |\n")
        f.write("| :---: | :---: | :---: | :---: |\n")
        for n, tol, r_base, r_res in stability_report:
            f.write(f"| {n} | {tol:e} | {r_base} | {r_res} |\n")
        f.write("\n")
        
        f.write("## 2. Classificação Geométrica das Top 100 Órbitas Residuais\n\n")
        f.write("Distribuição das principais órbitas por categoria geométrica induzida pelas arestas ativas do subgrafo $K_5$:\n\n")
        for geo_class, count in class_counts.items():
            f.write(f"- **{geo_class}**: {count} órbitas\n")
        f.write("\n")
        
        f.write("### Detalhes das Top 30 Órbitas Residuais:\n\n")
        f.write("| Rank | Chave da Órbita | Norma do Resíduo | Arestas | Classe | Assinatura Analítica |\n")
        f.write("| :---: | :--- | :---: | :---: | :--- | :--- |\n")
        for row in report_rows[:30]:
            f.write(f"| {row['rank']} | `{row['key']}` | {row['norm']:.2f} | {row['edges']} | {row['class']} | `{row['signature']}` |\n")
            
        f.write("\n## 3. Conclusões e Próximos Passos Aritméticos\n\n")
        f.write("1. **Validação da Dimensão Residual**: Se o rank residual estabilizar ao aumentar N, os invariantes de peso 4 estão estatisticamente isolados.\n")
        f.write("2. **Cruzamento de Motivos**: As órbitas classificadas como `GSp4/genus2` e `Rankin` direcionam quais famílias geométricas (Siegel vs. Rankin-Selberg triplo) devem ser calculadas analiticamente.\n")
        f.write("3. **Busca de Coeficientes**: LLL será disparado utilizando apenas os invariantes construídos com base nestas assinaturas dominantes.\n")

    print("DONE! Audit completed successfully.")

if __name__ == "__main__":
    main()
