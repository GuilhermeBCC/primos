#!/usr/bin/env python3
"""
exp11b_analytic_orbits.py — Derive the 48 W₃-carrying orbits analytically
==========================================================================
For each of the 48 orbits, we know their bit pattern (which χ factors).
The T_S value is: Σ_{x<y<z<w in F_p\{0,1}} ∏_{i∈S} χ(factor_i)

By analyzing the structure, we can simplify many sums into known 
character sums (Jacobi sums, Hecke eigenvalues, etc.)

Key insight: if w doesn't appear in ANY factor, then the sum over w
is trivially (p-2-3) × (sum over x,y,z). This gives us a factorization!
"""
import json, numpy as np
from itertools import permutations
from collections import defaultdict

with open('full_TS_data.json') as f: tsdata = json.load(f)
results = tsdata['results']
n = len(results)
nsubsets = len(results[0]['T'])
ps = np.array([r['p'] for r in results], dtype=float)
us = np.array([r['u'] for r in results], dtype=float)
T5s = np.array([r['T5'] for r in results], dtype=float)

factor_names = ['χ(x)','χ(x-1)','χ(y)','χ(y-1)','χ(z)','χ(z-1)',
                'χ(w)','χ(w-1)','χ(x-y)','χ(x-z)','χ(x-w)',
                'χ(y-z)','χ(y-w)','χ(z-w)']

# Which factors involve which variables?
var_in_factor = {
    0: {'x'}, 1: {'x'}, 2: {'y'}, 3: {'y'}, 4: {'z'}, 5: {'z'},
    6: {'w'}, 7: {'w'}, 8: {'x','y'}, 9: {'x','z'}, 10: {'x','w'},
    11: {'y','z'}, 12: {'y','w'}, 13: {'z','w'}
}

vertex_pairs = [(0,1),(2,3),(4,5),(6,7)]
edge_map_fwd = {(0,1):8, (0,2):9, (0,3):10, (1,2):11, (1,3):12, (2,3):13}

def apply_perm(S, perm):
    new_S = 0
    for old_v in range(4):
        new_v = perm[old_v]
        old_b0, old_b1 = vertex_pairs[old_v]
        new_b0, new_b1 = vertex_pairs[new_v]
        if S & (1 << old_b0): new_S |= (1 << new_b0)
        if S & (1 << old_b1): new_S |= (1 << new_b1)
    for (i,j), bit in edge_map_fwd.items():
        if S & (1 << bit):
            ni, nj = perm[i], perm[j]
            new_S |= (1 << edge_map_fwd[(min(ni,nj), max(ni,nj))])
    return new_S

def vars_in_subset(S):
    """Which variables appear in the product for subset S?"""
    variables = set()
    for b in range(14):
        if S & (1 << b):
            variables.update(var_in_factor[b])
    return variables

def vertex_bits(S, v_idx):
    """Which bits relate to vertex v_idx (0=x,1=y,2=z,3=w)?"""
    b0, b1 = vertex_pairs[v_idx]
    bits = []
    if S & (1 << b0): bits.append(b0)
    if S & (1 << b1): bits.append(b1)
    # Edge bits involving this vertex
    for (i,j), bit in edge_map_fwd.items():
        if S & (1 << bit):
            if v_idx == i or v_idx == j:
                bits.append(bit)
    return bits

# Compute orbits and identify W₃ carriers
seen = set()
X = np.column_stack([ps**4, ps**3, ps**2, ps, np.ones(n),
                     us*ps**2, us*ps, us, us**2, T5s])

