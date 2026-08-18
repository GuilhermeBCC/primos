import numpy as np

def compute_eta6_coeffs(limit):
    # eta(q) = q^(1/24) * prod (1 - q^n)
    # eta(q^4)^6 = q^(1/4) * prod (1 - q^(4n))^6
    # So we want the coefficients of prod (1 - x^n)^6
    # Let's compute the coefficients of prod (1 - x^n)^3 first (which is Jacobi's sum)
    # prod (1 - x^n)^3 = sum_{m=0}^inf (-1)^m (2m+1) x^(m(m+1)/2)
    # Then we square this polynomial.
    
    max_m = int(np.sqrt(2 * limit)) + 2
    jacobi = np.zeros(limit)
    for m in range(max_m):
        idx = m * (m + 1) // 2
        if idx < limit:
            val = (-1)**m * (2*m + 1)
            jacobi[idx] = val
            
    # Convolution to square it
    eta6 = np.zeros(limit)
    for i in range(limit):
        if jacobi[i] == 0:
            continue
        for j in range(limit - i):
            eta6[i+j] += jacobi[i] * jacobi[j]
            
    return eta6

limit = 500
eta6 = compute_eta6_coeffs(limit)

# Now the coefficients of eta(4tau)^6 are:
# a_n = eta6[k] if n = 4k + 1, else 0
# Let's verify for some primes p = 4k + 1
import json

with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

# Load get_all_W3 values
# We'll recompute W3 using the same formula
entries = [d for d in c6data if d['p'] >= 97]
ps = np.array([d['p'] for d in entries])
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries])
us = np.array([d['u'] for d in entries])
T5s = np.array([d['T5'] for d in entries])
n = len(entries)

X = np.column_stack([
    ps**4, ps**3, ps**2, ps, np.ones(n),
    us*ps**2, us*ps, us, us**2,
    T5s
])
c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
W3 = np.round(c4gs - X @ c).astype(int)

print(f"{'p':>5} | {'a':>3} {'b':>3} | {'W3':>6} | {'eta6':>6} | {'W3/eta6':>8}")
print("-" * 45)
for i in range(n):
    p = int(ps[i])
    k = (p - 1) // 4
    a_p = int(eta6[k]) if k < len(eta6) else 0
    a = entries[i]['a']
    b = entries[i]['b']
    ratio = W3[i] / a_p if a_p != 0 else np.nan
    print(f"{p:>5} | {a:>3} {b:>3} | {W3[i]:>6} | {a_p:>6} | {ratio:>8.4f}")
