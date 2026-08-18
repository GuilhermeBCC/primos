"""
Experiment 8C: Deep Primorial Analysis - 10000 orbit points

Key findings from 8B:
- Coprime density: 27.4% vs expected 22.9% -> RATIO = 1.20
  This is a 20% EXCESS of orbit points on coprime spokes!
  
- Spoke transitions are near-uniform (no strong Markov structure)
- BUT: the coprimality itself is biased!

Questions:
1. Does the coprime excess persist with more points? 
2. Is it an artifact of the curve equation or the generator?
3. What is the distribution on the EXTENDED wheel (W7, W8...)?
4. Can we explain the excess algebraically?
"""
import os
from math import gcd
from functools import reduce

def modinv_p(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv_p(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv_p(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

print("=" * 70)
print("EXP 8C: DEEP PRIMORIAL — 10000 POINTS")
print("=" * 70)

p = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

NUM_STEPS = 5000

# Compute orbit
print(f"\nComputing {NUM_STEPS} orbit points...")
orbit_x = []
P = G
for k in range(NUM_STEPS):
    orbit_x.append(P[0])
    P = ec_add(P, G, p)
    if k % 1000 == 0 and k > 0:
        print(f"  {k} done...")

print(f"  {NUM_STEPS} done.\n")

# =================================================================
# PART 1: COPRIMALITY EXCESS — QUANTIFY PRECISELY
# =================================================================
print("[1] COPRIMALITY EXCESS vs PRIMORIAL SIZE")
print("-" * 50)

primorials = [
    ([2], 2),
    ([2,3], 6),
    ([2,3,5], 30),
    ([2,3,5,7], 210),
    ([2,3,5,7,11], 2310),
    ([2,3,5,7,11,13], 30030),
]

for primes_list, W in primorials:
    phi_W = sum(1 for i in range(W) if gcd(i, W) == 1)
    expected = phi_W / W
    
    coprime_count = sum(1 for x in orbit_x if gcd(x % W, W) == 1)
    actual = coprime_count / NUM_STEPS
    ratio = actual / expected
    
    # Statistical significance: z-score
    # Under null: binomial with p = expected
    import math
    se = math.sqrt(expected * (1-expected) / NUM_STEPS)
    z = (actual - expected) / se if se > 0 else 0
    
    print(f"  W={W:6d} ({primes_list})")
    print(f"    phi(W)/W = {phi_W}/{W} = {expected:.4f}")
    print(f"    Actual   = {coprime_count}/{NUM_STEPS} = {actual:.4f}")
    print(f"    Ratio    = {ratio:.3f} (1.000 = no bias)")
    print(f"    z-score  = {z:.2f}")
    print()

# =================================================================
# PART 2: PER-PRIME DENSITY — WHERE IS THE BIAS?
# =================================================================
print("\n[2] PER-PRIME RESIDUE DENSITY")
print("-" * 50)
print("  For each prime q, what fraction of orbit AVOIDS residue 0?\n")

for q in [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]:
    # Count how many orbit points have x % q == 0
    zero_count = sum(1 for x in orbit_x if x % q == 0)
    expected_zero = NUM_STEPS / q
    
    # Count x on curve mod q (where x^3+7 is QR)
    curve_count = 0
    for r in range(q):
        rhs = (r**3 + 7) % q
        if rhs == 0 or (q > 2 and pow(rhs, (q-1)//2, q) == 1):
            curve_count += 1
    
    print(f"  q={q:2d}: x==0 count={zero_count:4d} "
          f"(expected={expected_zero:.0f}, ratio={zero_count/expected_zero:.2f}) | "
          f"curve residues: {curve_count}/{q} = {curve_count/q:.2f}")

# =================================================================
# PART 3: FULL RESIDUE DISTRIBUTION PER PRIME
# =================================================================
print(f"\n\n[3] RESIDUE DISTRIBUTION (chi-squared test)")
print("-" * 50)

for q in [2, 3, 5, 7, 11, 13]:
    counts = [0] * q
    for x in orbit_x:
        counts[x % q] += 1
    
    expected = NUM_STEPS / q
    chi2 = sum((c - expected)**2 / expected for c in counts)
    # Critical chi2 at 5% for df=q-1
    df = q - 1
    
    # Which residues have x^3+7 = 0 mod q? (singular points)
    singular = [r for r in range(q) if (r**3 + 7) % q == 0]
    
    print(f"  mod {q:2d}: chi2={chi2:.2f} (df={df})")
    print(f"    counts: {counts}")
    
    # Deviation from uniform
    max_dev = max(abs(c/NUM_STEPS - 1/q) / (1/q) for c in counts)
    print(f"    max deviation: {max_dev:.1%}")
    
    if singular:
        for s in singular:
            print(f"    SINGULAR: x^3+7=0 at x={s}, count={counts[s]} "
                  f"({'HIGH' if counts[s] > expected*1.1 else 'LOW' if counts[s] < expected*0.9 else 'NORMAL'})")
    print()

# =================================================================
# PART 4: THE KEY TEST — CURVE STRUCTURE vs UNIFORM
# =================================================================
print(f"\n\n[4] CURVE STRUCTURE: x^3+7 QUADRATIC RESIDUOSITY")
print("-" * 50)
print(f"  For a point (x,y) on y^2=x^3+7, x^3+7 MUST be a QR mod p.")
print(f"  But what about mod small primes q?\n")

for q in [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]:
    # x^3+7 mod q for orbit points
    qr_count = 0
    qnr_count = 0
    zero_count = 0
    for x in orbit_x[:1000]:
        rhs = (x**3 + 7) % q
        if rhs == 0:
            zero_count += 1
        elif q > 2 and pow(rhs, (q-1)//2, q) == 1:
            qr_count += 1
        else:
            qnr_count += 1
    
    total = qr_count + qnr_count + zero_count
    print(f"  mod {q:2d}: x^3+7 is QR:{qr_count} ({qr_count/total:.1%}) "
          f"QNR:{qnr_count} ({qnr_count/total:.1%}) "
          f"zero:{zero_count} ({zero_count/total:.1%})")
    
    # Expected for random x: 
    qr_res = sum(1 for r in range(q) if r != 0 and pow(r, (q-1)//2, q) == 1)
    # For random x, x^3+7 mod q can be any value depending on x mod q
    # Count: for each r in Z/qZ, what is x^3+7 mod q? 
    rhs_dist = {}
    for r in range(q):
        val = (r**3 + 7) % q
        rhs_dist[val] = rhs_dist.get(val, 0) + 1
    
    exp_qr = sum(count for val, count in rhs_dist.items() 
                 if val != 0 and (q <= 2 or pow(val, (q-1)//2, q) == 1))
    exp_qnr = sum(count for val, count in rhs_dist.items() 
                  if val != 0 and q > 2 and pow(val, (q-1)//2, q) != 1)
    exp_zero = sum(count for val, count in rhs_dist.items() if val == 0)
    
    print(f"         Expected for uniform x: QR:{exp_qr}/{q} QNR:{exp_qnr}/{q} zero:{exp_zero}/{q}")
    
    # KEY: does the orbit PREFERENTIALLY visit x where x^3+7 is QR mod q?
    if q > 2:
        obs_qr_frac = qr_count / total
        exp_qr_frac = exp_qr / q
        print(f"         QR fraction: observed={obs_qr_frac:.3f} vs expected={exp_qr_frac:.3f} "
              f"-> ratio={obs_qr_frac/exp_qr_frac:.3f}" if exp_qr_frac > 0 else "")
    print()

print(f"\n{'='*70}")
print("DEEP ANALYSIS CONCLUSIONS")
print(f"{'='*70}")
