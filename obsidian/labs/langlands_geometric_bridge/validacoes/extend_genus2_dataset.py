#!/usr/bin/env python3
import os
import json
import subprocess
import time

# Paths
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")
CROSS_TERMS_PATH = os.path.join(BASE_DIR, "cross_terms_data.json")
EXE_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\langlands_geometric_bridge\validacoes\compute_genus2_a2.exe"

def extend_dataset():
    # Load existing
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    with open(CROSS_TERMS_PATH) as f:
        ct_data = json.load(f)
        
    # Force recompute all primes to populate them with the new a1 features
    existing_primes = set()
    all_primes = [r['p'] for r in ct_data['results']]
    g2_data['results'] = []
    missing_primes = all_primes
    
    print("=" * 60)
    print("EXTENDING GENUS-2 DATASET WITH NATIVE C++")
    print("=" * 60)
    print(f"Existing primes in dataset: {len(existing_primes)} -> {sorted(list(existing_primes))}")
    print(f"Missing primes to compute:  {len(missing_primes)} -> {missing_primes}")
    print()
    
    if not missing_primes:
        print("No missing primes to compute! Dataset is already complete.")
        return
        
    start_time = time.time()
    
    for p in missing_primes:
        t0 = time.time()
        print(f"Computing p = {p}... ", end="", flush=True)
        
        # Run C++ executable
        res = subprocess.run([EXE_PATH, str(p)], capture_output=True, text=True)
        if res.returncode != 0:
            print(f"FAILED!\nError: {res.stderr}")
            continue
            
        # Parse output JSON
        try:
            r = json.loads(res.stdout)
            g2_data['results'].append(r)
            duration = time.time() - t0
            print(f"done in {duration:.3f}s (S_a2 = {r['S_a2']})")
        except Exception as e:
            print(f"FAILED to parse output!\nRaw output:\n{res.stdout}\nException: {e}")
            
    # Sort results by prime p
    g2_data['results'].sort(key=lambda x: x['p'])
    
    # Save back
    with open(GENUS2_PATH, 'w') as f:
        json.dump(g2_data, f, indent=2)
        
    total_duration = time.time() - start_time
    print()
    print("=" * 60)
    print(f"Dataset successfully extended to {len(g2_data['results'])} primes.")
    print(f"Total computation time: {total_duration:.3f}s")
    print("=" * 60)

if __name__ == "__main__":
    extend_dataset()
