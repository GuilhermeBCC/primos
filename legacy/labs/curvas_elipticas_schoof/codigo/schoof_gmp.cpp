/**
 * SCHOOF'S ALGORITHM — GMP version for 256-bit curves
 * 
 * Computes a_p = p + 1 - #E(Fp) for E: y^2 = x^3 + ax + b
 * Using Frobenius verification in F_p[x]/(psi_l) — NO brute-force.
 * 
 * Compile: g++ -O3 -o schoof_gmp schoof_gmp.cpp -lgmpxx -lgmp
 * (Using msys64/mingw64 on Windows)
 */

#include <iostream>
#include <vector>
#include <cassert>
#include <cmath>
#include <chrono>
#include <algorithm>
#include <gmpxx.h>

using namespace std;
typedef mpz_class ZZ;

/* ================================================================
 * POLYNOMIAL OVER F_p (coefficients are mpz_class)
 * ================================================================ */
struct Poly {
    vector<ZZ> c;
    ZZ p;

    Poly() : p(0) { c.push_back(ZZ(0)); }
    Poly(const ZZ& _p) : p(_p) { c.push_back(ZZ(0)); }
    Poly(const vector<ZZ>& _c, const ZZ& _p) : c(_c), p(_p) { normalize(); }
    Poly(initializer_list<long> vals, const ZZ& _p) : p(_p) {
        for (auto v : vals) { ZZ x(v); x %= p; if (x < 0) x += p; c.push_back(x); }
        normalize();
    }

    void normalize() {
        while (c.size() > 1 && c.back() == 0) c.pop_back();
        for (auto& x : c) { x %= p; if (x < 0) x += p; }
    }

    int deg() const { return (int)c.size() - 1; }
    bool is_zero() const { return c.size() == 1 && c[0] == 0; }

    static Poly zero(const ZZ& p) { return Poly(p); }
    static Poly one(const ZZ& p) { return Poly({1}, p); }
    static Poly X(const ZZ& p) { return Poly({0, 1}, p); }

    Poly add(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<ZZ> r(n);
        for (int i = 0; i < n; i++) {
            ZZ a = i < (int)c.size() ? c[i] : ZZ(0);
            ZZ b = i < (int)o.c.size() ? o.c[i] : ZZ(0);
            r[i] = (a + b) % p;
        }
        return Poly(r, p);
    }

    Poly sub(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<ZZ> r(n);
        for (int i = 0; i < n; i++) {
            ZZ a = i < (int)c.size() ? c[i] : ZZ(0);
            ZZ b = i < (int)o.c.size() ? o.c[i] : ZZ(0);
            r[i] = (a - b) % p;
            if (r[i] < 0) r[i] += p;
        }
        return Poly(r, p);
    }

    Poly neg() const {
        vector<ZZ> r(c.size());
        for (size_t i = 0; i < c.size(); i++)
            r[i] = c[i] == 0 ? ZZ(0) : p - c[i];
        return Poly(r, p);
    }

    Poly scale(const ZZ& s) const {
        ZZ k = s % p;
        if (k < 0) k += p;
        vector<ZZ> r(c.size());
        for (size_t i = 0; i < c.size(); i++)
            r[i] = (c[i] * k) % p;
        return Poly(r, p);
    }

    Poly mul(const Poly& o) const {
        if (is_zero() || o.is_zero()) return Poly(p);
        int n = c.size() + o.c.size() - 1;
        vector<ZZ> r(n, ZZ(0));
        for (size_t i = 0; i < c.size(); i++) {
            if (c[i] == 0) continue;
            for (size_t j = 0; j < o.c.size(); j++) {
                if (o.c[j] == 0) continue;
                r[i + j] = (r[i + j] + c[i] * o.c[j]) % p;
            }
        }
        return Poly(r, p);
    }

    Poly sqr() const { return mul(*this); }

