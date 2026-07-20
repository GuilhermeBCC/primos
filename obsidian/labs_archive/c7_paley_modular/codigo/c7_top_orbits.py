#!/usr/bin/env python3
"""Top contributing orbits to c5(Gamma)."""
import json

d = json.load(open(r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"))
primes = d['primes']
orbits = d['orbitSums']
N = 1 << 20

for test_p in [113, 353]:
    idx = primes.index(test_p)
    orbit_contribs = []
    for key, vals in orbits.items():
        c = vals[idx] / (120 * N)
        orbit_contribs.append((abs(c), c, key))
    orbit_contribs.sort(reverse=True)
    c5 = sum(vals[idx] for vals in orbits.values()) / (120 * N)
    
    print(f"=== p={test_p}: c5(Gamma)={c5:.0f} ===")
    print(f"rank  orbit                              contrib     frac")
    cumsum = 0
    for rank, (ac, c, key) in enumerate(orbit_contribs[:30]):
        cumsum += c
        frac = c / c5 if c5 != 0 else 0
        print(f" {rank+1:3d}  {key:35s} {c:12.2f}   {frac:+.4f}  cum={cumsum:.1f}")
    print()

# Also: check if c5(Gamma) has a simple relation to these top orbits
# Specifically: orbit 0 - some correction
print("=== CORRECTION ANALYSIS ===")
print("orbit0 = (p-2)(p-3)(p-4)(p-5)(p-6) / (120 * 2^20)")
print("c5(Gamma) = orbit0 + correction")
print()
for i in range(len(primes)):
    p = primes[i]
    c5 = sum(vals[i] for vals in orbits.values()) / (120 * N)
    orbit0 = orbits["0_rep0x0_sz1"][i] / (120 * N)
    correction = c5 - orbit0
    if c5 > 0:
        ratio = correction / orbit0
        print(f"  p={p:3d}: orbit0={orbit0:.2f}, c5={c5:.0f}, corr={correction:.2f}, corr/orbit0={ratio:.6f}")
