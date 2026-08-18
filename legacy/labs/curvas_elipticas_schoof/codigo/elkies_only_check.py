"""
Check: can we use ONLY Elkies primes (l = 1 mod 3) for secp256k1 CRT?
This eliminates ALL Atkin primes (99.5% of the runtime).
"""
import math

def is_prime(n):
    if n < 2: return False
    if n < 4: return True
    if n % 2 == 0 or n % 3 == 0: return False
    i = 5
    while i*i <= n:
        if n % i == 0 or n % (i+2) == 0: return False
        i += 6
    return True

p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
bound = 4 * int(math.isqrt(p)) + 1  # Hasse bound
bits_needed = bound.bit_length()
print(f"p = {p}")
print(f"4*sqrt(p) bits needed: {bits_needed}")

# Collect Elkies primes (l = 1 mod 3)
elkies = [l for l in range(7, 500) if is_prime(l) and l % 3 == 1]
# Also include l=2,3,5 (fast Schoof)
base_primes = [2, 3, 5]

print(f"\nBase primes (fast Schoof): {base_primes}")
print(f"Elkies primes (l = 1 mod 3): {elkies[:30]}...")

# Find minimum set
product = 1
for l in base_primes:
    product *= l
print(f"\nBase product: {product} ({product.bit_length()} bits)")

used = list(base_primes)
for l in elkies:
    product *= l
    used.append(l)
    if product.bit_length() >= bits_needed:
        print(f"\nOK CRT product sufficient with {len(used)} primes (max l={l})")
        print(f"   Product: {product.bit_length()} bits >= {bits_needed} bits needed")
        break

print(f"\nFull Elkies prime list: {used}")
max_l = max(used)
print(f"Max l = {max_l}")
print(f"Max div poly degree: ({max_l}^2-1)/2 = {(max_l**2-1)//2}")

# Estimate memory for div polys
total_coeffs = sum((l**2)//2 for l in range(max_l + 3))
mem_mb = total_coeffs * 32 / 1e6
print(f"\nMemory estimate for all div polys up to {max_l+2}:")
print(f"  Total coefficients: {total_coeffs:,}")
print(f"  Memory: {mem_mb:.0f} MB")

# Compare with current approach (27 primes up to 103)
print("\n--- Comparison ---")
current_primes = [l for l in range(2, 104) if is_prime(l)]
print(f"Current: {len(current_primes)} primes, max l=103")
print(f"  Atkin primes (l=2 mod 3): {[l for l in current_primes if l > 3 and l % 3 == 2]}")
print(f"  Elkies primes (l=1 mod 3): {[l for l in current_primes if l > 3 and l % 3 == 1]}")
elkies_only = [l for l in used if l > 5 and l % 3 == 1]
print(f"\nNew Elkies-only: {len(used)} primes, max l={max_l}")
print(f"  Schoof (fast): [2, 3, 5]")
print(f"  Elkies (CM kernel): {elkies_only}")

# Estimate timing
print("\n--- Timing Estimate ---")
for l in elkies_only:
    kernel_deg = (l - 1) // 2
    psi_deg = (l**2 - 1) // 2
    # Frobenius mod h: 256 squarings of deg-kernel_deg polys
    # Each squaring: O(kernel_deg * log(kernel_deg)) with FFT
    est_time = kernel_deg**2 * 256 / 1e9  # very rough
    print(f"  l={l:3d}: kernel deg {kernel_deg:3d}, psi deg {psi_deg:5d}, est ~{est_time*1000:.1f}ms")

total_kernel_time = sum((((l-1)//2)**2 * 256 / 1e9) for l in elkies_only)
print(f"\nEstimated total Frobenius time: {total_kernel_time*1000:.0f}ms")
print(f"Estimated div poly build time: ~3-10s")
print(f"Estimated total: ~5-15s (vs current 265s)")
