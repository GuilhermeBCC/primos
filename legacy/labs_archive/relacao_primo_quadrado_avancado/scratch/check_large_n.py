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

def get_ln_A(n, primes):
    limit = 2 * n
    sqrt_limit = math.sqrt(limit)
    ln_A = 0.0
    for p in primes:
        if p > sqrt_limit:
            break
        v_p = 0
        p_pow = p
        while p_pow <= limit:
            v_p += (limit // p_pow) - 2 * (n // p_pow)
            p_pow *= p
        ln_A += v_p * math.log(p)
    return ln_A

def eta(s):
    s_mp = mpmath.mpf(s)
    z = mpmath.zeta(s_mp)
    return float((1.0 - 2.0**(1.0 - s)) * z)

def refined_formula(x):
    # Asymptotic expansion:
    # ln(A_n) \approx (0.5 + eta(0.5)) * sqrt(x) + x^(1/3)*eta(1/3) - 0.5 * x^(1/4) + x^(1/5)*eta(1/5) + x^(1/7)*eta(1/7) ...
    c1 = 0.5 + eta(0.5)
    term_1_2 = c1 * math.sqrt(x)
    term_1_3 = eta(1.0/3.0) * (x**(1.0/3.0))
    term_1_4 = -0.5 * (x**(1.0/4.0))
    term_1_5 = eta(1.0/5.0) * (x**(1.0/5.0))
    term_1_7 = eta(1.0/7.0) * (x**(1.0/7.0))
    term_1_9 = eta(1.0/9.0) * (x**(1.0/9.0))
    term_1_11 = eta(1.0/11.0) * (x**(1.0/11.0))
    
    return term_1_2 + term_1_3 + term_1_4 + term_1_5 + term_1_7 + term_1_9 + term_1_11

def main():
    print("=== LARGE SCALE REFINED ASYMPTOTIC EXPANSION ===")
    # We will test up to n = 10^11
    # sqrt(2 * 10^11) = 447213.59
    max_p_limit = 500000
    print(f"Sieving primes up to {max_p_limit}...")
    primes = sieve_primes(max_p_limit)
    print(f"Sieved {len(primes)} primes.")
    
    print(f"{'n':12} | {'sqrt(2n)':12} | {'Empirical':18} | {'Refined Theo':18} | {'Diff':12} | {'Rel Error':12}")
    print("-" * 100)
    
    # We can test for n = 10^6, 10^7, 10^8, 10^9, 10^10, 10^11
    for exponent in [6, 7, 8, 9, 10, 11]:
        n = 10**exponent
        x = 2 * n
        emp = get_ln_A(n, primes)
        theo = refined_formula(x)
        diff = emp - theo
        rel_err = diff / emp if emp != 0 else 0
        print(f"10^{exponent:2d}       | {math.sqrt(x):12.2f} | {emp:18.4f} | {theo:18.4f} | {diff:12.4f} | {rel_err:12.6%}")

if __name__ == '__main__':
    main()
