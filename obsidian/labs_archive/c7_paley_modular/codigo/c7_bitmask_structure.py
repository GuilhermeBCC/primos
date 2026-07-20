#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_bitmask_structure.py
Analyze the structure of orbit contributions to c5(Gamma) by bitmask pattern.
The 20-bit signature has:
  bits 0-9: vertex info (2 bits per vertex * 5 vertices)
  bits 10-19: edge info (1 bit per edge * 10 edges)
  
For a 5-clique in Gamma = N(0)∩N(1):
  - All vertex bits must be 0 (chi(vi)=1, chi(vi-1)=1)
  - All edge bits must be 0 (chi(vi-vj)=1)
  
sigCount[0] counts these. In WHT domain:
  sigCount[0] = (1/2^20) * sum_s T[s]
  
Let's analyze which orbit groups contribute most to this sum.
"""
import json
import numpy as np

DATA_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"

with open(DATA_PATH, 'r') as f:
    data = json.load(f)

primes = data['primes']
orbits = data['orbitSums']
N = 1 << 20

# Parse orbit keys to extract info
orbit_info = []
for key, vals in orbits.items():
    parts = key.split('_')
    orbit_idx = int(parts[0])
    rep_hex = parts[1].replace('rep0x', '')
    rep = int(rep_hex, 16)
    size = int(parts[2].replace('sz', ''))
    
    # Analyze the representative bitmask
    # Vertex bits: 0-9 (10 bits for 5 vertices, 2 bits each)
    vertex_bits = rep & 0x3FF  # lower 10 bits
    edge_bits = (rep >> 10) & 0x3FF  # upper 10 bits
    
    # Count number of vertex bits set
    n_vertex_bits = bin(vertex_bits).count('1')
    n_edge_bits = bin(edge_bits).count('1')
    total_bits = bin(rep).count('1')
    
    orbit_info.append({
        'key': key,
        'idx': orbit_idx,
        'rep': rep,
        'size': size,
        'vertex_bits': n_vertex_bits,
        'edge_bits': n_edge_bits,
        'total_bits': total_bits,
        'vals': vals
    })

# === Group orbits by (vertex_bits, edge_bits) ===
from collections import defaultdict
groups = defaultdict(list)
for oi in orbit_info:
    groups[(oi['vertex_bits'], oi['edge_bits'])].append(oi)

print(f"Total orbits: {len(orbit_info)}")
print(f"Groups by (vertex_bits, edge_bits): {len(groups)}")
print()

# For each group, compute total contribution to c5(Gamma)
print(f"{'(v,e)':>8} {'#orbits':>8} {'contrib p=113':>15} {'contrib p=353':>15}")
print("-" * 50)

group_contribs = []
idx113 = primes.index(113)
idx353 = primes.index(353)

for (vb, eb) in sorted(groups.keys()):
    orbs = groups[(vb, eb)]
    contrib113 = sum(o['vals'][idx113] for o in orbs) / (120 * N)
    contrib353 = sum(o['vals'][idx353] for o in orbs) / (120 * N)
    group_contribs.append((vb, eb, len(orbs), contrib113, contrib353))
    print(f"  ({vb},{eb})   {len(orbs):8d} {contrib113:15.2f} {contrib353:15.2f}")

# === Analyze by total_bits (Hamming weight of representative) ===
print("\n=== BY TOTAL BITS (Hamming weight) ===")
hw_groups = defaultdict(list)
for oi in orbit_info:
    hw_groups[oi['total_bits']].append(oi)

print(f"{'hw':>4} {'#orbits':>8} {'total_size':>12} {'contrib p=113':>15} {'contrib p=353':>15}")
for hw in sorted(hw_groups.keys()):
    orbs = hw_groups[hw]
    total_size = sum(o['size'] for o in orbs)
    c113 = sum(o['vals'][idx113] for o in orbs) / (120 * N)
    c353 = sum(o['vals'][idx353] for o in orbs) / (120 * N)
    print(f"  {hw:3d} {len(orbs):8d} {total_size:12d} {c113:15.2f} {c353:15.2f}")

# === Which individual orbits contribute most? ===
print("\n=== TOP 20 ORBITS BY |CONTRIBUTION| FOR p=353 ===")
orbit_contribs = []
for oi in orbit_info:
    c = oi['vals'][idx353] / (120 * N)
    orbit_contribs.append((abs(c), c, oi))

orbit_contribs.sort(reverse=True)
print(f"{'rank':>4} {'orbit':>35} {'sz':>4} {'contrib':>15} {'frac':>8}")
c5_353 = sum(o['vals'][idx353] for o in orbit_info) / (120 * N)
for rank, (_, c, oi) in enumerate(orbit_contribs[:20]):
    frac = c / c5_353 if c5_353 != 0 else 0
    print(f"  {rank+1:3d} {oi['key']:>35} {oi['size']:4d} {c:15.2f} {frac:8.4f}")

# === Is c5(Gamma) always an integer? ===
print("\n=== INTEGRALITY CHECK ===")
all_int = True
for i in range(len(primes)):
    total = sum(vals[i] for vals in orbits.values())
    c5 = total / (120 * N)
    if abs(c5 - round(c5)) > 0.001:
        all_int = False
        print(f"  p={primes[i]}: c5={c5} NOT INTEGER")
if all_int:
    print("  PASS: c5(Gamma) is an integer for all 35 primes")

# === Check if 120*c5 and 2^20*c5 factor nicely ===
print("\n=== DIVISIBILITY: is 120*N*c5(Gamma) always integer? ===")
for i in range(len(primes)):
    total = sum(vals[i] for vals in orbits.values())
    raw = int(round(total))
    c5 = raw / (120 * N)
    print(f"  p={primes[i]:3d}: raw_sum={raw:20d}, c5={c5:12.4f}, raw/(120*N)={raw/(120*N):.6f}")
    if i >= 14:
        break

print("\nDone.")
