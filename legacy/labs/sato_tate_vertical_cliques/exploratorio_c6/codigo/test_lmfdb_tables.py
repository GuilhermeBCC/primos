import urllib.request
import json

tables = ['mf_newforms', 'mf_hecke', 'cmf_newforms', 'cmf_hecke', 'modular_forms', 'newforms', 'hecke']

for table in tables:
    url = f"https://www.lmfdb.org/api/{table}/?limit=1"
    print(f"Trying {url}...")
    try:
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
        )
        with urllib.request.urlopen(req) as response:
            content = response.read().decode('utf-8')
            # Try parsing as JSON
            data = json.loads(content)
            print(f"  Success! Keys: {list(data.keys())}")
            if 'data' in data and len(data['data']) > 0:
                print(f"  Sample data keys: {list(data['data'][0].keys())}")
    except Exception as e:
        print(f"  Error: {e}")
