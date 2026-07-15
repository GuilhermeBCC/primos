import urllib.request

url = "https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/?weight=3&count=100"
print(f"Fetching {url}...")
try:
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    )
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
    
    with open('lmfdb_weight3.html', 'w', encoding='utf-8') as f:
        f.write(html)
        
    print("Saved HTML to lmfdb_weight3.html")
    print("First 500 characters:")
    print(html[:500])
except Exception as e:
    print(f"Error: {e}")
