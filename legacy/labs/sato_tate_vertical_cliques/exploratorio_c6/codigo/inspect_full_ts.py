import json

with open('full_TS_data.json') as f:
    data = json.load(f)

print("Keys in root:", data.keys())
results = data['results']
print("Number of results in full_TS_data:", len(results))
print("Primes:", [r['p'] for r in results])
