#include <iostream>
#include <vector>
#include <cstdint>
#include <cassert>
#include <cmath>
#include <chrono>
#include <algorithm>

using namespace std;
typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1;
    b %= m; if (b < 0) b += m;
    while (e > 0) {
        if (e & 1) r = (i64)(((i128)r * b) % m);
        b = (i64)(((i128)b * b) % m);
        e >>= 1;
    }
    return r;
}

i64 modinv(i64 a, i64 m) {
    return powmod(a, m - 2, m);
}

struct Poly {
    vector<i64> c;
    i64 p;

    Poly(i64 _p) : p(_p) { c.push_back(0); }
    Poly(const vector<i64>& _c, i64 _p) : c(_c), p(_p) { trim(); }

    void trim() {
        while (c.size() > 1 && c.back() == 0) c.pop_back();
    }

    int deg() const { return c.size() - 1; }
    bool isZero() const { return c.size() == 1 && c[0] == 0; }

    static Poly zero(i64 p) { return Poly(p); }
    static Poly one(i64 p) { return Poly({1}, p); }
    static Poly X(i64 p) { return Poly({0, 1}, p); }

    Poly add(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0;
            i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = v1 + v2;
            if (r[i] >= p) r[i] -= p;
        }
        return Poly(r, p);
    }

    Poly sub(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0;
            i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = v1 - v2;
            if (r[i] < 0) r[i] += p;
        }
        return Poly(r, p);
    }

    Poly neg() const {
        vector<i64> r(c.size(), 0);
        for (size_t i = 0; i < c.size(); i++) {
            r[i] = c[i] == 0 ? 0 : p - c[i];
        }
        return Poly(r, p);
    }

    Poly scale(i64 k) const {
        k %= p; if (k < 0) k += p;
        vector<i64> r(c.size());
        for (size_t i = 0; i < c.size(); i++) {
            r[i] = (i64)(((i128)c[i] * k) % p);
        }
        return Poly(r, p);
    }

    Poly mul(const Poly& o) const {
        if (isZero() || o.isZero()) return Poly(p);
        vector<i64> r(c.size() + o.c.size() - 1, 0);
        for (size_t i = 0; i < c.size(); i++) {
            if (c[i] == 0) continue;
            for (size_t j = 0; j < o.c.size(); j++) {
                if (o.c[j] == 0) continue;
                r[i+j] = (i64)((r[i+j] + (i128)c[i] * o.c[j]) % p);
            }
        }
        return Poly(r, p);
    }

    Poly sqr() const { return mul(*this); }

    pair<Poly, Poly> divmod(const Poly& d) const {
        if (d.isZero()) throw runtime_error("Div by zero poly");
        if (deg() < d.deg()) return {Poly(p), *this};

        Poly q(p), r = *this;
        int d_deg = d.deg();
        q.c.assign(deg() - d_deg + 1, 0);
        
        i64 invLead = modinv(d.c.back(), p);
        
        while (r.deg() >= d_deg && !r.isZero()) {
            int leadDeg = r.deg() - d_deg;
            i64 leadCoef = (i64)(((i128)r.c.back() * invLead) % p);
            
            q.c[leadDeg] = leadCoef;
            
            for (size_t i = 0; i <= d_deg; i++) {
                i64 subVal = (i64)(((i128)d.c[i] * leadCoef) % p);
                r.c[leadDeg + i] = r.c[leadDeg + i] - subVal;
                if (r.c[leadDeg + i] < 0) r.c[leadDeg + i] += p;
            }
            r.trim();
        }
        q.trim();
        return {q, r};
    }

    Poly mod(const Poly& d) const { return divmod(d).second; }

    Poly powMod(i64 e, const Poly& m) const {
        Poly r = Poly::one(p), b = this->mod(m);
        while (e > 0) {
            if (e & 1) r = r.mul(b).mod(m);
            b = b.sqr().mod(m);
            e >>= 1;
        }
        return r;
    }

    Poly gcd(Poly o) const {
        Poly a = *this, b = o;
        while (!b.isZero()) {
            Poly t = b;
            b = a.mod(b);
            a = t;
        }
        if (a.deg() > 0) a = a.scale(modinv(a.c.back(), p));
        return a;
    }

    pair<Poly, bool> inv(const Poly& m) const {
        Poly old_r = this->mod(m), r = m;
        Poly old_s = Poly::one(p), s = Poly::zero(p);
        while (!r.isZero()) {
            auto [q, rem] = old_r.divmod(r);
            old_r = r; r = rem;
            Poly new_s = old_s.sub(q.mul(s)).mod(m);
            old_s = s; s = new_s;
        }
        if (old_r.deg() > 0) return {Poly(p), false}; // Failure, old_r is the GCD factor
        return {old_s.scale(modinv(old_r.c[0], p)).mod(m), true};
    }

    bool eq(const Poly& o) const {
        if (c.size() != o.c.size()) return false;
        for (size_t i = 0; i < c.size(); i++) if (c[i] != o.c[i]) return false;
        return true;
    }
};

