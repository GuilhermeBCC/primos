import json

with open('genus2_extended.json') as f:
    data = json.load(f)

print("Keys in root:", data.keys())
results = data['results']
print("Number of results in genus2_extended:", len(results))
print("First entry:")
print(results[0])
