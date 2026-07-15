"""
VERIFY MULTI-POINT INVARIANT h(L_k, L_{k+1}) = const
=====================================================
Found: a SYMMETRIC degree-3 polynomial in (L, L1) = const along orbit.

Coefficients (normalizing L*L1^2 and L^2*L1 to 1):
  h = L*L1^2 + L^2*L1 + alpha*(L+L1) + beta*L*L1 + gamma*(L^2+L1^2)

Is this a consequence of the group law? Let's check algebraically.

L_k = (Gy - y_{k-1}) / (Gx - x_{k-1})
L_{k+1} = (Gy - y_k) / (Gx - x_k)

The relation between L_k and L_{k+1}:
  x_k = L_k^2 - x_{k-1} - Gx  (from the addition formula)
  y_k = L_k*(x_{k-1} - x_k) - y_{k-1}

So L_{k+1} depends on (x_k, y_k) which depends on (L_k, x_{k-1}, y_{k-1}).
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
print("ANALYSIS OF h(L_k, L_{k+1}) INVARIANT")
print("="*70)

for p in [101, 251, 503, 1009, 2003, 5003]:
    G, order = find_generator(p)
    if G is None or order < 30: continue
    Gx, Gy = G
    
    # Full orbit
    orbit = [None]*(order+1)
    orbit[0] = None; orbit[1] = G
    for k in range(2, order):
        orbit[k] = ec_add(orbit[k-1], G, p)
    
    # Slopes
    lambdas = {}
    for k in range(2, order):
        P = orbit[k-1]
        if P is None: continue
        d = (Gx - P[0]) % p
        if d == 0: continue
        lambdas[k] = (Gy - P[1]) * inv_mod(d, p) % p
    
    # Verify the invariant form: L*L1^2 + L^2*L1 + alpha*(L+L1) + beta*L*L1 + gamma*(L^2+L1^2)
    # From the data: coefficient of L*L1^2 = coeff of L^2*L1 = 1
    # So: h = L*L1*(L + L1) + alpha*(L + L1) + beta*L*L1 + gamma*(L^2 + L1^2)
    #      = (L + L1)*(L*L1 + alpha) + beta*L*L1 + gamma*(L + L1)^2 - 2*gamma*L*L1
    #      = (L + L1)*(L*L1 + alpha + gamma*(L+L1)) + (beta - 2*gamma)*L*L1
    
    # Use first two consecutive pairs to solve for alpha, beta, gamma
    pairs = []
    for k in sorted(lambdas.keys()):
        if k+1 in lambdas:
            pairs.append((lambdas[k], lambdas[k+1]))
    
    if len(pairs) < 4: continue
    
    L0, L10 = pairs[0]
    L1_, L11 = pairs[1]
    L2, L12 = pairs[2]
    
    # h = L*L1^2 + L^2*L1 + alpha*(L + L1) + beta*L*L1 + gamma*(L^2 + L1^2) = C
    # Three unknowns: alpha, beta, gamma, C (but C = h(L0, L10) given alpha,beta,gamma)
    # Two equations from pairs[1] and pairs[2]:
    # h(L1_, L11) = h(L0, L10) and h(L2, L12) = h(L0, L10)
    
    # Fixed part (coefficient 1):
    f0 = (L0 * L10 * L10 + L0 * L0 * L10) % p
    f1 = (L1_ * L11 * L11 + L1_ * L1_ * L11) % p
    f2 = (L2 * L12 * L12 + L2 * L2 * L12) % p
    
    # Variable parts:
    # alpha*(L+L1): a0 = L0+L10, a1 = L1_+L11, a2 = L2+L12
    a0 = (L0 + L10) % p; a1 = (L1_ + L11) % p; a2 = (L2 + L12) % p
    # beta*L*L1: b0 = L0*L10, b1 = L1_*L11, b2 = L2*L12
    b0 = L0*L10%p; b1 = L1_*L11%p; b2 = L2*L12%p
    # gamma*(L^2+L1^2): g0 = L0^2+L10^2, g1 = L1_^2+L11^2, g2 = L2^2+L12^2
    g0 = (L0*L0 + L10*L10)%p; g1 = (L1_*L1_ + L11*L11)%p; g2 = (L2*L2 + L12*L12)%p
    
    # System: h(pair_i) = h(pair_0) =>
    # (f1-f0) + alpha*(a1-a0) + beta*(b1-b0) + gamma*(g1-g0) = 0
    # (f2-f0) + alpha*(a2-a0) + beta*(b2-b0) + gamma*(g2-g0) = 0
    
    # 2 equations, 3 unknowns => 1 free parameter
    # Let gamma = t, solve for alpha and beta:
    
    # Actually, let's try gamma = 0 first (simpler form)
    # Then: h = L*L1*(L + L1) + alpha*(L + L1) + beta*L*L1
    #      = (L + L1)*(L*L1 + alpha) + beta*L*L1
    
    # With gamma=0:
    da1 = (a1 - a0) % p; db1 = (b1 - b0) % p; df1 = (f0 - f1) % p
    da2 = (a2 - a0) % p; db2 = (b2 - b0) % p; df2 = (f0 - f2) % p
    
    det = (da1 * db2 - da2 * db1) % p
    if det != 0:
        alpha = (df1 * db2 - df2 * db1) * inv_mod(det, p) % p
        beta = (da1 * df2 - da2 * df1) * inv_mod(det, p) % p
        gamma = 0
    else:
        # Need to include gamma
        continue
    
    # Compute h value
    h_val = (f0 + alpha * a0 + beta * b0) % p
    
    # Verify on ALL pairs
    verified = 0
    total = 0
    for L, L1 in pairs:
        h = (L * L1 * L1 + L * L * L1 + alpha * (L + L1) + beta * L * L1) % p
        if h == h_val:
            verified += 1
        total += 1
    
    print(f"\np={p}, G=({Gx},{Gy}), order={order}")
    print(f"  h = L*L1*(L+L1) + {alpha}*(L+L1) + {beta}*L*L1 = {h_val}")
    print(f"  Verified: {verified}/{total}")
    
    # Relate alpha and beta to G
    print(f"  Gx={Gx}, Gy={Gy}")
    print(f"  2*Gy = {2*Gy%p}")
    print(f"  3*Gx = {3*Gx%p}")
    print(f"  Gx^2 = {Gx*Gx%p}")
    print(f"  alpha = {alpha}")
    print(f"  beta = {beta}")
    print(f"  alpha == 2*Gy? {'YES' if alpha == 2*Gy%p else 'NO'}")
    print(f"  alpha == Gx? {'YES' if alpha == Gx%p else 'NO'}")
    print(f"  beta == -3*Gx? {'YES' if beta == (-3*Gx)%p else 'NO'}")
    print(f"  beta == -(Gx^2 + 4*Gx)? {'YES' if beta == (-(Gx*Gx + 4*Gx))%p else 'NO'}")
    
    # Try to derive algebraically
    # L_k = (Gy - y_{k-1})/(Gx - x_{k-1})   =>  L_k * d_k = Gy - y_k  where d_k = Gx - x_{k-1}
    # L_{k+1} = (Gy - y_k)/(Gx - x_k)       =>  L_{k+1} * d_{k+1} = Gy - y_k
    #
    # From addition formula:
    # x_k = L_k^2 - x_{k-1} - Gx
    # y_k = L_k*(x_{k-1} - x_k) - y_{k-1}
    #
    # So d_{k+1} = Gx - x_k = Gx - L_k^2 + x_{k-1} + Gx = 2*Gx + x_{k-1} - L_k^2
    #            = 2*Gx + (Gx - d_k) - L_k^2 = 3*Gx - d_k - L_k^2
    #
    # And: Gy - y_k = Gy - [L_k*(x_{k-1} - x_k) - y_{k-1}]
    #              = Gy - L_k*(d_k - Gx + L_k^2 - x_{k-1} - Gx + d_k) + y_{k-1}
    # Hmm, let me be more careful...
    #
    # y_k = L_k*(x_{k-1} - x_k) - y_{k-1}
    # Gy - y_k = Gy + y_{k-1} - L_k*(x_{k-1} - x_k)
    #
    # But d_k = Gx - x_{k-1}, so x_{k-1} = Gx - d_k
    # And x_k = L_k^2 - x_{k-1} - Gx = L_k^2 - Gx + d_k - Gx = L_k^2 + d_k - 2*Gx
    # So x_{k-1} - x_k = (Gx - d_k) - (L_k^2 + d_k - 2*Gx) = 3*Gx - 2*d_k - L_k^2
    #
    # Therefore:
    # Gy - y_k = Gy + y_{k-1} - L_k*(3*Gx - 2*d_k - L_k^2)
    #
    # Also: Gy - y_{k-1} = L_k * d_k, so y_{k-1} = Gy - L_k*d_k
    # => Gy - y_k = Gy + Gy - L_k*d_k - L_k*(3*Gx - 2*d_k - L_k^2)
    #            = 2*Gy - L_k*d_k - 3*L_k*Gx + 2*L_k*d_k + L_k^3
    #            = 2*Gy + L_k*d_k - 3*L_k*Gx + L_k^3
    #            = 2*Gy + L_k*(d_k - 3*Gx + L_k^2)
    #
    # And L_{k+1} = (Gy - y_k) / d_{k+1}
    #             = [2*Gy + L_k*(d_k - 3*Gx + L_k^2)] / (3*Gx - d_k - L_k^2)
    #             = [2*Gy + L_k*(d_k - 3*Gx + L_k^2)] / (-(d_k - 3*Gx + L_k^2))
    #             ... wait, 3*Gx - d_k - L_k^2 = -(d_k - 3*Gx + L_k^2) + 2*L_k^2
    # Hmm, let u = d_k - 3*Gx + L_k^2
    # Then d_{k+1} = -u + 2*L_k^2... no: d_{k+1} = 3*Gx - d_k - L_k^2 = -(d_k+L_k^2-3*Gx) = -u
    # Wait: u = d_k + L_k^2 - 3*Gx, so d_{k+1} = -u. Let's check:
    # d_{k+1} = 3*Gx - d_k - L_k^2 = -(d_k + L_k^2 - 3*Gx) = -u  YES!
    #
    # So L_{k+1} = [2*Gy + L_k*u] / (-u) = -2*Gy/u - L_k
    #
    # This is the Abel recurrence! L_{k+1} = -L_k + c_k where c_k = -2*Gy/u = 2*Gy/(3*Gx - d_k - L_k^2)
    #
    # Now: d_k = Gx - x_{k-1}, and d_k = L_k * ... no, let's use d_k directly.
    # d_k depends on k (it's x-dependent). So h(L_k, L_{k+1}) being constant means
    # L_k and L_{k+1} are CONSTRAINED regardless of k.
    #
    # Substituting L_{k+1} = -L_k + c_k:
    # h(L, -L + c) = const for ALL L and corresponding c
    # This means h encodes the RELATION between L_k and c_k (which is determined by x_k).
    
    # Let's verify: is h(L, -L+c) = something involving c only?
    # h = L*L1*(L+L1) + alpha*(L+L1) + beta*L*L1
    # L1 = -L + c
    # L + L1 = c
    # L * L1 = L*(-L+c) = -L^2 + L*c
    # h = (-L^2 + L*c)*c + alpha*c + beta*(-L^2 + L*c)
    #   = -L^2*c + L*c^2 + alpha*c - beta*L^2 + beta*L*c
    #   = -(c + beta)*L^2 + (c^2 + beta*c)*L + alpha*c
    #   = -(c + beta)*L^2 + c*(c + beta)*L + alpha*c
    #   = (c + beta)*L*(c - L) + alpha*c
    #   = (c + beta)*L*L1 + alpha*c
    # 
    # So h = (c_k + beta) * L_k * L_{k+1} + alpha * c_k = CONST
    #
    # This means: L_k * L_{k+1} = (CONST - alpha*c_k) / (c_k + beta)
    #
    # THIS IS A NON-TRIVIAL RELATION! 
    # If we know c_k (which = 2*Gy/(Gx - x_{k+1}), depends on x_{k+1}),
    # we can compute L_k * L_{k+1}.
    
    print(f"\n  ALGEBRAIC DERIVATION:")
    print(f"  h(L, -L+c) = (c+{beta})*L*L1 + {alpha}*c")
    print(f"  So: L_k * L_{{k+1}} = ({h_val} - {alpha}*c_k) / (c_k + {beta})")
    
    # Verify this formula
    verified2 = 0
    total2 = 0
    ck_data = {}
    for k in range(2, order-1):
        if k in lambdas and k+1 in lambdas:
            ck_data[k] = (lambdas[k] + lambdas[k+1]) % p
    
    for k in sorted(ck_data.keys()):
        c = ck_data[k]
        denom = (c + beta) % p
        if denom == 0: continue
        predicted_product = (h_val - alpha * c) * inv_mod(denom, p) % p
        actual_product = lambdas[k] * lambdas[k+1] % p
        if predicted_product == actual_product:
            verified2 += 1
        total2 += 1
    
    print(f"  Formula verified: {verified2}/{total2}")
    
    # IMPLICATION: Given c_k (computable from x_{k+1}), we know L_k * L_{k+1}
    # Combined with L_{k+1} = -L_k + c_k, we get:
    # L_k * (-L_k + c_k) = predicted
    # -L_k^2 + c_k*L_k - predicted = 0
    # L_k^2 - c_k*L_k + predicted = 0
    # L_k = (c_k +/- sqrt(c_k^2 - 4*predicted)) / 2
    #
    # THIS GIVES L_k FROM c_k!!! (with a sign ambiguity)
    # And L_k = (Gy - y_{k-1})/(Gx - x_{k-1}) determines x_{k-1} (with y info)
    # So: knowing x_{k+1} determines L_k up to 2 choices!
    
    print(f"\n  IMPLICATION: From x_{{k+1}}, we can compute c_k,")
    print(f"  then L_k = (c_k +/- sqrt(c_k^2 - 4*P)) / 2")
    print(f"  where P = ({h_val} - {alpha}*c_k) / (c_k + {beta})")
    print(f"  This gives L_k (hence x_{{k-1}}) from x_{{k+1}} with 2 choices.")
    print(f"  But this is just REVERSING the addition formula (2 branches from y)!")

print("\n" + "="*70)
print("CONCLUSION")
print("="*70)