vector<Poly> buildDivPolys(i64 a, i64 b, i64 p, int maxN) {
    Poly f({b, a, 0, 1}, p);
    vector<Poly> phi(maxN + 1, Poly(p));
    if (maxN >= 1) phi[1] = Poly::one(p);
    if (maxN >= 2) phi[2] = Poly({2}, p);
    if (maxN >= 3) {
        i64 a2 = (p - (a * a) % p) % p;
        phi[3] = Poly({a2, (12 * b) % p, (6 * a) % p, 0, 3}, p);
    }
    if (maxN >= 4) {
        i64 c0 = (p - (8 * b * b + a * a * a) % p) % p;
        i64 c1 = (p - (4 * a * b) % p) % p;
        i64 c2 = (p - (5 * a * a) % p) % p;
        phi[4] = Poly({c0, c1, c2, (20 * b) % p, (5 * a) % p, 0, 1}, p).scale(4);
    }

    for (int n = 5; n <= maxN; n++) {
        int m = n / 2;
        if (n % 2 == 1) {
            Poly A = phi[m + 2].mul(phi[m].sqr().mul(phi[m]));
            Poly B = phi[m - 1].mul(phi[m + 1].sqr().mul(phi[m + 1]));
            if (m % 2 == 0) {
                phi[n] = A.mul(f).mul(f).sub(B);
            } else {
                phi[n] = A.sub(B.mul(f).mul(f));
            }
        } else {
            Poly t = phi[m + 2].mul(phi[m - 1].sqr()).sub(phi[m - 2].mul(phi[m + 1].sqr()));
            phi[n] = phi[m].mul(t).scale(powmod(2, p - 2, p));
        }
    }
    return phi;
}

// ═══════════════════════════════════════════════════════
// POINT ARITHMETIC in Fp[x]/(mod)
// ═══════════════════════════════════════════════════════

struct Point {
    Poly x, y;
    bool inf, fail;
    Poly factor;
    Point(i64 p) : x(p), y(p), inf(true), fail(false), factor(p) {}
    Point(Poly _x, Poly _y) : x(_x), y(_y), inf(false), fail(false), factor(_x.p) {}
    static Point Inf(i64 p) { return Point(p); }
    static Point Fail(Poly fac) { Point r(fac.p); r.fail = true; r.factor = fac; return r; }
};

struct InvRes {
    bool ok;
    Poly val;
};

InvRes tryInv(const Poly& poly, const Poly& mod) {
    auto [inv, ok] = poly.inv(mod);
    if (ok) return {true, inv};
    return {false, poly.gcd(mod)};
}