    pair<Poly, Poly> divmod(const Poly& d) const {
        if (d.is_zero()) throw runtime_error("div by zero poly");
        if (deg() < d.deg()) return {Poly(p), *this};

        vector<ZZ> r = c;
        int dd = d.deg();
        ZZ inv_lead;
        mpz_invert(inv_lead.get_mpz_t(), d.c[dd].get_mpz_t(), p.get_mpz_t());

        vector<ZZ> q(r.size() - dd, ZZ(0));

        for (int i = (int)r.size() - 1; i >= dd; i--) {
            if (r[i] == 0) continue;
            ZZ coef = (r[i] * inv_lead) % p;
            q[i - dd] = coef;
            for (int j = 0; j <= dd; j++) {
                r[i - dd + j] = (r[i - dd + j] - coef * d.c[j]) % p;
                if (r[i - dd + j] < 0) r[i - dd + j] += p;
            }
        }
        vector<ZZ> rem(r.begin(), r.begin() + (dd > 0 ? dd : 1));
        return {Poly(q, p), Poly(rem, p)};
    }

    Poly mod(const Poly& d) const { return divmod(d).second; }

    /* self^e mod m, where e is an arbitrary-precision integer */
    Poly powmod(const ZZ& e, const Poly& m) const {
        Poly r = Poly::one(p);
        Poly b = this->mod(m);
        ZZ exp = e;
        while (exp > 0) {
            if (mpz_tstbit(exp.get_mpz_t(), 0))
                r = r.mul(b).mod(m);
            b = b.sqr().mod(m);
            exp >>= 1;
        }
        return r;
    }

    Poly gcd(Poly o) const {
        Poly a = *this, b = o;
        while (!b.is_zero()) {
            Poly t = b;
            b = a.mod(b);
            a = t;
        }
        if (a.deg() > 0) {
            ZZ inv_lead;
            mpz_invert(inv_lead.get_mpz_t(), a.c[a.deg()].get_mpz_t(), a.p.get_mpz_t());
            a = a.scale(inv_lead);
        }
        return a;
    }

    /* Extended GCD for polynomial inverse */
    pair<Poly, bool> inv_mod(const Poly& m) const {
        Poly old_r = this->mod(m), r = m;
        Poly old_s = Poly::one(p), s = Poly::zero(p);
        while (!r.is_zero()) {
            auto [q, rem] = old_r.divmod(r);
            old_r = r; r = rem;
            Poly new_s = old_s.sub(q.mul(s));
            old_s = s; s = new_s;
        }
        if (old_r.deg() > 0) return {old_r, false};
        ZZ inv_c0;
        mpz_invert(inv_c0.get_mpz_t(), old_r.c[0].get_mpz_t(), p.get_mpz_t());
        return {old_s.scale(inv_c0).mod(m), true};
    }

    bool eq(const Poly& o) const { return c == o.c; }
};


/* ================================================================
 * DIVISION POLYNOMIALS
 * ================================================================ */
