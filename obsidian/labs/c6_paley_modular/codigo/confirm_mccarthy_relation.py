import json
import numpy as np

def get_generator(p):
    for g in range(2, p):
        seen = set()
        for power in range(1, p):
            seen.add(pow(g, power, p))
        if len(seen) == p - 1:
            return g
    return None

def precompute_gauss_sums(p, gen):
    g_sums = np.zeros(p - 1, dtype=np.complex128)
    log_gen = np.zeros(p, dtype=np.int64)
    for power in range(p - 1):
        val = pow(gen, power, p)
        log_gen[val] = power
    
    add_char = np.exp(2j * np.pi * np.arange(p) / p)
    for m in range(p - 1):
        powers = (m * log_gen[1:]) % (p - 1)
        chi_vals = np.exp(2j * np.pi * powers / (p - 1))
        g_sums[m] = np.sum(chi_vals * add_char[1:])
    return g_sums

def compute_3F2(p, A1, A2, A3, g_sums):
    g_A1 = g_sums[A1]
    g_A2 = g_sums[A2]
    g_A3 = g_sums[A3]
    
    total = 0.0 + 0.0j
    for k in range(p - 1):
        g_1 = g_sums[(A1 + k) % (p - 1)]
        g_2 = g_sums[(A2 + k) % (p - 1)]
        g_3 = g_sums[(A3 + k) % (p - 1)]
        g_bar_chi = g_sums[(-k) % (p - 1)]
        
        chi_neg1 = (-1)**k
        term = (g_1 * g_2 * g_3) / (g_A1 * g_A2 * g_A3) * (-g_bar_chi**3) * chi_neg1
        total += term
        
    return -total / (p - 1)

# Let's test the relation between:
# 3F2(1/2, 1/10, 9/10; epsilon, epsilon | 1)_p  and  newform 20.3.d.a
# For p = 41 and 61 (where p = 1 mod 10)

with open('all_cached_eigenvalues.json') as f:
    moddata = json.load(f)

newform = "20.3.d.a"
eigenvals = moddata[newform]['eigenvalues']

print("Confirming Dawsey-McCarthy Conjecture (Weight 3 modular form 20.3.d.a and 3F2):")
print("=" * 80)

for p_int in [41, 61, 101, 241, 281]:
    p_str = str(p_int)
    if p_str not in eigenvals:
        continue
    
    gen = get_generator(p_int)
    g_sums = precompute_gauss_sums(p_int, gen)
    
    # 1/2, 1/10, 9/10 exponents
    A1 = (p_int - 1) // 2
    A2 = (p_int - 1) // 10
    A3 = 9 * (p_int - 1) // 10
    
    val_3F2 = compute_3F2(p_int, A1, A2, A3, g_sums).real
    ap = eigenvals[p_str][0]
    
    # Compute sign S20(p)
    # p = x^2 + y^2, x odd, y even. If 5 divides y, sign = +1, else (5 divides x) sign = -1.
    for x in range(1, p_int):
        if x * x > p_int:
            break
        y2 = p_int - x * x
        y = int(round(y2**0.5))
        if y * y == y2:
            if x % 2 == 0:
                x, y = y, x
            # Now x is odd, y is even
            if y % 5 == 0:
                sign = 1
            else:
                sign = -1
            break
            
    predicted_ap = sign * val_3F2
    print(f"p = {p_int:<3}:")
    print(f"  Calculated 3F2          = {val_3F2:12.6f}")
    print(f"  LMFDB eigenvalue a_p    = {ap:12.6f}")
    print(f"  Calculated sign S_20(p) = {sign:+d}")
    print(f"  Predicted a_p = S*3F2   = {predicted_ap:12.6f} (Match: {abs(predicted_ap - ap) < 1e-5})")
    print()
