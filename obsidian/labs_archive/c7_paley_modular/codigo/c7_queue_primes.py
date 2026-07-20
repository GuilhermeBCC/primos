#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_queue_primes.py — Runs c7_wht5_fast.exe sequentially for the remaining external primes:
373, 389, 397, 401.
Merges the results into exp16_wht5_results.json incrementally.
"""
import os
import json
import subprocess
import time

LAB_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular"
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
RESULTS_JSON_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
EXE_PATH = os.path.join(LAB_DIR, "c7_wht5_fast.exe")

PRIMES_TO_RUN = [373, 389, 397, 401]

def decompose_prime(p):
    for a in range(1, int(p**0.5) + 1, 2):
        rem = p - a * a
        b = int(round(rem**0.5))
        if b > 0 and b * b == rem and b % 2 == 0:
            return a, b, a * a - b * b
    raise ValueError(f"Cannot decompose {p}")

def merge_and_save_incremental(p, res):
    if not os.path.exists(RESULTS_JSON_PATH):
        print(f"  [ERROR] {RESULTS_JSON_PATH} not found.")
        return False
        
    with open(RESULTS_JSON_PATH, 'r') as f:
        data = json.load(f)
        
    existing_primes = data.get('primes', [])
    existing_u = data.get('uValues', [])
    orbit_sums = data.get('orbitSums', {})
    
    if p in existing_primes:
        print(f"  [WARNING] Prime {p} already exists in results. Skipping.")
        return True
        
    a, b, u = decompose_prime(p)
    new_sums = res.get('orbitSums', {})
    
    existing_primes.append(p)
    existing_u.append(u)
    
    n_prev_primes = len(existing_primes) - 1
    
    # 1. Update existing orbits
    for key in list(orbit_sums.keys()):
        new_val = new_sums.get(key, 0.0)
        orbit_sums[key].append(new_val)
        
    # 2. Add brand new orbits
    for key, val in new_sums.items():
        if key not in orbit_sums:
            orbit_sums[key] = [0.0] * n_prev_primes + [val]
            
    data['primes'] = existing_primes
    data['uValues'] = existing_u
    data['orbitSums'] = orbit_sums
    
    with open(RESULTS_JSON_PATH, 'w') as f:
        json.dump(data, f, indent=2)
        
    print(f"  [MERGED] p={p} successfully merged. Total primes in database: {len(existing_primes)}")
    return True

def main():
    print(f"Starting sequential queue for external primes: {PRIMES_TO_RUN}")
    print(f"Using executable: {EXE_PATH}")
    print(f"Target results file: {RESULTS_JSON_PATH}")
    
    for p in PRIMES_TO_RUN:
        # Check if already processed
        if os.path.exists(RESULTS_JSON_PATH):
            with open(RESULTS_JSON_PATH, 'r') as f:
                data = json.load(f)
            if p in data.get('primes', []):
                print(f"Prime {p} is already in the database. Skipping.")
                continue
                
        print(f"\n==================================================")
        print(f"Running computation for p={p}...")
        t_start = time.time()
        
        # Run C++ executable
        cmd = [EXE_PATH, str(p)]
        # We capture stdout which contains the JSON
        proc = subprocess.run(cmd, cwd=LAB_DIR, capture_output=True, text=True)
        t_end = time.time()
        elapsed = t_end - t_start
        
        if proc.returncode != 0:
            print(f"[FAILED] p={p} execution failed with code {proc.returncode}")
            print(f"Stderr: {proc.stderr}")
            continue
            
        print(f"[SUCCESS] p={p} completed in {elapsed:.2f}s (C++ reported timing in stderr: {proc.stderr.strip()})")
        
        # Extract JSON
        content = proc.stdout
        start_idx = content.find('{')
        end_idx = content.rfind('}')
        
        if start_idx == -1 or end_idx == -1 or end_idx < start_idx:
            print(f"[ERROR] Could not parse JSON output for p={p}")
            print(f"Raw output:\n{content}")
            continue
            
        json_str = content[start_idx:end_idx+1]
        try:
            res = json.loads(json_str)
            merge_and_save_incremental(p, res)
        except Exception as e:
            print(f"[ERROR] Exception during JSON parse or merge for p={p}: {e}")
            
    print("\nQueue execution finished.")

if __name__ == "__main__":
    main()
