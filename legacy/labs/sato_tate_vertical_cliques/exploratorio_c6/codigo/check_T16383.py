import json
import numpy as np

# Load full TS data
with open('full_TS_data.json') as f:
    ts_data = json.load(f)

# Load genus 2 extended
with open('genus2_extended.json') as f:
    g2_data = json.load(f)

g2_results = g2_data['results']
primes = [r['p'] for r in g2_results]

ts_map = {r['p']: r for r in ts_data['results']}

# S = 16383 is the fully twisted subset (all 14 factors)
T_16383 = np.array([ts_map[p]['T'][16383] for p in primes], dtype=np.float64)

T6b = np.array([r['T6b'] for r in g2_results], dtype=np.float64)
T6f = np.array([r['T6f'] for r in g2_results], dtype=np.float64)
T5 = np.array([r['T5'] for r in g2_results], dtype=np.float64)

print("Correlation of T_16383 with:")
print(f"  T6b: {np.corrcoef(T_16383, T6b)[0,1]:.4f}")
print(f"  T6f: {np.corrcoef(T_16383, T6f)[0,1]:.4f}")
print(f"  T5:  {np.corrcoef(T_16383, T5)[0,1]:.4f}")
print()

# Let's print the values
print(f"{'p':>3} | {'T_16383':>9} | {'T6f':>7} | {'Ratio':>8}")
print("-" * 40)
for i, p in enumerate(primes):
    ratio = T_16383[i] / T6f[i] if T6f[i] != 0 else np.nan
    print(f"{p:>3} | {T_16383[i]:>9.1f} | {T6f[i]:>7.1f} | {ratio:>8.4f}")
