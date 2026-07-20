import urllib.request

url = "https://www.lmfdb.org/api/mf_hecke_nf/?_limit=1"
try:
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    )
    with urllib.request.urlopen(req) as response:
        content = response.read().decode('utf-8')
    print("Content:")
    print(content[:500])
except Exception as e:
    print(f"Error: {e}")
