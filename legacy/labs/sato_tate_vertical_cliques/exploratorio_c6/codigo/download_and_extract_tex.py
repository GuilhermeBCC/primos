import urllib.request
import tarfile
import os
import glob

url = "https://arxiv.org/src/2101.06303"
print(f"Downloading source from {url}...")
try:
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    )
    with urllib.request.urlopen(req) as response:
        content = response.read()
    
    # Save to source.tar.gz
    with open("source.tar.gz", "wb") as f:
        f.write(content)
    print("Downloaded successfully!")
    
    # Extract
    os.makedirs("paper_source", exist_ok=True)
    with tarfile.open("source.tar.gz", "r:gz") as tar:
        tar.extractall(path="paper_source")
    print("Extracted successfully!")
    
    # Search for files
    tex_files = glob.glob("paper_source/**/*.tex", recursive=True)
    print("Found tex files:", tex_files)
    
    for tf in tex_files:
        print(f"\nSearching in {tf}:")
        with open(tf, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
        for idx, line in enumerate(lines):
            if "20.3.d.a" in line or "24.3.h.a" in line:
                print(f"Line {idx+1}: {line.strip()}")
                # Print surrounding lines
                for j in range(max(0, idx-5), min(len(lines), idx+15)):
                    print(f"  {j+1}: {lines[j].strip()}")
except Exception as e:
    print("Error:", e)
