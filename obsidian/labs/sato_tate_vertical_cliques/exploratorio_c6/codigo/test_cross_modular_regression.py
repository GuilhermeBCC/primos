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

# W3 sum as defined in analyze_W3_sum.py
L0_sum = -2*ps**3 + 29*ps**2 - 138*ps + 214
L3_sum = -4*us*ps + 8*us
W3 = 16384*c4gs - L0_sum - L3_sum

# Base features for W3 (up to degree 3, since W3 has degree 3)
base_features = {
    'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p': us*ps, 'u': us, 'u^2': us**2
}

# Modular features: for each modular form component, we create a_p * p^2, a_p * p, a_p * u, a_p
mod_features = {}
for label, data in moddata.items():
    eigenvals = data['eigenvalues']
    sample_key = list(eigenvals.keys())[0]
    sample_val = eigenvals[sample_key]
    d = len(sample_val)
    
    for comp in range(d):
        # Read the raw a_p
        ap_vals = []
        for p in ps:
            p_str = str(int(p))
            if p_str in eigenvals:
                ap_vals.append(eigenvals[p_str][comp])
            else:
                ap_vals.append(0.0)
        ap = np.array(ap_vals, dtype=np.float64)
        
        # Add the cross terms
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

print("Shape of X:", X.shape)
# Solve using lstsq
c, _, _, _ = np.linalg.lstsq(X, W3, rcond=None)
pred = X @ c
resid = W3 - pred
max_r = np.max(np.abs(resid))

print(f"Regression of W3 using {len(base_features)} base features and {len(mod_features)} cross-modular features:")
print(f"Max residual: {max_r:.6f}")

print("\nTop 20 coefficients:")
sorted_idx = np.argsort(np.abs(c))[::-1]
for idx in sorted_idx[:20]:
    if np.abs(c[idx]) > 1e-5:
        print(f"  {fnames[idx]:<30}: {c[idx]:>18.6f}")

# Let's see if the residual is small enough
if max_r < 1.0:
    print("\nEXACT FIT FOUND!")
    # Print the exact integers
    print("\nExact formula for W3:")
    for idx in sorted_idx:
        val = c[idx]
        if np.abs(val) > 0.01:
            print(f"  {round(val):+d} * {fnames[idx]}")
else:
    print("\nNot an exact fit yet.")
