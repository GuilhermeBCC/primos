import json

with open('c6_data_corrected.json') as f:
    data = json.load(f)

primes = [d['p'] for d in data]
print("Primes in c6_data_corrected.json:", primes)
print("Length:", len(primes))
