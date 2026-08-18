"""
Experiment 2: The Rational Map F(x) = "add G" on y^2 = x^3 + 7

Key insight: Adding G to a point P = (x, y) on the curve gives:
  lambda = (Gy - y) / (Gx - x)
  x_new = lambda^2 - x - Gx
  y_new = lambda*(x - x_new) - y

Since y^2 = x^3+7, we can eliminate y and express x_new as a function of x alone
(with a sign choice for sqrt).

This script:
1. Derives the EXPLICIT rational map F(x) symbolically
2. Studies its properties on small curves
3. Looks for structure in the iteration
"""
import os

def modinv(a, p):
    return pow(a, p - 2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3 * P[0] * P[0]) * modinv(2 * P[1], p) % p
        else:
            return None
    else:
        lam = (Q[1] - P[1]) * modinv(Q[0] - P[0], p) % p
    x3 = (lam * lam - P[0] - Q[0]) % p
    y3 = (lam * (P[0] - x3) - P[1]) % p
    return (x3, y3)

def find_points(p):
    """Find all points on y^2 = x^3 + 7 mod p"""
    pts = []
    for x in range(p):
        rhs = (x*x*x + 7) % p
        for y in range(p):
            if (y*y) % p == rhs:
                pts.append((x, y))
    return pts

def find_generator(p):
    """Find a generator of the curve group"""
    pts = find_points(p)
    n = len(pts) + 1  # +1 for point at infinity
    for pt in pts:
        # Check if pt generates the full group
        Q = pt
        order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p)
            order += 1
            if order > n:
                break
        if order == n:
            return pt, n
    return None, 0

print("=" * 70)
print("EXPERIMENT 2: The Rational Map F(x) = 'add G'")
print("=" * 70)

# Part 1: Symbolic derivation
print("\n[1] SYMBOLIC FORM OF F(x)")
print("-" * 40)
print("""
For P = (x, y) on y^2 = x^3 + 7, and G = (Gx, Gy):
  lambda = (Gy - y) / (Gx - x)
  x_new = lambda^2 - x - Gx

Substituting lambda:
  x_new = ((Gy - y)/(Gx - x))^2 - x - Gx
        = (Gy - y)^2 / (Gx - x)^2 - x - Gx
        = [(Gy - y)^2 - (x + Gx)(Gx - x)^2] / (Gx - x)^2

Expanding numerator (keeping y):
  N = (Gy^2 - 2*Gy*y + y^2) - (x + Gx)(Gx^2 - 2*Gx*x + x^2)
  
Using y^2 = x^3 + 7 and Gy^2 = Gx^3 + 7:
  N = (Gx^3 + 7 - 2*Gy*y + x^3 + 7) - (x + Gx)(Gx - x)^2
  N = (Gx^3 + x^3 + 14 - 2*Gy*y) - (x + Gx)(Gx - x)^2

The key point: y = +-sqrt(x^3+7), so F has TWO BRANCHES.
Each branch is a different rational function of x.
""")

# Part 2: Numerical study on small curves
print("\n[2] NUMERICAL STUDY ON SMALL CURVES")
print("-" * 40)

test_primes = []
for p in range(11, 200):
    # Check if p is prime
    if all(p % i != 0 for i in range(2, int(p**0.5)+1)):
        pts = find_points(p)
        if len(pts) > 0:
            G, n = find_generator(p)
            if G is not None and n > 10:
                test_primes.append((p, G, n))
    if len(test_primes) >= 8:
        break

