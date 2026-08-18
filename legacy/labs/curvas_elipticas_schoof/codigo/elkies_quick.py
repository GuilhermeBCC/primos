"""Quick Elkies benchmark for secp256k1, primes up to 43."""
import sys, time
sys.path.insert(0, r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo')
from schoof_256 import Poly, build_div_polys

def find_zeta3(p):
    for g in range(2, 200):
        z = pow(g, (p-1)//3, p)
        if z != 1 and (z*z+z+1)%p == 0: return z

def cornacchia(ell):
    for a in range(1, ell):
        for b in range(-ell, ell+1):
            if a*a - a*b + b*b == ell: return a, b
    return None

def scale_poly(c, z, p):
    r = list(c); zk = 1
    for k in range(len(r)): r[k] = (r[k]*zk)%p; zk = (zk*z)%p
    return r

def xn_parts(psi, n, f, x, p):
    pn = psi[abs(n)]; pm = psi[abs(n)-1]; pp = psi[abs(n)+1]
    pn2 = pn.mul(pn); cross = pm.mul(pp)
    if abs(n) % 2 == 1:
        return x.mul(pn2).sub(cross.mul(f)), pn2
    else:
        return x.mul(pn2).mul(f).sub(cross), pn2.mul(f)

p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
b_val = 7; zeta3 = find_zeta3(p)
f = Poly([b_val, 0, 0, 1], p); x = Poly([0, 1], p)

print("ell | pi          | h_deg | psi_deg | t_h(s)  | t_psi(s) | speedup | ok")
print("-" * 80)

for ell in [7, 13, 19, 31, 37, 43]:
    dec = cornacchia(ell)
    if not dec: continue
    a, b = dec
    ell_conj = a*a + a*b + b*b
    
    mx = max(abs(a), abs(b)) + 2
    psi_s = build_div_polys(0, b_val, p, mx)
    psi_f = build_div_polys(0, b_val, p, ell + 2)
    psi_ell = psi_f[ell]
    
    na, da = xn_parts(psi_s, a, f, x, p)
    nb, db = xn_parts(psi_s, abs(b), f, x, p)
    nbz = Poly(scale_poly(nb.c, zeta3, p), p)
    dbz = Poly(scale_poly(db.c, zeta3, p), p)
    
    K = na.mul(dbz).sub(nbz.mul(da))
    for den in [da, dbz]:
        g = K.gcd(den)
        if g.deg() > 0: K = K.divmod(g)[0]
    while len(K.c) > 1 and K.c[0] == 0:
        K = Poly(K.c[1:], p)
    K = K.scale(pow(K.c[K.deg()], p - 2, p))
    
    target = (ell - 1) // 2
    if K.deg() == target:
        h = K
    else:
        psi_mod = psi_ell.mod(K)
        if psi_mod.is_zero():
            h = K if K.deg() == target else None
        else:
            h = K.gcd(psi_mod)
    
    if h is None or h.deg() != target:
        print(f"{ell:3d} | {a}+({b:+d})z, l'={ell_conj:3d} | FAIL (K={K.deg()}, t={target})")
        continue
    h = h.scale(pow(h.c[h.deg()], p - 2, p))
    
    rem = psi_ell.mod(h)
    ok = "YES" if rem.is_zero() else "NO"
    
    t0 = time.time(); x.powmod(p, h); t_h = time.time() - t0
    t0 = time.time(); x.powmod(p, psi_ell); t_p = time.time() - t0
    sp = t_p / t_h if t_h > 0.001 else 999
    
    print(f"{ell:3d} | {a}+({b:+d})z, l'={ell_conj:3d} | {h.deg():5d} | {psi_ell.deg():7d} | {t_h:7.3f} | {t_p:8.3f} | {sp:6.0f}x  | {ok}")
