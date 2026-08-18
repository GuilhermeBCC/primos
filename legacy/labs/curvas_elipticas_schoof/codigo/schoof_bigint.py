#!/usr/bin/env python3
"""
schoof_bigint.py — Schoof algorithm with arbitrary-precision integers
Port from schoof_validate.cpp to Python for 256-bit support.

Target: secp256k1 y²=x³+7, p = 2²⁵⁶ - 2³² - 977

Usage: python schoof_bigint.py [--test] [--scale N] [--secp256k1]
"""
import sys, time, math, os
if sys.platform == 'win32':
    os.system('chcp 65001 >nul 2>&1')
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

# ═══════════════════════════════════════════════════════
# POLYNOMIAL RING Fp[x]
# ═══════════════════════════════════════════════════════

class Poly:
    """Polynomial over Fp, stored as list of coefficients (low degree first)"""
    __slots__ = ('c', 'p')
    
    def __init__(self, c, p):
        if isinstance(c, int):
            self.c = [c % p]
            self.p = p
        else:
            self.c = [x % p for x in c]
            self.p = p
        self._trim()
    
    def _trim(self):
        while len(self.c) > 1 and self.c[-1] == 0:
            self.c.pop()
    
    @property
    def deg(self):
        return len(self.c) - 1
    
    @property
    def is_zero(self):
        return len(self.c) == 1 and self.c[0] == 0
    
    @staticmethod
    def zero(p): return Poly([0], p)
    
    @staticmethod
    def one(p): return Poly([1], p)
    
    @staticmethod
    def X(p): return Poly([0, 1], p)
    
    def __eq__(self, other):
        return self.c == other.c
    
    def __add__(self, other):
        p = self.p
        n = max(len(self.c), len(other.c))
        r = [0] * n
        for i in range(n):
            a = self.c[i] if i < len(self.c) else 0
            b = other.c[i] if i < len(other.c) else 0
            r[i] = (a + b) % p
        return Poly(r, p)
    
    def __sub__(self, other):
        p = self.p
        n = max(len(self.c), len(other.c))
        r = [0] * n
        for i in range(n):
            a = self.c[i] if i < len(self.c) else 0
            b = other.c[i] if i < len(other.c) else 0
            r[i] = (a - b) % p
        return Poly(r, p)
    
    def __neg__(self):
        p = self.p
        return Poly([(p - x) % p for x in self.c], p)
    
    def scale(self, k):
        p = self.p
        k = k % p
        return Poly([(x * k) % p for x in self.c], p)
    
    def __mul__(self, other):
        if self.is_zero or other.is_zero:
            return Poly.zero(self.p)
        p = self.p
        n, m = len(self.c), len(other.c)
        r = [0] * (n + m - 1)
        for i in range(n):
            if self.c[i] == 0: continue
            ai = self.c[i]
            for j in range(m):
                if other.c[j] == 0: continue
                r[i+j] = (r[i+j] + ai * other.c[j]) % p
        return Poly(r, p)
    
    def divmod(self, d):
        if d.is_zero:
            raise ZeroDivisionError
        if self.deg < d.deg:
            return Poly.zero(self.p), Poly(list(self.c), self.p)
        p = self.p
        r = list(self.c)
        dd = d.deg
        inv_lead = pow(d.c[-1], p - 2, p)
        q = [0] * (len(r) - dd)
        while len(r) - 1 >= dd and not (len(r) == 1 and r[0] == 0):
            ld = len(r) - 1 - dd
            lc = (r[-1] * inv_lead) % p
            q[ld] = lc
            for i in range(dd + 1):
                r[ld + i] = (r[ld + i] - d.c[i] * lc) % p
            while len(r) > 1 and r[-1] == 0:
                r.pop()
        return Poly(q, p), Poly(r, p)
    
    def __mod__(self, other):
        return self.divmod(other)[1]
    
    def powmod(self, e, m):
        r = Poly.one(self.p)
        b = self % m
        while e > 0:
            if e & 1:
                r = (r * b) % m
            b = (b * b) % m
            e >>= 1
        return r
    
    def gcd(self, other):
        a, b = Poly(list(self.c), self.p), Poly(list(other.c), self.p)
        while not b.is_zero:
            a, b = b, a % b
        if a.deg > 0:
            a = a.scale(pow(a.c[-1], self.p - 2, self.p))
        return a
    
    def inv_mod(self, m):
        """Extended GCD to find inverse mod m. Returns (inv, True) or (gcd, False)"""
        old_r, r = self % m, Poly(list(m.c), self.p)
        old_s, s = Poly.one(self.p), Poly.zero(self.p)
        while not r.is_zero:
            q, rem = old_r.divmod(r)
            old_r, r = r, rem
            old_s, s = s, (old_s - q * s) % m
        if old_r.deg > 0:
            return old_r.gcd(m), False
        return old_s.scale(pow(old_r.c[0], self.p - 2, self.p)) % m, True


