import json

# Define the prime sequence
# Let's write a simple prime generator to match index to prime
def get_primes(limit):
    primes = []
    is_prime = [True] * (limit + 1)
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(p*p, limit + 1, p):
                is_prime[i] = False
    return primes

primes = get_primes(1200)

# We know the aps_data arrays from the downloaded Sage scripts:
# 20.3.d.a
aps_data_20 = [-2, 4, -5, -4, 0, 0, 0, 0, 44, -22, 0, 0, 62, -76, -4, 0, 0, -58, 116, 0, 0, 0, -76, -142, 122, 44, -124, 38, 0, 236, 0, 0, 0, 278, 0, 0, 164, -244, 0, 0, -358, 0, 0, 0, 0, 0, -436, 356, -262, 0, 0, 302, 0, 0, 284, 38, 0, 0, -418, -316, 0, 596, 0, 0, 0, 0, 0, 116, -22, 0, 0, -724, 0, 0, 44, -202, 0, -478, -802, 0, -778, 0, 0, 0, -796, 398, 0, 842, 764, -124, 0, -484, 0, 0, -916, -982, 722, 164, 362, -1084, 0, 1124, 158, 0, 0, 1076, 0, 0, -418, -964, 0, 0, 0, 0, -1138, 404, 956, 0, 0, -298, 0, 0, -556, 0, 902, 698, 0, 1436, 0, 0, 764, 0, 0, 242, -1342, 0, 116, 0, 1298, 0, 662, -1396, 596, 1478, 0, 0, 0, 0, -1636, 0, -1618, -1276, -964, 1796, 0, 0, -562, 0, -118, -1804, 0, -244, 0, 0, 284, 0, 0]

# 24.3.h.a
aps_data_24 = [-2, 3, 2, -10, -10, 0, 0, 0, 0, 50, 38, 0, 0, 0, 0, -94, -10, 0, 0, 0, 50, -58, 134, 0, -190, -190, -10, 86, 0, 0, 230, -250, 0, 0, 290, -298, 0, 0, 0, -46, 230, 0, 0, 290, 194, -202, 0, 230, -346, 0, 0, 0, -382, 470, 0, 0, -430, -58, 0, 0, 0, 386, 0, 0, 530, -334, 0, -190, -106, 0, 0, 0, 710, 0, 0, 0, -190, 0, 0, -718, -730, 0, 0, -670, 278, 86, 0, 530, 530, -250, -634, 0, -970, 470, 0, 0, 1010, 0, 0, 0, 0, 914, 326, 0, 0, 290, -874, 0, 0, -1198, -730, 0, 0, 0, 1238, 0, 0, 0, -1006, -730, 0, -190, 1346, 1334, 0, 50, 0, 0, -1450, 0, 0, 0, -1402, 0, 0, -862, 1154, 0, -1294, 0, 0, -670, 470, -1546, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 662, 0, 1490, -430, -1306, 0, 1910, -1930, 0, 0, 1382, 0]

# Construct maps from prime to ap
map_20 = {primes[i]: aps_data_20[i] for i in range(min(len(primes), len(aps_data_20)))}
map_24 = {primes[i]: aps_data_24[i] for i in range(min(len(primes), len(aps_data_24)))}

print("Loaded eigenvalues for:")
print(f"  20.3.d.a: {len(map_20)} primes, max prime = {max(map_20.keys())}")
print(f"  24.3.h.a: {len(map_24)} primes, max prime = {max(map_24.keys())}")

# Save to a json file
with open('modular_eigenvalues.json', 'w') as f:
    json.dump({'20.3.d.a': map_20, '24.3.h.a': map_24}, f, indent=2)