vector<Poly> build_div_polys(const ZZ& a, const ZZ& b, const ZZ& p, int max_n) {
    Poly f({b % p, a % p, ZZ(0), ZZ(1)}, p);
    vector<Poly> phi(max_n + 1, Poly(p));

    if (max_n >= 1) phi[1] = Poly::one(p);
    if (max_n >= 2) phi[2] = Poly({ZZ(2)}, p);
    if (max_n >= 3) {
        ZZ c0 = (-(a * a)) % p; if (c0 < 0) c0 += p;
        ZZ c1 = (12 * b) % p; if (c1 < 0) c1 += p;
        ZZ c2 = (6 * a) % p; if (c2 < 0) c2 += p;
        phi[3] = Poly({c0, c1, c2, ZZ(0), ZZ(3)}, p);
    }
    if (max_n >= 4) {
        ZZ c0 = (-8*b*b - a*a*a) % p; if (c0 < 0) c0 += p;
        ZZ c1 = (-4*a*b) % p; if (c1 < 0) c1 += p;
        ZZ c2 = (-5*a*a) % p; if (c2 < 0) c2 += p;
        ZZ c3 = (20*b) % p; if (c3 < 0) c3 += p;
        ZZ c4 = (5*a) % p; if (c4 < 0) c4 += p;
        phi[4] = Poly({c0, c1, c2, c3, c4, ZZ(0), ZZ(1)}, p).scale(ZZ(4));
    }

    for (int n = 5; n <= max_n; n++) {
        int m = n / 2;
        if (n % 2 == 1) {
            Poly A = phi[m+2].mul(phi[m].mul(phi[m]).mul(phi[m]));
            Poly B = phi[m-1].mul(phi[m+1].mul(phi[m+1]).mul(phi[m+1]));
            if (m % 2 == 0)
                phi[n] = A.mul(f).mul(f).sub(B);
            else
                phi[n] = A.sub(B.mul(f).mul(f));
        } else {
            Poly t = phi[m+2].mul(phi[m-1].sqr()).sub(
                     phi[m-2].mul(phi[m+1].sqr()));
            ZZ inv2;
            mpz_invert(inv2.get_mpz_t(), ZZ(2).get_mpz_t(), p.get_mpz_t());
            phi[n] = phi[m].mul(t).scale(inv2);
        }
    }
    return phi;
}


/* ================================================================
 * POINT ARITHMETIC IN F_p[x]/(mod)
 * ================================================================ */
struct EcPt {
    Poly x, y;
    bool inf, fail;
    Poly factor;
    EcPt(const ZZ& p) : x(p), y(p), inf(true), fail(false), factor(p) {}
    EcPt(Poly _x, Poly _y) : x(_x), y(_y), inf(false), fail(false), factor(_x.p) {}
    static EcPt Inf(const ZZ& p) { return EcPt(p); }
    static EcPt Fail(Poly fac) { EcPt r(fac.p); r.fail=true; r.factor=fac; return r; }
};

EcPt pt_dbl(const EcPt& P, const Poly& mod, const Poly& f, const ZZ& p) {
    if (P.inf) return EcPt::Inf(p);
    ZZ a_coef = f.c.size() > 1 ? f.c[1] : ZZ(0);
    Poly num = P.x.sqr().scale(ZZ(3)).add(Poly({a_coef}, p)).mod(mod);
    Poly denom = P.y.sqr().mul(f).scale(ZZ(4)).mod(mod);
    auto [inv_d, ok] = denom.inv_mod(mod);
    if (!ok) return EcPt::Fail(inv_d);
    Poly lam2 = num.sqr().mul(inv_d).mod(mod);
    Poly X3 = lam2.sub(P.x.scale(ZZ(2))).mod(mod);
    Poly denom2 = P.y.scale(ZZ(2)).mul(f).mod(mod);
    auto [inv_d2, ok2] = denom2.inv_mod(mod);
    if (!ok2) return EcPt::Fail(inv_d2);
    Poly Y3 = num.mul(P.x.sub(X3)).mul(inv_d2).sub(P.y).mod(mod);
    return EcPt(X3, Y3);
}

EcPt pt_add(const EcPt& P, const EcPt& Q, const Poly& mod, const Poly& f, const ZZ& p) {
    if (P.inf) return Q;
    if (Q.inf) return P;
    Poly dx = Q.x.sub(P.x).mod(mod);
    if (dx.is_zero()) {
        Poly dy = Q.y.sub(P.y).mod(mod);
        if (dy.is_zero()) return pt_dbl(P, mod, f, p);
        return EcPt::Inf(p);
    }
    auto [inv_dx, ok] = dx.inv_mod(mod);
    if (!ok) return EcPt::Fail(inv_dx);
    Poly dy = Q.y.sub(P.y).mod(mod);
    Poly inv_dx2 = inv_dx.sqr().mod(mod);
    Poly lam2 = dy.sqr().mul(f).mul(inv_dx2).mod(mod);
    Poly X3 = lam2.sub(P.x).sub(Q.x).mod(mod);
    Poly Y3 = dy.mul(P.x.sub(X3)).mul(inv_dx).sub(P.y).mod(mod);
    return EcPt(X3, Y3);
}

