"""
N3b: Search for Hamiltonian / Conserved Quantity
=================================================
det(J) = 1 proves the ECDLP map is symplectic.
If h(L,x) exists such that h(L_k, x_k) = const for all k,
then the orbit lives on a 1D curve => potential ECDLP shortcut.

Strategy:
1. Polynomial invariants: h(L,x) = sum a_{ij} L^i x^j, degree d
2. Rational invariants: h = P(L,x)/Q(L,x)
3. Set up linear system from orbit points, find null space mod p
"""
import math
from itertools import product as iterproduct

def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P
    x2, y2 = Q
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

def compute_orbit_data(p):
    """Compute (L_k, x_k) pairs for the orbit"""
    G, order = find_generator(p)
    if G is None or order < 30: return None, None, None, None
    Gx, Gy = G
    
    orbit = [None] * (order + 1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    # Compute (L_k, x_{k-1}) pairs
    # L_k = slope from (k-1)G to G, x = x((k-1)G)
    data = []
    for k in range(2, order):
        P_prev = orbit[k-1]
        if P_prev is None: continue
        x_prev, y_prev = P_prev
        denom = (Gx - x_prev) % p
        if denom == 0: continue
        L = (Gy - y_prev) * inv_mod(denom, p) % p
        data.append((L, x_prev))
    
    return G, order, data, orbit

def gauss_eliminate_mod(matrix, p):
    """Gaussian elimination mod p. Returns rank and null space basis."""
    m = len(matrix)      # rows
    if m == 0: return 0, []
    n = len(matrix[0])   # cols
    
    # Copy
    M = [row[:] for row in matrix]
    pivot_cols = []
    
    row = 0
    for col in range(n):
        # Find pivot
        found = -1
        for r in range(row, m):
            if M[r][col] % p != 0:
                found = r; break
        if found == -1: continue
        
        # Swap
        M[row], M[found] = M[found], M[row]
        pivot_cols.append(col)
        
        # Scale pivot row
        inv_pivot = inv_mod(M[row][col], p)
        for j in range(n):
            M[row][j] = M[row][j] * inv_pivot % p
        
        # Eliminate
        for r in range(m):
            if r == row: continue
            if M[r][col] % p == 0: continue
            factor = M[r][col]
            for j in range(n):
                M[r][j] = (M[r][j] - factor * M[row][j]) % p
        
        row += 1
    
    rank = len(pivot_cols)
    
    # Extract null space
    # Free variables are columns NOT in pivot_cols
    free_cols = [c for c in range(n) if c not in pivot_cols]
    null_basis = []
    
    for fc in free_cols:
        vec = [0] * n
        vec[fc] = 1
        for i, pc in enumerate(pivot_cols):
            vec[pc] = (-M[i][fc]) % p
        null_basis.append(vec)
    
    return rank, null_basis

def search_polynomial_invariant(p, data, max_degree=8):
    """Search for polynomial h(L,x) = const along orbit"""
    print(f"\n  --- Polynomial invariant search (degree 1..{max_degree}) ---")
    
    for deg in range(1, max_degree + 1):
        # Generate monomials L^i * x^j with i+j <= deg, EXCLUDING constant term
        monomials = []
        for i in range(deg + 1):
            for j in range(deg + 1 - i):
                if i == 0 and j == 0:
                    continue  # skip constant — it's always invariant (trivial)
                monomials.append((i, j))
        
        n_mono = len(monomials)
        n_points = min(len(data), n_mono + 20)  # need > n_mono points
        
        if n_points < n_mono + 1:
            print(f"    deg={deg}: {n_mono} monomials, not enough points ({n_points}), skip")
            continue
        
        # Build matrix: row k = [L_k^i * x_k^j - L_0^i * x_0^j] for each monomial
        L0, x0 = data[0]
        base_vals = [pow(L0, i, p) * pow(x0, j, p) % p for i, j in monomials]
        
        matrix = []
        for idx in range(1, n_points):
            L, x = data[idx]
            row = []
            for mi, (i, j) in enumerate(monomials):
                val = (pow(L, i, p) * pow(x, j, p) - base_vals[mi]) % p
                row.append(val)
            matrix.append(row)
        
        rank, null_basis = gauss_eliminate_mod(matrix, p)
        null_dim = len(null_basis)
        
        if null_dim == 0:
            print(f"    deg={deg}: {n_mono} monomials, rank={rank}, null_dim=0 (no invariant)")
        elif null_dim == 1 and all(v == 0 for v in null_basis[0]):
            print(f"    deg={deg}: trivial null space")
        else:
            # Found candidate! Verify on ALL orbit points
            for bi, basis_vec in enumerate(null_basis):
                if all(v == 0 for v in basis_vec):
                    continue
                
                # Compute h at all orbit points
                h_values = set()
                for L, x in data:
                    h = 0
                    for mi, (i, j) in enumerate(monomials):
                        h = (h + basis_vec[mi] * pow(L, i, p) % p * pow(x, j, p)) % p
                    h_values.add(h)
                
                n_unique = len(h_values)
                is_invariant = n_unique == 1
                is_few = n_unique <= 3
                
                if is_invariant:
                    print(f"    deg={deg}: *** INVARIANT FOUND! h = const = {h_values.pop()} ***")
                    # Print the polynomial
                    terms = []
                    for mi, (i, j) in enumerate(monomials):
                        coeff = basis_vec[mi]
                        if coeff == 0: continue
                        if i == 0 and j == 0:
                            terms.append(f"{coeff}")
                        elif i == 0:
                            terms.append(f"{coeff}*x^{j}")
                        elif j == 0:
                            terms.append(f"{coeff}*L^{i}")
                        else:
                            terms.append(f"{coeff}*L^{i}*x^{j}")
                    print(f"    h(L,x) = {' + '.join(terms)}")
                    return True, deg, basis_vec, monomials
                elif is_few:
                    print(f"    deg={deg}: basis[{bi}] has {n_unique} unique h values (ALMOST invariant)")
                else:
                    # Check: is it constant on a SUBSET of orbit?
                    if n_unique < len(data) // 2:
                        print(f"    deg={deg}: basis[{bi}] has {n_unique}/{len(data)} unique values")
                    else:
                        print(f"    deg={deg}: {n_mono} mono, null_dim={null_dim}, "
                              f"{n_unique} unique h values (not invariant)")
    
    return False, 0, None, None

def search_rational_invariant(p, data, max_deg=4):
    """Search for rational invariant h = P(L,x)/Q(L,x) = const"""
    print(f"\n  --- Rational invariant search P/Q (deg 1..{max_deg}) ---")
    
    # If P(L,x)/Q(L,x) = const, then P(L_k,x_k)*Q(L_0,x_0) = P(L_0,x_0)*Q(L_k,x_k)
    # => P(L_k,x_k)*Q(L_0,x_0) - P(L_0,x_0)*Q(L_k,x_k) = 0
    # This is LINEAR in the coefficients of P and Q jointly
    
    for deg_p in range(1, max_deg + 1):
        for deg_q in range(1, max_deg + 1 - deg_p + 1):
            mono_p = [(i, j) for i in range(deg_p + 1) for j in range(deg_p + 1 - i)]
            mono_q = [(i, j) for i in range(deg_q + 1) for j in range(deg_q + 1 - i)]
            
            n_vars = len(mono_p) + len(mono_q)
            n_points = min(len(data), n_vars + 10)
            
            if n_points < n_vars + 1:
                continue
            
            # Evaluate monomials at reference point
            L0, x0 = data[0]
            p0_vals = [pow(L0, i, p) * pow(x0, j, p) % p for i, j in mono_p]
            q0_vals = [pow(L0, i, p) * pow(x0, j, p) % p for i, j in mono_q]
            
            matrix = []
            for idx in range(1, n_points):
                Lk, xk = data[idx]
                pk_vals = [pow(Lk, i, p) * pow(xk, j, p) % p for i, j in mono_p]
                qk_vals = [pow(Lk, i, p) * pow(xk, j, p) % p for i, j in mono_q]
                
                # P_k * Q_0 - P_0 * Q_k = 0
                row = []
                for mi in range(len(mono_p)):
                    # Coefficient of a_mi (P coeff):
                    # pk_vals[mi] * Q_0 - p0_vals[mi] * Q_k
                    # But Q_0 and Q_k depend on b coefficients...
                    # Actually need: sum_i a_i * pk_i * sum_j b_j * q0_j = sum_i a_i * p0_i * sum_j b_j * qk_j
                    # This is BILINEAR in (a, b), not linear!
                    pass
                
                # Fix Q by normalizing: set one b coefficient to 1
                # Then: sum_i a_i * (pk_i * q0_fixed - p0_i * qk_fixed) = 0
                # where q0_fixed, qk_fixed use the fixed Q
                break  # This approach needs a different formulation
            
            # Simpler approach: fix Q = specific polynomial, search for P
            # Try Q = L, Q = x, Q = L^2 - x^3 - 7 (= y^2 for curve points!)
            break
        break
    
    # Better approach: try specific functional forms
    print(f"    Testing specific rational forms...")
    
    L0, x0 = data[0]
    
    specific_forms = [
        # h = L^2 / (x^3 + 7) = L^2 / y^2 = (slope)^2 / y^2
        ("L^2/(x^3+7)", lambda L, x: (L*L % p) * inv_mod((x*x*x + 7) % p, p) % p),
        # h = L / y where y^2 = x^3 + 7
        ("L/sqrt(x^3+7)", None),  # can't compute cleanly
        # h = (L^2 - x) / (x^3 + 7)  
        ("(L^2-x)/(x^3+7)", lambda L, x: ((L*L - x) % p) * inv_mod((x*x*x + 7) % p, p) % p),
        # h = L * x / (x^3 + 7)
        ("L*x/(x^3+7)", lambda L, x: (L*x % p) * inv_mod((x*x*x + 7) % p, p) % p),
        # h = (L^2 - 2x - Gx) / (x^3 + 7) ... since x' = L^2 - x - Gx
        ("(L^2-2x-Gx)/(x^3+7)", None),
        # h = L^2 - 3x  (related to x-coordinate of addition)
        ("L^2-3x", lambda L, x: (L*L - 3*x) % p),
        # h = L^2 - 3x - Gx
        ("L^2-3x-Gx", None),
        # h = (x^2 + Gx*x + Gx^2) / (L^2 - x - Gx)  related to doubling
        ("(x^2+Gx*x+Gx^2)/(L^2-x-Gx)", None),
    ]
    
    Gx = data[0][0]  # We don't have Gx here directly, skip Gx-dependent forms
    
    for name, func in specific_forms:
        if func is None: continue
        try:
            values = set()
            valid = True
            for L, x in data[:min(100, len(data))]:
                denom_check = (x*x*x + 7) % p
                if denom_check == 0:
                    valid = False; break
                values.add(func(L, x))
            
            if not valid: continue
            
            n_unique = len(values)
            if n_unique == 1:
                print(f"    {name}: *** INVARIANT! value = {values.pop()} ***")
                # Verify on ALL data
                all_vals = set()
                for L, x in data:
                    all_vals.add(func(L, x))
                if len(all_vals) == 1:
                    print(f"    CONFIRMED on all {len(data)} orbit points!")
                    return True
                else:
                    print(f"    Failed on full orbit: {len(all_vals)} unique values")
            elif n_unique <= 5:
                print(f"    {name}: {n_unique} unique values (almost!)")
            # else: silently skip
        except:
            continue
    
    return False

def search_y_dependent_invariant(p, data_with_y, G, max_degree=6):
    """Search for invariants involving y (not just x and L)"""
    print(f"\n  --- Invariant search with y coordinate ---")
    
    Gx, Gy = G
    
    # For curve y^2 = x^3 + 7, at each orbit point we have (x_k, y_k)
    # and L_k = slope. So we can test h(L, x, y) = const.
    # Since y^2 = x^3 + 7, any even power of y reduces to polynomial in x.
    # So the new monomials are: L^i * x^j * y^k where k in {0, 1}.
    
    for deg in range(1, max_degree + 1):
        # Monomials: L^i * x^j with i+j <= deg, times y^0 and y^1, skip constant
        mono_base = [(i, j) for i in range(deg + 1) for j in range(deg + 1 - i)]
        monomials = [(i, j, 0) for i, j in mono_base if not (i == 0 and j == 0)] + \
                    [(i, j, 1) for i, j in mono_base if i + j < deg]
        
        n_mono = len(monomials)
        n_points = min(len(data_with_y), n_mono + 15)
        
        if n_points < n_mono + 1: continue
        
        # Evaluate at reference point
        L0, x0, y0 = data_with_y[0]
        base_vals = [pow(L0, i, p) * pow(x0, j, p) % p * pow(y0, k, p) % p 
                     for i, j, k in monomials]
        
        matrix = []
        for idx in range(1, n_points):
            L, x, y = data_with_y[idx]
            row = []
            for mi, (i, j, k) in enumerate(monomials):
                val = (pow(L, i, p) * pow(x, j, p) % p * pow(y, k, p) % p - base_vals[mi]) % p
                row.append(val)
            matrix.append(row)
        
        rank, null_basis = gauss_eliminate_mod(matrix, p)
        null_dim = len(null_basis)
        
        if null_dim > 0:
            for basis_vec in null_basis:
                if all(v == 0 for v in basis_vec): continue
                
                h_values = set()
                for L, x, y in data_with_y:
                    h = 0
                    for mi, (i, j, k) in enumerate(monomials):
                        h = (h + basis_vec[mi] * pow(L, i, p) % p * pow(x, j, p) % p * pow(y, k, p)) % p
                    h_values.add(h % p)
                
                n_unique = len(h_values)
                if n_unique == 1:
                    print(f"    deg={deg} (with y): *** INVARIANT FOUND! ***")
                    terms = []
                    for mi, (i, j, k) in enumerate(monomials):
                        c = basis_vec[mi]
                        if c == 0: continue
                        parts = []
                        if i > 0: parts.append(f"L^{i}" if i > 1 else "L")
                        if j > 0: parts.append(f"x^{j}" if j > 1 else "x")
                        if k > 0: parts.append("y")
                        term = "*".join(parts) if parts else "1"
                        terms.append(f"{c}*{term}")
                    print(f"    h = {' + '.join(terms)}")
                    return True, deg
                elif n_unique <= 3:
                    print(f"    deg={deg} (with y): {n_unique} unique values (close!)")
        else:
            if deg <= 4:
                print(f"    deg={deg} (with y): {n_mono} mono, null_dim=0")
    
    return False, 0

# =============================================
# Main execution
# =============================================
test_primes = [101, 503, 1009, 2003]

for p in test_primes:
    print(f"\n{'='*70}")
    print(f"HAMILTONIAN SEARCH for p={p}")
    print(f"{'='*70}")
    
    G, order, data, orbit = compute_orbit_data(p)
    if data is None:
        print(f"  Skipped (insufficient data)")
        continue
    
    Gx, Gy = G
    print(f"  G=({Gx},{Gy}), order={order}, orbit points={len(data)}")
    
    # Search polynomial invariant h(L,x)
    found, deg, coeffs, monos = search_polynomial_invariant(p, data, max_degree=8)
    
    if found:
        print(f"\n  *** POLYNOMIAL INVARIANT of degree {deg} ***")
    
    # Search rational invariant
    found_rat = search_rational_invariant(p, data, max_deg=4)
    
    # Search with y coordinate
    # Build data with y
    data_with_y = []
    for k in range(2, order):
        P_prev = orbit[k-1]
        if P_prev is None: continue
        x_prev, y_prev = P_prev
        denom = (Gx - x_prev) % p
        if denom == 0: continue
        L = (Gy - y_prev) * inv_mod(denom, p) % p
        data_with_y.append((L, x_prev, y_prev))
    
    found_y, deg_y = search_y_dependent_invariant(p, data_with_y, G, max_degree=6)
    
    if found_y:
        print(f"\n  *** Y-DEPENDENT INVARIANT of degree {deg_y} ***")

print("\n" + "="*70)
print("SUMMARY")
print("="*70)
