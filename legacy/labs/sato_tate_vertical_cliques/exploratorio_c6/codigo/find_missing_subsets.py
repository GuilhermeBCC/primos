import json

with open('W3_subsets.json') as f:
    data = json.load(f)

subsets = set(data['W3_subsets'])
all_subsets = set(range(16384))
missing = sorted(list(all_subsets - subsets))

print("Number of missing subsets:", len(missing))
print("Missing subsets:", missing)
