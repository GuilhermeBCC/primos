#include <iostream>
#include <vector>
#include <cstdint>
#include <cassert>
#include <cmath>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

struct Poly {
    vector<i64> c; i64 p;
    Poly(i64 _p) : p(_p) { c.push_back(0); }
    Poly(const vector<i64>& _c, i64 _p) : c(_c), p(_p) { trim(); }
    void trim() { while (c.size() > 1 && c.back() == 0) c.pop_back(); }
    int deg() const { return c.size() - 1; }
    bool isZero() const { return c.size() == 1 && c[0] == 0; }
    static Poly zero(i64 p) { return Poly(p); }
    static Poly one(i64 p) { return Poly({1}, p); }
    static Poly X(i64 p) { return Poly({0, 1}, p); }
    Poly add(const Poly& o) const {
        int n = max(c.size(), o.c.size()); vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0; i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = v1 + v2; if (r[i] >= p) r[i] -= p;
        }
        return Poly(r, p);
    }
    Poly sub(const Poly& o) const {
        int n = max(c.size(), o.c.size()); vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0; i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = v1 - v2; if (r[i] < 0) r[i] += p;
        }
        return Poly(r, p);
    }
    Poly scale(i64 k) const {
        k %= p; if (k < 0) k += p; vector<i64> r(c.size());
        for (size_t i = 0; i < c.size(); i++) r[i] = (i64)(((i128)c[i] * k) % p);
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
        Poly q(p), r = *this; int d_deg = d.deg();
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
        q.trim(); return {q, r};
    }
    Poly mod(const Poly& d) const { return divmod(d).second; }
    pair<Poly, bool> inv(const Poly& m) const {
        Poly old_r = this->mod(m), r = m;
        Poly old_s = Poly::one(p), s = Poly::zero(p);
        int loops = 0;
        while (!r.isZero()) {
            loops++;
            if (loops > 100) { cout << "HANG IN INV!" << endl; exit(1); }
            auto [q, rem] = old_r.divmod(r);
            old_r = r; r = rem;
            Poly new_s = old_s.sub(q.mul(s)).mod(m);
            old_s = s; s = new_s;
        }
        if (old_r.deg() > 0) return {Poly(p), false}; 
        return {old_s.scale(modinv(old_r.c[0], p)).mod(m), true};
    }
    void print(string name) const {
        cout << name << " = ";
        for(int i=0; i<c.size(); i++) cout << c[i] << "x^" << i << " + ";
        cout << endl;
    }
};

int main() {
    i64 p = 5;
    Poly denom({3, 0, 0, 4}, p); // 4x^3 + 3
    Poly mod({0, 4, 0, 0, 3}, p); // 3x^4 + 4x
    denom.print("denom");
    mod.print("mod");
    auto [inv, ok] = denom.inv(mod);
    cout << "ok=" << ok << endl;
    return 0;
}
