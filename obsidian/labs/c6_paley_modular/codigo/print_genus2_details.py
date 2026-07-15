import json

with open('genus2_data.json') as f:
    data = json.load(f)

results = data['results']
print("Keys of results[0]:", list(results[0].keys()))
print("Details of results[0]:")
for k, v in results[0].items():
    print(f"  {k}: {str(v)[:300]}")
