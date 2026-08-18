import urllib.request
import re

def fetch_and_print_dimensions(name, url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Cookie': 'human=1'})
    try:
        with urllib.request.urlopen(req) as r:
            html = r.read().decode('utf-8')
            
        print(f"\n============================================================")
        print(f"Dimensions for {name} ({url})")
        print(f"============================================================")
        
        # Look for the dimension table or text about ring generators
        text = re.sub('<[^<]+?>', '', html)
        lines = [line.strip() for line in text.split('\n') if line.strip()]
        
        # Let's search for lines containing 'weight 3' or 'dimension' or 'ring of'
        found = False
        for i, line in enumerate(lines):
            if 'dimension' in line.lower() or 'weight 3' in line.lower() or 'generators' in line.lower():
                # Print 20 lines around it
                start = max(0, i - 2)
                end = min(len(lines), i + 25)
                print(f"--- Context around line {i} ---")
                for j in range(start, end):
                    print(f"  {lines[j]}")
                found = True
                print()
        if not found:
            print("No dimension table found in the text.")
    except Exception as e:
        print(f"Error fetching {name}: {e}")

def main():
    groups = {
        'Gamma0_3': 'https://www.lmfdb.org/ModularForm/GSp/Q/Gamma0_3/',
        'Gamma0_4': 'https://www.lmfdb.org/ModularForm/GSp/Q/Gamma0_4/',
        'Kp': 'https://www.lmfdb.org/ModularForm/GSp/Q/Kp/'
    }
    for name, url in groups.items():
        fetch_and_print_dimensions(name, url)

if __name__ == "__main__":
    main()
