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
T5s = np.array([d['T5'] for d in entries], dtype=np.float64)

# Fit the base polynomial + T5 to get W3
X_base = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])

c_base, _, _, _ = np.linalg.lstsq(X_base, c4gs, rcond=None)
W3 = c4gs - X_base @ c_base

# Let's collect all modular features
mod_features = {}
for label, data in moddata.items():
    eigenvals = data['eigenvalues']
    # Let's find the dimensionality of the eigenvalues
    sample_key = list(eigenvals.keys())[0]
    sample_val = eigenvals[sample_key]
    d = len(sample_val)
    
    for comp in range(d):
        feat_name = f"{label}_{comp}"
        # Extract for each prime
        feat_vals = []
        for p in ps:
            p_str = str(int(p))
            if p_str in eigenvals:
                feat_vals.append(eigenvals[p_str][comp])
            else:
                feat_vals.append(0.0)
        mod_features[feat_name] = np.array(feat_vals, dtype=np.float64)

# Try regression with all modular features
feat_names = list(mod_features.keys())
X_mod = np.column_stack([mod_features[k] for k in feat_names])

# Run regression of W3 against the modular features
c_mod, _, _, _ = np.linalg.lstsq(X_mod, W3, rcond=None)
pred_mod = X_mod @ c_mod
resid_mod = W3 - pred_mod
max_r_mod = np.max(np.abs(resid_mod))

print("Regression of W3 against all components of the 12 weight 3 newforms:")
print(f"Number of modular features: {len(feat_names)}")
print(f"Max residual: {max_r_mod:.6f}")

print("\nTop coefficients:")
sorted_idx = np.argsort(np.abs(c_mod))[::-1]
for idx in sorted_idx:
    if np.abs(c_mod[idx]) > 0.001:
        print(f"  {feat_names[idx]}: {c_mod[idx]:.6f}")

# Let's print the actual values and the fit
print(f"\n{'p':>5} | {'W3':>8} | {'pred':>8} | {'resid':>8}")
print("-" * 38)
for i in range(n):
    print(f"{int(ps[i]):5} | {W3[i]:8.2f} | {pred_mod[i]:8.2f} | {resid_mod[i]:8.2f}")
