import json
import numpy as np

with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

with open('modular_eigenvalues.json') as f:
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

# Load modular form traces for the same primes
a_20 = np.array([moddata['20.3.d.a'][str(int(p))] for p in ps], dtype=np.float64)
a_24 = np.array([moddata['24.3.h.a'][str(int(p))] for p in ps], dtype=np.float64)

# Check correlations
corr_20 = np.corrcoef(W3, a_20)[0, 1]
corr_24 = np.corrcoef(W3, a_24)[0, 1]

print("Correlation of W3 with:")
print(f"  20.3.d.a: {corr_20:.6f}")
print(f"  24.3.h.a: {corr_24:.6f}")

# Let's run a regression of W3 against these two modular forms
X_mod = np.column_stack([a_20, a_24])
c_mod, _, _, _ = np.linalg.lstsq(X_mod, W3, rcond=None)
resid_mod = W3 - X_mod @ c_mod
max_r_mod = np.max(np.abs(resid_mod))

print(f"\nRegression coefficients:")
print(f"  20.3.d.a: {c_mod[0]:.6f}")
print(f"  24.3.h.a: {c_mod[1]:.6f}")
print(f"  Max residual: {max_r_mod:.6f}")

# Let's print the actual values side-by-side
print(f"\n{'p':>5} | {'W3':>8} | {'a_20':>6} | {'a_24':>6} | {'pred':>8} | {'resid':>8}")
print("-" * 55)
for i in range(n):
    pred = c_mod[0]*a_20[i] + c_mod[1]*a_24[i]
    print(f"{int(ps[i]):5} | {W3[i]:8.2f} | {int(a_20[i]):6} | {int(a_24[i]):6} | {pred:8.2f} | {resid_mod[i]:8.2f}")
