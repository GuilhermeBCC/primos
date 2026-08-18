import numpy as np

# T6_twisted values for the 10 primes
primes = [97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
T6_twisted = np.array([2396, -1440, -6104, -6804, 1668, 8208, -5672, 15720, 11568, -17476], dtype=np.float64)

# eta6 coefficients (coefficients of q^k where p = 4k + 1)
# Let's compute them using the same method as check_eta6.py
def compute_eta6_coeffs(limit):
    max_m = int(np.sqrt(2 * limit)) + 2
    jacobi = np.zeros(limit)
    for m in range(max_m):
        idx = m * (m + 1) // 2
        if idx < limit:
            val = (-1)**m * (2*m + 1)
            jacobi[idx] = val
            
    eta6 = np.zeros(limit)
    for i in range(limit):
        if jacobi[i] == 0:
            continue
        for j in range(limit - i):
            eta6[i+j] += jacobi[i] * jacobi[j]
    return eta6

eta6_all = compute_eta6_coeffs(100)
eta6 = np.array([eta6_all[(p-1)//4] for p in primes], dtype=np.float64)

print(f"{'p':>3} | {'T6_twisted':>10} | {'eta6':>6} | {'Ratio':>8}")
print("-" * 35)
for i, p in enumerate(primes):
    ratio = T6_twisted[i] / eta6[i] if eta6[i] != 0 else np.nan
    print(f"{p:>3} | {T6_twisted[i]:>10.1f} | {eta6[i]:>6.1f} | {ratio:>8.4f}")

print()
print(f"Correlation: {np.corrcoef(T6_twisted, eta6)[0,1]:.6f}")
