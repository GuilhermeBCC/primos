"""
N4c: Correct verification of h(L_k, L_{k+1}) invariant
========================================================
N4 found invariant but N4b assumed gamma=0 which was wrong.
Let's use the EXACT coefficients from N4's output and verify properly.
Also: determine if the invariant is TAUTOLOGICAL (consequence of curve equation).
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

def gauss_solve(matrix, rhs, p):
    """Solve Ax = b mod p"""
    n = len(matrix)
    M = [matrix[i][:] + [rhs[i]] for i in range(n)]
    for col in range(n):
        found = -1
        for r in range(col, n):
            if M[r][col] % p != 0: found = r; break
        if found == -1: return None
        M[col], M[found] = M[found], M[col]
        inv_p = inv_mod(M[col][col], p)
        for j in range(n + 1): M[col][j] = M[col][j] * inv_p % p
        for r in range(n):
            if r == col: continue
            f = M[r][col]
            for j in range(n + 1): M[r][j] = (M[r][j] - f * M[col][j]) % p
    return [M[i][n] for i in range(n)]

print("="*70)
print("N4c: CORRECT h(L_k, L_{k+1}) INVARIANT")
print("="*70)

for p in [503, 1009, 2003, 5003]:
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
    
    # Monomials for degree 3 in (L, L1), excluding constant:
    # L, L1, L^2, L*L1, L1^2, L^3, L^2*L1, L*L1^2, L1^3
    monos = []
    for i in range(4):
        for j in range(4-i):
            if i+j > 0 and i+j <= 3:
                monos.append((i,j))
    
    # Collect consecutive lambda pairs
    pairs = []
    for k in sorted(lambdas.keys()):
        if k+1 in lambdas:
            pairs.append((lambdas[k], lambdas[k+1]))
    
    n_mono = len(monos)
    n_data = len(pairs)
    
    # Build difference matrix: h(pair_i) - h(pair_0) = 0
    # n_mono unknowns (coefficients), n_data-1 equations
    val0 = [pow(pairs[0][0], i, p) * pow(pairs[0][1], j, p) % p for i,j in monos]
    
    mat = []
    for idx in range(1, min(n_data, n_mono + 20)):
        L, L1 = pairs[idx]
        row = [(pow(L, i, p) * pow(L1, j, p) - val0[mi]) % p for mi,(i,j) in enumerate(monos)]
        mat.append(row)
    
    # Find null space
    from collections import Counter
    
    # Try solving: pick n_mono-1 rows, set one coefficient = 1
    # Easier: Gaussian elimination on the matrix
    m = min(len(mat), n_mono)
    M = [mat[i][:n_mono] for i in range(m)]
    
    # RREF
    pivot_cols = []
    row = 0
    for col in range(n_mono):
        found = -1
        for r in range(row, m):
            if M[r][col] % p != 0: found = r; break
        if found == -1: continue
        M[row], M[found] = M[found], M[row]
        pivot_cols.append(col)
        inv_p = inv_mod(M[row][col], p)
        for j in range(n_mono): M[row][j] = M[row][j] * inv_p % p
        for r2 in range(m):
            if r2 == row: continue
            f = M[r2][col]
            for j in range(n_mono): M[r2][j] = (M[r2][j] - f * M[row][j]) % p
        row += 1
    
    rank = len(pivot_cols)
    free_cols = [c for c in range(n_mono) if c not in pivot_cols]
    
    print(f"\np={p}, G=({Gx},{Gy}), order={order}")
    print(f"  {n_mono} monomials, rank={rank}, null_dim={n_mono-rank}")
    
    if not free_cols:
        print(f"  No invariant at degree 3")
        continue
    
    # Build null vectors
    for fc in free_cols:
        vec = [0] * n_mono
        vec[fc] = 1
        for i, pc in enumerate(pivot_cols):
            vec[pc] = (-M[i][fc]) % p
        
        # Evaluate h on ALL pairs
        vals = set()
        for L, L1 in pairs:
            h = sum(vec[mi] * pow(L, i, p) % p * pow(L1, j, p) % p 
                   for mi,(i,j) in enumerate(monos)) % p
            vals.add(h)
        
        if len(vals) == 1:
            h_const = vals.pop()
            print(f"  *** INVARIANT h = {h_const} ***")
            terms = [(vec[mi], i, j) for mi,(i,j) in enumerate(monos) if vec[mi] != 0]
            for coeff, i, j in terms:
                print(f"    + {coeff} * L^{i} * L1^{j}")
            
            # Now check: is this consequence of L_{k+1} = -L_k + c_k?
            # Substitute L1 = -L + c and simplify
            # This tells us whether h is genuinely new or tautological
            
            # The relation L1 = -L + c combined with:
            # c = 2*Gy / (Gx - x_k) and x_k = L^2 - x_{k-1} - Gx
            # means L1 is determined by (L, x_{k-1}).
            # And L is determined by x_{k-1}: L = (Gy - y_{k-1})/(Gx - x_{k-1})
            # So L1 is determined by L... up to the y ambiguity.
            
            # Actually: given L_k, what determines L_{k+1}?
            # L_k -> (x_{k-1}, y_{k-1}) -> x_k = L_k^2 - x_{k-1} - Gx
            # But x_{k-1} = Gx - (Gy-y_{k-1})/L_k ... this involves y_{k-1}
            # So L_k alone does NOT determine L_{k+1}!
            # The pair (L_k, x_{k-1}) does, but L_k alone requires x info.
            
            # THE INVARIANT CONSTRAINS L_k AND L_{k+1} WITHOUT x!
            # This means: not all (L_k, L_{k+1}) pairs are possible.
            # The orbit lies on the CURVE h(L, L1) = const in the L-L1 plane.
            # This IS a non-trivial constraint... but is it useful?
            
            print(f"\n  SIGNIFICANCE TEST:")
            print(f"    Does h(L, L1) = {h_const} constrain the orbit?")
            print(f"    The cubic h(L, L1) = {h_const} has ~O(p) solutions in F_p x F_p")
            print(f"    The orbit has {len(pairs)} consecutive (L, L1) pairs")
            print(f"    If the constraint is INDEPENDENT of the curve, it reduces search space")
            
            # Count total solutions of h(L, L1) = h_const in F_p x F_p
            n_solutions = 0
            for L in range(p):
                for L1 in range(p):
                    h = sum(vec[mi] * pow(L, i, p) % p * pow(L1, j, p) % p 
                           for mi,(i,j) in enumerate(monos)) % p
                    if h == h_const:
                        n_solutions += 1
                if p > 200: break  # too slow for large p
            
            if p <= 200:
                print(f"    Solutions of h=const in F_{p}^2: {n_solutions}/{p*p}")
                print(f"    Density: {n_solutions/(p*p):.4f}")
            
            # ALGEBRAIC TEST: substitute L_{k+1} = -L_k + c_k
            # The Abel equation holds. So:
            # h(L, -L+c) = const for all valid (L, c) pairs
            # Expanding h with the found coefficients...
            print(f"\n  ALGEBRAIC CHECK: h(L, -L+c) expansion")
            # For a few c values, check if h(L, -L+c) is independent of L
            test_c = [1, 2, 3, 5, 10, 50]
            for c in test_c:
                h_vals = set()
                for L in range(min(p, 100)):
                    L1 = (p - L + c) % p
                    h = sum(vec[mi] * pow(L, i, p) % p * pow(L1, j, p) % p 
                           for mi,(i,j) in enumerate(monos)) % p
                    h_vals.add(h)
                print(f"    c={c}: {len(h_vals)} unique h values (should be 1 if L-independent)")
            
        else:
            print(f"  vec from free col {fc}: {len(vals)} unique values (not invariant)")

print("\n" + "="*70)
print("DONE")
print("="*70)
