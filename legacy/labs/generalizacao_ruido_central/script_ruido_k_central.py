import numpy as np
import matplotlib.pyplot as plt

def sieve_primes(limit):
    is_p = np.ones(limit + 1, dtype=bool)
    is_p[:2] = False
    for i in range(2, int(np.sqrt(limit)) + 1):
        if is_p[i]:
            is_p[i*i::i] = False
    return np.where(is_p)[0]

def val(n, p):
    res = 0
    while n > 0:
        n //= p
        res += n
    return res

def multinomial_val(n, k, p):
    return val(k * n, p) - k * val(n, p)

N = 10000
n_vals = np.arange(1, N + 1)
primes = sieve_primes(int(np.sqrt(6 * N)) + 10)

plt.figure(figsize=(10, 6))

for k in [2, 3, 4, 5, 6]:
    ln_A_n = np.zeros(N)
    for i, n in enumerate(n_vals):
        bound = int(np.sqrt(k * n))
        p_subset = primes[primes <= bound]
        # Sum over primes p <= sqrt(kn)
        val_sum = sum(multinomial_val(n, k, p) * np.log(p) for p in p_subset)
        ln_A_n[i] = val_sum
    
    x_axis = np.sqrt(k * n_vals)
    
    # We want to estimate C_k where ln A_n_mean ~ C_k * sqrt(kn).
    # Since ln A_n oscillates, let's take the moving average to extract the trend.
    window = max(10, N // 50)
    ln_A_n_smooth = np.convolve(ln_A_n, np.ones(window)/window, mode='valid')
    x_smooth = x_axis[window//2 - 1 : -window//2]
    
    if len(x_smooth) < len(ln_A_n_smooth):
        x_smooth = x_axis[window-1:]

    # C_k is the slope of ln A_n vs sqrt(kn)
    slope = ln_A_n_smooth[-1] / x_smooth[-1]
    
    plt.plot(x_smooth, ln_A_n_smooth, label=f'k={k}, C_k={slope:.4f}')
    print(f"k={k}: Estimated C_k = {slope:.4f}")

plt.xlabel('sqrt(kn)')
plt.ylabel('Smoothed ln A_n')
plt.title('Logarithmic Noise Block Growth for k-Multinomial')
plt.legend()
plt.grid(True)
plt.savefig('ruido_k_central.png')