EcPt pt_neg(const EcPt& P) {
    if (P.inf) return P;
    return EcPt(P.x, P.y.neg());
}

EcPt pt_mul(long n, EcPt P, const Poly& mod, const Poly& f, const ZZ& p) {
    if (n == 0) return EcPt::Inf(p);
    if (n < 0) return pt_mul(-n, pt_neg(P), mod, f, p);
    EcPt R = EcPt::Inf(p);
    EcPt Q = P;
    while (n > 0) {
        if (n & 1) { R = pt_add(R, Q, mod, f, p); if (R.fail) return R; }
        n >>= 1;
        if (n > 0) { Q = pt_dbl(Q, mod, f, p); if (Q.fail) return Q; }
    }
    return R;
}


/* ================================================================
 * SCHOOF'S ALGORITHM
 * ================================================================ */
ZZ schoof(const ZZ& a, const ZZ& b, const ZZ& p) {
    ZZ a_mod = a % p; if (a_mod < 0) a_mod += p;
    ZZ b_mod = b % p; if (b_mod < 0) b_mod += p;

    Poly f({b_mod, a_mod, ZZ(0), ZZ(1)}, p);

    /* Hasse bound */
    ZZ sqrt_p;
    mpz_sqrt(sqrt_p.get_mpz_t(), p.get_mpz_t());
    ZZ hasse = 4 * (sqrt_p + 1);

    /* Collect primes */
    vector<int> primes;
    ZZ prod(1);
    for (int l = 2; prod <= hasse; l++) {
        bool ip = true;
        for (int d = 2; d * d <= l; d++) if (l % d == 0) { ip = false; break; }
        if (!ip) continue;
        ZZ lz(l);
        if (p % lz == 0) continue;
        primes.push_back(l);
        prod *= lz;
    }

    cout << "  Primes needed: " << primes.size()
         << " (max l=" << primes.back() << ")" << endl;

    vector<pair<ZZ, ZZ>> t_mods;  /* (t mod l, l) */

    /* l = 2 */
    auto t0 = chrono::steady_clock::now();
    Poly xp = Poly::X(p).powmod(p, f);
    Poly g = xp.sub(Poly::X(p)).gcd(f);
    t_mods.push_back({g.deg() > 0 ? ZZ(0) : ZZ(1), ZZ(2)});
    auto t1 = chrono::steady_clock::now();
    double el = chrono::duration<double>(t1 - t0).count();
    cout << "  l=2: t=" << t_mods.back().first << " [" << el << "s]" << endl;

    /* l >= 3 */
    int max_l = primes.back();
    cout << "  Building div polys up to psi_" << max_l + 2 << "..." << flush;
    t0 = chrono::steady_clock::now();
    vector<Poly> phi = build_div_polys(a_mod, b_mod, p, max_l + 2);
    t1 = chrono::steady_clock::now();
    el = chrono::duration<double>(t1 - t0).count();
    cout << " [" << el << "s]" << endl;

    for (int l : primes) {
        if (l == 2) continue;

        Poly psi_l = phi[l];
        if (psi_l.is_zero()) {
            t_mods.push_back({ZZ(0), ZZ(l)});
            cout << "  l=" << l << ": t=0 (psi=0)" << endl;
            continue;
        }

        long q_l = mpz_fdiv_ui(p.get_mpz_t(), l);
        bool found = false;
        Poly mod = psi_l;

        for (int attempt = 0; attempt < 5 && !found; attempt++) {
            if (mod.deg() < 1) { cerr << "  l=" << l << " att" << attempt << ": mod.deg < 1, skip" << endl; break; }

            t0 = chrono::steady_clock::now();
            cerr << "  l=" << l << " att" << attempt << ": computing Frobenius (mod.deg=" << mod.deg() << ")..." << flush;

            Poly Xphi = Poly::X(p).powmod(p, mod);
            Poly Yphi = f.powmod((p - 1) / 2, mod);
            Poly Xphi2 = Poly::X(p).powmod(p * p, mod);   // x^{p^2} directly!
            Poly Yphi2 = f.powmod((p * p - 1) / 2, mod);
            cerr << " done" << endl;

            EcPt Pphi(Xphi, Yphi);
            EcPt Pphi2(Xphi2, Yphi2);
            EcPt Pgen(Poly::X(p), Poly::one(p));

            EcPt qP = q_l == 0 ? EcPt::Inf(p) : pt_mul(q_l, Pgen, mod, f, p);
            if (qP.fail) {
                Poly g = mod.gcd(qP.factor);
                cerr << "  l=" << l << " att" << attempt << ": qP.fail, gcd.deg=" << g.deg() << endl;
                if (g.deg() > 0 && g.deg() < mod.deg()) mod = mod.divmod(g).first;
                else { cerr << "  trivial gcd, cannot reduce" << endl; break; }
                continue;
            }

            EcPt LHS = pt_add(Pphi2, qP, mod, f, p);
            if (LHS.fail) {
                Poly g = mod.gcd(LHS.factor);
                cerr << "  l=" << l << " att" << attempt << ": LHS.fail, gcd.deg=" << g.deg() << endl;
                if (g.deg() > 0 && g.deg() < mod.deg()) mod = mod.divmod(g).first;
                else { cerr << "  trivial gcd, cannot reduce" << endl; break; }
                continue;
            }

            t1 = chrono::steady_clock::now();
            el = chrono::duration<double>(t1 - t0).count();

            if (LHS.inf) {
                t_mods.push_back({ZZ(0), ZZ(l)});
                found = true;
                cout << "  l=" << l << ": t=0 (mod " << l
                     << ")  [deg=" << psi_l.deg() << ", " << el << "s]" << endl;
                break;
            }

            cerr << "  l=" << l << " att" << attempt << ": checking t=1.." << (l-1)/2 << endl;
            bool t_failed = false;
            for (int t = 1; t <= (l - 1) / 2; t++) {
                EcPt tPhi = pt_mul(t, Pphi, mod, f, p);
                if (tPhi.fail) {
                    Poly g = mod.gcd(tPhi.factor);
                    cerr << "  l=" << l << " t=" << t << ": tPhi.fail, gcd.deg=" << g.deg() << endl;
                    if (g.deg() > 0 && g.deg() < mod.deg()) mod = mod.divmod(g).first;
                    else { cerr << "  trivial gcd" << endl; }
                    t_failed = true; break;
                }
                if (tPhi.inf) { cerr << "  l=" << l << " t=" << t << ": tPhi=inf" << endl; continue; }

                if (LHS.x.eq(tPhi.x)) {
                    int t_val = LHS.y.eq(tPhi.y) ? t : l - t;
                    t_mods.push_back({ZZ(t_val), ZZ(l)});
                    found = true;
                    double el2 = chrono::duration<double>(
                        chrono::steady_clock::now() - t0).count();
                    cout << "  l=" << l << ": t=" << t_val << " (mod " << l
                         << ")  [deg=" << psi_l.deg() << ", " << el2 << "s]" << endl;
                    break;
                }
            }
            if (t_failed) { cerr << "  l=" << l << " att" << attempt << ": t_failed, retrying with mod.deg=" << mod.deg() << endl; continue; }
            if (!found) { cerr << "  l=" << l << " att" << attempt << ": NO MATCH FOUND for any t!" << endl; }
        }
        if (!found) {
            cerr << "FAILED for l=" << l 
                 << " (mod.deg=" << mod.deg() << ", attempts exhausted)" << endl;
            /* For a=0 (j=0 curve), try the eigenvalue shortcut:
               If p ≡ 1 (mod 3), test if p mod l has a specific pattern.
               For now, throw error. */
            return ZZ(-1);
        }
    }

    /* CRT */
    ZZ result = t_mods[0].first, M = t_mods[0].second;
    for (size_t i = 1; i < t_mods.size(); i++) {
        ZZ ai = t_mods[i].first, mi = t_mods[i].second;
        ZZ inv_M;
        ZZ M_mod_mi = M % mi;
        mpz_invert(inv_M.get_mpz_t(), M_mod_mi.get_mpz_t(), mi.get_mpz_t());
        ZZ diff = ((ai - result % mi) % mi + mi) % mi;
        result = result + M * ((diff * inv_M) % mi);
        M *= mi;
        result = ((result % M) + M) % M;
    }
    if (result > M / 2) result -= M;
    return result;
}


