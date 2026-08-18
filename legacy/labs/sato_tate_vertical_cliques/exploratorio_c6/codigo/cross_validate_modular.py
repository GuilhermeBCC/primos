#!/usr/bin/env python3
import json
import numpy as np

def main():
    with open('c6_data_corrected.json') as f:
        c6data = json.load(f)

    with open('all_cached_eigenvalues.json') as f:
        moddata = json.load(f)

    # Filter for primes >= 97
    entries = [d for d in c6data if d['p'] >= 97]
    n = len(entries)

    ps = np.array([d['p'] for d in entries], dtype=np.float64)
    c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
    us = np.array([d['u'] for d in entries], dtype=np.float64)

    # W3 sum
    L0_sum = -2*ps**3 + 29*ps**2 - 138*ps + 214
    L3_sum = -4*us*ps + 8*us
    W3 = 16384*c4gs - L0_sum - L3_sum

    # Base features (including degree 4)
    base_features = {
        'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
        'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us, 'u^2*p': us**2*ps, 'u^2': us**2, 'u^3': us**3
    }

    # Modular features (including degree 4)
    mod_features = {}
    for label, data in moddata.items():
        eigenvals = data['eigenvalues']
        sample_key = list(eigenvals.keys())[0]
        sample_val = eigenvals[sample_key]
        d = len(sample_val)
        
        for comp in range(d):
            ap_vals = []
            for p in ps:
                p_str = str(int(p))
                if p_str in eigenvals:
                    ap_vals.append(eigenvals[p_str][comp])
                else:
                    ap_vals.append(0.0)
            ap = np.array(ap_vals, dtype=np.float64)
            
            mod_features[f"{label}_{comp}"] = ap
            mod_features[f"{label}_{comp}*p"] = ap * ps
            mod_features[f"{label}_{comp}*p^2"] = ap * ps**2
            mod_features[f"{label}_{comp}*p^3"] = ap * ps**3
            mod_features[f"{label}_{comp}*u"] = ap * us
            mod_features[f"{label}_{comp}*u*p"] = ap * us * ps
            mod_features[f"{label}_{comp}*u*p^2"] = ap * us * ps**2
            mod_features[f"{label}_{comp}*u^2"] = ap * us**2

    all_features = {}
    all_features.update(base_features)
    all_features.update(mod_features)

    fnames = list(all_features.keys())
    X = np.column_stack([all_features[k] for k in fnames])

    # Train on first 24 primes, test on last 10 primes
    train_idx = list(range(24))
    test_idx = list(range(24, 34))

    X_train = X[train_idx, :]
    W3_train = W3[train_idx]

    X_test = X[test_idx, :]
    W3_test = W3[test_idx]

    print("=" * 70)
    print("STEPWISE SELECTION WITH TRAIN-TEST CV FOR CROSS-MODULAR FEATURES")
    print("=" * 70)
    print(f"Train primes (24): {[int(ps[i]) for i in train_idx]}")
    print(f"Test primes  (10): {[int(ps[i]) for i in test_idx]}")
    print()

    selected_indices = []
    remaining_indices = list(range(len(fnames)))
    
    # We can select up to 18 features (for 24 training data points)
    max_steps = 18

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
        
        X_train_sel = X_train[:, selected_indices]
        c, _, _, _ = np.linalg.lstsq(X_train_sel, W3_train, rcond=None)
        
        train_resid = W3_train - X_train_sel @ c
        train_max_resid = np.max(np.abs(train_resid))
        
        X_test_sel = X_test[:, selected_indices]
        test_resid = W3_test - X_test_sel @ c
        test_max_resid = np.max(np.abs(test_resid))
        
        feat_name = fnames[best_idx]
        print(f"{step:<5d} | {feat_name:<30} | {train_max_resid:<15.6f} | {test_max_resid:<15.6f}")

if __name__ == "__main__":
    main()