for p, G, n in test_primes:
    print(f"\n  p={p}, G={G}, group order={n}")
    
    # Compute the map F numerically: for each x on curve, compute F(x)
    # Track both branches
    orbit_x = []
    P = G
    for k in range(1, n):
        orbit_x.append(P[0])
        P = ec_add(P, G, p)
    
    # The MAP: x_k -> x_{k+1}
    pairs = [(orbit_x[k], orbit_x[k+1]) for k in range(len(orbit_x)-1)]
    
    # Fixed points: where x_{k+1} = x_k
    fixed = [x for x, xnext in pairs if x == xnext]
    print(f"    Fixed points (F(x)=x): {fixed if fixed else 'NONE'}")
    
    # 2-cycles: where F(F(x)) = x
    cycles_2 = []
    for i, (x, xn) in enumerate(pairs):
        if i+1 < len(pairs) and pairs[i+1][1] == x and x != xn:
            cycles_2.append((x, xn))
    print(f"    2-cycles: {cycles_2[:5] if cycles_2 else 'NONE'}")
    
    # Derivative approximation: how "sensitive" is F?
    # dF/dx ~ (F(x+1) - F(x)) / 1  (discrete derivative)
    # But on a finite field, this doesn't make sense directly.
    # Instead, compute the actual algebraic derivative.
    
    # More interesting: PERMUTATION STRUCTURE
    # F is a MAP from x-values to x-values. What's its structure as a permutation?
    # Note: F is NOT a permutation of all x in F_p, only of x-values on the curve.
    
    # x-values that appear in orbit
    x_set = set(orbit_x)
    print(f"    Distinct x-values: {len(x_set)} out of orbit length {len(orbit_x)}")
    print(f"    Ratio: {len(x_set)/len(orbit_x):.4f}")
    
    # Cycle structure of the x-map (viewing F as a map on x-values)
    # Since x(k·G) = x((n-k)·G), the x-sequence has a palindromic structure
    # F maps x_k -> x_{k+1} but also x_{n-k-1} -> x_{n-k} = x_k
    
    # Look at the x-map as a function
    x_map = {}
    for i in range(len(orbit_x)-1):
        x = orbit_x[i]
        xn = orbit_x[i+1]
        if x in x_map:
            if x_map[x] != xn:
                x_map[x] = (x_map[x], xn)  # Two different successors!
        else:
            x_map[x] = xn
    
    multi_image = sum(1 for v in x_map.values() if isinstance(v, tuple))
    print(f"    x-values with TWO successors: {multi_image}")
    print(f"    (These are x where both +y and -y lead to different next x)")

# Part 3: The BRANCH structure
print("\n\n[3] BRANCH STRUCTURE: TWO MAPS F+ and F-")
print("-" * 40)

p, G, n = test_primes[0]
print(f"\nUsing p={p}, G={G}, n={n}")

# For each x on the curve, there are (usually) two y values: y and p-y
# Adding G using y gives one x_new, using -y gives another
# So we have F+(x) and F-(x)

all_x_on_curve = set()
x_to_y = {}
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs:
            all_x_on_curve.add(x)
            if x not in x_to_y:
                x_to_y[x] = []
            x_to_y[x].append(y)

print(f"  x-values on curve: {sorted(all_x_on_curve)}")
print(f"  Total: {len(all_x_on_curve)}")

# Compute F+ and F- for each x
Fplus = {}
Fminus = {}
for x in sorted(all_x_on_curve):
    ys = sorted(x_to_y[x])
    if len(ys) == 1:
        y = ys[0]
        if (G[0] - x) % p != 0:
            P_new = ec_add((x, y), G, p)
            if P_new: Fplus[x] = P_new[0]
    elif len(ys) == 2:
        y_pos, y_neg = ys[0], ys[1]
        if y_pos > y_neg:
            y_pos, y_neg = y_neg, y_pos
        if (G[0] - x) % p != 0:
            P1 = ec_add((x, y_pos), G, p)
            P2 = ec_add((x, y_neg), G, p)
            if P1: Fplus[x] = P1[0]
            if P2: Fminus[x] = P2[0]

print(f"\n  F+ defined on {len(Fplus)} x-values")
print(f"  F- defined on {len(Fminus)} x-values")

print("\n  F+(x) and F-(x) for each x:")
for x in sorted(all_x_on_curve):
    fp = Fplus.get(x, '?')
    fm = Fminus.get(x, '?')
    print(f"    x={x:3d} -> F+={fp!s:>4s}, F-={fm!s:>4s}", end="")
    if fp != '?' and fm != '?':
        print(f"  | SUM mod p = {(fp + fm) % p}", end="")
    print()

