import json

for fname in ['surface_traces.json', 'genus2_data.json', 'genus2_extended.json']:
    try:
        with open(fname) as f:
            data = json.load(f)
        print(f"File: {fname}")
        if isinstance(data, list):
            print(f"  Type: list, length: {len(data)}")
            if len(data) > 0:
                print(f"  Sample keys: {list(data[0].keys()) if isinstance(data[0], dict) else type(data[0])}")
                print(f"  Sample element: {str(data[0])[:200]}")
        elif isinstance(data, dict):
            print(f"  Type: dict, keys: {list(data.keys())}")
            for k in list(data.keys())[:3]:
                print(f"    Key '{k}': type {type(data[k])}, length {len(data[k]) if hasattr(data[k], '__len__') else 'N/A'}")
    except Exception as e:
        print(f"File: {fname} - Error: {e}")
