import json
import numpy as np

with open('c4gamma_patterns.json') as f:
    data = json.load(f)

primes = np.array(data['primes'], dtype=np.float64)
n = len(primes)

# Gaussian decomposition u
us = []
for p in primes:
    p_int = int(p)
    found = False
    for a in range(1, p_int):
        if a * a > p_int:
            break
        rem = p_int - a * a
        b = int(round(rem**0.5))
        if b * b == rem:
            if a % 2 == 0:
                a, b = b, a
            us.append(a**a - b**b) # Wait! u is a^2 - b^2, not a^a - b^b!
            # Let's fix that: u = a*a - b*b
            # In fact, let's just use:
            # u = a^2 - b^2
            # Let's calculate it:
            # us.append(a*a - b*b)
            # yes!
            found = True
            break
    if not found:
        us.append(0.0)

us = np.array(us, dtype=np.float64)

# Wait, let's load u from the results instead of recomputing
results = data['results']
# Let's verify primes match
for r, p in zip(results, primes):
    assert r['p'] == p

# Wait, the results don't have u, but we can load u from c6_data_corrected.json
with open('c6_data_corrected.json') as f:
    c6_data = json.load(f)
c6_map = {d['p']: d for d in c6_data}
us = np.array([c6_map[p]['u'] for p in primes], dtype=np.float64)
T5s = np.array([c6_map[p]['T5'] for p in primes], dtype=np.float64)

X_rich = np.column_stack([
    primes**4, primes**3, primes**2, primes, np.ones(n),
    us*primes**2, us*primes, us, us**2,
    T5s
])

poly_count = 0
non_poly_count = 0

print(f"{'Pattern #':<10} | {'Subsets':<15} | {'Status':<10} | {'Max Resid':<12}")
print("-" * 55)

for idx, pat in enumerate(data['patterns']):
    vals = np.array(pat['values'], dtype=np.float64)
    # Fit
    c, _, _, _ = np.linalg.lstsq(X_rich, vals, rcond=None)
    resid = np.max(np.abs(vals - X_rich @ c))
    
    if resid < 1e-2:
        status = "POLY"
        poly_count += len(pat['subsets'])
    else:
        status = "MODULAR"
        non_poly_count += len(pat['subsets'])
        
    print(f"Pat {idx:<6} | {len(pat['subsets']):<13} | {status:<10} | {resid:<12.4f}")

print("-" * 55)
print(f"Total subsets: {poly_count + non_poly_count}")
print(f"  Polynomial subsets: {poly_count}")
print(f"  Modular subsets: {non_poly_count}")
