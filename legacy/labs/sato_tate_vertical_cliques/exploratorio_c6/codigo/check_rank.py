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

print("Shape of X:", X.shape)
rank = np.linalg.matrix_rank(X)
print("Rank of X:", rank)

# Let's solve using pinv
pinv_X = np.linalg.pinv(X)
c_pinv = pinv_X @ c4gs
resid_pinv = c4gs - X @ c_pinv
print("Max residual (pinv):", np.max(np.abs(resid_pinv)))

# Let's print the singular values of X
U, S, Vt = np.linalg.svd(X)
print("Singular values of X:")
for idx, val in enumerate(S):
    print(f"  {idx}: {val:.6e}")
