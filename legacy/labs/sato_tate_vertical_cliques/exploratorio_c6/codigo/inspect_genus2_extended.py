import json

with open('genus2_extended.json') as f:
    data = json.load(f)

results = data['results']
print("Keys of results[0]:", list(results[0].keys()))
print("Details of first 2 results:")
for i in range(2):
    print(f"\nResult {i}:")
    for k, v in results[i].items():
        print(f"  {k}: {str(v)[:300]}")