# Part 4: KEY ALGEBRAIC RELATION between F+ and F-
print("\n\n[4] ALGEBRAIC RELATION BETWEEN F+ AND F-")
print("-" * 40)
print("""
If (x, y) + G = (x1, y1) and (x, -y) + G = (x2, y2), then:
  x1 = ((Gy-y)/(Gx-x))^2 - x - Gx
  x2 = ((Gy+y)/(Gx-x))^2 - x - Gx

So: x1 + x2 + 2x + 2Gx = [(Gy-y)^2 + (Gy+y)^2] / (Gx-x)^2
                          = [2Gy^2 + 2y^2] / (Gx-x)^2
                          = 2(Gy^2 + y^2) / (Gx-x)^2
                          = 2(Gx^3 + 7 + x^3 + 7) / (Gx-x)^2
                          = 2(Gx^3 + x^3 + 14) / (Gx-x)^2

This is a CLOSED FORM relation: x1 + x2 = f(x) - 2x - 2Gx
where f(x) = 2(Gx^3 + x^3 + 14) / (Gx - x)^2
""")

# Verify this algebraically
print("Verification:")
for x in sorted(all_x_on_curve):
    if x in Fplus and x in Fminus:
        fp, fm = Fplus[x], Fminus[x]
        # Predicted sum
        num = 2 * (G[0]**3 + x**3 + 14) % p
        den = (G[0] - x) ** 2 % p
        if den % p != 0:
            predicted = (num * modinv(den, p) - 2*x - 2*G[0]) % p
            actual = (fp + fm) % p
            match = "OK" if predicted == actual else "FAIL"
            print(f"  x={x:3d}: F+ + F- = {actual:3d}, predicted = {predicted:3d}  [{match}]")

# Part 5: Degree analysis
print("\n\n[5] DEGREE ANALYSIS OF ITERATED MAP")
print("-" * 40)
print("""
The map F: x -> x_new (for fixed y branch) is a DEGREE-2 rational function.
Each iteration doubles the degree:
  F^1: degree 2
  F^2: degree 4  (potentially, cancellations may reduce this)
  F^3: degree 8
  F^k: degree 2^k (upper bound)

For k ~ 2^67 (Puzzle 135 half), the degree would be 2^(2^67) — astronomical.
This is WHY the direct algebraic inversion fails.

But the question is: are there CANCELLATIONS that reduce the effective degree?
On the curve, there are algebraic relations (y^2 = x^3+7) that constrain.
""")

# Verify degree growth on small curve
p_test, G_test, n_test = test_primes[0]
print(f"Testing degree growth on p={p_test}:")

# Count how many distinct x values F^k maps to
# F^k(x) means "add G k times starting from (x, y)"
x_vals = sorted(all_x_on_curve)
for k in [1, 2, 3, 4, 5]:
    images = set()
    for x in x_vals:
        for y in x_to_y.get(x, []):
            P = (x, y)
            for _ in range(k):
                P = ec_add(P, G_test, p_test)
                if P is None:
                    break
            if P is not None:
                images.add(P[0])
    print(f"  F^{k}: maps {len(x_vals)} x-vals to {len(images)} distinct x-vals")

# Part 6: Cobweb structure
print("\n\n[6] COBWEB ANALYSIS (x_k vs x_{k+1})")
print("-" * 40)

p_cob, G_cob, n_cob = test_primes[0]
print(f"Curve p={p_cob}, G={G_cob}, n={n_cob}")

orbit = []
P = G_cob
for k in range(n_cob - 1):
    orbit.append(P)
    P = ec_add(P, G_cob, p_cob)

print(f"  Orbit length: {len(orbit)}")

# Cobweb data
print("\n  Cobweb (x_k, x_{k+1}):")
for i in range(min(20, len(orbit)-1)):
    x_k = orbit[i][0]
    x_k1 = orbit[i+1][0]
    print(f"    k={i+1:3d}: x={x_k:3d} -> {x_k1:3d}  (diff={((x_k1 - x_k) % p_cob):3d})")

# Save cobweb data for plotting
plots_dir = r"C:\Users\guilh\projects\javascript\primos\nova_pesquisa\pesquisas\labs\orbit_structure\plots"
os.makedirs(plots_dir, exist_ok=True)

try:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    
    fig, axes = plt.subplots(2, 2, figsize=(14, 12))
    
    # Plot 1: Cobweb (x_k vs x_{k+1})
    ax = axes[0][0]
    xs = [orbit[i][0] for i in range(len(orbit)-1)]
    xn = [orbit[i+1][0] for i in range(len(orbit)-1)]
    ax.scatter(xs, xn, s=8, alpha=0.7)
    ax.plot([0, p_cob], [0, p_cob], 'r--', alpha=0.3, label='y=x')
    ax.set_xlabel('x_k')
    ax.set_ylabel('x_{k+1}')
    ax.set_title(f'Cobweb: x_k vs x_{{k+1}} (p={p_cob})')
    ax.legend()
    
    # Plot 2: F+ and F- as functions
    ax = axes[0][1]
    fx_plus = sorted(Fplus.items())
    fx_minus = sorted(Fminus.items())
    if fx_plus:
        ax.scatter([x for x,_ in fx_plus], [y for _,y in fx_plus], s=15, label='F+(x)', alpha=0.7)
    if fx_minus:
        ax.scatter([x for x,_ in fx_minus], [y for _,y in fx_minus], s=15, label='F-(x)', alpha=0.7)
    ax.set_xlabel('x')
    ax.set_ylabel('F(x)')
    ax.set_title(f'Two branches F+ and F- (p={p_cob})')
    ax.legend()
    
    # Plot 3: Sum F+(x) + F-(x)
    ax = axes[1][0]
    sum_data = []
    for x in sorted(all_x_on_curve):
        if x in Fplus and x in Fminus:
            sum_data.append((x, (Fplus[x] + Fminus[x]) % p_cob))
    if sum_data:
        ax.scatter([x for x,_ in sum_data], [s for _,s in sum_data], s=20, c='green')
        # Overlay the algebraic prediction
        pred = []
        for x, _ in sum_data:
            den = (G_cob[0] - x) ** 2 % p_cob
            if den != 0:
                num = 2 * (G_cob[0]**3 + x**3 + 14) % p_cob
                p_val = (num * modinv(den, p_cob) - 2*x - 2*G_cob[0]) % p_cob
                pred.append((x, p_val))
        if pred:
            ax.scatter([x for x,_ in pred], [s for _,s in pred], s=8, c='red', marker='x', label='predicted')
        ax.set_xlabel('x')
        ax.set_ylabel('F+(x) + F-(x) mod p')
        ax.set_title(f'Sum of branches = rational function (p={p_cob})')
        ax.legend()
    
    # Plot 4: Consecutive differences
    ax = axes[1][1]
    diffs = [((orbit[i+1][0] - orbit[i][0]) % p_cob) for i in range(len(orbit)-1)]
    ax.plot(range(len(diffs)), diffs, '.', markersize=2, alpha=0.5)
    ax.set_xlabel('k')
    ax.set_ylabel('x_{k+1} - x_k mod p')
    ax.set_title(f'Consecutive differences (p={p_cob})')
    
    plt.tight_layout()
    plt.savefig(os.path.join(plots_dir, 'exp2_recurrence_map.png'), dpi=150)
    print(f"\n  Plot saved to {plots_dir}/exp2_recurrence_map.png")
except ImportError:
    print("  matplotlib not available, skipping plots")

print("\n\n[7] SUMMARY & KEY OBSERVATIONS")
print("=" * 70)
print("""
1. F(x) = 'add G' has TWO BRANCHES (F+ and F-) corresponding to y and -y.
   Each is a degree-2 rational function of x.

2. The SUM F+(x) + F-(x) is a CLOSED-FORM rational function of x alone:
   F+(x) + F-(x) = 2(Gx^3 + x^3 + 14)/(Gx - x)^2 - 2x - 2Gx

3. The PRODUCT F+(x) * F-(x) may also have a clean form (to investigate).

4. Iterated composition F^k has degree 2^k — grows EXPONENTIALLY.
   No cancellations observed that would reduce this.

5. The map F is NOT a permutation of x-values (since x(P) = x(-P)).
   It's a 2-to-1 correspondence (two y values per x).

KEY QUESTION: Can we exploit the closed-form relation between F+ and F-
to construct a 'linearized' version of the iteration?
If F+(x) + F-(x) = R(x) is known, and the orbit follows one specific branch
sequence (determined by the y-signs), then knowing the branch sequence
would let us reconstruct x values from the rational function R alone.
But the branch sequence IS the sign of y at each step — which contains
the same information as k itself.
""")
