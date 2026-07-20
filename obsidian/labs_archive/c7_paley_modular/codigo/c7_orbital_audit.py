#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_orbital_audit.py — Decode representative bitmasks of top residual orbits of c5(Gamma)
"""
import os
import json
import numpy as np

# Paths
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_DIR, "exp16_wht5_results.json")

# Edge pairs mapping (from exp16_wht5.js)
EDGE_PAIRS = [
    (0, 1), (0, 2), (0, 3), (0, 4),
    (1, 2), (1, 3), (1, 4),
    (2, 3), (2, 4),
    (3, 4)
]

def load_orbit_data():
    if not os.path.exists(W5_ORBITS_PATH):
        raise FileNotFoundError(f"Orbit dataset not found at: {W5_ORBITS_PATH}")
    with open(W5_ORBITS_PATH, 'r') as f:
        return json.load(f)

def decode_bitmask(rep):
    """
    Decodes the 20-bit representative integer 'rep' into character terms:
      - Bits 0..9: Vertex factors (2 bits per vertex i in 0..4)
        - Bit 2i: chi(v_i)
        - Bit 2i+1: chi(v_i - 1)
      - Bits 10..19: Edge factors (1 bit per edge e in 0..9)
        - Bit 10+e: chi(v_i - v_j) where (i,j) = EDGE_PAIRS[e]
    """
    vertex_terms = []
    edge_terms = []
    
    # 1. Decode Vertices
    for i in range(5):
        v_chi = (rep & (1 << (2 * i))) != 0
        v_m1_chi = (rep & (1 << (2 * i + 1))) != 0
        
        term = ""
        if v_chi and v_m1_chi:
            term = f"χ(v_{i})χ(v_{i}-1)"
        elif v_chi:
            term = f"χ(v_{i})"
        elif v_m1_chi:
            term = f"χ(v_{i}-1)"
            
        if term:
            vertex_terms.append(term)
            
    # 2. Decode Edies
    for e, (i, j) in enumerate(EDGE_PAIRS):
        edge_chi = (rep & (1 << (10 + e))) != 0
        if edge_chi:
            edge_terms.append(f"χ(v_{i}-v_{j})")
            
    return vertex_terms, edge_terms

def main():
    print("Loading WHT5 results from exp16_wht5_results.json...")
    data = load_orbit_data()
    
    primes = data['primes']
    num_w5 = data['numW5Invariants']
    print(f"Loaded {len(primes)} primes: {primes}")
    print(f"Number of independent W5 invariants (residual space rank): {num_w5}")
    print(f"Total residual orbits: {data['orbitsWithResidual']}")
    
    top_orbits = data.get('topResidualOrbits', [])
    print(f"\nAnalyzing top {len(top_orbits)} residual orbits by norm...\n")
    
    print(f"{'Orbit Key':<25} | {'Norm':<8} | {'Edges':<5} | {'Character Signature'}")
    print("-" * 90)
    
    edge_counts = {}
    
    for idx, orb in enumerate(top_orbits[:30]):
        key = orb['key']
        norm = orb['residNorm']
        
        # Parse representative hex from key (e.g. "12_rep0x3a4_sz60" -> 0x3a4)
        parts = key.split('_')
        rep_hex = parts[1].replace('rep0x', '')
        rep = int(rep_hex, 16)
        
        # Decode signature
        vertices, edges = decode_bitmask(rep)
        
        # Count edges
        n_edges = len(edges)
        edge_counts[n_edges] = edge_counts.get(n_edges, 0) + 1
        
        sig_str = " · ".join(vertices + edges)
        if not sig_str:
            sig_str = "1 (Polynomial)"
            
        print(f"{key:<25} | {norm:<8.2f} | {n_edges:<5d} | {sig_str}")
        
    print("\n" + "="*80)
    print("RESIDUAL ORBITS DENSITY BY EDGE COUNT (Top 30):")
    print("="*80)
    for n_edges, count in sorted(edge_counts.items()):
        print(f"  {n_edges} edges in subgrafo K_5 : {count} orbits")
    print("="*80)

if __name__ == "__main__":
    main()
