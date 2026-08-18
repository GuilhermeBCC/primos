import json

with open('calculated_hyp_values.json') as f:
    data = json.load(f)

primes = data['primes']
hyp = data['hypergeometric']

print("Primes:", primes[:5])
for lbl, vals in list(hyp.items())[:5]:
    print(f"{lbl}: {[round(v, 4) for v in vals[:5]]}")
