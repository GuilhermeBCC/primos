import json
import numpy as np

with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

with open('all_cached_eigenvalues.json') as f:
    moddata = json.load(f)

entries = [d for d in c6data if d['p'] >= 97]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
T5s = np.array([d['T5'] for d in entries], dtype=np.float64)

# Base features
base_features = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us,
    'u^2*p': us**2*ps, 'u^2': us**2, 'u^3': us**3,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us,
}

# Modular features
mod_features = {}
for label, data in moddata.items():
    eigenvals = data['eigenvalues']
    sample_key = list(eigenvals.keys())[0]
    sample_val = eigenvals[sample_key]
    d = len(sample_val)
    
    for comp in range(d):
        feat_name = f"mod_{label}_{comp}"
        feat_vals = []
        for p in ps:
            p_str = str(int(p))
            if p_str in eigenvals:
                feat_vals.append(eigenvals[p_str][comp])
            else:
                feat_vals.append(0.0)
        mod_features[feat_name] = np.array(feat_vals, dtype=np.float64)

# Combine all features
all_features = {}
all_features.update(base_features)
all_features.update(mod_features)

fnames = list(all_features.keys())
X = np.column_stack([all_features[k] for k in fnames])

# Run regression
c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
pred = X @ c
resid = c4gs - pred
max_r = np.max(np.abs(resid))

print(f"Regression of c₄(Γ) using {len(base_features)} base features and {len(mod_features)} modular features:")
print(f"Total features: {len(fnames)}")
print(f"Max residual: {max_r:.6f}")

print("\nTop coefficients:")
sorted_idx = np.argsort(np.abs(c))[::-1]
for idx in sorted_idx:
    if np.abs(c[idx]) > 1e-6:
        print(f"  {fnames[idx]:<25}: {c[idx]:>18.6f}")
