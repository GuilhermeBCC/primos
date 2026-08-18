#!/usr/bin/env python3
"""
topdown_formula.py — Derive c₆ formula via edge-transitivity
==============================================================

For c₅: c₅ = |E|/10 · c₃(Γ)        where c₃(Γ) = triangles in N(0)∩N(1)
For c₆: c₆ = |E|/15 · c₄(Γ)        where c₄(Γ) = 4-cliques in N(0)∩N(1)

For c₅, c₃(Γ) involved:
  - Summing over triples (x,y,z) ∈ Γ³ where all pairs adjacent
  - 9 Legendre factors: 3 vertex × 2 + 3 edge
  - T₅ = Σ χ(x)·aₓ² + (p-3) appeared from the "Pattern #5"

For c₆, c₄(Γ) involves:
  - Summing over 4-tuples (x,y,z,w) ∈ Γ⁴ where all pairs adjacent
  - 14 factors: 4 vertex × 2 + 6 edge
  - We need to identify what appears beyond T₅

KEY INSIGHT: In c₅, pattern #5 came from summing z over χ(z(z-1)(z-x))·χ(x-y)
which collapsed to Frobenius trace a_x times χ(x-y).

For c₆, the analogous step sums over w:
  Σ_w χ(w)·χ(w-1)·χ(x-w)·χ(y-w)·χ(z-w) = ???

This is a SUM OF 5 LEGENDRE SYMBOLS — much more complex than 3!

With 3 factors: Σ_z χ(z(z-1)(z-x)) = -a_x (Frobenius trace of weight 2)
With 5 factors: Σ_w χ(w(w-1)(x-w)(y-w)(z-w)) = ??? (HYPERELLIPTIC!)

The curve Y² = w(w-1)(x-w)(y-w)(z-w) is GENUS 2!
Its "Frobenius trace" is the trace of a 4×4 matrix → weight 2 but 2-dimensional!

So the new invariant should be the Frobenius trace of the JACOBIAN of a genus-2 curve!
"""
import json
import numpy as np

print("=" * 70)
print("THEORETICAL ANALYSIS: Why W₃ exists")
print("=" * 70)

print("""
For c₅ (5-cliques), the key step was:
  Σ_z χ(z·(z-1)·(z-x)) = -a_x
  where a_x is the Frobenius trace of E_x: Y² = z(z-1)(z-x)
  This is a GENUS-1 curve (elliptic curve).
  
For c₆ (6-cliques), summing over the 4th vertex w:
  Σ_w χ(w·(w-1)·(x-w)·(y-w)·(z-w)) = -t_{x,y,z}
  where t_{x,y,z} relates to the genus-2 curve:
  C_{x,y,z}: Y² = w(w-1)(x-w)(y-w)(z-w)
  
This is a degree-5 polynomial in w → HYPERELLIPTIC CURVE OF GENUS 2!

Its Jacobian J(C) is an abelian surface (dimension 2).
The "Frobenius trace" t_{x,y,z} satisfies |t_{x,y,z}| ≤ 4√p (Weil bound for g=2).

So the new invariant should be:
  T₆ = Σ_{x,y,z} f(x,y,z) · t_{x,y,z}
  where f depends on the remaining Legendre symbols.
""")

# VERIFY: compute the genus-2 trace for specific primes
with open('full_TS_data.json') as f:
    data = json.load(f)

results = data['results']

def modpow(base, exp, mod):
    base = base % mod
    if base < 0: base += mod
    result = 1
    while exp > 0:
        if exp & 1: result = (result * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return result

def genus2_trace(x, y, z, p, chi):
    """Compute Σ_w χ(w·(w-1)·(x-w)·(y-w)·(z-w)) over w ∈ F_p"""
    total = 0
    for w in range(p):
        val = (w * ((w-1) % p) * ((x-w) % p) * ((y-w) % p) * ((z-w) % p)) % p
        total += chi[val]
    return total

def frobenius_trace(x, p, chi):
    """Compute Σ_z χ(z·(z-1)·(z-x)) = -a_x"""
    total = 0
    for z in range(p):
        val = (z * ((z-1) % p) * ((z-x) % p)) % p
        total += chi[val]
    return total

# Test for p = 97
p = 97
chi = [0] * p
for x in range(1, p):
    chi[x] = -1 if modpow(x, (p-1)//2, p) == p-1 else 1

print("=" * 70)
print(f"VERIFICATION for p = {p}")
print("=" * 70)

# Compute genus-2 traces for some (x,y,z)
print(f"\n  Genus-2 traces t(x,y,z) for p={p}:")
for x, y, z in [(2,3,4), (2,3,5), (5,10,20), (3,7,11)]:
    t = genus2_trace(x, y, z, p, chi)
    # Weil bound for genus 2: |t| ≤ 4√p ≈ 4·9.85 ≈ 39.4
    print(f"    t({x},{y},{z}) = {t}, bound = {4*p**0.5:.1f}")

# Compute "M2_genus2": Σ_{x,y,z} χ-products · t(x,y,z)²
# This is the analog of M2_twisted for c₅
print(f"\n  Computing M2_genus2 analogs...")

# First: what is the EXACT sum that appears?
# From the WHT: the W₃ component is the sum over 16275 subsets.
# The dominant contribution comes from subsets where the 4th vertex (w)
# factors are present: χ(w), χ(w-1), χ(x-w), χ(y-w), χ(z-w).
# 
# When we sum over w, the product χ(w)·χ(w-1)·χ(x-w)·χ(y-w)·χ(z-w)
# gives the genus-2 trace.
#
# The simplest such subset is S = 0b11_0100_0100_0001 = χ(x)·χ(w)·χ(x-w)·χ(y-w)·χ(z-w)
# But this doesn't separate cleanly.

# Instead, let's compute genus-2 traces for ALL valid triples and see
# if Σ t(x,y,z) matches the W₃ sum.

# For small p, compute the full sum:
M0_g2 = 0  # Σ t(x,y,z) over ordered triples (x<y<z) with x,y,z ∈ {2,...,p-1}
count = 0
for x in range(2, p):
    for y in range(x+1, p):
        for z in range(y+1, p):
            t = genus2_trace(x, y, z, p, chi)
            M0_g2 += t
            count += 1

print(f"\n  Σ t(x,y,z) over {count} triples = {M0_g2}")
print(f"  Expected C(p-2,3) = {count} ✓")

# Compare with c4g
c4g = results[0]['c4g']
print(f"\n  c₄(Γ) = {int(c4g)}")
print(f"  16384 · c₄(Γ) = {int(16384 * c4g)}")
print(f"  W₃_sum (from classify) = {int(16384*c4g + 2*p**3 - 29*p**2 + 138*p - 214 + 4*results[0]['u']*p - 8*results[0]['u'])}")

# Compute Σ χ(x)·t(x,y,z)
M1_g2 = 0
for x in range(2, p):
    for y in range(x+1, p):
        for z in range(y+1, p):
            t = genus2_trace(x, y, z, p, chi)
            M1_g2 += chi[x] * t
print(f"\n  Σ χ(x)·t(x,y,z) = {M1_g2}")

# Compute twisted second moment: Σ χ(x)·χ(y-1)·t(x,y,z)
M_twist = 0
for x in range(2, p):
    for y in range(x+1, p):
        for z in range(y+1, p):
            t = genus2_trace(x, y, z, p, chi)
            M_twist += chi[x] * chi[(y-1) % p] * t
print(f"  Σ χ(x)·χ(y-1)·t(x,y,z) = {M_twist}")
