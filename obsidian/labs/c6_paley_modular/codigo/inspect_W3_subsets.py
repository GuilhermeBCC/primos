import json

with open('W3_subsets.json') as f:
    data = json.load(f)

subsets = data['W3_subsets']
print("Length of subsets:", len(subsets))
print("First 50 subsets:", subsets[:50])
