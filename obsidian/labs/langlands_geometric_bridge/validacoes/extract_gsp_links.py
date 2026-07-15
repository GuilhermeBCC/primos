import urllib.request
import re

def main():
    url = "https://www.lmfdb.org/ModularForm/GSp/Q/Gamma0_2/"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Cookie': 'human=1'})
    try:
        with urllib.request.urlopen(req) as r:
            html = r.read().decode('utf-8')
            
        print("LMFDB GSp Page Content:")
        print("="*60)
        # Strip simple HTML tags to see readable text
        text = re.sub('<[^<]+?>', '', html)
        lines = [line.strip() for line in text.split('\n') if line.strip()]
        for line in lines[180:280]:
            print(line)
            
        print("\nAll modular/GSp links on page:")
        print("="*60)
        links = re.findall(r'href="([^"]*)"', html)
        for link in sorted(list(set(links))):
            if 'GSp' in link or 'ModularForm' in link or 'siegel' in link:
                print(link)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
