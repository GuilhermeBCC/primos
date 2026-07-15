"""
N3: Jacobian Analysis of the 2D Map
====================================
The ECDLP map: (L, x) -> (c - L, L^2 - x - Gx)
where c = 2*Gy / (2*Gx + x - L^2)

Questions:
1. What is the Jacobian J = dF/d(L,x)?
2. Does det(J) have special structure? (constant = area-preserving?)
3. Do eigenvalues of J have patterns along the orbit?
4. Are there conserved quantities (invariants)?
5. Does the map have fixed points? What do they mean?
"""
import math
from collections import Counter

def inv_mod(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0:
            return None
        lam = (3 * x1 * x1) * inv_mod(2 * y1, p) % p
    else:
        lam = (y2 - y1) * inv_mod(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def tonelli_shanks(n, p):
    if p % 4 == 3:
        return pow(n, (p + 1) // 4, p)
    Q_val = p - 1
    S = 0
    while Q_val % 2 == 0:
        Q_val //= 2
        S += 1
    z = 2
    while pow(z, (p - 1) // 2, p) != p - 1:
        z += 1
    M = S
    c = pow(z, Q_val, p)
    t = pow(n, Q_val, p)
    R = pow(n, (Q_val + 1) // 2, p)
    while True:
        if t == 1: return R
        i = 1
        temp = (t * t) % p
        while temp != 1:
            temp = (temp * temp) % p
            i += 1
        b = pow(c, 1 << (M - i - 1), p)
        M = i
        c = (b * b) % p
        t = (t * c) % p
        R = (R * b) % p

def find_generator(p):
    best_G = None
    best_order = 0
    for x in range(min(p, 200)):
        rhs = (x * x * x + 7) % p
        if pow(rhs, (p - 1) // 2, p) != 1:
            continue
        y = tonelli_shanks(rhs, p)
        if y is None:
            continue
        G = (x, y % p)
        Q = G
        for n in range(1, p + 2):
            Q = ec_add(Q, G, p)
            if Q is None:
                order = n + 1
                if order > best_order:
                    best_G = G
                    best_order = order
                break
        if best_order > p // 2:
            break
    return best_G, best_order

# =============================================
# The 2D Map and its Jacobian
# =============================================
# Map F(L, x) = (L', x') where:
#   D = 2*Gx + x - L^2
#   c = 2*Gy / D
#   L' = c - L = 2*Gy/D - L
#   x' = L^2 - x - Gx
#
# Jacobian:
#   dL'/dL = d(2*Gy/D - L)/dL = 2*Gy * (-1/D^2) * dD/dL - 1
#          = 2*Gy * (-1/D^2) * (-2L) - 1
#          = 4*Gy*L/D^2 - 1
#
#   dL'/dx = d(2*Gy/D - L)/dx = 2*Gy * (-1/D^2) * dD/dx
#          = 2*Gy * (-1/D^2) * 1
#          = -2*Gy/D^2
#
#   dx'/dL = d(L^2 - x - Gx)/dL = 2L
#
#   dx'/dx = d(L^2 - x - Gx)/dx = -1
#
# So J = | 4*Gy*L/D^2 - 1    -2*Gy/D^2 |
#        |       2L                 -1    |
#
# det(J) = (4*Gy*L/D^2 - 1)(-1) - (-2*Gy/D^2)(2L)
#        = -4*Gy*L/D^2 + 1 + 4*Gy*L/D^2
#        = 1
#
# det(J) = 1 ALWAYS!!! The map is AREA-PRESERVING (symplectic)!
#
# tr(J) = 4*Gy*L/D^2 - 1 + (-1) = 4*Gy*L/D^2 - 2
#
# Eigenvalues: solutions of t^2 - tr(J)*t + det(J) = 0
#   t^2 - (4*Gy*L/D^2 - 2)*t + 1 = 0
#   t = [tr +/- sqrt(tr^2 - 4)] / 2
#
# Since det=1, eigenvalues are lambda, 1/lambda (reciprocal pair!)

def compute_jacobian_analysis(p):
    """Compute Jacobian properties along the orbit"""
    G, order = find_generator(p)
    if G is None or order < 20:
        return
    
    Gx, Gy = G
    print(f"\n{'='*70}")
    print(f"N3: Jacobian of 2D map for p={p}, G=({Gx},{Gy}), order={order}")
    print(f"{'='*70}")
    
    # PROOF: det(J) = 1
    print(f"\n  THEOREM: det(J) = 1 (area-preserving / symplectic)")
    print(f"  PROOF:")
    print(f"    J = | 4*Gy*L/D^2 - 1    -2*Gy/D^2 |")
    print(f"        |       2L                 -1    |")
    print(f"    det = (4*Gy*L/D^2 - 1)(-1) - (-2*Gy/D^2)(2L)")
    print(f"        = -4*Gy*L/D^2 + 1 + 4*Gy*L/D^2 = 1  QED")
    
    # Compute orbit
    orbit = [None] * (order + 1)
    orbit[0] = None
    orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    # Compute lambda_k (slope from G to kG, giving (k+1)G)
    lambdas = {}
    for k in range(2, order):
        P_prev = orbit[k-1]
        if P_prev is None:
            continue
        x_prev, y_prev = P_prev
        denom = (Gx - x_prev) % p
        if denom == 0:
            continue
        lam = (Gy - y_prev) * inv_mod(denom, p) % p
        lambdas[k] = lam
    
    # Compute Jacobian properties at each orbit point
    print(f"\n  --- Verifying det(J) = 1 along orbit ---")
    det_checks = 0
    det_fails = 0
    traces = []
    discriminants = []
    
    for k in range(2, min(order - 1, 500)):
        if k not in lambdas or orbit[k] is None:
            continue
        
        L = lambdas[k]
        x = orbit[k-1][0]  # x_k
        
        D = (2 * Gx + x - L * L % p) % p
        if D == 0:
            continue
        
        D_inv = inv_mod(D, p)
        D2_inv = D_inv * D_inv % p
        
        # Jacobian entries
        J00 = (4 * Gy % p * L % p * D2_inv % p - 1) % p
        J01 = (p - 2 * Gy % p * D2_inv % p) % p
        J10 = 2 * L % p
        J11 = (p - 1) % p
        
        # Determinant
        det_J = (J00 * J11 - J01 * J10) % p
        if det_J == 1:
            det_checks += 1
        else:
            det_fails += 1
        
        # Trace
        tr_J = (J00 + J11) % p
        traces.append((k, tr_J))
        
        # Discriminant of characteristic polynomial
        # disc = tr^2 - 4
        disc = (tr_J * tr_J - 4) % p
        discriminants.append((k, disc))
    
    print(f"    det(J) = 1: {det_checks}/{det_checks + det_fails} "
          f"{'VERIFIED 100%' if det_fails == 0 else f'FAILED {det_fails}'}")
    
    # Analyze traces
    print(f"\n  --- Trace analysis (tr = 4*Gy*L/D^2 - 2) ---")
    print(f"    {len(traces)} trace values computed")
    
    # Distribution of trace values
    trace_vals = [t for _, t in traces]
    unique_traces = len(set(trace_vals))
    print(f"    Unique traces: {unique_traces}/{len(trace_vals)} "
          f"({unique_traces/len(trace_vals)*100:.1f}%)")
    
    # Is trace ever 2 or -2? (These correspond to parabolic fixed points)
    trace_2 = sum(1 for t in trace_vals if t == 2)
    trace_m2 = sum(1 for t in trace_vals if t == (p - 2) % p)
    trace_0 = sum(1 for t in trace_vals if t == 0)
    print(f"    tr = 2 (parabolic): {trace_2} times")
    print(f"    tr = -2 (parabolic): {trace_m2} times")
    print(f"    tr = 0 (rotation by pi/2): {trace_0} times")
    
    # Eigenvalue analysis
    print(f"\n  --- Eigenvalue analysis ---")
    print(f"    Since det=1, eigenvalues are e, 1/e (reciprocal pair)")
    print(f"    Characteristic eq: t^2 - tr*t + 1 = 0")
    print(f"    Discriminant: tr^2 - 4")
    
    # When disc is QR, eigenvalues are in F_p (hyperbolic)
    # When disc is NQR, eigenvalues are in F_{p^2} (elliptic rotation)
    qr_count = 0
    nqr_count = 0
    zero_count = 0
    for _, disc in discriminants:
        if disc == 0:
            zero_count += 1
        elif pow(disc, (p - 1) // 2, p) == 1:
            qr_count += 1
        else:
            nqr_count += 1
    
    total = qr_count + nqr_count + zero_count
    print(f"    disc = 0 (degenerate): {zero_count}/{total} ({zero_count/total*100:.1f}%)")
    print(f"    disc is QR (hyperbolic, eigenvalues in F_p): {qr_count}/{total} ({qr_count/total*100:.1f}%)")
    print(f"    disc is NQR (elliptic, eigenvalues in F_p^2): {nqr_count}/{total} ({nqr_count/total*100:.1f}%)")
    
    # CRITICAL: what is the ratio? If ~50/50, the map is "generic chaotic"
    # If biased, there may be structure
    expected_qr = (p - 1) // 2
    expected_nqr = (p - 1) // 2
    total_nonzero = qr_count + nqr_count
    if total_nonzero > 0:
        qr_frac = qr_count / total_nonzero
        print(f"\n    QR fraction: {qr_frac:.4f} (expected ~0.50 for random)")
        if abs(qr_frac - 0.5) > 0.05:
            print(f"    ** DEVIATION: {abs(qr_frac - 0.5):.4f} from 0.5 **")
    
    # SEARCH FOR INVARIANTS
    print(f"\n  --- Search for conserved quantities ---")
    
    # Test: is tr(J^n) = tr(J)^n - something? (for product of Jacobians)
    # If the map preserves some function h(L,x), then dh = 0 along orbits
    
    # Test simple invariant candidates: L^2 + x, L*x, L^2 - x, etc.
    print(f"    Testing candidate invariants along orbit:")
    candidates = [
        ("L^2 + x", lambda L, x: (L*L + x) % p),
        ("L^2 - x", lambda L, x: (L*L - x + p) % p),
        ("L*x", lambda L, x: (L*x) % p),
        ("L^2*x", lambda L, x: (L*L*x) % p),
        ("x^2 + L", lambda L, x: (x*x + L) % p),
        ("L^3 + x^2", lambda L, x: (L*L*L + x*x) % p),
        ("L^2 + x^3 + 7", lambda L, x: (L*L + x*x*x + 7) % p),
        ("L^2 - x^3 - 7", lambda L, x: (L*L - x*x*x - 7 + 2*p) % p),
    ]
    
    for name, func in candidates:
        values = []
        for k in range(2, min(order - 1, 200)):
            if k not in lambdas or orbit[k-1] is None:
                continue
            L = lambdas[k]
            x = orbit[k-1][0]
            values.append(func(L, x))
        
        if len(values) < 10:
            continue
        
        unique = len(set(values))
        is_constant = unique == 1
        is_few = unique < 5
        
        flag = " *** INVARIANT!" if is_constant else (" ** FEW VALUES" if is_few else "")
        print(f"      {name}: {unique} unique values out of {len(values)}{flag}")
    
    # PRODUCT OF JACOBIANS: compute J^n = J(n-1) * ... * J(0)
    # Since det=1, J is in SL(2, F_p)
    # The orbit {J^n} is a sequence in SL(2, F_p)
    # Its trace sequence tr(J^n) may have structure
    print(f"\n  --- Product of Jacobians: tr(J^n) sequence ---")
    # Compute cumulative product
    J_cum = [[1, 0], [0, 1]]  # identity
    tr_sequence = []
    
    for k in range(2, min(order - 1, 200)):
        if k not in lambdas or orbit[k-1] is None:
            continue
        
        L = lambdas[k]
        x = orbit[k-1][0]
        D = (2 * Gx + x - L * L % p) % p
        if D == 0:
            continue
        
        D_inv = inv_mod(D, p)
        D2_inv = D_inv * D_inv % p
        
        J = [
            [(4 * Gy * L % p * D2_inv % p - 1) % p, (p - 2 * Gy * D2_inv % p) % p],
            [2 * L % p, (p - 1) % p]
        ]
        
        # Multiply J_cum = J * J_cum
        new = [[0, 0], [0, 0]]
        for i in range(2):
            for j in range(2):
                s = 0
                for m in range(2):
                    s = (s + J[i][m] * J_cum[m][j]) % p
                new[i][j] = s
        J_cum = new
        
        tr_n = (J_cum[0][0] + J_cum[1][1]) % p
        tr_sequence.append((k, tr_n))
    
    if tr_sequence:
        # Check if tr(J^n) has periodicity
        tr_vals = [t for _, t in tr_sequence]
        print(f"    Computed tr(J^n) for n=2..{tr_sequence[-1][0]}")
        print(f"    First 10: {tr_vals[:10]}")
        
        # Check for small periods
        for period in range(1, min(50, len(tr_vals) // 3)):
            is_periodic = True
            for i in range(period, min(len(tr_vals), period * 5)):
                if tr_vals[i] != tr_vals[i % period]:
                    is_periodic = False
                    break
            if is_periodic:
                print(f"    *** PERIODIC with period {period}! ***")
                break
        
        # Is tr(J^n) ever 2? (J^n = I, the identity!)
        identity_at = [k for k, t in tr_sequence if t == 2]
        if identity_at:
            print(f"    tr(J^n) = 2 (identity!) at k = {identity_at[:10]}")
            print(f"    This means J^n = I, the map returns to start!")
        
        # Unique values
        unique_tr = len(set(tr_vals))
        print(f"    Unique tr(J^n): {unique_tr}/{len(tr_vals)}")

# Run on several primes
for p in [101, 503, 1009, 2003, 5003]:
    compute_jacobian_analysis(p)

print("\n" + "="*70)
print("KEY FINDING: det(J) = 1 ALWAYS")  
print("="*70)
print("""
The 2D map (L, x) -> (c-L, L^2-x-Gx) is a SYMPLECTIC map.
det(J) = 1 means it preserves area in phase space.

This is a STRONG structural constraint:
- The map lives in SL(2, F_p)
- Eigenvalues are always reciprocal pairs: e, 1/e
- The dynamics is either elliptic (rotation) or hyperbolic (stretch)
- Area-preserving maps cannot have attractors or repellers
- By KAM theory (in R^2), such maps have quasi-periodic orbits

This connects to: HAMILTONIAN MECHANICS
The ECDLP map is a discrete Hamiltonian system!
Finding the Hamiltonian h(L,x) would give a conserved quantity
that constrains the orbit — potentially an ECDLP shortcut.
""")