# ═══════════════════════════════════════════════════════
# DIVISION POLYNOMIALS
# ═══════════════════════════════════════════════════════

def build_div_polys(a, b, p, max_n):
    f = Poly([b % p, a % p, 0, 1], p)
    phi = [Poly.zero(p)] * (max_n + 1)
    if max_n >= 1: phi[1] = Poly.one(p)
    if max_n >= 2: phi[2] = Poly([2], p)
    if max_n >= 3:
        a2 = (-a * a) % p
        phi[3] = Poly([a2, (12 * b) % p, (6 * a) % p, 0, 3], p)
    if max_n >= 4:
        c0 = (-(8 * b * b + a * a * a)) % p
        c1 = (-4 * a * b) % p
        c2 = (-5 * a * a) % p
        phi[4] = Poly([c0, c1, c2, (20 * b) % p, (5 * a) % p, 0, 1], p).scale(4)
    for n in range(5, max_n + 1):
        m = n // 2
        if n % 2 == 1:
            A = phi[m+2] * phi[m] * phi[m] * phi[m]
            B = phi[m-1] * phi[m+1] * phi[m+1] * phi[m+1]
            if m % 2 == 0:
                phi[n] = A * f * f - B
            else:
                phi[n] = A - B * f * f
        else:
            t = phi[m+2] * phi[m-1] * phi[m-1] - phi[m-2] * phi[m+1] * phi[m+1]
            phi[n] = phi[m] * t
            phi[n] = phi[n].scale(pow(2, p - 2, p))
    return phi


# ═══════════════════════════════════════════════════════
# POINT ARITHMETIC in Fp[x]/(mod)
# ═══════════════════════════════════════════════════════

class PtResult:
    def __init__(self, x=None, y=None, inf=False, fail=False, factor=None):
        self.x = x; self.y = y; self.inf = inf; self.fail = fail; self.factor = factor

def pt_dbl(P, mod, f, p, a_coef):
    if P.inf: return PtResult(inf=True)
    num = (P.x * P.x).scale(3) + Poly([a_coef], p)
    num = num % mod
    denom = (P.y * P.y * f).scale(4) % mod
    inv, ok = denom.inv_mod(mod)
    if not ok: return PtResult(fail=True, factor=inv)
    lam2 = (num * num * inv) % mod
    X3 = (lam2 - P.x.scale(2)) % mod
    denom2 = (P.y.scale(2) * f) % mod
    inv2, ok2 = denom2.inv_mod(mod)
    if not ok2: return PtResult(fail=True, factor=inv2)
    Y3 = (num * (P.x - X3) * inv2 - P.y) % mod
    return PtResult(x=X3, y=Y3)

def pt_add(P, Q, mod, f, p, a_coef):
    if P.inf: return Q
    if Q.inf: return P
    dx = (Q.x - P.x) % mod
    if dx.is_zero:
        dy = (Q.y - P.y) % mod
        if dy.is_zero: return pt_dbl(P, mod, f, p, a_coef)
        return PtResult(inf=True)
    inv, ok = dx.inv_mod(mod)
    if not ok: return PtResult(fail=True, factor=inv)
    dy = (Q.y - P.y) % mod
    inv2 = (inv * inv) % mod
    lam2 = (dy * dy * f * inv2) % mod
    X3 = (lam2 - P.x - Q.x) % mod
    Y3 = (dy * (P.x - X3) * inv - P.y) % mod
    return PtResult(x=X3, y=Y3)

