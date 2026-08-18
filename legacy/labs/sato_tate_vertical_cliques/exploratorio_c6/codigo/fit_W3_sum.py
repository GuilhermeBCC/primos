import json
import numpy as np

# Load full TS data
with open('full_TS_data.json') as f:
    ts_data = json.load(f)

# Load genus 2 extended data
with open('genus2_extended.json') as f:
    g2_data = json.load(f)

ts_map = {r['p']: r for r in ts_data['results']}

results = g2_data['results']
primes = [r['p'] for r in results]
n = len(primes)

ps = np.array(primes, dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)
T_all = np.array([ts_map[p]['T'] for p in primes], dtype=np.float64)

X_L0 = np.column_stack([ps**4, ps**3, ps**2, ps, np.ones(n)])
X_L1 = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us * ps**2, us * ps, us, us**2
])

L0_subs, L1_subs, W3_subs = [], [], []
L0_sum = np.zeros(n)
L1_sum = np.zeros(n)
W3_sum = np.zeros(n)

TOL = 0.5
for S in range(16384):
    vals = T_all[:, S]
    c0, _, _, _ = np.linalg.lstsq(X_L0, vals, rcond=None)
    if np.max(np.abs(vals - X_L0 @ c0)) < TOL:
        L0_subs.append(S)
        L0_sum += vals
        continue
    c1, _, _, _ = np.linalg.lstsq(X_L1, vals, rcond=None)
    if np.max(np.abs(vals - X_L1 @ c1)) < TOL:
        L1_subs.append(S)
        L1_sum += vals
        continue
    W3_subs.append(S)
    W3_sum += vals

print(f"For {n} primes:")
print(f"  L0 subsets: {len(L0_subs)}")
print(f"  L1 subsets: {len(L1_subs)}")
print(f"  W3 subsets: {len(W3_subs)}")
print()

base_feats = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us, 'u^2': us**2,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us
}

T6_keys = ['T6a', 'T6b', 'T6e', 'T6f']
T6_vals = {k: np.array([r[k] for r in results], dtype=np.float64) for k in T6_keys}

# Let's check the size of W3_sum
print("W3_sum values:")
for p, w3 in zip(primes, W3_sum):
    print(f"  p={p}: {w3:.2f}")

fs = ['p^4', 'p^3', 'p^2', 'p', '1', 'u', 'T5']
print(f"\nFeatures: {fs}")
X_base = np.column_stack([base_feats[f] for f in fs])

# Base fit residual
c_base, _, _, _ = np.linalg.lstsq(X_base, W3_sum, rcond=None)
resid_base = W3_sum - X_base @ c_base
print(f"  Base only max|r| = {np.max(np.abs(resid_base)):.2f}")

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
        c, _, _, _ = np.linalg.lstsq(X, W3_sum, rcond=None)
        pred = X @ c
        resid = W3_sum - pred
        max_r = np.max(np.abs(resid))
        print(f"  {t6_name:<10}: max|r| = {max_r:>12.2f} (diff = {np.max(np.abs(resid_base)) - max_r:>12.2f})")
