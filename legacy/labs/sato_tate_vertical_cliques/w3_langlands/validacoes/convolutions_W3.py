#!/usr/bin/env python3
import os
import json
import numpy as np
from itertools import combinations
from fractions import Fraction

# Paths to data from sato_tate_vertical_cliques/exploratorio_c6
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C6_PATH = os.path.join(BASE_DIR, "c6_data_corrected.json")
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")
CROSS_TERMS_PATH = os.path.join(BASE_DIR, "cross_terms_data.json")

def load_data():
    with open(C6_PATH) as f:
        c6_data = json.load(f)
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    with open(CROSS_TERMS_PATH) as f:
        ct_data = json.load(f)
    return c6_data, g2_data, ct_data

def run_regression_search():
    c6_data, g2_data, ct_data = load_data()
    
    # Map for easy lookup
    c6_map = {d['p']: d for d in c6_data}
    g2_results = g2_data['results']
    ct_results = {r['p']: r for r in ct_data['results']}
    
    # 1. Fit W3 from the full 33 primes to extract it
    entries33 = [d for d in c6_data if d['c6'] > 0]
    n33 = len(entries33)
    ps33 = np.array([d['p'] for d in entries33], dtype=float)
    c4gs33 = np.array([d.get('c4_gamma', 0) for d in entries33], dtype=float)
    us33 = np.array([d['u'] for d in entries33], dtype=float)
    M2tw33 = np.array([d['M2_twisted'] for d in entries33], dtype=float)
    T5s33 = M2tw33 + (ps33 - 3)
    
    X33 = np.column_stack([ps33**4, ps33**3, ps33**2, ps33, np.ones(n33),
                            us33*ps33**2, us33*ps33, us33, us33**2, T5s33])
    c33, _, _, _ = np.linalg.lstsq(X33, c4gs33, rcond=None)
    
    # 2. Extract W3 and candidate features for the common primes in g2_data
    primes = [r['p'] for r in g2_results]
    n = len(primes)
    
    W3 = []
    features_dict = {}
    
    # Initialize lists
    feat_names = [
        "S_a2", "S_chi_a2", "S_edge_a2", "S_vert_a2", "S_chi3_a2", "S_a1a2", "S_chi_a1a2",
        "CT1", "CT2", "CT3", "CT4", "CT5", "CT6", "CT7", "CT8", "CT9", "CT10", "T6b"
    ]
    for fn in feat_names:
        features_dict[fn] = []
        
    for r in g2_results:
        p = r['p']
        d = c6_map[p]
        c4g = d.get('c4_gamma', 0)
        u = d['u']
        T5 = r['T5']
        
        # Calculate W3
        x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
        W3_val = c4g - x @ c33
        W3.append(W3_val)
        
        # Genus-2 features
        features_dict["S_a2"].append(r["S_a2"])
        features_dict["S_chi_a2"].append(r["S_chi_a2"])
        features_dict["S_edge_a2"].append(r["S_edge_a2"])
        features_dict["S_vert_a2"].append(r["S_vert_a2"])
        features_dict["S_chi3_a2"].append(r["S_chi3_a2"])
        features_dict["S_a1a2"].append(r["S_a1a2"])
        features_dict["S_chi_a1a2"].append(r["S_chi_a1a2"])
        
        # Cross-term features (from ct_results)
        ctr = ct_results[p]
        features_dict["CT1"].append(ctr["CT1"])
        features_dict["CT2"].append(ctr["CT2"])
        features_dict["CT3"].append(ctr["CT3"])
        features_dict["CT4"].append(ctr["CT4"])
        features_dict["CT5"].append(ctr["CT5"])
        features_dict["CT6"].append(ctr["CT6"])
        features_dict["CT7"].append(ctr["CT7"])
        features_dict["CT8"].append(ctr["CT8"])
        features_dict["CT9"].append(ctr["CT9"])
        features_dict["CT10"].append(ctr["CT10"])
        features_dict["T6b"].append(ctr["T6b"])
        
    # Convert lists to numpy arrays
    W3 = np.array(W3)
    ps = np.array(primes, dtype=float)
    
    for fn in feat_names:
        features_dict[fn] = np.array(features_dict[fn], dtype=float)
        
    # Add normalized features (by p)
    norm_names = ["S_a2", "S_chi_a2", "S_edge_a2", "S_vert_a2", "S_chi3_a2", "S_a1a2", "S_chi_a1a2",
                  "CT1", "CT2", "CT3", "CT4", "CT5", "CT6", "CT7", "CT8", "CT9", "CT10"]
    for fn in norm_names:
        features_dict[f"{fn}/p"] = features_dict[fn] / ps
        features_dict[f"{fn}/p^2"] = features_dict[fn] / (ps**2)
        
    all_keys = list(features_dict.keys())
    
    print(f"Data: {n} primes, p = {min(primes)}..{max(primes)}")
    print(f"Number of base features to search: {len(all_keys)}")
    print()
    
    # Exhaustive search for subsets of size 1 to 4
    best_combo = None
    min_resid = 999999.0
    best_k = 0
    best_names = ""
    
    for k in range(1, 5):
        for combo in combinations(all_keys, k):
            X = np.column_stack([features_dict[name] for name in combo] + [np.ones(n)])
            c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
            resid = np.max(np.abs(W3 - X @ c))
            if resid < min_resid:
                min_resid = resid
                best_combo = (combo, c)
                best_k = k
                best_names = "+".join(combo)
                
    # Print results
    print("=" * 60)
    print("BEST COMBINATION FOUND IN SEARCH:")
    print("=" * 60)
    print(f"Size k: {best_k}")
    print(f"Features: {best_names}")
    print(f"Max absolute residual: {min_resid:.6f}")
    print()
    
    status = "INCONCLUSIVO"
    if min_resid < 0.5:
        status = "PASSOU"
        print("EXACT FORMULA FOUND!")
        combo, coefs = best_combo
        for name, coef in zip(list(combo) + ["const"], coefs):
            fr = Fraction(coef).limit_denominator(100000)
            print(f"  {coef:>18.10f} * {name}  approx  {fr}")
    else:
        status = "FALHOU"
        print("NO EXACT FORMULA FOUND IN SEARCH OF SIZE <= 4.")
        print(f"  Best residual was: {min_resid:.4f}")
        
    print("\n" + "="*50)
    print("[VALIDACAO]")
    print("hipotese: O invariante W3(p) pode ser expresso como combinacao linear de somas de Frobenius de genus-2 e cross-terms.")
    print("arquivo_teorico: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\teorias\\langlands_rosetta_stone.md")
    print("arquivo_teste: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\validacoes\\convolutions_W3.py")
    print(f"entrada: {n} primos com dados de genus-2 e cross-terms")
    print("resultado_esperado: residual maximo < 0.5")
    print(f"resultado_obtido: residual maximo = {min_resid:.4f} com combo: {best_names}")
    print(f"status: {status}")
    print("nivel_rigor: R2")
    print(f"observacoes: A busca de tamanho <= 4 foi executada com sucesso sobre todas as somas de genus-2 e cross-terms.")
    print("="*50)

if __name__ == "__main__":
    run_regression_search()