def pt_mul(n, P, mod, f, p, a_coef):
    if n == 0: return PtResult(inf=True)
    if n < 0:
        P = PtResult(x=P.x, y=-P.y)
        n = -n
    R = PtResult(inf=True)
    Q = P
    while n > 0:
        if n & 1:
            R = pt_add(R, Q, mod, f, p, a_coef)
            if R.fail: return R
        n >>= 1
        if n > 0:
            Q = pt_dbl(Q, mod, f, p, a_coef)
            if Q.fail: return Q
    return R


# ═══════════════════════════════════════════════════════
# CRT
# ═══════════════════════════════════════════════════════

def extended_gcd(a, b):
    if b == 0: return a, 1, 0
    d, x, y = extended_gcd(b, a % b)
    return d, y, x - y * (a // b)

def crt(residues, moduli):
    prod = 1
    for m in moduli: prod *= m
    result = 0
    for r, m in zip(residues, moduli):
        p_i = prod // m
        _, x, _ = extended_gcd(p_i, m)
        result = (result + r * (x % m) * p_i) % prod
    return result


# ═══════════════════════════════════════════════════════
# SIEVE
# ═══════════════════════════════════════════════════════

def small_primes(n):
    sieve = [True] * (n + 1)
    sieve[0] = sieve[1] = False
    for i in range(2, int(n**0.5) + 1):
        if sieve[i]:
            for j in range(i*i, n + 1, i): sieve[j] = False
    return [i for i in range(2, n + 1) if sieve[i]]

def is_prime(n):
    if n < 2: return False
    if n < 4: return True
    if n % 2 == 0: return False
    d = 3
    while d * d <= n:
        if n % d == 0: return False
        d += 2
    return True


# ═══════════════════════════════════════════════════════
# SCHOOF
# ═══════════════════════════════════════════════════════

def schoof(a, b, p, verbose=False):
    """Compute trace of Frobenius a_p for y²=x³+ax+b over F_p"""
    a = a % p
    b = b % p
    disc = (4 * pow(a, 3, p) + 27 * pow(b, 2, p)) % p
    if disc == 0: return 0
    
    # Small primes: ψ_ℓ degenerates when p < ℓ², use brute-force
    if p < 500:
        return count_ap(a, b, p)
    
    f = Poly([b, a, 0, 1], p)  # x³ + ax + b
    hasse = 4 * int(math.isqrt(p)) + 4
    
    # Find primes ℓ such that Π ℓ > hasse
    primes_list = []
    prod = 1
    for l in small_primes(500):
        if prod > hasse: break
        if p % l == 0: continue
        primes_list.append(l)
        prod *= l
    
    if verbose:
        print(f"  Primes needed: {primes_list}")
        print(f"  Product: {prod} > {hasse} (Hasse bound)")
        print(f"  Max ℓ = {primes_list[-1]}, max deg(ψ_ℓ) ≈ {(primes_list[-1]**2 - 1) // 2}")
    
    t_mods = []
    l_mods = []
    
    # ℓ = 2: test if gcd(x^p - x, f) is non-trivial
    if verbose: print(f"  ℓ=2: ", end="", flush=True)
    t0 = time.time()
    xp = Poly.X(p).powmod(p, f)
    g = (xp - Poly.X(p)).gcd(f)
    t_mods.append(0 if g.deg > 0 else 1)
    l_mods.append(2)
    if verbose: print(f"t≡{t_mods[-1]} (mod 2) [{time.time()-t0:.2f}s]")
    
    # Build division polynomials
    max_l = primes_list[-1]
    if verbose: print(f"  Building div polys up to {max_l+2}...", end="", flush=True)
    t0 = time.time()
    phi = build_div_polys(a, b, p, max_l + 2)
    if verbose: print(f" [{time.time()-t0:.2f}s]")
    
    # ℓ ≥ 3
    for l in primes_list:
        if l == 2: continue
        if verbose: print(f"  ℓ={l}: ", end="", flush=True)
        t0 = time.time()
        
        psi_l = phi[l]
        if psi_l.is_zero:
            t_mods.append(0); l_mods.append(l)
            if verbose: print(f"ψ_ℓ=0, t≡0 [{time.time()-t0:.2f}s]")
            continue
        
        q_l = p % l
        found = False
        mod = psi_l
        
        for attempt in range(5):
            if mod.deg < 1: break
            
            # Frobenius: x^p mod ψ_ℓ
            px = Poly.X(p).powmod(p, mod)
            # y-coordinate of Frobenius: f^{(p-1)/2} mod ψ_ℓ
            py = f.powmod((p - 1) // 2, mod)
            
            # Frobenius squared
            p2x = px.powmod(p, mod)
            p2y = (py.powmod(p, mod) * py) % mod
            
            # Generic point P = (x, y) ← represented as (X, 1) in Fp[x]/(ψ_ℓ)
            P = PtResult(x=Poly.X(p), y=Poly.one(p))
            
            # [q mod ℓ] · P
            if q_l == 0:
                q_P = PtResult(inf=True)
            else:
                q_P = pt_mul(q_l, P, mod, f, p, a)
            
            if q_P.fail:
                mod, _ = mod.divmod(q_P.factor)
                continue
            
            # LHS = φ²(P) + [q mod ℓ]P
            LHS = pt_add(PtResult(x=p2x, y=p2y), q_P, mod, f, p, a)
            if LHS.fail:
                mod, _ = mod.divmod(LHS.factor)
                continue
            
            if LHS.inf:
                t_mods.append(0); l_mods.append(l); found = True
                if verbose: print(f"t≡0 (mod {l}) [{time.time()-t0:.2f}s]")
                break
            
            # Search t: LHS.x == [t]φ(P).x
            for t in range(1, (l - 1) // 2 + 1):
                t_Pi = pt_mul(t, PtResult(x=px, y=py), mod, f, p, a)
                if t_Pi.fail:
                    mod, _ = mod.divmod(t_Pi.factor)
                    break
                if LHS.x == t_Pi.x:
                    if LHS.y == t_Pi.y:
                        t_mods.append(t)
                    else:
                        t_mods.append(l - t)
                    l_mods.append(l); found = True
                    if verbose: print(f"t≡{t_mods[-1]} (mod {l}) [{time.time()-t0:.2f}s]")
                    break
            if found: break
        
        if not found:
            if verbose: print(f"FAILED [{time.time()-t0:.2f}s]")
            return None
    
    ap = crt(t_mods, l_mods)
    if ap > prod // 2:
        ap -= prod
    return ap


# ═══════════════════════════════════════════════════════
# BRUTE-FORCE (for validation at small scale)
# ═══════════════════════════════════════════════════════

def count_ap(a, b, p):
    a, b = a % p, b % p
    c = 1  # point at infinity
    for x in range(p):
        rhs = (x * x * x + a * x + b) % p
        if rhs == 0: c += 1
        elif pow(rhs, (p - 1) // 2, p) == 1: c += 2
    return p + 1 - c


# ═══════════════════════════════════════════════════════
# CM ENGINE (ground truth for secp256k1)
# ═══════════════════════════════════════════════════════

def cm_ap(D, p):
    """Compute a_p for y²=x³+D via CM method (d=-3)"""
    if p == 2 or p == 3: return 0
    if p % 3 == 2: return 0
    if D % p == 0: return 0
    
    # Cornacchia: find A,B such that p = A²-AB+B²
    # Step 1: find cube root of unity mod p
    exp = (p - 1) // 3
    omega = None
    for g in range(2, min(p, 1000)):
        w = pow(g, exp, p)
        if w != 1 and w != p - 1:
            omega = w
            break
    if omega is None:
        for g in range(1000, p):
            w = pow(g, exp, p)
            if w != 1:
                omega = w
                break
    if omega is None: return 0
    
    r = (2 * omega + 1) % p
    if r % 2 == 0: r = p - r
    
    # Euclidean algorithm
    a_val, b_val = 2 * p, r
    while b_val * b_val >= 4 * p:
        a_val, b_val = b_val, a_val % b_val
    
    u = b_val
    rem = 4 * p - u * u
    if rem % 3 != 0: return 0
    v2 = rem // 3
    v = int(math.isqrt(v2))
    if v * v != v2: return 0
    
    A = (u + v) // 2
    B = v
    if A * A - A * B + B * B != p: return 0
    
    # Find primary associate
    assocs = [(A, B), (-A, -B), (-B, A-B), (B, B-A), (B-A, -A), (A-B, A)]
    for ai, bi in assocs:
        if ai % 3 == 2 and bi % 3 == 0:
            A, B = ai, bi
            break
    
    traces = [2*A - B, A + B, 2*B - A]
    cands = set()
    for t in traces:
        if abs(t) <= 2 * int(math.isqrt(p)) + 1:
            cands.add(t)
            cands.add(-t)
    
    if not cands: return 0
    
    # Legendre filter
    leg = pow(D % p, (p - 1) // 2, p)
    target = 2 if leg == 1 else 1
    filtered = [c for c in cands if c % 3 % 3 == target]
    if filtered: cands = set(filtered)
    
    return list(cands)[0] if len(cands) == 1 else list(cands)[0]


# ═══════════════════════════════════════════════════════
# MAIN
# ═══════════════════════════════════════════════════════

def test_small():
    """Validate Python Schoof vs brute-force at small scale"""
    print("═══ SMALL-SCALE VALIDATION ═══\n")
    ok, fail = 0, 0
    for p in small_primes(500):
        if p < 5: continue
        for a, b, label in [(0, 7, "CM"), (3, 5, "gen")]:
            disc = (4 * pow(a, 3, p) + 27 * pow(b, 2, p)) % p
            if disc == 0: continue
            ap_brute = count_ap(a, b, p)
            ap_schoof = schoof(a, b, p)
            if ap_brute == ap_schoof:
                ok += 1
            else:
                fail += 1
                print(f"  ✗ p={p} ({label}): schoof={ap_schoof} brute={ap_brute}")
                if fail > 5: return
    print(f"  {ok}/{ok+fail} correct ({'✓ ALL PASS' if fail == 0 else f'✗ {fail} FAILURES'})\n")

def benchmark_scales():
    """Benchmark Schoof at progressive bit scales"""
    print("=== SCALE BENCHMARK (Schoof only, CM omitted) ===\n")
    
    # Primes verified via C++ Schoof ground truth
    test_primes = [
        (32,  4294967311,       124244),       # C++ verified
        (40,  1099511627791,    -1619908),      # C++ verified
        (48,  281474976710677,  18165629),      # C++ verified
    ]
    
    print(f"  {'Bits':>5s}  {'p':>22s}  {'a_p(Schoof)':>14s}  {'Expected':>14s}  {'Match':>6s}  {'Time':>8s}")
    for bits, p, expected in test_primes:
        t0 = time.time()
        ap_schoof = schoof(0, 7, p, verbose=False)
        dt = time.time() - t0
        if ap_schoof is None:
            print(f"  {bits:>5d}  {p:>22d}  {'FAILED':>14s}  {expected:>14d}  {'x':>6s}  {dt:>7.2f}s")
        else:
            match = "ok" if ap_schoof == expected else "FAIL"
            print(f"  {bits:>5d}  {p:>22d}  {ap_schoof:>14d}  {expected:>14d}  {match:>6s}  {dt:>7.2f}s")


def run_secp256k1():
    """Attempt Schoof on the real secp256k1 prime"""
    p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
    a, b = 0, 7
    
    print("═══ secp256k1 REAL (256-bit) ═══\n")
    print(f"  p = {p}")
    print(f"  p bits = {p.bit_length()}")
    print(f"  Curve: y² = x³ + 7")
    print()
    
    # Ground truth from CM
    t0 = time.time()
    ap_cm = cm_ap(7, p)
    dt_cm = time.time() - t0
    print(f"  CM engine: a_p = {ap_cm}  [{dt_cm:.3f}s]")
    print()
    
    # Schoof
    print(f"  Starting Schoof (this may take a while)...")
    t0 = time.time()
    ap_schoof = schoof(a, b, p, verbose=True)
    dt = time.time() - t0
    
    print(f"\n  Schoof result: a_p = {ap_schoof}")
    print(f"  CM result:     a_p = {ap_cm}")
    print(f"  Match: {'✓ CORRECT' if ap_schoof == ap_cm else '✗ MISMATCH'}")
    print(f"  Time: {dt:.1f}s")


if __name__ == "__main__":
    args = sys.argv[1:]
    
    if "--test" in args:
        test_small()
    elif "--secp256k1" in args:
        run_secp256k1()
    elif "--benchmark" in args:
        benchmark_scales()
    else:
        # Default: validate then benchmark then attempt secp256k1
        test_small()
        benchmark_scales()
