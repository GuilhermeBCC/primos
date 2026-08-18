import json

with open('full_wh_extended.json') as f:
    data = json.load(f)

print("Keys:", data.keys() if isinstance(data, dict) else "List")
if isinstance(data, dict):
    results = data.get('results', [])
else:
    results = data

print("Number of results in full_wh_extended:", len(results))
primes = [r['p'] for r in results]
print("Primes:", primes)