Point ptDbl(const Point& P, const Poly& mod, const Poly& f, i64 p) {
    if (P.inf) return Point::Inf(p);
    
    i64 a_coef = f.c.size() > 1 ? f.c[1] : 0;
    Poly num = P.x.sqr().scale(3).add(Poly({a_coef}, p)).mod(mod);
    Poly denom = P.y.sqr().mul(f).scale(4).mod(mod);
    
    InvRes r = tryInv(denom, mod);
    if (!r.ok) return Point::Fail(r.val);
    
    Poly lam2 = num.sqr().mul(r.val).mod(mod);
    Poly X3 = lam2.sub(P.x.scale(2)).mod(mod);
    
    Poly denom2 = P.y.scale(2).mul(f).mod(mod);
    InvRes r2 = tryInv(denom2, mod);
    if (!r2.ok) return Point::Fail(r2.val);
    
    Poly Y3 = num.mul(P.x.sub(X3)).mul(r2.val).sub(P.y).mod(mod);
    return Point(X3, Y3);
}

Point ptAdd(const Point& P, const Point& Q, const Poly& mod, const Poly& f, i64 p) {
    if (P.inf) return Q;
    if (Q.inf) return P;
    
    Poly dx = Q.x.sub(P.x).mod(mod);
    if (dx.isZero()) {
        Poly dy = Q.y.sub(P.y).mod(mod);
        if (dy.isZero()) return ptDbl(P, mod, f, p);
        return Point::Inf(p);
    }
    
    InvRes r = tryInv(dx, mod);
    if (!r.ok) return Point::Fail(r.val);
    Poly dxInv = r.val;
    
    Poly dy = Q.y.sub(P.y).mod(mod);
    Poly dxInv2 = dxInv.sqr().mod(mod);
    Poly lam2 = dy.sqr().mul(f).mul(dxInv2).mod(mod);
    Poly X3 = lam2.sub(P.x).sub(Q.x).mod(mod);
    Poly Y3 = dy.mul(P.x.sub(X3)).mul(dxInv).sub(P.y).mod(mod);
    
    return Point(X3, Y3);
}

Point ptNeg(const Point& P) {
    if (P.inf) return P;
    return Point(P.x, P.y.neg());
}

Point ptMul(i64 n, Point P, const Poly& mod, const Poly& f, i64 p) {
    if (n == 0) return Point::Inf(p);
    if (n < 0) return ptMul(-n, ptNeg(P), mod, f, p);
    
    Point R = Point::Inf(p);
    Point Q = P;
    while (n > 0) {
        if (n & 1) {
            R = ptAdd(R, Q, mod, f, p);
            if (R.fail) return R;
        }
        n >>= 1;
        if (n > 0) {
            Q = ptDbl(Q, mod, f, p);
            if (Q.fail) return Q;
        }
    }
    return R;
}

i64 extGCD(i64 a, i64 b, i64 &x, i64 &y) {
    if (b == 0) { x = 1; y = 0; return a; }
    i64 x1, y1;
    i64 d = extGCD(b, a % b, x1, y1);
    x = y1;
    y = x1 - y1 * (a / b);
    return d;
}

i64 crt(const vector<i64>& r, const vector<i64>& m) {
    i64 sum = 0, prod = 1;
    for (i64 mi : m) prod *= mi;
    for (size_t i = 0; i < r.size(); i++) {
        i64 p_i = prod / m[i];
        i64 x, y;
        extGCD(p_i, m[i], x, y);
        i64 inv = (x % m[i] + m[i]) % m[i];
        sum = (sum + (i64)(((i128)r[i] * inv % prod) * p_i % prod)) % prod;
    }
    return sum;
}

