import numpy as np

def get_generator(p):
    for g in range(2, p):
        # Check if g is a generator
        seen = set()
        for power in range(1, p):
            seen.add(pow(g, power, p))
        if len(seen) == p - 1:
            return g
    return None

def compute_gauss_sum(p, chi_exponent, gen):
    g_sum = 0.0 + 0.0j
    for t in range(1, p):
        a = 0
        for temp_a in range(p-1):
            if pow(gen, temp_a, p) == t:
                a = temp_a
                break
        add_char = np.exp(2j * np.pi * t / p)
        mult_char = np.exp(2j * np.pi * chi_exponent * a / (p-1))
        g_sum += mult_char * add_char
    return g_sum

def compute_3F2(p, A1_exp, A2_exp, A3_exp, x, gen):
    g_A1 = compute_gauss_sum(p, A1_exp, gen)
    g_A2 = compute_gauss_sum(p, A2_exp, gen)
    g_A3 = compute_gauss_sum(p, A3_exp, gen)
    
    total = 0.0 + 0.0j
    for k in range(p-1):
        g_1 = compute_gauss_sum(p, (A1_exp + k) % (p-1), gen)
        g_2 = compute_gauss_sum(p, (A2_exp + k) % (p-1), gen)
        g_3 = compute_gauss_sum(p, (A3_exp + k) % (p-1), gen)
        
        g_bar_chi = compute_gauss_sum(p, (-k) % (p-1), gen)
        
        # B1 = B2 = B3 = epsilon
        # So we have (g(bar(chi)) / g(epsilon))^3
        # g(epsilon) = -1, so the term is -g(bar(chi))^3
        
        chi_neg1 = (-1)**k
        chi_x = 1.0
        
        term = (g_1 * g_2 * g_3) / (g_A1 * g_A2 * g_A3) * (-g_bar_chi**3) * chi_neg1 * chi_x
        total += term
        
    return -total / (p-1)

# Test for p = 41
p = 41
gen = get_generator(p)
A1 = 20
A2 = 4
A3 = 36
val_41 = compute_3F2(p, A1, A2, A3, 1, gen)
print(f"p=41, 3F2 real part = {val_41.real:.6f}, imag = {val_41.imag:.6f}")

# Test for p = 61
p = 61
gen = get_generator(p)
A1 = 30
A2 = 6
A3 = 54
val_61 = compute_3F2(p, A1, A2, A3, 1, gen)
print(f"p=61, 3F2 real part = {val_61.real:.6f}, imag = {val_61.imag:.6f}")
