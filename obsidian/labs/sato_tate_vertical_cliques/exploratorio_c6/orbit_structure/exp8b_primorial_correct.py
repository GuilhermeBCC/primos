"""
Experiment 8B: CORRECT Primorial Analysis

The mismatch in 8A was because D_q(0) = 0 is a FIXED POINT,
but the FULL computation D(Gx) mod q != D_q(Gx mod q) when
the division mod p doesn't commute with mod q.

KEY CORRECTION:
D(x) = (x^4 - 56x)/(4x^3 + 28) mod p  -- division is mod p, NOT mod q!
The reduction mod q happens AFTER the full mod p computation.
So D_q is NOT simply the "naive" formula computed mod q.

The CORRECT approach:
D(x) mod q = [(x^4 - 56x) * (4x^3+28)^{-1} mod p] mod q
This is NOT the same as (x^4 - 56x) * (4x^3+28)^{-1} mod q
unless p = q.

But there IS structure: the orbit x(2^m * G) on the FULL curve
has a well-defined trajectory mod q. Let's track it directly.

THE RIGHT QUESTION:
For the SEQUENTIAL orbit x(G), x(2G), x(3G), ..., x(nG),
how does it move through the primorial spokes?
This is not about the D-map, but about the +G map!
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
print("EXP 8B: CORRECT PRIMORIAL WHEEL ANALYSIS")
print("=" * 70)

p = 2**256 - 2**32 - 977
n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

W_primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
W6 = 2*3*5*7*11*13  # = 30030

# =================================================================
# PART 1: Sequential orbit x(k*G) mod small primes
# =================================================================
print("\n[1] SEQUENTIAL ORBIT x(k*G) mod SMALL PRIMES")
print("-" * 50)
print("Computing k*G for k=1..500, tracking x mod each spoke prime\n")

NUM_STEPS = 500
orbit_x = []
P = G
for k in range(1, NUM_STEPS + 1):
    orbit_x.append(P[0])
    P = ec_add(P, G, p)

# Track mod each prime
spoke_seqs = {}
for q in W_primes:
    spoke_seqs[q] = [x % q for x in orbit_x]

# Display first 50
print("  First 50 steps of x(k*G) mod each spoke:")
for q in W_primes[:7]:
    seq = spoke_seqs[q][:50]
    print(f"    mod {q:2d}: {seq}")

# =================================================================
# PART 2: SPOKE FREQUENCY ANALYSIS
# =================================================================
print(f"\n\n[2] SPOKE FREQUENCY ANALYSIS")
print("-" * 50)
print(f"  How often does x(k*G) visit each spoke?\n")

for q in W_primes:
    seq = spoke_seqs[q]
    counts = {}
    for v in seq:
        counts[v] = counts.get(v, 0) + 1
    
    # Expected if uniform: NUM_STEPS/q per spoke
    expected = NUM_STEPS / q
    
    # Sort by count
    sorted_counts = sorted(counts.items())
    
    # Chi-squared-like deviation
    chi2 = sum((c - expected)**2 / expected for _, c in sorted_counts)
    
    # Find which residues are on the curve mod q
    curve_residues = set()
    for x in range(q):
        rhs = (x**3 + 7) % q
        if rhs == 0 or (q > 2 and pow(rhs, (q-1)//2, q) == 1):
            curve_residues.add(x)
    
    n_visited = len(counts)
    n_curve = len(curve_residues)
    visited_set = set(counts.keys())
    
    print(f"  mod {q:2d}: {n_visited}/{q} spokes visited, "
          f"curve has {n_curve} valid x-residues, "
          f"chi2={chi2:.1f}")
    
    # Show distribution
    bar_scale = 100 / max(c for _, c in sorted_counts) if sorted_counts else 1
    for v, c in sorted_counts:
        on_curve = '*' if v in curve_residues else ' '
        bar = '#' * int(c * bar_scale)
        print(f"      {v:2d}{on_curve}: {c:3d} |{bar}")
    
    # Missing spokes
    missing = set(range(q)) - visited_set
    if missing:
        print(f"      MISSING: {sorted(missing)}")
    print()

# =================================================================
# PART 3: TRANSITION MATRIX mod q
# =================================================================
print(f"\n\n[3] SPOKE TRANSITION MATRIX (MARKOV CHAIN)")
print("-" * 50)
print(f"  For each spoke s, what's the probability of jumping to spoke s'?\n")

for q in [2, 3, 5, 7]:
    seq = spoke_seqs[q]
    trans = {}
    for i in range(len(seq)-1):
        s_from = seq[i]
        s_to = seq[i+1]
        if s_from not in trans:
            trans[s_from] = {}
        trans[s_from][s_to] = trans[s_from].get(s_to, 0) + 1
    
    print(f"  === mod {q} ===")
    for s_from in sorted(trans.keys()):
        total = sum(trans[s_from].values())
        probs = {s_to: count/total for s_to, count in sorted(trans[s_from].items())}
        prob_str = ' '.join(f"{s_to}:{prob:.2f}" for s_to, prob in sorted(probs.items()))
        print(f"    {s_from} -> {prob_str}")
    print()

# =================================================================
# PART 4: THE SEQUENTIAL ORBIT ON THE FULL PRIMORIAL WHEEL
# =================================================================
print(f"\n\n[4] SPOKE VECTOR TRAJECTORY")
print("-" * 50)

# Compute spoke vector for first 30 steps
print(f"  v(k) = (x mod 2, x mod 3, x mod 5, x mod 7) for k=1..30:")
for k in range(30):
    v = tuple(spoke_seqs[q][k] for q in [2, 3, 5, 7])
    # Also compute the wheel position mod 210
    wheel_pos = orbit_x[k] % 210
    # coprime to 210?
    is_coprime = gcd(wheel_pos, 210) == 1
    print(f"    k={k+1:3d}: v={v}, x mod 210 = {wheel_pos:3d}, "
          f"coprime(x,210)={'Y' if is_coprime else 'N'}")

# =================================================================
# PART 5: COPRIMALITY PATTERN — THE SIEVE STRUCTURE
# =================================================================
print(f"\n\n[5] COPRIMALITY WITH W = 2*3*5*7 = 210")
print("-" * 50)
print(f"  In prime research, primes land ONLY on coprime spokes.")
print(f"  Does the EC orbit have a preference for coprime spokes?\n")

coprime_count = 0
not_coprime_count = 0
coprime_pattern = []
for k in range(NUM_STEPS):
    x_mod_210 = orbit_x[k] % 210
    is_coprime = gcd(x_mod_210, 210) == 1
    coprime_pattern.append(1 if is_coprime else 0)
    if is_coprime:
        coprime_count += 1
    else:
        not_coprime_count += 1

euler_phi_210 = sum(1 for i in range(210) if gcd(i, 210) == 1)  # = 48
expected_coprime = euler_phi_210 / 210  # = 48/210

print(f"  Coprime: {coprime_count}/{NUM_STEPS} = {coprime_count/NUM_STEPS:.3f}")
print(f"  Expected (random): {expected_coprime:.3f} ({euler_phi_210}/210)")
print(f"  Ratio actual/expected: {(coprime_count/NUM_STEPS)/expected_coprime:.3f}")

# Coprime pattern autocorrelation
N = len(coprime_pattern)
mean_c = sum(coprime_pattern) / N
var_c = sum((c - mean_c)**2 for c in coprime_pattern) / N
if var_c > 0:
    print(f"\n  Coprimality autocorrelation:")
    for lag in range(1, 15):
        ac = sum((coprime_pattern[i]-mean_c)*(coprime_pattern[(i+lag)%N]-mean_c) 
                 for i in range(N)) / (N * var_c)
        bar = '#' * int(abs(ac) * 50)
        sign = '+' if ac >= 0 else '-'
        print(f"    lag {lag:2d}: {sign}{abs(ac):.4f} |{bar}")

# =================================================================
# PART 6: SPOKE-TO-SPOKE AUTOCORRELATION (key CRT test)
# =================================================================
print(f"\n\n[6] SPOKE-TO-SPOKE DISTANCES")
print("-" * 50)
print(f"  For each prime q, compute d(k) = x(k+1)*G - x(k*G) mod q")
print(f"  Does the DIFFERENCE sequence have structure?\n")

for q in [3, 5, 7, 11, 13]:
    seq = spoke_seqs[q]
    diffs = [(seq[i+1] - seq[i]) % q for i in range(len(seq)-1)]
    
    # Frequency of each difference
    diff_counts = {}
    for d in diffs:
        diff_counts[d] = diff_counts.get(d, 0) + 1
    
    print(f"  mod {q}: diff distribution:")
    for d in sorted(diff_counts.keys()):
        count = diff_counts[d]
        bar = '#' * int(count * 80 / max(diff_counts.values()))
        print(f"    d={d}: {count:4d} |{bar}")
    
    # Check autocorrelation of diff sequence
    mean_d = sum(diffs) / len(diffs)
    var_d = sum((d - mean_d)**2 for d in diffs) / len(diffs)
    if var_d > 0:
        ac1 = sum((diffs[i]-mean_d)*(diffs[i+1]-mean_d) 
                   for i in range(len(diffs)-1)) / ((len(diffs)-1) * var_d)
        print(f"    autocorr(1) = {ac1:.4f}")
    print()

# =================================================================
# PART 7: THE WHEEL POSITION MODULO W# = 2310
# =================================================================
print(f"\n\n[7] FULL PRIMORIAL WHEEL W5 = 2*3*5*7*11 = 2310")
print("-" * 50)

W5 = 2*3*5*7*11  # 2310
wheel_positions = [x % W5 for x in orbit_x]
unique_positions = set(wheel_positions)
euler_phi_W5 = sum(1 for i in range(W5) if gcd(i, W5) == 1)  # 480

print(f"  Total orbit points: {NUM_STEPS}")
print(f"  Distinct wheel positions visited: {len(unique_positions)}/{W5}")
print(f"  phi(W5) = {euler_phi_W5} coprime spokes")

# How many are on coprime spokes?
coprime_positions = [pos for pos in wheel_positions if gcd(pos, W5) == 1]
print(f"  Points on coprime spokes: {len(coprime_positions)}/{NUM_STEPS} "
      f"({len(coprime_positions)/NUM_STEPS:.1%})")
print(f"  Expected if random: {euler_phi_W5/W5:.1%}")

# Most visited positions
pos_counts = {}
for pos in wheel_positions:
    pos_counts[pos] = pos_counts.get(pos, 0) + 1

top_10 = sorted(pos_counts.items(), key=lambda x: -x[1])[:10]
print(f"\n  Top 10 most visited spokes (mod {W5}):")
for pos, count in top_10:
    cop = 'coprime' if gcd(pos, W5) == 1 else f'gcd={gcd(pos,W5)}'
    print(f"    spoke {pos:4d}: {count} visits ({cop})")

print(f"\n{'='*70}")
print("PRIMORIAL WHEEL CONCLUSIONS")
print(f"{'='*70}")
