import json

with open('all_cached_eigenvalues.json') as f:
    data = json.load(f)

for p in ["41", "61"]:
    print(f"p={p}: {data['20.3.d.a']['eigenvalues'].get(p)}")
