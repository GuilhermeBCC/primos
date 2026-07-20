#!/usr/bin/env python3
"""Verify c7(P_p) = p*(p-1)*c5(Gamma)/84 using the TRUE c5(Gamma)."""
import json

d = json.load(open(r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"))
primes = d['primes']
orbits = d['orbitSums']
N = 1 << 20

# Compute true c5(Gamma)
c5_true = []
for i in range(len(primes)):
    total = sum(vals[i] for vals in orbits.values())
    c5_true.append(total / (120 * N))

print("c7(P_p) = p*(p-1)*c5(Gamma)/84  [from edge-transitivity counting]")
print()
for i in range(len(primes)):
    p = primes[i]
    c5 = c5_true[i]
    if c5 == 0:
        continue
    c7 = p * (p-1) * c5 / 84
    is_int = abs(c7 - round(c7)) < 0.001
    tag = "INT" if is_int else "NOT INT"
    print(f"  p={p:3d}: c5(Gamma)={c5:10.0f}, c7 = {c7:15.1f}  [{tag}]")

# Also check: does p*(p-1)*c5(Gamma) divide by 84?
print()
print("Divisibility check: 84 | p*(p-1)*c5(Gamma)")
all_div = True
for i in range(len(primes)):
    p = primes[i]
    c5 = int(round(c5_true[i]))
    if c5 == 0:
        continue
    product = p * (p-1) * c5
    if product % 84 != 0:
        print(f"  FAIL: p={p}, product={product}, mod 84={product % 84}")
        all_div = False
if all_div:
    print("  PASS: all nonzero cases divide cleanly")

# Also verify by brute force for p=113
print()
print("=== Brute force verification for p=113 ===")
p = 113
chi = [0]*p
for x in range(1, p):
    val = pow(x, (p-1)//2, p)
    chi[x] = -1 if val == p-1 else 1

# Count 7-cliques in P_113 directly
# This is O(n^7) which is infeasible for n=113.
# Instead, count by fixing edge {0,1} and counting 5-cliques in Gamma.
# c7 = p*(p-1)/84 * c5(Gamma)
idx = primes.index(113)
c5_113 = int(round(c5_true[idx]))
c7_formula = 113 * 112 * c5_113 // 84
print(f"  c5(Gamma) = {c5_113}")
print(f"  c7 = 113*112*{c5_113}/84 = {c7_formula}")

# Double check with vertex-counting approach
# Fix vertex 0, count 6-cliques in N(0)
# N(0) = {v : chi(v) = 1, v != 0}
N0 = [v for v in range(1, p) if chi[v] == 1]
print(f"  |N(0)| = {len(N0)}")

# Build adjacency in N(0)
adj = {v: set() for v in N0}
for i in range(len(N0)):
    for j in range(i+1, len(N0)):
        if chi[(N0[i]-N0[j]+p) % p] == 1:
            adj[N0[i]].add(N0[j])
            adj[N0[j]].add(N0[i])

# Count 6-cliques in N(0)
import time
t0 = time.time()
c6_N0 = 0
for a in range(len(N0)):
    va = N0[a]
    for b in range(a+1, len(N0)):
        vb = N0[b]
        if vb not in adj[va]: continue
        common_ab = adj[va] & adj[vb]
        for vc in sorted(common_ab):
            if vc <= vb: continue
            common_abc = common_ab & adj[vc]
            for vd in sorted(common_abc):
                if vd <= vc: continue
                common_abcd = common_abc & adj[vd]
                for ve in sorted(common_abcd):
                    if ve <= vd: continue
                    common_abcde = common_abcd & adj[ve]
                    for vf in sorted(common_abcde):
                        if vf <= ve: continue
                        c6_N0 += 1
dt = time.time() - t0
print(f"  c6(N(0)) = {c6_N0} ({dt:.2f}s)")

# c7(P_p) = p * c6(N(0)) / 7  (vertex transitivity: each 7-clique has 7 vertices,
# each vertex belongs to p vertices, each counted once from each vertex)
c7_from_vertex = p * c6_N0 // 7
print(f"  c7 from vertex counting = p * c6(N(0)) / 7 = {p} * {c6_N0} / 7 = {c7_from_vertex}")
print(f"  c7 from edge formula = {c7_formula}")
if c7_from_vertex == c7_formula:
    print(f"  [PASS] Both methods agree!")
else:
    print(f"  [FAIL] Mismatch: vertex={c7_from_vertex}, edge={c7_formula}")
