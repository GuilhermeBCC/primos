import urllib.request
import re
import json
import time

labels = [
    "7.3.b.a",
    "8.3.d.a",
    "12.3.c.a",
    "12.3.d.a",
    "16.3.c.a",
    "16.3.f.a",
    "20.3.d.a",
    "24.3.h.a",
    "25.3.c.a",
    "27.3.b.b",
    "32.3.c.a",
    "36.3.d.a",
    "48.3.g.a",
    "64.3.d.a",
    "108.3.c.b",
    "108.3.d.a",
    "128.3.d.c",
    "144.3.g.a",
    "288.3.g.a",
    "432.3.g.a",
    "576.3.h.a",
    "576.3.h.b"
]

def get_primes(limit):
    primes = []
    is_prime = [True] * (limit + 1)
    for p in range(2, limit + 1):
        if is_prime[p]:
            primes.append(p)
            for i in range(p*p, limit + 1, p):
                is_prime[i] = False
    return primes

primes = get_primes(1200)

all_data = {}

for label in labels:
    url = f"https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/download_qexp/{label}"
    print(f"Downloading {label}...")
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            content = response.read().decode('utf-8')
        
        # Extract aps_data
        # Typically looks like: aps_data = [[-2], [3], ...] or similar.
        # But wait! Some might be in number fields, e.g. [[1, 0], [0, 1]] etc.
        # Let's find the line matching aps_data = ...
        match = re.search(r'aps_data\s*=\s*(.*)', content)
        if not match:
            print(f"  Failed to find aps_data in {label}")
            continue
        
        aps_data_str = match.group(1).strip()
        # Parse it with json
        # Since it is a python list of lists (or numbers), json.loads might work if we replace brackets or trailing stuff.
        # Let's clean it up (sometimes it spans multiple lines, or has comments)
        # Let's get the text between the first [ and the corresponding matching ] of aps_data.
        # A simple stack-based parser to get the matching brackets
        start_idx = content.find('aps_data')
        eq_idx = content.find('=', start_idx)
        bracket_start = content.find('[', eq_idx)
        
        stack = []
        bracket_end = -1
        for idx in range(bracket_start, len(content)):
            char = content[idx]
            if char == '[':
                stack.append('[')
            elif char == ']':
                stack.pop()
                if not stack:
                    bracket_end = idx
                    break
        
        if bracket_end == -1:
            print(f"  Failed to parse brackets in {label}")
            continue
        
        aps_data_str = content[bracket_start:bracket_end+1]
        
        # Replace python-specific values if any (none expected in simple integer lists, but might have 'a' if coefficient field is not Q)
        # Wait, if coefficient field is Q, it is list of lists of length 1, e.g. [[-2], [3], ...]
        # If coefficient field is K, it might be [[1, 0], [0, 1], ...] or similar.
        # Let's parse with json.loads
        aps_data = json.loads(aps_data_str)
        
        # Convert to real numbers or complex/algebraic representation.
        # Since we only want to check linear relations, if it's over Q, the element is just the integer.
        # If it's over a number field, the eigenvalues are algebraic integers.
        # Let's see: what defining polynomial does it use?
        match_poly = re.search(r'poly_data\s*=\s*(.*)', content)
        poly_data = []
        if match_poly:
            # Parse poly_data
            poly_start = content.find('poly_data')
            poly_eq = content.find('=', poly_start)
            p_bracket_start = content.find('[', poly_eq)
            p_stack = []
            p_bracket_end = -1
            for idx in range(p_bracket_start, len(content)):
                char = content[idx]
                if char == '[':
                    p_stack.append('[')
                elif char == ']':
                    p_stack.pop()
                    if not p_stack:
                        p_bracket_end = idx
                        break
            if p_bracket_end != -1:
                poly_data = json.loads(content[p_bracket_start:p_bracket_end+1])
        
        # If poly_data is [0, 1], then defining polynomial is x (i.e. field Q), and each elt in aps_data is [val] where val is a real integer.
        # If poly_data has length > 2 (e.g. x^2 + 1 or similar), it is a number field.
        # Let's map each prime to a list of its coefficient components.
        # Or let's just keep the raw aps_data components and we can linearize them as separate features!
        # This is incredibly powerful because if the eigenvalue is a + b*sqrt(d), we can treat 'a' and 'b' as two separate real features!
        # Because any linear relation over the coefficients of the number field is a linear relation over their components!
        # Yes! For each prime p, if ap is [c0, c1, ...], we can create features: ap_0, ap_1, etc.
        # This is mathematically absolutely correct!
        
        p_map = {}
        for i in range(min(len(primes), len(aps_data))):
            p = primes[i]
            p_map[p] = aps_data[i]
        
        all_data[label] = {
            'poly_data': poly_data,
            'eigenvalues': p_map
        }
        print(f"  Successfully loaded {label} (poly: {poly_data})")
        time.sleep(0.5)
    except Exception as e:
        print(f"  Error loading {label}: {e}")

# Save to a json file
with open('all_modular_eigenvalues.json', 'w') as f:
    json.dump(all_data, f, indent=2)

print("\nDone!")
