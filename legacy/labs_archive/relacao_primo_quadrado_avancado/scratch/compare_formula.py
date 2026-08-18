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
    # s is a float or mpmath type
    # eta(s) = (1 - 2^(1-s)) * zeta(s)
    s_mp = mpmath.mpf(s)
    z = mpmath.zeta(s_mp)
    return float((1.0 - 2.0**(1.0 - s)) * z)

def theoretical_formula(x, max_j=15):
    # S_1(x) = 0.5 * sqrt(x)
    # S_j(x) = x^(1/j) * eta(1/j)
    term1 = 0.5 * math.sqrt(x)
    term2 = math.sqrt(x) * eta(0.5)
    total = term1 + term2
    
    for j in range(3, max_j + 1):
        total += (x**(1.0 / j)) * eta(1.0 / j)
    return total

def main():
    print("=== COMPARISON: EMPIRICAL vs THEORETICAL FORMULA ===")
    max_n = 5000000
    primes = sieve_primes(int(math.sqrt(2 * max_n)) + 10)
    
    print(f"{'n':8} | {'sqrt(2n)':10} | {'Empirical ln(A)':15} | {'Theoretical':15} | {'Diff':10} | {'Rel Error':10}")
    print("-" * 80)
    for n in [1000, 5000, 10000, 50000, 100000, 500000, 1000000, 2000000, 5000000]:
        x = 2 * n
        emp = get_ln_A(n, primes)
        theo = theoretical_formula(x)
        diff = emp - theo
        rel_err = diff / emp if emp != 0 else 0
        print(f"{n:8d} | {math.sqrt(x):10.2f} | {emp:15.4f} | {theo:15.4f} | {diff:10.4f} | {rel_err:10.6%}")

if __name__ == '__main__':
    main()
