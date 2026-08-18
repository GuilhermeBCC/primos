"""
N7b: Verify if triple-slope invariants are GENUINELY new
========================================================
N7 found many h(L0, L1, L2) = const that "involve L2".
But these could be algebraic combinations of:
  C1(L0, L1) = const  (known cubic)
  C2(L1, L2) = const  (same cubic, shifted)

Test: given ONLY L0 and L2 (but NOT L1), can we deduce L1?
If the invariant constrains (L0, L2) independently, it's genuinely new.
If not, it's just C1 ∩ C2 (intersection of two known cubics sharing L1).
"""

def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P; x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0: return None
        lam = (3 * x1 * x1) * inv_mod(2 * y1, p) % p
    else:
        lam = (y2 - y1) * inv_mod(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def tonelli_shanks(n, p):
    if p % 4 == 3: return pow(n, (p + 1) // 4, p)
    Q_val = p - 1; S = 0
    while Q_val % 2 == 0: Q_val //= 2; S += 1
    z = 2
    while pow(z, (p - 1) // 2, p) != p - 1: z += 1
    M = S; c = pow(z, Q_val, p); t = pow(n, Q_val, p); R = pow(n, (Q_val + 1) // 2, p)
    while True:
        if t == 1: return R
        i = 1; temp = (t * t) % p
        while temp != 1: temp = (temp * temp) % p; i += 1
        b = pow(c, 1 << (M - i - 1), p); M = i
        c = (b * b) % p; t = (t * c) % p; R = (R * b) % p

def find_generator(p):
    best_G, best_order = None, 0
    for x in range(min(p, 200)):
        rhs = (x * x * x + 7) % p
        if pow(rhs, (p - 1) // 2, p) != 1: continue
        y = tonelli_shanks(rhs, p)
        if y is None: continue
        G = (x, y % p)
        Q = G
        for n in range(1, p + 2):
            Q = ec_add(Q, G, p)
            if Q is None:
                if n + 1 > best_order: best_G = G; best_order = n + 1
                break
        if best_order > p // 2: break
    return best_G, best_order

print("="*70)
print("N7b: ARE TRIPLE-SLOPE INVARIANTS GENUINELY NEW?")
print("="*70)

for p in [503, 1009]:
    G, order = find_generator(p)
    if G is None or order < 30: continue
    Gx, Gy = G
    
    orbit = [None]*(order+1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    lambdas = {}
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        d = (Gx - P[0]) % p
        if d == 0: continue
        lambdas[k] = (Gy - P[1]) * inv_mod(d, p) % p
    
    # Collect consecutive pairs and triples
    pairs = []
    for k in sorted(lambdas.keys()):
        if k+1 in lambdas:
            pairs.append((k, lambdas[k], lambdas[k+1]))
    
    triples = []
    for k in sorted(lambdas.keys()):
        if k+1 in lambdas and k+2 in lambdas:
            triples.append((k, lambdas[k], lambdas[k+1], lambdas[k+2]))
    
    print(f"\np={p}, G=({Gx},{Gy}), order={order}")
    
    # === KEY TEST ===
    # From the known cubic C(L,L1) = const, given L0 we can find L1:
    # C(L0, L1) = const is a CUBIC in L1 with L0 known.
    # It has at most 3 roots in F_p. So L0 determines L1 up to 3 choices.
    #
    # Similarly, from C(L1, L2) = const, given L2 we can find L1 up to 3 choices.
    #
    # So from (L0, L2) alone:
    # - L0 constrains L1 to at most 3 values (via C1)
    # - L2 constrains L1 to at most 3 values (via C2)
    # - Intersection: L1 is in at most 3 ∩ 3 values
    # - If generically 0 or 1, the triple is OVER-DETERMINED by the pair cubics
    # - If always 1, then the "triple invariant" is just C1 ∩ C2
    
    # Test: for each orbit triple, verify that C1 ∩ C2 uniquely determines L1
    
    # First, find the exact cubic C(L, L1)
    # We know it has form: L*L1^2 + L^2*L1 + 3*Gx*(L+L1) + gamma*(L^2+L1^2) + beta*L*L1 = H
    # From N4c, we know the coefficients. Let's recompute.
    
    # Use 4 pairs to determine alpha, beta, gamma, H
    # h = L*L1^2 + L^2*L1 + alpha*(L+L1) + beta*L*L1 + gamma*(L^2+L1^2) = H
    # 4 unknowns (alpha, beta, gamma, H) from 4 equations
    
    L0s = [(pairs[i][1], pairs[i][2]) for i in range(4)]
    # h(L,L1) = L*L1^2 + L^2*L1 + alpha*(L+L1) + beta*L*L1 + gamma*(L^2+L1^2)
    # For pair i: fi + alpha*ai + beta*bi + gamma*gi = H
    # fi = L*L1^2 + L^2*L1
    # ai = L+L1
    # bi = L*L1
    # gi = L^2+L1^2
    
    fs = [(L*L1*L1+L*L*L1)%p for L,L1 in L0s]
    a_s = [(L+L1)%p for L,L1 in L0s]
    bs = [(L*L1)%p for L,L1 in L0s]
    gs = [(L*L+L1*L1)%p for L,L1 in L0s]
    
    # System: alpha*(a0-ai) + beta*(b0-bi) + gamma*(g0-gi) = fi-f0 for i=1,2,3
    M = []
    rhs = []
    for i in range(1, 4):
        M.append([(a_s[0]-a_s[i])%p, (bs[0]-bs[i])%p, (gs[0]-gs[i])%p])
        rhs.append((fs[i]-fs[0])%p)
    
    # Solve 3x3 system
    det_M = (M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])
            -M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])
            +M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0])) % p
    
    if det_M == 0:
        print(f"  Degenerate system, trying gamma=0")
        continue
    
    inv_det = inv_mod(det_M, p)
    
    alpha = ((rhs[0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])
             -rhs[1]*(M[0][1]*M[2][2]-M[0][2]*M[2][1])
             +rhs[2]*(M[0][1]*M[1][2]-M[0][2]*M[1][1])) * inv_det) % p
    
    beta = ((M[0][0]*(rhs[1]*M[2][2]-rhs[2]*M[2][1])
            -rhs[0]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])
            +M[0][2]*(M[1][0]*rhs[2]-rhs[1]*M[2][0])) * inv_det) % p
    
    gamma = ((M[0][0]*(M[1][1]*rhs[2]-rhs[1]*M[2][1])
             -M[0][1]*(M[1][0]*rhs[2]-rhs[1]*M[2][0])
             +rhs[0]*(M[1][0]*M[2][1]-M[1][1]*M[2][0])) * inv_det) % p
    
    H = (fs[0] + alpha*a_s[0] + beta*bs[0] + gamma*gs[0]) % p
    
    print(f"  Cubic: h = L*L1^2 + L^2*L1 + {alpha}*(L+L1) + {beta}*L*L1 + {gamma}*(L^2+L1^2) = {H}")
    
    # Verify
    verified = 0
    for _, L, L1 in pairs:
        h = (L*L1*L1 + L*L*L1 + alpha*(L+L1) + beta*L*L1 + gamma*(L*L+L1*L1)) % p
        if h == H: verified += 1
    print(f"  Cubic verified: {verified}/{len(pairs)}")
    
    # Now: for each triple (L0, L1, L2), check if the pair cubics determine L1
    # C(L0, L1) = H  →  quadratic/cubic in L1
    # C(L1, L2) = H  →  quadratic/cubic in L1
    # How many common solutions?
    
    n_unique_1 = 0
    n_multi = 0
    n_zero = 0
    
    for _, L0, L1_actual, L2 in triples[:200]:
        # Find all L1 satisfying C(L0, L1) = H
        solutions_1 = []
        for L1_test in range(p):
            h = (L0*L1_test*L1_test + L0*L0*L1_test + alpha*(L0+L1_test) 
                 + beta*L0*L1_test + gamma*(L0*L0+L1_test*L1_test)) % p
            if h == H:
                solutions_1.append(L1_test)
        
        # Find all L1 satisfying C(L1, L2) = H
        solutions_2 = []
        for L1_test in range(p):
            h = (L1_test*L2*L2 + L1_test*L1_test*L2 + alpha*(L1_test+L2) 
                 + beta*L1_test*L2 + gamma*(L1_test*L1_test+L2*L2)) % p
            if h == H:
                solutions_2.append(L1_test)
        
        # Intersection
        common = set(solutions_1) & set(solutions_2)
        
        if len(common) == 1:
            n_unique_1 += 1
            assert L1_actual in common, f"L1={L1_actual} not in common={common}"
        elif len(common) > 1:
            n_multi += 1
        else:
            n_zero += 1
    
    total = n_unique_1 + n_multi + n_zero
    print(f"\n  === INTERSECTION TEST (C1 ∩ C2) ===")
    print(f"  Tested {total} triples:")
    print(f"    Unique L1 (C1∩C2 = 1 point): {n_unique_1} ({100*n_unique_1/total:.1f}%)")
    print(f"    Multiple L1 (C1∩C2 > 1):     {n_multi} ({100*n_multi/total:.1f}%)")
    print(f"    No solution (C1∩C2 = ∅):      {n_zero} ({100*n_zero/total:.1f}%)")
    
    if n_unique_1 == total:
        print(f"\n  *** C1 ∩ C2 ALWAYS UNIQUELY determines L1! ***")
        print(f"  The triple invariants are REDUNDANT (consequences of pairwise cubics)")
    elif n_unique_1 > 0.9 * total:
        print(f"\n  C1 ∩ C2 almost always unique. Triple invariants mostly redundant.")
    else:
        print(f"\n  C1 ∩ C2 is NOT always unique. Triple invariants may be GENUINELY new!")

print("\n" + "="*70)
print("CONCLUSION")
print("="*70)
