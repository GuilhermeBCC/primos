import numpy as np
import math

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

def main():
    max_n = 2000000
    primes = sieve_primes(int(math.sqrt(2 * max_n)) + 10)
    # We only need primes up to sqrt(2 * max_n)
    
    print("n,sqrt(2n),ln(A_n),ratio")
    for n in [1000, 5000, 10000, 50000, 100000, 500000, 1000000, 2000000]:
        ln_A = get_ln_A(n, primes)
        sqrt_2n = math.sqrt(2 * n)
        ratio = ln_A / sqrt_2n
        print(f"{n:7d},{sqrt_2n:10.2f},{ln_A:10.2f},{ratio:10.6f}")

if __name__ == '__main__':
    main()
