"""
Elkies kernel polynomial via CM endomorphism for j=0 curves.
Key insight: h_ell = gcd(K, psi_ell) extracts the correct kernel.
"""
import sys, time
sys.path.insert(0, r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo')
from schoof_256 import Poly, build_div_polys

def find_zeta3(p):
    assert p % 3 == 1
    for g in range(2, 200):
        z = pow(g, (p - 1) // 3, p)
        if z != 1 and (z * z + z + 1) % p == 0:
            return z
    raise RuntimeError("zeta3 not found")

def cornacchia_z_omega(ell):
    """Find a, b with a^2 - a*b + b^2 = ell, choosing smallest |a*b|."""
    best = None
    for a in range(1, ell):
        for b in range(-ell, ell + 1):
            if a * a - a * b + b * b == ell:
                if best is None or abs(a * b) < abs(best[0] * best[1]):
                    best = (a, b)
                if a * a > 4 * ell:
                    break
        if best and a > ell // 2:
            break
    return best

def scale_poly(coeffs, zeta3, p):
    """P(x) -> P(zeta3*x)."""
    r = list(coeffs)
    zk = 1
    for k in range(len(r)):
        r[k] = (r[k] * zk) % p
        zk = (zk * zeta3) % p
    return r

def compute_xn_parts(psi, n, f, p):
    """Compute numerator and denominator of x([n]P)."""
    pn = psi[n]
    pn_m1 = psi[n - 1]
    pn_p1 = psi[n + 1]
    x_poly = Poly([0, 1], p)
    pn2 = pn.mul(pn)
    cross = pn_m1.mul(pn_p1)
    
    if n % 2 == 1:
        num = x_poly.mul(pn2).sub(cross.mul(f))
        den = pn2
    else:
        num = x_poly.mul(pn2).mul(f).sub(cross)
        den = pn2.mul(f)
    return num, den

def build_kernel_equation(a_pi, b_pi, psi_small, f, zeta3, p):
    """Build K(x) from [a]P + [b][omega]P = O."""
    num_a, den_a = compute_xn_parts(psi_small, abs(a_pi), f, p)
    num_b, den_b = compute_xn_parts(psi_small, abs(b_pi), f, p)
    
    num_bz = Poly(scale_poly(num_b.c, zeta3, p), p)
    den_bz = Poly(scale_poly(den_b.c, zeta3, p), p)
    
    K = num_a.mul(den_bz).sub(num_bz.mul(den_a))
    
    # Remove denominator factors
    for den in [den_a, den_bz]:
        g = K.gcd(den)
        if g.deg() > 0:
            K = K.divmod(g)[0]
    
    # Remove x factors
    while len(K.c) > 1 and K.c[0] == 0:
        K = Poly(K.c[1:], p)
    
    # Make monic
    if K.deg() > 0:
        K = K.scale(pow(K.c[K.deg()], p - 2, p))
    
    return K

def compute_elkies_kernel(ell, b_curve, p, psi_ell=None, zeta3=None):
    """Compute h(x) of degree (ell-1)/2 for Elkies prime ell.
    
    Algorithm:
    1. Find pi = a + b*zeta3 with N(pi) = ell
    2. Build kernel equation K(x) from [a]P + [b][omega]P = O
    3. Extract h = gcd(K, psi_ell)
    """
    if zeta3 is None:
        zeta3 = find_zeta3(p)
    
    decomp = cornacchia_z_omega(ell)
    if decomp is None:
        return None
    a_pi, b_pi = decomp
    ell_prime = a_pi * a_pi + a_pi * b_pi + b_pi * b_pi  # conjugate norm
    
    # Build small division polys for the kernel equation
    max_idx = max(abs(a_pi), abs(b_pi)) + 2
    psi_small = build_div_polys(0, b_curve, p, max_idx)
    f = Poly([b_curve, 0, 0, 1], p)
    
    K = build_kernel_equation(a_pi, b_pi, psi_small, f, zeta3, p)
    
    target = (ell - 1) // 2
    
    if K.deg() == target:
        return K
    
    # K contains spurious factors. Extract h = gcd(K, psi_ell)
    if psi_ell is None:
        psi_full = build_div_polys(0, b_curve, p, ell + 2)
        psi_ell = psi_full[ell]
    
    # Efficient: compute psi_ell mod K first, then gcd
    psi_mod_K = psi_ell.mod(K)
    h = K.gcd(psi_mod_K) if not psi_mod_K.is_zero() else K
    
    if psi_mod_K.is_zero():
        # K divides psi_ell entirely. K might be h * something
        # Use random factoring to extract degree-target factor
        if K.deg() > target:
            h = _factor_out(K, target, p)
        else:
            h = K
    
    if h is None or h.deg() != target:
        return None
    
    h = h.scale(pow(h.c[h.deg()], p - 2, p))  # monic
    return h

def _factor_out(poly, target_deg, p):
    """Extract a factor of degree target_deg using random splitting."""
    import random
    random.seed(42)
    for _ in range(300):
        r = Poly([random.randint(0, p - 1) for _ in range(poly.deg())], p)
        rp = r.powmod((p - 1) // 2, poly)
        rp.c[0] = (rp.c[0] - 1) % p
        g = rp.gcd(poly)
        d = g.deg()
        if 0 < d < poly.deg():
            if d == target_deg:
                return g
            if poly.deg() - d == target_deg:
                return poly.divmod(g)[0]
            if d > target_deg:
                sub = _factor_out(g, target_deg, p)
                if sub: return sub
    return None


def main():
    print("=" * 60)
    print("ELKIES KERNEL via CM + gcd(K, psi_ell)")
    print("=" * 60)
    
    # === Small prime validation ===
    p_small = 1009
    b_curve = 7
    
    print(f"\n--- Validation: p = {p_small} ---")
    zeta3_s = find_zeta3(p_small)
    
    for ell in [7, 13, 19, 31, 37, 43]:
        if ell >= p_small:
            break
        decomp = cornacchia_z_omega(ell)
        if decomp is None:
            print(f"  ell={ell}: no decomposition"); continue
        a_pi, b_pi = decomp
        ell_p = a_pi * a_pi + a_pi * b_pi + b_pi * b_pi
        
        t0 = time.time()
        h = compute_elkies_kernel(ell, b_curve, p_small, zeta3=zeta3_s)
        elapsed = time.time() - t0
        
        if h:
            psi = build_div_polys(0, b_curve, p_small, ell + 2)
            rem = psi[ell].mod(h)
            ok = "OK" if rem.is_zero() else "FAIL"
            print(f"  ell={ell:3d}: pi={a_pi}+{b_pi}z, ell'={ell_p:3d}, "
                  f"h deg={h.deg():2d} (target={(ell-1)//2:2d}), "
                  f"h|psi: {ok}  [{elapsed:.3f}s]")
        else:
            print(f"  ell={ell:3d}: pi={a_pi}+{b_pi}z, ell'={ell_p:3d}, FAILED [{elapsed:.3f}s]")
    
    # === secp256k1 ===
    p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
    
    print(f"\n--- secp256k1 (256-bit) ---")
    zeta3 = find_zeta3(p)
    
    # Pre-build psi for small ell
    total_speedup = 1.0
    results = []
    
    for ell in [7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97, 103]:
        decomp = cornacchia_z_omega(ell)
        if not decomp:
            print(f"  ell={ell}: no decomposition"); continue
        a_pi, b_pi = decomp
        ell_p = a_pi * a_pi + a_pi * b_pi + b_pi * b_pi
        
        # Build psi_ell (needed for gcd extraction)
        t0 = time.time()
        psi_full = build_div_polys(0, b_curve, p, ell + 2)
        t_psi = time.time() - t0
        
        # Compute kernel
        t0 = time.time()
        h = compute_elkies_kernel(ell, b_curve, p, psi_ell=psi_full[ell], zeta3=zeta3)
        t_kernel = time.time() - t0
        
        if h is None:
            print(f"  ell={ell:3d}: FAILED (psi:{t_psi:.1f}s, kernel:{t_kernel:.1f}s)")
            continue
        
        # Verify
        rem = psi_full[ell].mod(h)
        if not rem.is_zero():
            print(f"  ell={ell:3d}: h does NOT divide psi! (deg h={h.deg()})")
            continue
        
        # Benchmark: Frobenius mod h vs mod psi_ell
        f = Poly([b_curve, 0, 0, 1], p)
        x = Poly([0, 1], p)
        
        t0 = time.time()
        xp_h = x.powmod(p, h)
        t_frob_h = time.time() - t0
        
        t0 = time.time()
        xp_psi = x.powmod(p, psi_full[ell])
        t_frob_psi = time.time() - t0
        
        speedup = t_frob_psi / t_frob_h if t_frob_h > 0.001 else 999
        
        print(f"  ell={ell:3d}: pi={a_pi}+({b_pi})z, ell'={ell_p:3d}, "
              f"h deg={h.deg():3d} vs psi deg={psi_full[ell].deg():5d}, "
              f"Frob: {t_frob_h:.3f}s vs {t_frob_psi:.3f}s "
              f"({speedup:.0f}x faster)")
        
        results.append((ell, h.deg(), psi_full[ell].deg(), t_frob_h, t_frob_psi, speedup))
    
    # Summary
    if results:
        print(f"\n{'='*60}")
        print(f"SUMMARY")
        print(f"{'='*60}")
        print(f"{'ell':>5} {'h_deg':>6} {'psi_deg':>8} {'t_h(s)':>8} {'t_psi(s)':>9} {'speedup':>8}")
        for ell, hd, pd, th, tp, sp in results:
            print(f"{ell:5d} {hd:6d} {pd:8d} {th:8.3f} {tp:9.3f} {sp:8.0f}x")

if __name__ == '__main__':
    main()
