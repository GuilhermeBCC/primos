#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_expand_primes.py — Runs c7_wht5_single.js in parallel for new primes with incremental saving to prevent data loss and show progress
"""
import os
import json
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
RESULTS_JSON_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")
LAB_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\c7_paley_modular"
JS_SCRIPT_PATH = os.path.join(LAB_DIR, "c7_wht5_single.js")

# The target new primes of Paley graphs (p ≡ 1 mod 4) up to 397
NEW_PRIMES = [193, 197, 229, 233, 241, 257, 269, 277, 281, 293, 313, 317, 337, 349, 353, 373, 389, 397]

# Limit workers to 2 to avoid memory bus and cache L3 trashing
MAX_WORKERS = 2

def decompose_prime(p):
    for a in range(1, int(p**0.5) + 1, 2):
        rem = p - a * a
        b = int(round(rem**0.5))
        if b > 0 and b * b == rem and b % 2 == 0:
            return a, b, a * a - b * b
    raise ValueError(f"Cannot decompose {p}")

def run_single_prime(p):
    cmd = ["node", JS_SCRIPT_PATH, str(p)]
    # Run in the LAB_DIR so the output file is saved there
    proc = subprocess.run(cmd, cwd=LAB_DIR, capture_output=True, text=True)
    
    if proc.returncode != 0:
        return p, False, f"Error running node script:\nStdout: {proc.stdout}\nStderr: {proc.stderr}"
        
    temp_file = os.path.join(LAB_DIR, f"orbit_sums_p{p}.json")
    if not os.path.exists(temp_file):
        return p, False, f"Expected output file not found: {temp_file}"
        
    try:
        with open(temp_file, 'r') as f:
            output_data = json.load(f)
    except Exception as e:
        return p, False, f"Error reading output JSON: {e}"
        
    # Clean up temp file
    try:
        os.remove(temp_file)
    except OSError:
        pass
        
    return p, True, output_data

def merge_and_save_incremental(p, res):
    """
    Merges a single prime's results into the global exp16_wht5_results.json file.
    Runs on the main thread, so it is thread-safe and prevents race conditions.
    """
    if not os.path.exists(RESULTS_JSON_PATH):
        print(f"  [ERROR] {RESULTS_JSON_PATH} not found during incremental merge.")
        return
        
    # Reload existing data to ensure we have the absolute latest state
    with open(RESULTS_JSON_PATH, 'r') as f:
        data = json.load(f)
        
    existing_primes = data.get('primes', [])
    existing_u = data.get('uValues', [])
    orbit_sums = data.get('orbitSums', {})
    
    # Avoid duplicate entry
    if p in existing_primes:
        print(f"  [WARNING] Prime {p} already exists in results. Skipping merge.")
        return
        
    a, b, u = decompose_prime(p)
    new_sums = res.get('orbitSums', {})
    
    # Add to metadata list
    existing_primes.append(p)
    existing_u.append(u)
    
    n_prev_primes = len(existing_primes) - 1
    
    # 1. Update existing orbits in dataset
    for key in list(orbit_sums.keys()):
        new_val = new_sums.get(key, 0.0)
        orbit_sums[key].append(new_val)
        
    # 2. Add any brand new orbits that might have non-zero value for this prime
    for key, val in new_sums.items():
        if key not in orbit_sums:
            # Fill zeros for previous primes
            orbit_sums[key] = [0.0] * n_prev_primes + [val]
            
    # Update properties in JSON
    data['primes'] = existing_primes
    data['uValues'] = existing_u
    data['orbitSums'] = orbit_sums
    
    # Save back to results file
    with open(RESULTS_JSON_PATH, 'w') as f:
        json.dump(data, f, indent=2)
        
    print(f"  [MERGED] p={p} successfully merged and saved to {RESULTS_JSON_PATH}")

def main():
    if not os.path.exists(RESULTS_JSON_PATH):
        print(f"Error: {RESULTS_JSON_PATH} not found.")
        return
        
    with open(RESULTS_JSON_PATH, 'r') as f:
        data = json.load(f)
        
    existing_primes = data.get('primes', [])
    print(f"Existing dataset has {len(existing_primes)} primes: {existing_primes}")
    
    primes_to_run = [p for p in NEW_PRIMES if p not in existing_primes]
    if not primes_to_run:
        print("All target new primes are already in the dataset.")
        return
        
    print(f"Primes to run ({len(primes_to_run)}): {primes_to_run}")
    print(f"Starting parallel execution with {MAX_WORKERS} workers and incremental saving...")
    
    t_start = time.time()
    
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = {executor.submit(run_single_prime, p): p for p in primes_to_run}
        
        for future in as_completed(futures):
            p = futures[future]
            try:
                p, success, res = future.result()
                if success:
                    print(f"\n[SUCCESS] p={p} completed in {res.get('elapsed'):.1f}s")
                    merge_and_save_incremental(p, res)
                else:
                    print(f"\n[FAILED] p={p}: {res}")
            except Exception as e:
                print(f"\n[EXCEPTION] p={p}: {e}")
                
    t_end = time.time()
    print(f"\nAll computations finished in {t_end - t_start:.2f}s.")

if __name__ == "__main__":
    main()
