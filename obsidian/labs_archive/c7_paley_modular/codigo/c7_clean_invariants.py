#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_clean_invariants.py — Clean and recalculate invA, invB, invC in c7_full_analysis.json
to fix the data inconsistency between original and newly added primes.
Also implements target renaming and verification check of Fase 1.
"""
import os
import json
import time

BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C7_DATA_PATH = os.path.join(BASE_DIR, "c7_full_analysis.json")

def get_chi(p):
    chi = [0] * p
    for x in range(1, p):
        val = pow(x, (p - 1) // 2, p)
        chi[x] = -1 if val == p - 1 else 1
    return chi

def compute_c7_invariants(p):
    chi = get_chi(p)
    ap = [0] * p
    for x in range(p):
        s = 0
        for t in range(p):
            term = (t * (t - 1) * (t - x)) % p
            if term == 0:
                s += 0
            else:
                s += chi[term]
        ap[x] = -s

    invA = 0
    invB = 0
    invC = 0
    for x in range(2, p):
        cx = chi[x]
        cx1 = chi[x-1]
        if cx == 0 or cx1 == 0:
            continue
        for y in range(x+1, p):
            cy = chi[y]
            cy1 = chi[y-1]
            if cy == 0 or cy1 == 0:
                continue
            cxy = chi[(x - y + p) % p]
            if cxy == 0:
                continue
            prefix = cx * cx1 * cy * cy1 * cxy
            invA += prefix * ap[x] * ap[y]
            invB += prefix * (ap[x] + ap[y])
            invC += prefix * ap[x] * ap[y] * (ap[x] + ap[y])
            
    return invA, invB, invC

def main():
    if not os.path.exists(C7_DATA_PATH):
        print(f"Error: {C7_DATA_PATH} not found.")
        return
        
    print(f"Loading {C7_DATA_PATH}...")
    with open(C7_DATA_PATH, 'r') as f:
        data = json.load(f)
        
    print(f"Loaded {len(data)} primes. Cleaning and recalculating invariants...")
    
    t0 = time.time()
    for idx, d in enumerate(data):
        p = d['p']
        
        # Recalculate invA, invB, invC (Rankin-Selberg 2-parameter for C7)
        invA, invB, invC = compute_c7_invariants(p)
        
        # Save back
        d['invA'] = invA
        d['invB'] = invB
        d['invC'] = invC
        
        # Fase 1: Renomear e verificar
        c7_local = d['c7']  # already c5(Gamma) in the JSON
        c7_global_check = (p * (p - 1) * c7_local) / 42.0
        
        # Ensure it is exactly integer (Paley graph 7-clique count global)
        c7_global = int(round(c7_global_check))
        d['c7_local'] = c7_local
        d['c7_global'] = c7_global
        
        # Verify check
        assert 42 * c7_global == p * (p - 1) * c7_local, f"Verification failed for p={p}: 42 * {c7_global} != {p} * {p-1} * {c7_local}"
        
        if (idx + 1) % 20 == 0:
            print(f"  Processed {idx + 1}/{len(data)} primes...")
            
    t1 = time.time()
    print(f"Completed in {t1 - t0:.2f}s. Saving back to {C7_DATA_PATH}...")
    
    with open(C7_DATA_PATH, 'w') as f:
        json.dump(data, f, indent=2)
        
    print("DONE! c7_full_analysis.json is now clean, consistent, and verified.")

if __name__ == "__main__":
    main()
