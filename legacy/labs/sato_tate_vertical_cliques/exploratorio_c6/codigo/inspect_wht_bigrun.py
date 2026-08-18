import json

with open('wht_bigrun.json') as f:
    data = json.load(f)

print("Keys:", data.keys())
print("Number of results:", len(data['results']))
primes = [r['p'] for r in data['results']]
print("Primes:", primes)
