import json
import numpy as np

with open('c6_data_corrected.json') as f:
    data = json.load(f)

# Filter for primes >= 97
entries = [d for d in data if d['p'] >= 97]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
T5s = np.array([d['T5'] for d in entries], dtype=np.float64)

# Base fit with the same features as direct_formula.py (with u^2, u*p, etc.)
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])

c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
pred = X @ c
W3_raw = c4gs - pred
W3_int = np.round(W3_raw).astype(int)

print(f"{'p':>5} | {'c4g':>6} | {'W3_raw':>8} | {'W3_int':>6}")
print("-" * 38)
for i in range(n):
    print(f"{int(ps[i]):>5} | {int(c4gs[i]):>6} | {W3_raw[i]:>8.2f} | {W3_int[i]:>6}")
