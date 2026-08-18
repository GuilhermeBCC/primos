import json
import numpy as np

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

for K in [1, 393216]:
    Kc4g = K * c4gs
    ck, _, _, _ = np.linalg.lstsq(X, Kc4g, rcond=None)
    pred_k = X @ ck
    resid_k = Kc4g - pred_k
    
    print(f"\n--- K = {K} ---")
    print("Coefficients:")
    for name, c_val in zip(feats, ck):
        print(f"  {name:<10}: {c_val:.4f} (dist from int: {abs(c_val - round(c_val)):.4f})")
    
    print("Residual (first 10):")
    for p_val, r_val in zip(ps[:10], resid_k[:10]):
        print(f"  p={int(p_val)}: {r_val:.4f} (dist from int: {abs(r_val - round(r_val)):.4f})")
