import json

with open('full_wh_extended.json') as f:
    data = json.load(f)

print("Keys in root:", data.keys())
results = data['results']
print("Number of results:", len(results))
print("First result keys:", results[0].keys())
print("First result values:")
for k, v in results[0].items():
    print(f"  {k}: {v}")