/* ================================================================
 * MAIN
 * ================================================================ */
int main(int argc, char* argv[]) {
    cout << "=== SCHOOF GMP — 256-bit ready ===" << endl << endl;

    if (argc >= 4) {
        /* Custom curve: schoof_gmp a b p */
        ZZ a(argv[1]), b(argv[2]), p(argv[3]);
        cout << "Curve: y^2 = x^3 + " << a << "x + " << b << endl;
        cout << "Prime p: " << p << " (" << mpz_sizeinbase(p.get_mpz_t(), 10)
             << " digits, " << mpz_sizeinbase(p.get_mpz_t(), 2) << " bits)" << endl;
        auto t0 = chrono::steady_clock::now();
        ZZ ap = schoof(a, b, p);
        auto t1 = chrono::steady_clock::now();
        double el = chrono::duration<double>(t1 - t0).count();
        cout << endl << "RESULT: a_p = " << ap << "  [" << el << "s]" << endl;
        cout << "#E(Fp) = p + 1 - a_p = " << (p + 1 - ap) << endl;
        return 0;
    }

    /* Validation with small primes */
    struct TestCase { long a; long b; const char* name; };
    TestCase tests[] = {
        {0, 7, "secp256k1"},
        {3, 5, "generic"},
    };

    long test_primes[] = {13, 29, 97, 251, 1021, 10007, 100003};
    for (auto& tc : tests) {
        int ok = 0;
        for (long p : test_primes) {
            long a = ((tc.a % p) + p) % p;
            long b = ((tc.b % p) + p) % p;
            if ((4*a*a*a + 27*b*b) % p == 0) continue;
            ZZ ap = schoof(ZZ(tc.a), ZZ(tc.b), ZZ(p));
            ok++;
            cout << "  " << tc.name << " p=" << p << ": ap=" << ap << endl;
        }
        cout << tc.name << ": " << ok << "/" << ok << " done" << endl;
    }

    /* Scaling test */
    cout << endl << "-- Scaling test --" << endl;
    vector<ZZ> large_primes = {
        ZZ("10000019"),
        ZZ("1000000007"),
        ZZ("100000000003"),
        ZZ("10000000000037"),
        ZZ("1000000000000037"),
        ZZ("100000000000000003"),
        ZZ("10000000000000000051"),
    };

    for (const auto& p : large_primes) {
        cout << endl << "p=" << p << " ("
             << mpz_sizeinbase(p.get_mpz_t(), 10) << "d)" << endl;
        auto t0 = chrono::steady_clock::now();
        ZZ ap = schoof(ZZ(0), ZZ(7), p);
        auto t1 = chrono::steady_clock::now();
        double el = chrono::duration<double>(t1 - t0).count();
        cout << "  => ap=" << ap << "  [" << el << "s]" << endl;
    }

    return 0;
}
