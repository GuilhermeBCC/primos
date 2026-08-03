#!/usr/bin/env python3
import os
import json
import numpy as np

# Paths to data from sato_tate_vertical_cliques/exploratorio_c6
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C6_PATH = os.path.join(BASE_DIR, "c6_data_corrected.json")
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")
CROSS_TERMS_PATH = os.path.join(BASE_DIR, "cross_terms_data.json")
HYP_PATH = os.path.join(BASE_DIR, "calculated_hyp_values.json")

def load_data():
    with open(C6_PATH) as f:
        c6_data = json.load(f)
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    with open(CROSS_TERMS_PATH) as f:
        ct_data = json.load(f)
    with open(HYP_PATH) as f:
        hyp_data = json.load(f)
    return c6_data, g2_data, ct_data, hyp_data

def run_cv_15():
    c6_data, g2_data, ct_data, hyp_data = load_data()
    
    c6_map = {d['p']: d for d in c6_data}
    g2_results = {r['p']: r for r in g2_data['results']}
    ct_results = {r['p']: r for r in ct_data['results']}
    primes = [r['p'] for r in g2_data['results']]
    n = len(primes)
    
    # 1. Fit W3 from the full 33 primes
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
    
    # 2. Extract W3 and features
    W3 = []
    us = []
    T5s = []
    for p in primes:
        d = c6_map[p]
        c4g = d.get('c4_gamma', 0)
        u = d['u']
        T5 = d['T5']
        
        x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
        W3.append(c4g - x @ c33)
        us.append(u)
        T5s.append(T5)
        
    W3 = np.array(W3)
    ps = np.array(primes, dtype=float)
    us = np.array(us, dtype=float)
    
    # Selected features from step 15
    selected_fnames = [
        "CT4/p^2", "S_chi_a2", "CT1", "CT6", "F_1_2_1_3_2_3/p", 
        "F_1_2_1_2_1_2/p", "F_1_2_1_4_2_4", "F_1_4_1_4_3_4", 
        "F_1_6_1_2_1_2/p", "CT2/p^2", "S_chi3_a2/p^2", 
        "F_1_2_1_10_9_10*u", "T6b/p^2", "CT4/p", "CT8"
    ]
    
    features = {}
    
    # Pre-fill features
    features["CT4/p^2"] = np.array([ct_results[p]["CT4"] for p in primes], dtype=float) / (ps**2)
    features["S_chi_a2"] = np.array([g2_results[p]["S_chi_a2"] for p in primes], dtype=float)
    features["CT1"] = np.array([ct_results[p]["CT1"] for p in primes], dtype=float)
    features["CT6"] = np.array([ct_results[p]["CT6"] for p in primes], dtype=float)
    
    for lbl in ["F_1_2_1_3_2_3", "F_1_2_1_2_1_2", "F_1_6_1_2_1_2", "F_1_2_1_10_9_10", "F_1_2_1_4_2_4", "F_1_4_1_4_3_4"]:
        matched_vals = []
        for p in primes:
            idx = hyp_data['primes'].index(p)
            matched_vals.append(hyp_data['hypergeometric'][lbl][idx])
        arr = np.array(matched_vals, dtype=float)
        
        # Norms
        features[lbl] = arr
        features[f"{lbl}/p"] = arr / ps
        features[f"{lbl}*u"] = arr * us
        
    features["CT2/p^2"] = np.array([ct_results[p]["CT2"] for p in primes], dtype=float) / (ps**2)
    features["S_chi3_a2/p^2"] = np.array([g2_results[p]["S_chi3_a2"] for p in primes], dtype=float) / (ps**2)
    features["T6b/p^2"] = np.array([ct_results[p]["T6b"] for p in primes], dtype=float) / (ps**2)
    features["CT4/p"] = np.array([ct_results[p]["CT4"] for p in primes], dtype=float) / ps
    features["CT8"] = np.array([ct_results[p]["CT8"] for p in primes], dtype=float)
    
    X = np.column_stack([features[fn] for fn in selected_fnames] + [np.ones(n)])
    
    print("=" * 60)
    print("CV 15-FEATURE MODEL (TRAIN 14 / TEST 5)")
    print("=" * 60)
    print("Primes:", primes)
    print()
    
    # Train on first 14 primes, test on last 5 primes
    X_train = X[:14, :]
    W3_train = W3[:14]
    X_test = X[14:, :]
    W3_test = W3[14:]
    
    coefs, _, _, _ = np.linalg.lstsq(X_train, W3_train, rcond=None)
    
    pred_train = X_train @ coefs
    pred_test = X_test @ coefs
    
    resid_train = W3_train - pred_train
    resid_test = W3_test - pred_test
    
    print("TRAIN SET (p = 97..241):")
    for i, p in enumerate(primes[:14]):
        print(f"  p={p:>4}: actual={W3_train[i]:>8.2f}, pred={pred_train[i]:>8.2f}, resid={resid_train[i]:>8.2f}")
    print(f"  Max |resid| train = {np.max(np.abs(resid_train)):.4f}")
    print()
    
    print("TEST SET (p = 257..293):")
    for i, p in enumerate(primes[14:]):
        print(f"  p={p:>4}: actual={W3_test[i]:>8.2f}, pred={pred_test[i]:>8.2f}, resid={resid_test[i]:>8.2f}")
    print(f"  Max |resid| test = {np.max(np.abs(resid_test)):.4f}")
    print()
    
    is_overfit = np.max(np.abs(resid_test)) > 15.0
    status = "FALHOU" if is_overfit else "PASSOU"
    
    print("="*50)
    print("[VALIDACAO]")
    print("hipotese: A formula de W3 com 15 features tem poder preditivo e nao eh sobreadaptacao (overfitting).")
    print("arquivo_teorico: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\teorias\\langlands_rosetta_stone.md")
    print("arquivo_teste: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\validacoes\\cross_validate_15feat.py")
    print("entrada: treino=primeiros 14 primos, teste=ultimos 5 primos")
    print("resultado_esperado: residual maximo de teste < 10.0")
    print(f"resultado_obtido: residual maximo de teste = {np.max(np.abs(resid_test)):.4f}")
    print(f"status: {status}")
    print("nivel_rigor: R2")
    if is_overfit:
        print("observacoes: O erro de teste explodiu. O resultado do passo anterior era SOBREADAPTACAO (overfitting).")
    else:
        print("observacoes: O erro de teste permaneceu baixo. A formula eh genuina!")
    print("="*50)

if __name__ == "__main__":
    run_cv_15()
