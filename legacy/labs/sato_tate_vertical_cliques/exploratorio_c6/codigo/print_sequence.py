import json
import numpy as np
from math import gcd
from functools import reduce

with open('c6_data_corrected.json') as f:
    data = json.load(f)

entries = [d for d in data if d['c6'] > 0]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
M2tw = np.array([d['M2_twisted'] for d in entries], dtype=np.float64)
T5s = M2tw + (ps - 3)

feats = ['p^4', 'p^3', 'p^2', 'p', '1', 'u*p^2', 'u*p', 'u', 'u^2', 'T5']
X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])

K = 393216
Kc4g = K * c4gs
ck, _, _, _ = np.linalg.lstsq(X, Kc4g, rcond=None)
resid_k = Kc4g - X @ ck
W3k = np.round(resid_k).astype(int)
g = reduce(gcd, [abs(v) for v in W3k if v != 0])
W3_red = [v // g for v in W3k]

print(f"K = {K}, GCD = {g}")
print(f"{'p':>5} | {'W3':>15} | {'W3/g':>10}")
print("-" * 36)
for p_val, w3_val, w3_red_val in zip(ps, W3k, W3_red):
    print(f"{int(p_val):5d} | {w3_val:15d} | {w3_red_val:10d}")
