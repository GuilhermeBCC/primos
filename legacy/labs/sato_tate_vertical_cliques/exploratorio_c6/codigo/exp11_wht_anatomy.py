#!/usr/bin/env python3
"""
exp11_wht_anatomy.py — Anatomize the 16384 WHT subsets
=======================================================
Goal: Understand WHICH subsets contribute to W₃ by analyzing
their bit structure (which of the 14 chi-factors are present).

14 factors:
  Bits 0-7:  vertex factors (χ(x), χ(x-1), χ(y), χ(y-1), χ(z), χ(z-1), χ(w), χ(w-1))
  Bits 8-13: edge factors   (χ(x-y), χ(x-z), χ(x-w), χ(y-z), χ(y-w), χ(z-w))

Key insight: T_S(p) = Σ_{x<y<z<w} ∏_{i∈S} χᵢ

For S containing only vertex factors → product of independent sums
For S containing edge factors → entangled sums involving Jacobi symbols

Strategy:
1. Classify subsets by (n_vertex, n_edge) = (popcount of bits 0-7, popcount of bits 8-13)
2. For each class, check how many are POLY vs NEW
3. For the simplest NEW class, derive the sum analytically
"""
import json, numpy as np
from collections import Counter, defaultdict

with open('full_TS_data.json') as f: tsdata = json.load(f)
results = tsdata['results']
n = len(results)
nsubsets = len(results[0]['T'])

ps = np.array([r['p'] for r in results], dtype=float)
X_poly = np.column_stack([ps**3, ps**2, ps, np.ones(n)])

# Factor labels
factor_names = [
    'χ(x)', 'χ(x-1)', 'χ(y)', 'χ(y-1)', 
    'χ(z)', 'χ(z-1)', 'χ(w)', 'χ(w-1)',
    'χ(x-y)', 'χ(x-z)', 'χ(x-w)', 
    'χ(y-z)', 'χ(y-w)', 'χ(z-w)'
]

# Vertex-pair mapping: which vertex does each bit belong to?
vertex_of = {0:'x', 1:'x', 2:'y', 3:'y', 4:'z', 5:'z', 6:'w', 7:'w'}

# Edge mapping: which pair of vertices?
edge_of = {8:('x','y'), 9:('x','z'), 10:('x','w'), 
           11:('y','z'), 12:('y','w'), 13:('z','w')}

def classify_subset(S):
    """Returns (n_vertex_bits, n_edge_bits, vertex_set, edge_set)"""
    v_bits = S & 0xFF   # bits 0-7
    e_bits = (S >> 8) & 0x3F  # bits 8-13
    n_v = bin(v_bits).count('1')
    n_e = bin(e_bits).count('1')
    
    # Which vertices are touched?
    vertices = set()
    for b in range(8):
        if v_bits & (1 << b):
            vertices.add(vertex_of[b])
    
    # Which edges?
    edges = set()
    for b in range(8, 14):
        if S & (1 << b):
            edges.add(edge_of[b])
            vertices.update(edge_of[b])
    
    return n_v, n_e, frozenset(vertices), frozenset(edges)

# Classify all subsets
print("=" * 70)
print("ANATOMY OF 16384 WHT SUBSETS")
print("=" * 70)
print()

# First pass: is each subset POLY?
is_poly = {}
for s_idx in range(nsubsets):
    vals = np.array([r['T'][s_idx] for r in results], dtype=float)
    cp, _, _, _ = np.linalg.lstsq(X_poly, vals, rcond=None)
    rp = max(abs(vals - X_poly @ cp))
    is_poly[s_idx] = (rp < 0.5)

# Count by (n_vertex, n_edge)
grid = defaultdict(lambda: {'total': 0, 'poly': 0, 'new': 0})
for s_idx in range(nsubsets):
    n_v, n_e, verts, edges = classify_subset(s_idx)
    key = (n_v, n_e)
    grid[key]['total'] += 1
    if is_poly[s_idx]:
        grid[key]['poly'] += 1
    else:
        grid[key]['new'] += 1

print("Distribution by (n_vertex_bits, n_edge_bits):")
print("%8s  %8s  %6s  %6s  %6s" % ("n_vert", "n_edge", "total", "POLY", "NEW"))
print("-" * 45)
for n_v in range(9):
    for n_e in range(7):
        if (n_v, n_e) in grid:
            d = grid[(n_v, n_e)]
            print("%8d  %8d  %6d  %6d  %6d" % (n_v, n_e, d['total'], d['poly'], d['new']))

# Now: analyze the SIMPLEST NEW subsets
print()
print("=" * 70)
print("SIMPLEST NEW SUBSETS (lowest popcount)")
print("=" * 70)
print()

# Group NEW subsets by total popcount
by_pop = defaultdict(list)
for s_idx in range(nsubsets):
    if not is_poly[s_idx]:
        pop = bin(s_idx).count('1')
        by_pop[pop].append(s_idx)

for pop in sorted(by_pop.keys()):
    if pop <= 5:
        print(f"Popcount {pop}: {len(by_pop[pop])} NEW subsets")
        if len(by_pop[pop]) <= 30:
            for s_idx in by_pop[pop]:
                n_v, n_e, verts, edges = classify_subset(s_idx)
                bits_str = f"{s_idx:014b}"
                factors = [factor_names[i] for i in range(14) if s_idx & (1 << i)]
                vals = [r['T'][s_idx] for r in results[:5]]
                print(f"    S={s_idx:>5} ({bits_str}): {' × '.join(factors)}")
                print(f"      vals: {[int(v) for v in vals]}")
        print()

# For the smallest NEW subsets: try to identify them analytically
# S with 3 edge bits and 0 vertex bits: these are triangle-like sums
print()
print("=" * 70)
print("ANALYTICAL DERIVATION: 3-edge subsets (0 vertex bits)")
print("=" * 70)
print()

for s_idx in by_pop.get(3, []):
    n_v, n_e, verts, edges = classify_subset(s_idx)
    if n_v == 0 and n_e == 3:
        factors = [factor_names[i] for i in range(14) if s_idx & (1 << i)]
        vals = np.array([r['T'][s_idx] for r in results], dtype=float)
        print(f"S={s_idx}: {' × '.join(factors)}")
        print(f"  = Σ_{'{x<y<z<w}'} {' · '.join(factors)}")
        print(f"  vals for p=97..157: {[int(v) for v in vals[:5]]}")
        
        # Check if T_S / some_power_of_p is interesting
        for d in [1, 2, 3]:
            ratio = vals / ps**d
            if max(abs(ratio - ratio.mean())) < ratio.mean() * 0.01:
                print(f"  ≈ {ratio.mean():.4f} × p^{d}")
        print()
