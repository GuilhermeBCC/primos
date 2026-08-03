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
    
    hyp_data = None
    if os.path.exists(HYP_PATH):
        with open(HYP_PATH) as f:
            hyp_data = json.load(f)
            
    return c6_data, g2_data, ct_data, hyp_data

def main():
    c6_data, g2_data, ct_data, hyp_data = load_data()
    
    c6_map = {d['p']: d for d in c6_data}
    g2_results = g2_data['results']
    ct_results = {r['p']: r for r in ct_data['results']}
    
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
    
    # 2. Extract W3 and candidate features for the common primes
    primes = [r['p'] for r in g2_results]
    n = len(primes)
    
    W3 = []
    features_dict = {}
    
    ps = np.array(primes, dtype=float)
    us = []
    T5s = []
    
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
        us.append(u)
        T5s.append(T5)
        
    W3 = np.array(W3)
    us = np.array(us, dtype=float)
    T5s = np.array(T5s, dtype=float)
    
    # Initialize base feature groups
    features_dict['p^4'] = ps**4
    features_dict['p^3'] = ps**3
    features_dict['p^2'] = ps**2
    features_dict['p'] = ps
    features_dict['1'] = np.ones(n)
    features_dict['u*p^2'] = us*ps**2
    features_dict['u*p'] = us*ps
    features_dict['u'] = us
    features_dict['u^2'] = us**2
    features_dict['T5'] = T5s
    features_dict['T5*p'] = T5s*ps
    features_dict['T5*u'] = T5s*us
    
    # Add Genus-2 features (including new linear and non-linear a1/a2 invariants)
    g2_keys = ["S_a1", "S_chi_a1", "S_edge_a1", "S_vert_a1", "S_chi3_a1", "S_a1_sq", "S_chi_a1_sq", "S_a1_cube", "S_chi_a1_cube",
               "S_a2", "S_chi_a2", "S_edge_a2", "S_vert_a2", "S_chi3_a2", "S_a1a2", "S_chi_a1a2",
               "S_a2_sq", "S_chi_a2_sq", "S_a1_sq_a2", "S_chi_a1_sq_a2", "S_a1_quad", "S_chi_a1_quad"]
    for k in g2_keys:
        features_dict[k] = np.array([r[k] for r in g2_results], dtype=float)
        
    # Add Cross-term features
    ct_keys = ["CT1", "CT2", "CT3", "CT4", "CT5", "CT6", "CT7", "CT8", "CT9", "CT10", "T6b"]
    for k in ct_keys:
        features_dict[k] = np.array([ct_results[p][k] for p in primes], dtype=float)
        
    # Add normalized versions by p
    all_keys_to_norm = g2_keys + ct_keys
    for k in all_keys_to_norm:
        features_dict[f"{k}/p"] = features_dict[k] / ps
        features_dict[f"{k}/p^2"] = features_dict[k] / (ps**2)
        features_dict[f"{k}*u"] = features_dict[k] * us
        
    # Add hypergeometric features if available
    if hyp_data:
        for k, v_list in hyp_data['hypergeometric'].items():
            matched_vals = []
            for p in primes:
                idx = hyp_data['primes'].index(p)
                matched_vals.append(v_list[idx])
            features_dict[k] = np.array(matched_vals, dtype=float)
            features_dict[f"{k}/p"] = features_dict[k] / ps
            features_dict[f"{k}*u"] = features_dict[k] * us
            
    fnames = list(features_dict.keys())
    X = np.column_stack([features_dict[k] for k in fnames])
    
    # Split: 14 train (p = 97..241), 5 test (p = 257..293)
    train_idx = list(range(14))
    test_idx = list(range(14, 19))
    
    X_train = X[train_idx, :]
    W3_train = W3[train_idx]
    
    X_test = X[test_idx, :]
    W3_test = W3[test_idx]
    
    print("=" * 70)
    print("STEPWISE SELECTION WITH TRAIN-TEST CROSS-VALIDATION")
    print("=" * 70)
    print(f"Train primes (14): {[primes[i] for i in train_idx]}")
    print(f"Test primes  (5):  {[primes[i] for i in test_idx]}")
    print()
    
    selected_indices = []
    remaining_indices = list(range(len(fnames)))
    
    # We can select up to 12 features to avoid collinearity and rank deficiency on 14 training samples
    max_steps = 12
    
    print(f"{'Step':<5} | {'Added Feature':<30} | {'Train Max |Res|':<15} | {'Test Max |Res|':<15}")
    print("-" * 75)
    
    for step in range(1, max_steps + 1):
        best_idx = -1
        best_rss = float('inf')
        
        for idx in remaining_indices:
            trial_indices = selected_indices + [idx]
            X_train_trial = X_train[:, trial_indices]
            
            c, _, _, _ = np.linalg.lstsq(X_train_trial, W3_train, rcond=None)
            trial_resid = W3_train - X_train_trial @ c
            rss = np.sum(trial_resid**2)
            
            if rss < best_rss:
                best_rss = rss
                best_idx = idx
                
        selected_indices.append(best_idx)
        remaining_indices.remove(best_idx)
        
        # Fit on train with selected features
        X_train_sel = X_train[:, selected_indices]
        c, _, _, _ = np.linalg.lstsq(X_train_sel, W3_train, rcond=None)
        
        # Train residual
        train_resid = W3_train - X_train_sel @ c
        train_max_resid = np.max(np.abs(train_resid))
        
        # Test residual
        X_test_sel = X_test[:, selected_indices]
        test_resid = W3_test - X_test_sel @ c
        test_max_resid = np.max(np.abs(test_resid))
        
        feat_name = fnames[best_idx]
        print(f"{step:<5d} | {feat_name:<30} | {train_max_resid:<15.6f} | {test_max_resid:<15.6f}")

if __name__ == "__main__":
    main()
