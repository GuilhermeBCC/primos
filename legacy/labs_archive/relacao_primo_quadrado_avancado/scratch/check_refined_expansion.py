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
    
    return term_1_2 + term_1_3 + term_1_4 + term_1_5 + term_1_7 + term_1_9

def main():
    print("=== REFINED ASYMPTOTIC EXPANSION VERIFICATION ===")
    max_n = 20000000
    # Sieve primes up to sqrt(2 * max_n)
    primes = sieve_primes(int(math.sqrt(2 * max_n)) + 10)
    
    print(f"{'n':10} | {'sqrt(2n)':10} | {'Empirical':15} | {'Refined Theo':15} | {'Diff':10} | {'Rel Error':10}")
    print("-" * 90)
    
    for n in [10000, 50000, 100000, 500000, 1000000, 5000000, 10000000, 20000000]:
        x = 2 * n
        emp = get_ln_A(n, primes)
        theo = refined_formula(x)
        diff = emp - theo
        rel_err = diff / emp if emp != 0 else 0
        print(f"{n:10d} | {math.sqrt(x):10.2f} | {emp:15.4f} | {theo:15.4f} | {diff:10.4f} | {rel_err:10.6%}")

if __name__ == '__main__':
    main()
