import numpy as np
import math
import mpmath

def sieve_primes(limit):
    is_prime = [True] * (limit + 1)
    primes = []
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(2 * p, limit + 1, p):
                is_prime[i] = False
    return primes

def analyze_components(n, primes):
    limit = 2 * n
    sqrt_limit = math.sqrt(limit)
    
    # We want to measure:
    # S_j_emp = \sum_{p <= \min(\sqrt{2n}, (2n)^{1/j})} f(2n/p^j) \ln p
    # for j = 1, 2, 3, ...
    
    max_j = int(math.log2(limit)) + 1
    emp_vals = {j: 0.0 for j in range(1, max_j + 1)}
    
    for p in primes:
        if p > sqrt_limit:
            break
        
        # For this prime, compute its contribution to each j
        p_pow = p
        j = 1
        while p_pow <= limit:
            # f(limit / p_pow)
            f_val = (limit // p_pow) - 2 * (n // p_pow)
            if f_val > 0:
                emp_vals[j] += math.log(p)
            p_pow *= p
            j += 1
            
    return emp_vals

def eta(s):
    s_mp = mpmath.mpf(s)
    z = mpmath.zeta(s_mp)
    return float((1.0 - 2.0**(1.0 - s)) * z)

def main():
    max_n = 5000000
    primes = sieve_primes(int(math.sqrt(2 * max_n)) + 10)
    
    n = 5000000
    x = 2 * n
    emp_vals = analyze_components(n, primes)
    
    print(f"=== COMPONENT ANALYSIS FOR n = {n} (x = {x}, sqrt(x) = {math.sqrt(x):.2f}) ===")
    print(f"{'j':2} | {'Max p':10} | {'Empirical':12} | {'Theoretical':12} | {'Ratio Emp/Theo':15} | {'Theo Formula':25}")
    print("-" * 85)
    
    # For j = 1, max p is sqrt(x)
    j1_max_p = math.sqrt(x)
    j1_theo = 0.5 * math.sqrt(x)
    ratio_j1 = emp_vals[1] / j1_theo
    print(f"1  | {j1_max_p:10.2f} | {emp_vals[1]:12.4f} | {j1_theo:12.4f} | {ratio_j1:15.6f} | 0.5 * sqrt(x)")
    
    # For j = 2, max p is sqrt(x)
    j2_max_p = math.sqrt(x)
    j2_theo = math.sqrt(x) * eta(0.5)
    ratio_j2 = emp_vals[2] / j2_theo
    print(f"2  | {j2_max_p:10.2f} | {emp_vals[2]:12.4f} | {j2_theo:12.4f} | {ratio_j2:15.6f} | sqrt(x) * eta(0.5)")
    
    for j in range(3, 10):
        max_p = x**(1.0 / j)
        theo = (x**(1.0 / j)) * eta(1.0 / j)
        ratio = emp_vals[j] / theo if theo != 0 else 0
        print(f"{j:2d} | {max_p:10.2f} | {emp_vals[j]:12.4f} | {theo:12.4f} | {ratio:15.6f} | x^(1/{j}) * eta(1/{j})")

if __name__ == '__main__':
    main()
