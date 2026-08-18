"""
N7: Triple-slope invariant h(L_k, L_{k+1}, L_{k+2}) = const ?
===============================================================
h(L_k, L_{k+1}) is tautological (cubic from curve equation).
But does adding L_{k+2} yield NEW information?

Since (L_k, L_{k+1}) satisfies cubic C1 and (L_{k+1}, L_{k+2}) satisfies C2,
the triple lies on the intersection C1 ∩ C2 (sharing L_{k+1}).

If the intersection has lower dimension, it could constrain the orbit further.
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

def gauss_null_mod(matrix, p):
    m = len(matrix)
    if m == 0: return 0, []
    n = len(matrix[0])
    M = [row[:] for row in matrix]
    pivot_cols = []
    row = 0
    for col in range(n):
        found = -1
        for r in range(row, m):
            if M[r][col] % p != 0: found = r; break
        if found == -1: continue
        M[row], M[found] = M[found], M[row]
        pivot_cols.append(col)
        inv_p = inv_mod(M[row][col], p)
        for j in range(n): M[row][j] = M[row][j] * inv_p % p
        for r2 in range(m):
            if r2 == row: continue
            if M[r2][col] % p == 0: continue
            f = M[r2][col]
            for j in range(n): M[r2][j] = (M[r2][j] - f * M[row][j]) % p
        row += 1
    rank = len(pivot_cols)
    free_cols = [c for c in range(n) if c not in pivot_cols]
    null_basis = []
    for fc in free_cols:
        vec = [0] * n
        vec[fc] = 1
        for i, pc in enumerate(pivot_cols):
            vec[pc] = (-M[i][fc]) % p
        null_basis.append(vec)
    return rank, null_basis

print("="*70)
print("N7: TRIPLE-SLOPE INVARIANT h(L_k, L_{k+1}, L_{k+2})")
print("="*70)

for p in [503, 1009, 2003]:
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
    
    # Collect consecutive triples (L_k, L_{k+1}, L_{k+2})
    triples = []
    for k in sorted(lambdas.keys()):
        if k+1 in lambdas and k+2 in lambdas:
            triples.append((lambdas[k], lambdas[k+1], lambdas[k+2]))
    
    print(f"\np={p}, G=({Gx},{Gy}), order={order}, triples={len(triples)}")
    
    # Search for h(L0, L1, L2) = const, degree 1..3
    for deg in range(1, 4):
        monos = [(i,j,k_) for i in range(deg+1) for j in range(deg+1-i) 
                 for k_ in range(deg+1-i-j) if i+j+k_ > 0]
        n_m = len(monos)
        
        if len(triples) < n_m + 5:
            print(f"  deg={deg}: not enough data ({len(triples)} < {n_m+5})")
            continue
        
        # Build difference matrix
        t0 = triples[0]
        base = [pow(t0[0], i, p) * pow(t0[1], j, p) % p * pow(t0[2], k_, p) % p 
                for i,j,k_ in monos]
        
        mat = []
        for idx in range(1, min(len(triples), n_m + 15)):
            t = triples[idx]
            row = [(pow(t[0], i, p) * pow(t[1], j, p) % p * pow(t[2], k_, p) % p 
                    - base[mi]) % p for mi, (i,j,k_) in enumerate(monos)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        
        non_trivial = [v for v in null if any(x != 0 for x in v)]
        
        found_any = False
        for vec in non_trivial:
            vals = set()
            for t in triples:
                h = sum(vec[mi] * pow(t[0], i, p) % p * pow(t[1], j, p) % p 
                       * pow(t[2], k_, p) % p for mi,(i,j,k_) in enumerate(monos)) % p
                vals.add(h)
            
            if len(vals) == 1:
                h_const = vals.pop()
                terms = [(vec[mi], i, j, k_) for mi,(i,j,k_) in enumerate(monos) if vec[mi]]
                print(f"  deg={deg}: *** INVARIANT h = {h_const} ***")
                for coeff, i, j, k_ in terms[:8]:
                    print(f"    + {coeff} * L0^{i}*L1^{j}*L2^{k_}")
                if len(terms) > 8:
                    print(f"    ... ({len(terms)} terms total)")
                found_any = True
                
                # Check: is it tautological?
                # The pair (L0,L1) already satisfies cubic C1(L0,L1) = const
                # The pair (L1,L2) satisfies cubic C2(L1,L2) = const  
                # Does h = f(C1, C2) (dependent on the known cubics)?
                
                # Test: does h depend on L2 at all?
                # If not, it's just the known cubic in (L0, L1)
                has_L2 = any(k_ > 0 for _, _, _, k_ in terms)
                if not has_L2:
                    print(f"    -> This is just h(L0, L1) = const (no L2 dependence)")
                    print(f"    -> TAUTOLOGICAL (known cubic)")
                else:
                    print(f"    -> INVOLVES L2! Checking if independent...")
                    # Check: compute h with L2 replaced by random values
                    # If h is still constant, it doesn't genuinely depend on L2
                    import random
                    for trial in range(5):
                        fake_vals = set()
                        for L0, L1, L2 in triples[:50]:
                            L2_fake = random.randint(0, p-1)
                            h = sum(vec[mi] * pow(L0, i, p) % p * pow(L1, j, p) % p 
                                   * pow(L2_fake, k_, p) % p for mi,(i,j,k_) in enumerate(monos)) % p
                            fake_vals.add(h)
                        if len(fake_vals) == 1:
                            print(f"    -> L2 coefficient is effectively ZERO (tautological)")
                            break
                    else:
                        print(f"    -> L2 is GENUINE! This is a NEW constraint!")
                        print(f"    *** POTENTIAL BREAKTHROUGH ***")
            elif len(vals) <= 3:
                print(f"  deg={deg}: {len(vals)} unique values (close)")
        
        if not found_any and not non_trivial:
            print(f"  deg={deg}: {n_m} mono, rank={rank}, null_dim=0")
        elif not found_any:
            print(f"  deg={deg}: {n_m} mono, null_dim={len(non_trivial)}, no invariant")

    # Also test: 4-consecutive and 5-consecutive lambdas at degree 1
    # h = a*L0 + b*L1 + c*L2 + d*L3 = const ?
    for window in [4, 5]:
        tuples = []
        for k in sorted(lambdas.keys()):
            ok = True
            vals = []
            for w in range(window):
                if k+w not in lambdas:
                    ok = False; break
                vals.append(lambdas[k+w])
            if ok:
                tuples.append(vals)
        
        if len(tuples) < window + 5:
            continue
        
        # Linear invariant: a0*L0 + a1*L1 + ... = const
        monos_lin = list(range(window))
        n_m = window
        
        t0 = tuples[0]
        base = [t0[i] for i in range(window)]
        
        mat = []
        for idx in range(1, min(len(tuples), n_m + 15)):
            t = tuples[idx]
            row = [(t[i] - base[i]) % p for i in range(window)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        non_trivial = [v for v in null if any(x != 0 for x in v)]
        
        for vec in non_trivial:
            vals = set()
            for t in tuples:
                h = sum(vec[i] * t[i] for i in range(window)) % p
                vals.add(h)
            if len(vals) == 1:
                print(f"\n  Window={window}, LINEAR: *** INVARIANT! ***")
                for i in range(window):
                    if vec[i]:
                        print(f"    + {vec[i]} * L_{i}")
                print(f"    = {vals.pop()}")
                # Check: this is likely sum of consecutive lambdas = related to telescoping
                # lambda_{k+1} = -lambda_k + c_k
                # So sum_{i} a_i * lambda_{k+i} involves the c_k's
                # For a_i = (1, -1): lambda_k - lambda_{k+1} = -c_k + 2*lambda_k (not const)
            elif len(vals) <= 3:
                print(f"  Window={window}, linear: {len(vals)} unique (close)")
        
        if not non_trivial:
            print(f"  Window={window}, linear: rank={rank}, null_dim=0")

print("\n" + "="*70)
print("DONE")
print("="*70)
