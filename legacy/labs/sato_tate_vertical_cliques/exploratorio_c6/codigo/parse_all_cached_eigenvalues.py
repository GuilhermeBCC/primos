import json
import os
import re

steps = {
    "20.3.d.a": 625,
    "24.3.h.a": 629,
    "8.3.d.a": 679,
    "12.3.c.a": 681,
    "12.3.d.a": 683,
    "27.3.b.b": 685,
    "36.3.d.a": 687,
    "48.3.g.a": 689,
    "108.3.c.b": 691,
    "108.3.d.a": 693,
    "144.3.g.a": 695,
    "128.3.d.c": 697
}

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

for label, step in steps.items():
    fpath = f"C:\\Users\\guilh\\.gemini\\antigravity\\brain\\11899bd8-8011-418b-b1d1-f62b19114c30\\.system_generated\\steps\\{step}\\content.md"
    if not os.path.exists(fpath):
        print(f"File not found: {fpath}")
        continue
    
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract aps_data
    # We search specifically for the definition line "aps_data = ["
    match = re.search(r'aps_data\s*=\s*\[', content)
    if not match:
        print(f"Failed to find aps_data = [ in {label} cache")
        continue
    
    bracket_start = match.end() - 1 # This is the index of the '['
    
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
        print(f"Failed to parse brackets in {label} cache")
        continue
    
    aps_data_str = content[bracket_start:bracket_end+1]
    aps_data = json.loads(aps_data_str)
    
    p_map = {}
    for i in range(min(len(primes), len(aps_data))):
        p = primes[i]
        p_map[p] = aps_data[i]
        
    all_data[label] = {
        'eigenvalues': p_map
    }
    print(f"Parsed {label} with {len(p_map)} primes")

with open('all_cached_eigenvalues.json', 'w') as f:
    json.dump(all_data, f, indent=2)
print("Done!")
