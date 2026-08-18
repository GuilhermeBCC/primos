import urllib.request

url = "https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/download_qexp/8.3.d.a"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as r:
    text = r.read().decode('utf-8')

print("Length of text:", len(text))
print("First 2000 chars:")
print(text[:2000])
