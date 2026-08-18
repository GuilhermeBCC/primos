import json
import numpy as np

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

# Base features
base_features = {
    'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p': us*ps, 'u': us, 'u^2': us**2
}

# Cross modular features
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
        mod_features[f"{label}_{comp}*u"] = ap * us

# Combine all features
all_features = {}
all_features.update(base_features)
all_features.update(mod_features)

fnames = list(all_features.keys())
X = np.column_stack([all_features[k] for k in fnames])

# Forward selection algorithm
selected_indices = []
remaining_indices = list(range(len(fnames)))

current_residual = W3.copy()

print(f"Starting Forward Selection (Target: W3, n={n} data points, total features={len(fnames)})")
print("-" * 80)

for step in range(1, 35): # select up to 34 features
    best_idx = -1
    best_rss = float('inf')
    best_resid = None
    
    for idx in remaining_indices:
        trial_indices = selected_indices + [idx]
        X_trial = X[:, trial_indices]
        
        # Fit
        c, _, _, _ = np.linalg.lstsq(X_trial, W3, rcond=None)
        trial_resid = W3 - X_trial @ c
        rss = np.sum(trial_resid**2)
        
        if rss < best_rss:
            best_rss = rss
            best_idx = idx
            best_resid = trial_resid
            
    selected_indices.append(best_idx)
    remaining_indices.remove(best_idx)
    
    # Compute the max absolute residual
    max_resid = np.max(np.abs(best_resid))
    print(f"Step {step:2d}: Added '{fnames[best_idx]}' -> RSS = {best_rss:12.2f}, Max |resid| = {max_resid:10.2f}")
    
    # Check if max residual is very small
    if max_resid < 1.0:
        print("\nEXACT FIT REACHED!")
        break

X_active = X[:, selected_indices]
c_active, _, _, _ = np.linalg.lstsq(X_active, W3, rcond=None)

print("\nFinal selected features and coefficients:")
for idx, coef in zip(selected_indices, c_active):
    print(f"  {fnames[idx]:<30}: {coef:>18.6f}")
