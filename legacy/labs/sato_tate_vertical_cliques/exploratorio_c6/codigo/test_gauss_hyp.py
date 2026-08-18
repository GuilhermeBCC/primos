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
    # chi_exponent is k where chi(gen^a) = exp(2*pi*i * k * a / (p-1))
    g_sum = 0.0 + 0.0j
    for t in range(1, p):
        # find a such that gen^a = t mod p
        a = 0
        for temp_a in range(p-1):
            if pow(gen, temp_a, p) == t:
                a = temp_a
                break
        
        # Additive character: exp(2*pi*i * t / p)
        add_char = np.exp(2j * np.pi * t / p)
        # Multiplicative character
        mult_char = np.exp(2j * np.pi * chi_exponent * a / (p-1))
        
        g_sum += mult_char * add_char
    return g_sum

def compute_3F2(p, A1_exp, A2_exp, A3_exp, x, gen):
    # x is the argument (in this case 1)
    # A1, A2, A3 are exponents for the multiplicative characters
    # B1, B2 are trivial
    
    # Compute denominators: g(A1), g(A2), g(A3)
    g_A1 = compute_gauss_sum(p, A1_exp, gen)
    g_A2 = compute_gauss_sum(p, A2_exp, gen)
    g_A3 = compute_gauss_sum(p, A3_exp, gen)
    
    # We want to sum over all characters chi of order p-1
    total = 0.0 + 0.0j
    for k in range(p-1):
        # chi is represented by exponent k
        # g(A1 * chi)
        g_1 = compute_gauss_sum(p, (A1_exp + k) % (p-1), gen)
        g_2 = compute_gauss_sum(p, (A2_exp + k) % (p-1), gen)
        g_3 = compute_gauss_sum(p, (A3_exp + k) % (p-1), gen)
        
        # g(bar(chi))
        # bar(chi) has exponent -k mod (p-1)
        g_bar_chi = compute_gauss_sum(p, (-k) % (p-1), gen)
        
        # Since B1 = B2 = epsilon, g(bar(B_i * chi)) = g(bar(chi))
        # And g(bar(B_i)) = g(epsilon) = -1
        # So the term is (g(bar(chi)) / -1)^2 = g(bar(chi))^2
        
        # chi(-1) = exp(2*pi*i * k * (p-1)/2 / (p-1)) = exp(pi*i * k) = (-1)^k
        # chi(-1)^3 = (-1)^(3k) = (-1)^k
        chi_neg1 = (-1)**k
        
        # Find a such that gen^a = x mod p
        # For x=1, a=0, so chi(x) = chi(1) = 1
        chi_x = 1.0
        
        term = (g_1 * g_2 * g_3) / (g_A1 * g_A2 * g_A3) * (g_bar_chi**2) * chi_neg1 * chi_x
        total += term
        
    return -total / (p-1)

# Test for p = 41
p = 41
gen = get_generator(p)
print(f"Generator for p={p} is {gen}")
# Characters of order 2, 10, 10
# (p-1)/2 = 20
# (p-1)/10 = 4
A1 = 20
A2 = 4
A3 = 36
val_41 = compute_3F2(p, A1, A2, A3, 1, gen)
print(f"p=41, 3F2 value = {val_41}")
print(f"p=41, 3F2 real part = {val_41.real:.6f}")

# Test for p = 61
p = 61
gen = get_generator(p)
print(f"\nGenerator for p={p} is {gen}")
A1 = 30
A2 = 6
A3 = 54
val_61 = compute_3F2(p, A1, A2, A3, 1, gen)
print(f"p=61, 3F2 value = {val_61}")
print(f"p=61, 3F2 real part = {val_61.real:.6f}")
