import json
import numpy as np

# Load all c6 data
with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

# Load genus 2 extended
with open('genus2_extended.json') as f:
    g2data = json.load(f)

g2_results = g2data['results']
g2_primes = [r['p'] for r in g2_results]

# Get W3 for ALL primes (34 primes)
entries = [d for d in c6data if d['p'] >= 97]
n_all = len(entries)

ps_all = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs_all = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us_all = np.array([d['u'] for d in entries], dtype=np.float64)
T5s_all = np.array([d['T5'] for d in entries], dtype=np.float64)

X_all = np.column_stack([
    ps_all**4, ps_all**3, ps_all**2, ps_all, np.ones(n_all),
    us_all*ps_all**2, us_all*ps_all, us_all, us_all**2,
    T5s_all
])
c_all, _, _, _ = np.linalg.lstsq(X_all, c4gs_all, rcond=None)
W3_all = c4gs_all - X_all @ c_all

# Map W3 by prime
W3_map = {int(ps_all[i]): W3_all[i] for i in range(n_all)}

# Filter W3 for the 10 primes in g2
W3_g2 = np.array([W3_map[p] for p in g2_primes])

T6b = np.array([r['T6b'] for r in g2_results], dtype=np.float64)
T6f = np.array([r['T6f'] for r in g2_results], dtype=np.float64)

print("Correlation of W3 (from 34-prime fit) with:")
print(f"  T6b: {np.corrcoef(W3_g2, T6b)[0,1]:.4f}")
print(f"  T6f: {np.corrcoef(W3_g2, T6f)[0,1]:.4f}")
print()

# Show the actual values
print(f"{'p':>3} | {'W3':>7} | {'T6b':>7} | {'T6f':>7}")
print("-" * 34)
for i, p in enumerate(g2_primes):
    print(f"{p:>3} | {W3_g2[i]:>7.2f} | {T6b[i]:>7.1f} | {T6f[i]:>7.1f}")
print()

# Fit W3_g2 using constant + T6b
X_fit_b = np.column_stack([np.ones(len(g2_primes)), T6b])
c_b, _, _, _ = np.linalg.lstsq(X_fit_b, W3_g2, rcond=None)
res_b = W3_g2 - X_fit_b @ c_b
print(f"Fit with T6b: max|resid| = {np.max(np.abs(res_b)):.2f}")
print(f"  Coefficients: {c_b}")

# Fit W3_g2 using constant + T6f
X_fit_f = np.column_stack([np.ones(len(g2_primes)), T6f])
c_f, _, _, _ = np.linalg.lstsq(X_fit_f, W3_g2, rcond=None)
res_f = W3_g2 - X_fit_f @ c_f
print(f"Fit with T6f: max|resid| = {np.max(np.abs(res_f)):.2f}")
print(f"  Coefficients: {c_f}")
