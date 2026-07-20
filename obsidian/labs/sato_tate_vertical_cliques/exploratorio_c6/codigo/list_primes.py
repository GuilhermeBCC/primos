import json

with open('genus2_data.json') as f:
    d1 = json.load(f)
with open('genus2_extended.json') as f:
    d2 = json.load(f)

print("genus2_data primes:", [r['p'] for r in d1['results']])
print("genus2_extended primes:", [r['p'] for r in d2['results']])
