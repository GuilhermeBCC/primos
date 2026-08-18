import json
import numpy as np

with open('genus2_extended.json') as f:
    g2data = json.load(f)

results = g2data['results']
n = len(results)

ps = np.array([r['p'] for r in results], dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5s = np.array([r['T5'] for r in results], dtype=np.float64)

# We need the actual c4g for these 10 primes.
# Let's load c6_data_corrected.json to get c4_gamma
with open('c6_data_corrected.json') as f:
    c6data = json.load(f)
c6_map = {d['p']: d for d in c6data}

c4gs = np.array([c6_map[r['p']].get('c4_gamma', round(60*c6_map[r['p']]['c6']/(r['p']*(r['p']-1)))) for r in results], dtype=np.float64)

# Let's try different combinations of genus 2 traces:
# T6a, T6b, T6e, T6f
T6a = np.array([r['T6a'] for r in results], dtype=np.float64)
T6b = np.array([r['T6b'] for r in results], dtype=np.float64)
T6e = np.array([r['T6e'] for r in results], dtype=np.float64)
T6f = np.array([r['T6f'] for r in results], dtype=np.float64)

# Let's build a feature matrix X with some polynomial features + genus-2 traces.
# Since we have n=10, we can use up to 8 features.
# Let's try:
# X = [p^3, p^2, p, 1, u*p, u, T5, T6]
# Let's try each of T6a, T6b, T6e, T6f

for t6_name, t6_val in [('T6a', T6a), ('T6b', T6b), ('T6e', T6e), ('T6f', T6f)]:
    X = np.column_stack([
        ps**3, ps**2, ps, np.ones(n),
        us*ps, us,
        T5s,
        t6_val
    ])
    
    c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
    resid = c4gs - X @ c
    max_r = np.max(np.abs(resid))
    print(f"Using {t6_name:<5}: max|resid| = {max_r:12.6f}")

print("\nUsing multiple genus-2 traces:")
X_multi = np.column_stack([
    ps**2, ps, np.ones(n),
    us,
    T5s,
    T6b, T6f
])
c_multi, _, _, _ = np.linalg.lstsq(X_multi, c4gs, rcond=None)
resid_multi = c4gs - X_multi @ c_multi
print(f"Using T6b + T6f (7 features total): max|resid| = {np.max(np.abs(resid_multi)):.6f}")
print("Coefficients:")
names = ['p^2', 'p', '1', 'u', 'T5', 'T6b', 'T6f']
for nm, coef in zip(names, c_multi):
    print(f"  {nm:<10}: {coef:>18.6f}")