i64 schoof(i64 a, i64 b, i64 p) {
    a = (a % p + p) % p;
    b = (b % p + p) % p;
    i64 disc = (4 * powmod(a, 3, p) + 27 * powmod(b, 2, p)) % p;
    if (disc == 0) throw runtime_error("singular curve modulo p");

    Poly f({b, a, 0, 1}, p);
    i64 hasse = 4 * (i64)ceil(sqrt((double)p));
    
    vector<i64> primes;
    i64 prod = 1;
    for (i64 l = 2; prod <= hasse; l++) {
        bool ip = true;
        for (i64 d = 2; d * d <= l; d++) if (l % d == 0) { ip = false; break; }
        if (!ip || p % l == 0) continue;
        primes.push_back(l);
        prod *= l;
    }
    
    vector<i64> tMods, lMods;
    
    // l = 2
    Poly xp = Poly::X(p).powMod(p, f);
    Poly g = xp.sub(Poly::X(p)).gcd(f);
    tMods.push_back(g.deg() > 0 ? 0 : 1);
    lMods.push_back(2);
    
    int maxL = primes.back();
    vector<Poly> phi = buildDivPolys(a, b, p, maxL + 2);
    
    for (i64 l : primes) {
        if (l == 2) continue;
        
        Poly psi_l = phi[l];
        if (psi_l.isZero()) { tMods.push_back(0); lMods.push_back(l); continue; }
        
        i64 q_l = p % l;
        bool found = false;
        Poly mod = psi_l;
        
        for (int attempt = 0; attempt < 5 && !found; attempt++) {
            if (mod.deg() < 1) break;
            
            Poly px = Poly::X(p).powMod(p, mod);
            Poly py = f.powMod((p - 1) / 2, mod);
            Point Pi_X(px, py);
            
            Poly p2x = px.powMod(p, mod);
            Poly p2y = py.powMod(p, mod).mul(py).mod(mod); // y^{p^2} / y
            Point Pi_2X(p2x, p2y);
            
            Point P(Poly::X(p), Poly::one(p));
            Point q_P = ptMul(q_l, P, mod, f, p);
            if (q_P.fail) { mod = q_P.factor; continue; }
            
            Point LHS = ptAdd(Pi_2X, q_P, mod, f, p);
            if (LHS.fail) { mod = LHS.factor; continue; }
            
            if (LHS.inf) {
                tMods.push_back(0); lMods.push_back(l); found = true; break;
            }
            
            for (i64 t = 1; t <= (l - 1) / 2; t++) {
                Point t_Pi_X = ptMul(t, Pi_X, mod, f, p);
                if (t_Pi_X.fail) { mod = t_Pi_X.factor; break; }
                
                if (LHS.x.eq(t_Pi_X.x)) {
                    if (LHS.y.eq(t_Pi_X.y)) { tMods.push_back(t); }
                    else { tMods.push_back(l - t); }
                    lMods.push_back(l);
                    found = true;
                    break;
                }
            }
        }
        if (!found) throw runtime_error("Failed to recover factor for l=" + to_string(l));
    }
    
    i64 ap = crt(tMods, lMods);
    if (ap > prod / 2) ap -= prod;
    return ap;
}

struct CurveProfile {
    const char* id;
    const char* label;
    i64 a;
    i64 b;
};

int main() {
    CurveProfile profiles[] = {
        {"lmfdb_12528a1", "y^2=x^3-387x+2930", -387, 2930},
        {"secp256k1_cm", "y^2=x^3+7", 0, 7},
        {"generic_3_5", "y^2=x^3+3x+5", 3, 5},
    };
    for (const auto& curve : profiles) {
        cout << "Profile " << curve.id << " (" << curve.label << ")" << endl;
        for (i64 p = 5; p <= 100; p++) {
            bool ip = true;
            for (i64 d = 2; d * d <= p; d++) if (p % d == 0) { ip = false; break; }
            if (!ip) continue;
            i64 a = (curve.a % p + p) % p;
            i64 b = (curve.b % p + p) % p;
            i64 disc = (4 * powmod(a, 3, p) + 27 * powmod(b, 2, p)) % p;
            if (disc == 0) continue;
            i64 ap = schoof(curve.a, curve.b, p);
            cout << "  p=" << p << " ap=" << ap << endl;
        }
    }
    return 0;
}
