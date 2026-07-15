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
    
    max_j = int(math.log2(limit)) + 1
    emp_vals = {j: 0.0 for j in range(1, max_j + 1)}
    
    for p in primes:
        if p > sqrt_limit:
            break
        p_pow = p
        j = 1
        while p_pow <= limit:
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
    
    print("n,sqrt(2n),x^(1/4),S1_emp,S1_theo,S1_diff,S1_diff/x^(1/4),S2_emp,S2_theo,S2_diff,S2_diff/x^(1/4)")
    
    eta_05 = eta(0.5)
    
    for n in [10000, 50000, 100000, 500000, 1000000, 2000000, 5000000]:
        x = 2 * n
        emp = analyze_components(n, primes)
        
        S1_emp = emp[1]
        S1_theo = 0.5 * math.sqrt(x)
        S1_diff = S1_emp - S1_theo
        
        S2_emp = emp[2]
        S2_theo = math.sqrt(x) * eta_05
        S2_diff = S2_emp - S2_theo
        
        x_14 = x**0.25
        
        print(f"{n:7d},{math.sqrt(x):8.2f},{x_14:6.2f},{S1_emp:10.2f},{S1_theo:10.2f},{S1_diff:10.2f},{S1_diff/x_14:10.4f},{S2_emp:10.2f},{S2_theo:10.2f},{S2_diff:10.2f},{S2_diff/x_14:10.4f}")

if __name__ == '__main__':
    main()
