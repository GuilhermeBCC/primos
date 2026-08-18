import json
import numpy as np

# Load genus 2 data
with open('genus2_data.json') as f:
    g2data = json.load(f)

with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

c6_map = {d['p']: d for d in c6data}

results = g2data['results']
n = len(results)

ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
c4gs = np.array([c6_map[r['p']].get('c4_gamma', 0) for r in results], dtype=np.float64)

T6_keys = ['T6a', 'T6b', 'T6c', 'T6d', 'T6e', 'T6f', 'T6g', 'T6h', 'T6i']
T6_vals = {k: np.array([r[k] for r in results], dtype=np.float64) for k in T6_keys}

K = 393216
target = K * c4gs

base_feats = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us, 'u^2': us**2,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us
}

# Let's try to fit with the base features ONLY first, and see what the residual is.
# Base features: p^4, p^3, p^2, p, 1, u*p, u, T5 (8 features)
# Wait, for n=7 we can only use at most 6 features to have 1 df.
# Let's try 5 base features: p^4, p^3, p^2, p, 1
# And let's see the residual of base only:
X_base = np.column_stack([base_feats['p^4'], base_feats['p^3'], base_feats['p^2'], base_feats['p'], base_feats['1']])
c_base, _, _, _ = np.linalg.lstsq(X_base, target, rcond=None)
resid_base = target - X_base @ c_base
max_r_base = np.max(np.abs(resid_base))
print(f"Base only (5 features) max|r| = {max_r_base:.2f}")

print("\nAdding T6 candidate:")
for k in T6_keys:
    for t6_mod in ['', '*p', '*u']:
        if t6_mod == '':
            t6_val = T6_vals[k]
            t6_name = k
        elif t6_mod == '*p':
            t6_val = T6_vals[k] * ps
            t6_name = f"{k}*p"
        elif t6_mod == '*u':
            t6_val = T6_vals[k] * us
            t6_name = f"{k}*u"
        
        X = np.column_stack([X_base, t6_val])
        c, _, _, _ = np.linalg.lstsq(X, target, rcond=None)
        pred = X @ c
        resid = target - pred
        max_r = np.max(np.abs(resid))
        print(f"  {t6_name:<10}: max|r|={max_r:>12.2f} (diff={max_r_base - max_r:>12.2f})")
