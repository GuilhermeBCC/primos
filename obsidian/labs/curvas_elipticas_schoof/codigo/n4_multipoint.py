"""
MULTI-POINT INVARIANTS
=======================
Single-point invariants h(L_k, x_k) = const were ALL tautological.
But maybe a function of CONSECUTIVE orbit points is conserved:

  h(L_k, L_{k+1}) = const ?
  h(x_k, x_{k+1}) = const ?
  h(L_k, L_{k+1}, x_k) = const ?
  h(x_k, x_{k+1}, x_{k+2}) = const ?  (Semaev S_3!)
  h(L_k, x_k, L_{k+1}, x_{k+1}) = const ?

Also: multi-step RATIOS and PRODUCTS:
  L_k * L_{k+1} = const ?
  L_k + L_{k+1} = function of x_k ?
  (L_k * L_{k+1} - x_k) = const ?
"""
import math
from collections import Counter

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
    """Find null space of matrix mod p."""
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
        for r in range(m):
            if r == row: continue
            if M[r][col] % p == 0: continue
            f = M[r][col]
            for j in range(n): M[r][j] = (M[r][j] - f * M[row][j]) % p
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

def compute_orbit_full(p):
    G, order = find_generator(p)
    if G is None or order < 30: return None, None, None, None, None
    Gx, Gy = G
    orbit = [None]*(order+1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    # slopes L_k = (Gy - y_{k-1})/(Gx - x_{k-1})
    lambdas = {}
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        d = (Gx - P[0]) % p
        if d == 0: continue
        lambdas[k] = (Gy - P[1]) * inv_mod(d, p) % p
    # c_k
    ck = {}
    for k in range(2, order-1):
        if k in lambdas and k+1 in lambdas:
            ck[k] = (lambdas[k] + lambdas[k+1]) % p
    return G, order, orbit, lambdas, ck

# =============================================
# PART A: Algebraic multi-point invariants via interpolation
# =============================================
def search_multipoint_invariant(p, orbit, lambdas, ck, G, max_deg=5):
    """Search for h(v1, v2, ...) = const where vi are consecutive orbit values"""
    Gx, Gy = G
    order = len(orbit) - 1
    
    # Build consecutive data tuples
    # For each k: (L_k, x_{k-1}, y_{k-1}, L_{k+1}, x_k, y_k, c_k)
    tuples = []
    for k in range(2, order-2):
        if k not in lambdas or k+1 not in lambdas: continue
        if orbit[k-1] is None or orbit[k] is None: continue
        if k not in ck: continue
        tuples.append({
            'k': k,
            'L': lambdas[k], 'L1': lambdas[k+1],
            'x': orbit[k-1][0], 'y': orbit[k-1][1],
            'x1': orbit[k][0], 'y1': orbit[k][1],
            'c': ck[k]
        })
    
    n_data = len(tuples)
    print(f"\n  p={p}, order={order}, data tuples={n_data}")
    
    # ---- Test A1: h(L_k, L_{k+1}) = const ----
    print(f"\n  --- A1: h(L_k, L_{{k+1}}) = const ---")
    for deg in range(1, max_deg+1):
        monos = [(i,j) for i in range(deg+1) for j in range(deg+1-i) if i+j > 0]
        n_m = len(monos)
        if n_data < n_m + 5: continue
        
        t0 = tuples[0]
        base = [pow(t0['L'], i, p) * pow(t0['L1'], j, p) % p for i,j in monos]
        
        mat = []
        for idx in range(1, min(n_data, n_m + 10)):
            t = tuples[idx]
            row = [(pow(t['L'], i, p) * pow(t['L1'], j, p) - base[mi]) % p 
                   for mi, (i,j) in enumerate(monos)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        for vec in null:
            if all(v == 0 for v in vec): continue
            vals = set()
            for t in tuples:
                h = sum(vec[mi] * pow(t['L'], i, p) % p * pow(t['L1'], j, p) % p 
                       for mi,(i,j) in enumerate(monos)) % p
                vals.add(h)
            if len(vals) == 1:
                terms = [f"{vec[mi]}*L^{i}*L1^{j}" for mi,(i,j) in enumerate(monos) if vec[mi]]
                print(f"    deg={deg}: *** INVARIANT! h = {' + '.join(terms)} = {vals.pop()} ***")
                return True
            elif len(vals) <= 3:
                print(f"    deg={deg}: {len(vals)} unique (close)")
        if not null:
            print(f"    deg={deg}: {n_m} mono, null_dim=0")
    
    # ---- Test A2: h(x_k, x_{k+1}) = const ----
    print(f"\n  --- A2: h(x_k, x_{{k+1}}) = const ---")
    for deg in range(1, max_deg+1):
        monos = [(i,j) for i in range(deg+1) for j in range(deg+1-i) if i+j > 0]
        n_m = len(monos)
        if n_data < n_m + 5: continue
        
        t0 = tuples[0]
        base = [pow(t0['x'], i, p) * pow(t0['x1'], j, p) % p for i,j in monos]
        
        mat = []
        for idx in range(1, min(n_data, n_m + 10)):
            t = tuples[idx]
            row = [(pow(t['x'], i, p) * pow(t['x1'], j, p) - base[mi]) % p 
                   for mi, (i,j) in enumerate(monos)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        for vec in null:
            if all(v == 0 for v in vec): continue
            vals = set()
            for t in tuples:
                h = sum(vec[mi] * pow(t['x'], i, p) % p * pow(t['x1'], j, p) % p 
                       for mi,(i,j) in enumerate(monos)) % p
                vals.add(h)
            if len(vals) == 1:
                terms = [f"{vec[mi]}*x^{i}*x1^{j}" for mi,(i,j) in enumerate(monos) if vec[mi]]
                print(f"    deg={deg}: *** INVARIANT! h = {' + '.join(terms)} = {vals.pop()} ***")
                # Is it tautological? (Semaev S_3 relation?)
                print(f"    Checking if this is Semaev S_3...")
                return True
            elif len(vals) <= 3:
                print(f"    deg={deg}: {len(vals)} unique (close)")
        if not null:
            print(f"    deg={deg}: {n_m} mono, null_dim=0")
    
    # ---- Test A3: h(L_k, L_{k+1}, x_k) = const ----
    print(f"\n  --- A3: h(L_k, L_{{k+1}}, x_k) = const ---")
    for deg in range(1, min(max_deg, 4)+1):
        monos = [(i,j,k_) for i in range(deg+1) for j in range(deg+1-i) 
                 for k_ in range(deg+1-i-j) if i+j+k_ > 0]
        n_m = len(monos)
        if n_data < n_m + 5: continue
        
        t0 = tuples[0]
        base = [pow(t0['L'], i, p) * pow(t0['L1'], j, p) % p * pow(t0['x'], k_, p) % p 
                for i,j,k_ in monos]
        
        mat = []
        for idx in range(1, min(n_data, n_m + 10)):
            t = tuples[idx]
            row = [(pow(t['L'], i, p) * pow(t['L1'], j, p) % p * pow(t['x'], k_, p) % p 
                    - base[mi]) % p for mi, (i,j,k_) in enumerate(monos)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        non_trivial = [v for v in null if any(x != 0 for x in v)]
        
        if non_trivial:
            for vec in non_trivial[:3]:
                vals = set()
                for t in tuples:
                    h = sum(vec[mi] * pow(t['L'], i, p) % p * pow(t['L1'], j, p) % p 
                           * pow(t['x'], k_, p) % p for mi,(i,j,k_) in enumerate(monos)) % p
                    vals.add(h)
                if len(vals) == 1:
                    terms = [f"{vec[mi]}*L^{i}L1^{j}x^{k_}" for mi,(i,j,k_) in enumerate(monos) if vec[mi]]
                    print(f"    deg={deg}: *** INVARIANT! ***")
                    print(f"    h = {' + '.join(terms[:5])}{'...' if len(terms)>5 else ''}")
                    return True
                elif len(vals) <= 3:
                    print(f"    deg={deg}: null_dim={len(non_trivial)}, {len(vals)} unique (close)")
            any_inv = False
            for vec2 in non_trivial:
                vset = set()
                for t in tuples:
                    hv = sum(vec2[mi]*pow(t['L'],i,p)%p*pow(t['L1'],j,p)%p*pow(t['x'],k_,p)%p for mi,(i,j,k_) in enumerate(monos)) % p
                    vset.add(hv)
                if len(vset) <= 3:
                    any_inv = True
            if not any_inv:
                print(f"    deg={deg}: null_dim={len(non_trivial)}, all non-invariant")
        else:
            print(f"    deg={deg}: {n_m} mono, null_dim=0")
    
    # ---- Test A4: h(x_k, x_{k+1}, x_{k+2}) = const (Semaev connection) ----
    print(f"\n  --- A4: h(x_k, x_{{k+1}}, x_{{k+2}}) = const ---")
    # Build 3-consecutive x triples
    triples = []
    for k in range(1, order-3):
        if orbit[k] is None or orbit[k+1] is None or orbit[k+2] is None: continue
        triples.append((orbit[k][0], orbit[k+1][0], orbit[k+2][0]))
    
    for deg in range(1, min(max_deg, 4)+1):
        monos = [(i,j,k_) for i in range(deg+1) for j in range(deg+1-i)
                 for k_ in range(deg+1-i-j) if i+j+k_ > 0]
        n_m = len(monos)
        if len(triples) < n_m + 5: continue
        
        t0 = triples[0]
        base = [pow(t0[0], i, p) * pow(t0[1], j, p) % p * pow(t0[2], k_, p) % p 
                for i,j,k_ in monos]
        
        mat = []
        for idx in range(1, min(len(triples), n_m + 10)):
            t = triples[idx]
            row = [(pow(t[0], i, p) * pow(t[1], j, p) % p * pow(t[2], k_, p) % p 
                    - base[mi]) % p for mi, (i,j,k_) in enumerate(monos)]
            mat.append(row)
        
        rank, null = gauss_null_mod(mat, p)
        non_trivial = [v for v in null if any(x != 0 for x in v)]
        
        if non_trivial:
            for vec in non_trivial[:2]:
                vals = set()
                for t in triples:
                    h = sum(vec[mi] * pow(t[0], i, p) % p * pow(t[1], j, p) % p 
                           * pow(t[2], k_, p) % p for mi,(i,j,k_) in enumerate(monos)) % p
                    vals.add(h)
                if len(vals) == 1:
                    terms = [f"{vec[mi]}*x0^{i}x1^{j}x2^{k_}" for mi,(i,j,k_) in enumerate(monos) if vec[mi]]
                    print(f"    deg={deg}: *** INVARIANT! (Semaev-type?) ***")
                    print(f"    h = {' + '.join(terms[:6])}{'...' if len(terms)>6 else ''}")
                    return True
                elif len(vals) <= 5:
                    print(f"    deg={deg}: {len(vals)} unique values (close)")
            any_close = False
            for vec2 in non_trivial:
                vset = set()
                for t in triples:
                    hv = sum(vec2[mi]*pow(t[0],i,p)%p*pow(t[1],j,p)%p*pow(t[2],k_,p)%p for mi,(i,j,k_) in enumerate(monos)) % p
                    vset.add(hv)
                if len(vset) <= 3:
                    any_close = True
            if not any_close:
                print(f"    deg={deg}: null_dim={len(non_trivial)}, no invariant")
        else:
            print(f"    deg={deg}: {n_m} mono, null_dim=0")
    
    return False

# =============================================
# PART B: Specific multi-point formulas to test
# =============================================
def test_specific_multipoint(p, orbit, lambdas, ck, G):
    Gx, Gy = G
    order = len(orbit) - 1
    
    print(f"\n  --- B: Specific multi-point formulas ---")
    
    # Collect consecutive data
    data = []
    for k in range(2, order-2):
        if k not in lambdas or k+1 not in lambdas: continue
        if orbit[k-1] is None or orbit[k] is None: continue
        if k not in ck: continue
        data.append((k, lambdas[k], lambdas[k+1], orbit[k-1][0], orbit[k-1][1],
                     orbit[k][0], orbit[k][1], ck[k]))
    
    formulas = {
        "L_k * L_{k+1}": lambda d: d[1] * d[2] % p,
        "L_k + L_{k+1}": lambda d: (d[1] + d[2]) % p,
        "L_k * L_{k+1} + x_k": lambda d: (d[1] * d[2] + d[3]) % p,
        "L_k * L_{k+1} - x_k": lambda d: (d[1] * d[2] - d[3]) % p,
        "L_k * L_{k+1} - x_k - x_{k+1}": lambda d: (d[1] * d[2] - d[3] - d[5]) % p,
        "(L_k+L_{k+1})^2 - 3*(x_k+x_{k+1})": lambda d: ((d[1]+d[2])**2 - 3*(d[3]+d[5])) % p,
        "L_k^2 + L_{k+1}^2 - x_k - x_{k+1}": lambda d: (d[1]**2 + d[2]**2 - d[3] - d[5]) % p,
        "c_k^2 - 4*x_{k+1}": lambda d: (d[7]**2 - 4*d[5]) % p,
        "c_k * L_k": lambda d: d[7] * d[1] % p,
        "c_k * L_{k+1}": lambda d: d[7] * d[2] % p,
        "c_k - 2*L_k": lambda d: (d[7] - 2*d[1]) % p,
        "L_k*x_{k+1} - L_{k+1}*x_k": lambda d: (d[1]*d[5] - d[2]*d[3]) % p,
        "y_k*L_{k+1} - y_{k+1}*L_k": lambda d: (d[4]*d[2] - d[6]*d[1]) % p,
        "L_k*y_{k+1} + L_{k+1}*y_k": lambda d: (d[1]*d[6] + d[2]*d[4]) % p,
        # From the group law: L_k = (Gy - y_{k-1})/(Gx - x_{k-1})
        # So L_k * (Gx - x_{k-1}) + y_{k-1} = Gy (tautology)
        # But what about L_k * (x_{k+1} - x_k) + ??? :
        "L_k*(x_{k+1}-x_k) + y_k": lambda d: (d[1]*(d[5]-d[3]) + d[4]) % p,
        "L_k*(x_{k+1}-x_k) - y_k": lambda d: (d[1]*(d[5]-d[3]) - d[4] + p) % p,
    }
    
    for name, func in formulas.items():
        vals = set()
        for d in data:
            vals.add(func(d))
        n_unique = len(vals)
        if n_unique == 1:
            print(f"    {name} = {vals.pop()} *** INVARIANT! ***")
        elif n_unique <= 3:
            print(f"    {name}: {n_unique} unique values (CLOSE)")
        elif n_unique <= 10:
            print(f"    {name}: {n_unique} unique values")
        # else: silent

# =============================================
# Main
# =============================================
print("="*70)
print("MULTI-POINT INVARIANT SEARCH")
print("="*70)

for p in [503, 1009, 2003]:
    G, order, orbit, lambdas, ck = compute_orbit_full(p)
    if G is None: continue
    
    print(f"\n{'='*70}")
    print(f"p = {p}")
    print(f"{'='*70}")
    
    test_specific_multipoint(p, orbit, lambdas, ck, G)
    found = search_multipoint_invariant(p, orbit, lambdas, ck, G, max_deg=4)
    
    if found:
        print(f"\n  >>> MULTI-POINT INVARIANT FOUND for p={p}! <<<")

print("\n" + "="*70)
print("DONE")
print("="*70)
