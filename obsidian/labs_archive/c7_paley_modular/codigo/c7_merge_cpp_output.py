#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_merge_cpp_output.py — Read C++ task log for p=353, extract the JSON payload,
and merge it into the global exp16_wht5_results.json results file.
"""
import os
import json

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
RESULTS_JSON_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
LOG_PATH = r"C:\Users\guilh\.gemini\antigravity\brain\b7a2ee62-3e5a-4035-8f9c-ba927c1bcc96\.system_generated\tasks\task-2230.log"

def decompose_prime(p):
    for a in range(1, int(p**0.5) + 1, 2):
        rem = p - a * a
        b = int(round(rem**0.5))
        if b > 0 and b * b == rem and b % 2 == 0:
            return a, b, a * a - b * b
    raise ValueError(f"Cannot decompose {p}")

def main():
    if not os.path.exists(LOG_PATH):
        print(f"Error: Log file not found at {LOG_PATH}")
        return
        
    print(f"Reading log file: {LOG_PATH}...")
    with open(LOG_PATH, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Find JSON bounds
    start_idx = content.find('{')
    end_idx = content.rfind('}')
    
    if start_idx == -1 or end_idx == -1 or end_idx < start_idx:
        print("Error: Could not locate valid JSON structure in the log file.")
        return
        
    json_str = content[start_idx:end_idx+1]
    
    try:
        res = json.loads(json_str)
        p = res['p']
        elapsed = res['elapsed']
        print(f"Successfully parsed C++ output for p={p} (calculated in {elapsed:.3f}s)")
    except Exception as e:
        print(f"Error parsing extracted JSON string: {e}")
        return
        
    # Merge into global JSON
    if not os.path.exists(RESULTS_JSON_PATH):
        print(f"Error: {RESULTS_JSON_PATH} not found.")
        return
        
    with open(RESULTS_JSON_PATH, 'r') as f:
        data = json.load(f)
        
    existing_primes = data.get('primes', [])
    existing_u = data.get('uValues', [])
    orbit_sums = data.get('orbitSums', {})
    
    if p in existing_primes:
        print(f"Prime {p} already exists in results. Skipping merge.")
        return
        
    a, b, u = decompose_prime(p)
    new_sums = res.get('orbitSums', {})
    
    existing_primes.append(p)
    existing_u.append(u)
    
    n_prev_primes = len(existing_primes) - 1
    
    # 1. Update existing orbits
    for key in list(orbit_sums.keys()):
        new_val = new_sums.get(key, 0.0)
        orbit_sums[key].append(new_val)
        
    # 2. Add any brand new orbits
    for key, val in new_sums.items():
        if key not in orbit_sums:
            orbit_sums[key] = [0.0] * n_prev_primes + [val]
            
    data['primes'] = existing_primes
    data['uValues'] = existing_u
    data['orbitSums'] = orbit_sums
    
    with open(RESULTS_JSON_PATH, 'w') as f:
        json.dump(data, f, indent=2)
        
    print(f"SUCCESS! p={p} merged into {RESULTS_JSON_PATH}. Total primes now: {len(existing_primes)}.")

if __name__ == "__main__":
    main()
