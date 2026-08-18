import json
import numpy as np

# Load full TS data
with open('full_TS_data.json') as f:
    data = json.load(f)

results = data['results']
primes = [r['p'] for r in results]
n = len(primes)

ps = np.array(primes, dtype=np.float64)
us = np.array([r['u'] for r in results], dtype=np.float64)
T5 = np.array([r['T5'] for r in results], dtype=np.float64)
c4g = np.array([r['c4g'] for r in results], dtype=np.float64)
T_all = np.array([r['T'] for r in results], dtype=np.float64)

# Separate into S < 16128 (genus 0 & 1) and S >= 16128 (genus 2)
T_g1_sum = np.sum(T_all[:, :16128], axis=1)
T_g2_sum = np.sum(T_all[:, 16128:], axis=1)

# Verify that T_g1_sum + T_g2_sum = 16384 * c4g
total_sum = T_g1_sum + T_g2_sum
c4g_scaled = 16384 * c4g
print("Verification: max|total_sum - 16384*c4g| =", np.max(np.abs(total_sum - c4g_scaled)))
print()

# Let's see the values of T_g2_sum and compare them with T_16383
T_16383 = T_all[:, 16383]

print(f"{'p':>3} | {'T_g2_sum':>10} | {'T_16383':>9} | {'Ratio':>8}")
print("-" * 40)
for i, p in enumerate(primes):
    ratio = T_g2_sum[i] / T_16383[i] if T_16383[i] != 0 else np.nan
    print(f"{p:>3} | {T_g2_sum[i]:>10.1f} | {T_16383[i]:>9.1f} | {ratio:>8.4f}")
print()

# Correlation of T_g2_sum with T_16383
print(f"Correlation of T_g2_sum with T_16383: {np.corrcoef(T_g2_sum, T_16383)[0,1]:.6f}")
