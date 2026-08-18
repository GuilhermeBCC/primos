#include <iostream>
#include <vector>
#include <cstdint>
#include <cassert>

using namespace std;
typedef long long i64;
typedef __int128_t i128;

// fast modular exponentiation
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

    Poly add(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0;
            i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = (v1 + v2) % p;
        }
        return Poly(r, p);
    }

    Poly sub(const Poly& o) const {
        int n = max(c.size(), o.c.size());
        vector<i64> r(n, 0);
        for (int i = 0; i < n; i++) {
            i64 v1 = i < c.size() ? c[i] : 0;
            i64 v2 = i < o.c.size() ? o.c[i] : 0;
            r[i] = (v1 - v2 + p) % p;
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

    // Multiplication with O(N^2) using __int128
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

    // Modulo arithmetic for polynomial division
    pair<Poly, Poly> divmod(const Poly& d) const {
        if (d.isZero()) throw runtime_error("Div by zero poly");
        if (deg() < d.deg()) return {Poly(p), *this};

        Poly q(p), r = *this;
        q.c.assign(deg() - d.deg() + 1, 0);
        
        i64 invLead = modinv(d.c.back(), p);
        
        while (r.deg() >= d.deg() && !r.isZero()) {
            int leadDeg = r.deg() - d.deg();
            i64 leadCoef = (i64)(((i128)r.c.back() * invLead) % p);
            
            q.c[leadDeg] = leadCoef;
            
            // Subtract leadCoef * x^leadDeg * d from r
            for (size_t i = 0; i < d.c.size(); i++) {
                i64 subVal = (i64)(((i128)d.c[i] * leadCoef) % p);
                r.c[leadDeg + i] = (r.c[leadDeg + i] - subVal + p) % p;
            }
            r.trim();
        }
        q.trim();
        return {q, r};
    }
};

int main() {
    Poly a({1, 2, 3}, 17); // 3x^2 + 2x + 1
    Poly b({4, 5}, 17);    // 5x + 4
    
    Poly c = a.mul(b);
    cout << "Mul: ";
    for(auto coef : c.c) cout << coef << " ";
    cout << endl;
    
    auto [q, r] = c.divmod(a);
    cout << "Div: ";
    for(auto coef : q.c) cout << coef << " ";
    cout << endl;
    return 0;
}
