import urllib.request
import re

def main():
    url = "https://www.lmfdb.org/ModularForm/GSp/Q/Gamma0_3/"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Cookie': 'human=1'})
    try:
        with urllib.request.urlopen(req) as r:
            html = r.read().decode('utf-8')
            
        print("Raw HTML around 'Dimension table':")
        print("="*60)
        print("First 1000 chars of HTML:")
        print("="*60)
        print(html[:1000])
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
