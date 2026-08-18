import json
import numpy as np

def legendre(a, p):
    return pow(a, (p - 1) // 2, p) if a % p != 0 else 0

def get_trace(x, p):
    # E_x: y^2 = z(z-1)(z-x)
    # Trace of Frobenius a_x is -sum_{z=0}^{p-1} legendre(z(z-1)(z-x), p)
    # Let's compute it.
    val = 0
    for z in range(p):
        term = (z * (z - 1) * (z - x)) % p
        val += legendre(term, p)
    return -val

def compute_all_moments(p):
    a_vals = []
    chi_vals = []
    for x in range(2, p):
        ax = get_trace(x, p)
        chi = legendre(x, p)
        if chi == 1:
            chi_val = 1
        elif chi == p-1 or chi == -1: # wait, pow can return p-1
            chi_val = -1
        else:
            chi_val = 0
        a_vals.append(ax)
        chi_vals.append(chi_val)
    
    a_vals = np.array(a_vals, dtype=np.float64)
    chi_vals = np.array(chi_vals, dtype=np.float64)
    
    T5 = np.sum(chi_vals * a_vals**2)
    M2 = np.sum(a_vals**2)
    M3_tw = np.sum(chi_vals * a_vals**3)
    M3 = np.sum(a_vals**3)
    M4_tw = np.sum(chi_vals * a_vals**4)
    M4 = np.sum(a_vals**4)
    
    return {
        'T5_calc': T5,
        'M2_calc': M2,
        'M3_tw_calc': M3_tw,
        'M3_calc': M3,
        'M4_tw_calc': M4_tw,
        'M4_calc': M4
    }

# Let's test on p = 5, 13, 17, 29, 37, 41
for p in [5, 13, 17, 29, 37, 41]:
    res = compute_all_moments(p)
    print(f"p={p}:")
    for k, v in res.items():
        print(f"  {k}: {v}")