w3_orbits = []
for S in range(nsubsets):
    if S in seen: continue
    orbit = set()
    for perm in permutations(range(4)):
        orbit.add(apply_perm(S, perm))
    for s in orbit:
        seen.add(s)
    orbit = sorted(orbit)
    
    orbit_sum = np.zeros(n)
    for s_idx in orbit:
        for j in range(n):
            orbit_sum[j] += results[j]['T'][s_idx]
    
    c, _, _, _ = np.linalg.lstsq(X, orbit_sum, rcond=None)
    resid = orbit_sum - X @ c
    if max(abs(resid)) >= 0.5:
        s0 = orbit[0]
        factors = [factor_names[b] for b in range(14) if s0 & (1 << b)]
        variables = vars_in_subset(s0)
        
        # How many variables are "free" (not in any factor)?
        all_vars = {'x','y','z','w'}
        free_vars = all_vars - variables
        
        # Factorization type
        if len(free_vars) >= 1:
            fac_type = f"FREE({','.join(sorted(free_vars))})"
        else:
            fac_type = "ENTANGLED"
        
        w3_orbits.append({
            'rep': s0, 'size': len(orbit),
            'factors': factors, 'variables': variables,
            'free_vars': free_vars, 'fac_type': fac_type,
            'resid': resid, 'orbit_sum': orbit_sum,
            'popcount': bin(s0).count('1')
        })

# Sort by popcount
w3_orbits.sort(key=lambda o: o['popcount'])

print("=" * 70)
print("ANALYTICAL STRUCTURE OF 48 W₃-CARRYING ORBITS")
print("=" * 70)
print()

# Group by factorization type
by_type = defaultdict(list)
for o in w3_orbits:
    by_type[o['fac_type']].append(o)

print("Factorization types:")
for ftype, orbits in sorted(by_type.items()):
    print(f"  {ftype}: {len(orbits)} orbits ({sum(o['size'] for o in orbits)} subsets)")
print()

# For FREE(w) orbits: T_S = (p-5) × Σ_{x<y<z} ∏ χ(...) 
# These are the SIMPLEST analytically!
print("=" * 70)
print("ORBITS WITH FREE VARIABLE(S)")
print("=" * 70)
print()

for o in w3_orbits:
    if o['free_vars']:
        print(f"Orbit rep={o['rep']}, size={o['size']}, pop={o['popcount']}")
        print(f"  Factors: {' · '.join(o['factors'])}")
        print(f"  Variables: {o['variables']}, Free: {o['free_vars']}")
        print(f"  Type: {o['fac_type']}")
        
        # If w is free: T_S = (p-5) × T_S' where S' is the same sum but over 3-tuples
        # Actually no - it's ordered sum x<y<z<w, so w ranges from z+1 to p-2
        # But χ only depends on value, not position in ordering
        # Wait: the ordering constraint is just C(p-2,4) decomposition
        # The WHT already accounts for this via the sigCount
        
        # The SUM over orbit already handles S₄ symmetry
        # For free w: the w-sum gives a factor, but it's (sum of 1 over valid w)
        # Since w doesn't appear in any χ factor, each w contributes equally
        # So orbit_sum = |{valid w}| × (sum over x,y,z triples)
        # But |valid w| depends on x,y,z (w must be different from x,y,z,0,1)
        # So it's approximately (p-5) × Σ_{x<y<z} ∏ χ(...)
        
        print(f"  → Sum factorizes: (p-5) × (3-variable sum)")
        
        # Verify factorization
        vals = o['orbit_sum']
        ratio = vals / (ps - 5)
        # Check if ratio is polynomial in p
        X3 = np.column_stack([ps**3, ps**2, ps, np.ones(n)])
        c3, _, _, _ = np.linalg.lstsq(X3, ratio, rcond=None)
        r3 = max(abs(ratio - X3 @ c3))
        
        Xu = np.column_stack([ps**3, ps**2, ps, np.ones(n), us*ps, us, us**2, T5s])
        cu, _, _, _ = np.linalg.lstsq(Xu, ratio, rcond=None)
        ru = max(abs(ratio - Xu @ cu))
        
        print(f"  After dividing by (p-5): poly_resid={r3:.1f}, rich_resid={ru:.1f}")
        if ru < 0.5:
            print(f"  → 3-variable sum is POLY+u+T5 !")
        elif r3 < 0.5:
            print(f"  → 3-variable sum is PURE POLY !")
        else:
            print(f"  → 3-variable sum is STILL NEW (contains W3-like invariant)")
        print()
