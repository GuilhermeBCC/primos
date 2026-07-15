// m2_schoof.cpp — M₂ Espectral via Algoritmo de Schoof Puro O(log^5 p)
// g++ -O3 -march=native -std=c++17 -o m2_schoof.exe m2_schoof.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
#include <stdexcept>
#include <string>
#include <cstdlib>
#include <tuple>
#include <unordered_map>

using namespace std;
typedef long long i64;
typedef __int128_t i128;

bool solve_linear_system(vector<vector<double>> A, vector<double> b, vector<double>& x) {
    const int n = (int)b.size();
    x.assign(n, 0.0);
    for (int col = 0; col < n; col++) {
        int pivot = col;
        for (int r = col + 1; r < n; r++) {
            if (fabs(A[r][col]) > fabs(A[pivot][col])) pivot = r;
        }
        if (fabs(A[pivot][col]) < 1e-18) return false;
        if (pivot != col) {
            swap(A[pivot], A[col]);
            swap(b[pivot], b[col]);
        }
        double div = A[col][col];
        for (int c = col; c < n; c++) A[col][c] /= div;
        b[col] /= div;
        for (int r = 0; r < n; r++) {
            if (r == col) continue;
            double factor = A[r][col];
            if (factor == 0.0) continue;
            for (int c = col; c < n; c++) A[r][c] -= factor * A[col][c];
            b[r] -= factor * b[col];
        }
    }
    x = b;
    return true;
}

// =========================================================
// MOTOR SCHOOF: Aritmética Polinomial Nativa em Fp[x]
// =========================================================

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) {
        if (e & 1) r = (i64)(((i128)r * b) % m);
        b = (i64)(((i128)b * b) % m);
        e >>= 1;
    }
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
    Poly neg() const {
        vector<i64> r(c.size(), 0);
        for (size_t i = 0; i < c.size(); i++) r[i] = c[i] == 0 ? 0 : p - c[i];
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
    Poly powMod(i64 e, const Poly& m) const {
        Poly r = Poly::one(p), b = this->mod(m);
        while (e > 0) {
            if (e & 1) r = r.mul(b).mod(m);
            b = b.sqr().mod(m); e >>= 1;
        }
        return r;
    }
    Poly gcd(Poly o) const {
        Poly a = *this, b = o;
        while (!b.isZero()) { Poly t = b; b = a.mod(b); a = t; }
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
        if (old_r.deg() > 0) return {Poly(p), false}; 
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
            if (m % 2 == 0) phi[n] = A.mul(f).mul(f).sub(B);
            else            phi[n] = A.sub(B.mul(f).mul(f));
        } else {
            Poly t = phi[m + 2].mul(phi[m - 1].sqr()).sub(phi[m - 2].mul(phi[m + 1].sqr()));
            phi[n] = phi[m].mul(t).scale(powmod(2, p - 2, p));
        }
    }
    return phi;
}

struct Point {
    Poly x, y; bool inf, fail; Poly factor;
    Point(i64 p) : x(p), y(p), inf(true), fail(false), factor(p) {}
    Point(Poly _x, Poly _y) : x(_x), y(_y), inf(false), fail(false), factor(_x.p) {}
    static Point Inf(i64 p) { return Point(p); }
    static Point Fail(Poly fac) { Point r(fac.p); r.fail = true; r.factor = fac; return r; }
};

struct InvRes { bool ok; Poly val; };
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
    if (P.inf) return Q; if (Q.inf) return P;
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

Point ptMul(i64 n, Point P, const Poly& mod, const Poly& f, i64 p) {
    if (n == 0) return Point::Inf(p);
    if (n < 0) return ptMul(-n, Point(P.x, P.y.neg()), mod, f, p);
    Point R = Point::Inf(p), Q = P;
    while (n > 0) {
        if (n & 1) { R = ptAdd(R, Q, mod, f, p); if (R.fail) return R; }
        n >>= 1;
        if (n > 0) { Q = ptDbl(Q, mod, f, p); if (Q.fail) return Q; }
    }
    return R;
}

i64 extGCD(i64 a, i64 b, i64 &x, i64 &y) {
    if (b == 0) { x = 1; y = 0; return a; }
    i64 x1, y1; i64 d = extGCD(b, a % b, x1, y1);
    x = y1; y = x1 - y1 * (a / b);
    return d;
}

i64 crt(const vector<i64>& r, const vector<i64>& m) {
    i64 sum = 0, prod = 1;
    for (i64 mi : m) prod *= mi;
    for (size_t i = 0; i < r.size(); i++) {
        i64 p_i = prod / m[i]; i64 x, y; extGCD(p_i, m[i], x, y);
        i64 inv = (x % m[i] + m[i]) % m[i];
        sum = (sum + (i64)(((i128)r[i] * inv % prod) * p_i % prod)) % prod;
    }
    return sum;
}

i64 schoof_ap(i64 a, i64 b, i64 p) {
    if (p == 2 || p == 3) return 0; // Trivial
    
    a = (a % p + p) % p;
    b = (b % p + p) % p;
    // Check discriminant
    i64 disc = (4 * powmod(a, 3, p) + 27 * powmod(b, 2, p)) % p;
    if (disc == 0) return 0; // Singularity bypass
    
    Poly f({b, a, 0, 1}, p);
    i64 hasse = 4 * (i64)ceil(sqrt((double)p));
    
    vector<i64> primes; i64 prod = 1;
    for (i64 l = 2; prod <= hasse; l++) {
        bool ip = true;
        for (i64 d = 2; d * d <= l; d++) if (l % d == 0) { ip = false; break; }
        if (!ip || p % l == 0) continue;
        primes.push_back(l); prod *= l;
    }
    
    vector<i64> tMods, lMods;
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
        i64 q_l = p % l; bool found = false; Poly mod = psi_l;
        for (int attempt = 0; attempt < 5 && !found; attempt++) {
            if (mod.deg() < 1) break;
            Poly px = Poly::X(p).powMod(p, mod);
            Poly py = f.powMod((p - 1) / 2, mod);
            Point Pi_X(px, py);
            Poly p2x = px.powMod(p, mod);
            Poly p2y = py.powMod(p, mod).mul(py).mod(mod);
            Point Pi_2X(p2x, p2y);
            Point P(Poly::X(p), Poly::one(p));
            Point q_P = ptMul(q_l, P, mod, f, p);
            if (q_P.fail) { mod = q_P.factor; continue; }
            Point LHS = ptAdd(Pi_2X, q_P, mod, f, p);
            if (LHS.fail) { mod = LHS.factor; continue; }
            if (LHS.inf) { tMods.push_back(0); lMods.push_back(l); found = true; break; }
            for (i64 t = 1; t <= (l - 1) / 2; t++) {
                Point t_Pi_X = ptMul(t, Pi_X, mod, f, p);
                if (t_Pi_X.fail) { mod = t_Pi_X.factor; break; }
                if (LHS.x.eq(t_Pi_X.x)) {
                    if (LHS.y.eq(t_Pi_X.y)) { tMods.push_back(t); }
                    else { tMods.push_back(l - t); }
                    lMods.push_back(l); found = true; break;
                }
            }
        }
        if (!found) throw runtime_error("Factor fail");
    }
    i64 ap = crt(tMods, lMods);
    if (ap > prod / 2) ap -= prod;
    return ap;
}

// =========================================================
// M2 FAST ENGINE (L-Function Integrator)
// =========================================================

struct CurveProfile {
    const char* id;
    const char* label;
    i64 a;
    i64 b;
    i64 conductor;
    const char* role;
};

struct RunConfig {
    string mode;
    i64 max_p;
    bool adaptive_windows;
    int windows;
};

const CurveProfile CURVE_PROFILES[] = {
    {"lmfdb_12528a1", "y^2=x^3-387x+2930", -387, 2930, 12528,
     "zeros/L-function ground-truth baseline"},
    {"generic_3_5", "y^2=x^3+3x+5", 3, 5, 0,
     "Sato-Tate / non-CM control"},
    {"generic_1_1", "y^2=x^3+x+1", 1, 1, 0,
     "Sato-Tate / non-CM control"},
    {"generic_2_3", "y^2=x^3+2x+3", 2, 3, 0,
     "Sato-Tate / non-CM control"},
    {"secp256k1_cm", "y^2=x^3+7", 0, 7, 0,
     "CM/Eisenstein resonance baseline"},
    {"cm_j0_b1", "y^2=x^3+1", 0, 1, 0,
     "CM j=0 cubic-family baseline"},
    {"cm_j0_b2", "y^2=x^3+2", 0, 2, 0,
     "CM j=0 cubic-family baseline"},
    {"cm_j1728", "y^2=x^3-x", -1, 0, 0,
     "CM/Gaussian j=1728 baseline"},
    {"cm_j1728_a1", "y^2=x^3+x", 1, 0, 0,
     "CM j=1728 quartic-family baseline"},
    {"cm_j1728_a2", "y^2=x^3+2x", 2, 0, 0,
     "CM j=1728 quartic-family baseline"},
};

const CurveProfile* select_curve(int argc, char** argv) {
    const string requested = argc > 1 ? argv[1] : "lmfdb_12528a1";
    for (const auto& profile : CURVE_PROFILES) {
        if (requested == profile.id) return &profile;
    }
    fprintf(stderr, "Unknown curve profile: %s\n", requested.c_str());
    fprintf(stderr, "Available profiles:");
    for (const auto& profile : CURVE_PROFILES) fprintf(stderr, " %s", profile.id);
    fprintf(stderr, "\n");
    throw runtime_error("unknown curve profile");
}

RunConfig select_config(int argc, char** argv) {
    string mode = argc > 2 ? argv[2] : "smoke";
    RunConfig cfg{mode, 100000, true, 5};
    if (mode == "smoke") {
        cfg.max_p = 100000;
        cfg.adaptive_windows = true;
        cfg.windows = 5;
    } else if (mode == "research") {
        cfg.max_p = 1000000;
        cfg.adaptive_windows = true;
        cfg.windows = 10;
    } else {
        char* end = nullptr;
        long long custom = strtoll(mode.c_str(), &end, 10);
        if (end && *end == '\0' && custom >= 5000) {
            cfg.mode = "custom";
            cfg.max_p = custom;
            cfg.adaptive_windows = true;
            cfg.windows = 5;
        } else {
            fprintf(stderr, "Unknown mode: %s\n", mode.c_str());
            fprintf(stderr, "Modes: smoke | research | <MAX_P>=integer>=5000\n");
            throw runtime_error("unknown run mode");
        }
    }
    if (argc > 3) {
        char* end = nullptr;
        long long custom = strtoll(argv[3], &end, 10);
        if (end && *end == '\0' && custom >= 5000) cfg.max_p = custom;
        else throw runtime_error("invalid MAX_P override");
    }
    if (argc > 4) {
        char* end = nullptr;
        long long custom = strtoll(argv[4], &end, 10);
        if (end && *end == '\0' && custom >= 4 && custom <= 50) cfg.windows = (int)custom;
        else throw runtime_error("invalid window-count override");
    }
    return cfg;
}

int compute_ap_curve(const CurveProfile& curve, i64 p){
    if(p<5)return 0;
    i64 a = (curve.a % p + p) % p;
    i64 b = (curve.b % p + p) % p;
    i64 disc = (4 * powmod(a, 3, p) + 27 * powmod(b, 2, p)) % p;
    if(disc==0)return 0;
    return schoof_ap(a, b, p);
}

int count_ap_naive(const CurveProfile& curve, i64 p){
    i64 points=1;
    for(i64 x=0;x<p;x++){
        i64 rhs=(i64)(((i128)x*x%p*x + (i128)(curve.a%p+p)%p*x + (curve.b%p+p)%p)%p);
        for(i64 y=0;y<p;y++){
            if(((i128)y*y-rhs)%p==0)points++;
        }
    }
    return (int)(p+1-points);
}

bool divides_conductor(const CurveProfile& curve, i64 p){
    return curve.conductor>0 && curve.conductor%p==0;
}

int local_ap_for_bad_prime(const CurveProfile& curve, i64 p){
    if(!divides_conductor(curve,p))return 0;
    return count_ap_naive(curve,p);
}

bool run_ground_truth(const CurveProfile& curve) {
    if (string(curve.id) != "lmfdb_12528a1") return true;
    struct Check { i64 p; int ap; };
    Check checks[] = {
        {5,-4},{7,-2},{11,-6},{13,5},{17,3},{19,-3},{23,-5},
        {31,-3},{37,4},{41,3},{43,5},{47,12},{53,-14},
        {59,-11},{61,0},{67,-6},{71,9},{73,14},{79,8},{83,15},{89,-6},{97,14}
    };
    printf("[GROUND_TRUTH] LMFDB 12528.a1 Frobenius traces\n");
    int ok = 0;
    for (auto& c : checks) {
        int got = compute_ap_curve(curve, c.p);
        bool match = got == c.ap;
        printf("  p=%-3lld expected=%-4d got=%-4d %s\n",
               (long long)c.p, c.ap, got, match ? "PASS" : "FAIL");
        if (match) ok++;
    }
    printf("[GROUND_TRUTH] %d/%d PASS\n\n", ok, (int)(sizeof(checks)/sizeof(checks[0])));
    return ok == (int)(sizeof(checks)/sizeof(checks[0]));
}

int main(int argc, char** argv){
    auto T0=chrono::high_resolution_clock::now();
    const CurveProfile& curve = *select_curve(argc, argv);
    const RunConfig cfg = select_config(argc, argv);
    const i64 MAX_P=cfg.max_p;
    const bool calibrated_only = argc > 5 && string(argv[5]) == "calibrated_only";
    const bool raw_primary = argc > 5 && string(argv[5]) == "raw_primary";
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  M2 EC via Schoof C++                                      ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");
    printf("  Profile: %s\n", curve.id);
    printf("  Curve:   %s\n", curve.label);
    printf("  Role:    %s\n", curve.role);
    printf("  Mode:    %s\n", cfg.mode.c_str());
    printf("  Windows: %d%s\n", cfg.windows, cfg.adaptive_windows?" adaptive":" fixed");
    if (curve.conductor) printf("  N:       %lld\n", (long long)curve.conductor);
    printf("  MAX_P:   %lld\n\n", (long long)MAX_P);

    if (!run_ground_truth(curve)) {
        fprintf(stderr, "Ground truth failed; aborting M2.\n");
        return 2;
    }

    string cache_path = string("obsidian/labs/curvas_elipticas_schoof/dados/ap_cache_") + curve.id + ".tsv";
    string slow_path = string("obsidian/labs/curvas_elipticas_schoof/resultados/ap_slow_primes_") + curve.id + ".log";
    string seg_path = string("obsidian/labs/curvas_elipticas_schoof/resultados/ap_segment_times_") + curve.id + ".log";
    unordered_map<i64,int> ap_cache;
    FILE* cache_in = fopen(cache_path.c_str(), "r");
    if (cache_in) {
        long long p_read = 0;
        int ap_read = 0;
        while (fscanf(cache_in, "%lld\t%d", &p_read, &ap_read) == 2) {
            ap_cache[(i64)p_read] = ap_read;
        }
        fclose(cache_in);
    }
    FILE* cache_append = fopen(cache_path.c_str(), "a");
    FILE* slow_log = fopen(slow_path.c_str(), "a");
    FILE* seg_log = fopen(seg_path.c_str(), "a");
    printf("  a_p cache: %s loaded=%zu append=%s\n",
           cache_path.c_str(), ap_cache.size(), cache_append ? "yes" : "no");
    fflush(stdout);

    i64 ap_cache_hits = 0;
    i64 ap_cache_misses = 0;
    auto get_ap_cached=[&](i64 p)->int{
        auto it = ap_cache.find(p);
        if (it != ap_cache.end()) {
            ap_cache_hits++;
            return it->second;
        }
        if (slow_log) {
            fprintf(slow_log, "START curve=%s max_p=%lld p=%lld\n",
                    curve.id, (long long)MAX_P, (long long)p);
            fflush(slow_log);
        }
        auto ta = chrono::high_resolution_clock::now();
        int ap = compute_ap_curve(curve, p);
        auto tb = chrono::high_resolution_clock::now();
        double dt = chrono::duration<double>(tb - ta).count();
        ap_cache[p] = ap;
        ap_cache_misses++;
        if (cache_append) {
            fprintf(cache_append, "%lld\t%d\n", (long long)p, ap);
            fflush(cache_append);
        }
        if (dt >= 0.250) {
            fprintf(stderr, "  [SLOW_AP] p=%lld ap=%d dt=%.3fs\n", (long long)p, ap, dt);
            fflush(stderr);
            if (slow_log) {
                fprintf(slow_log, "curve=%s max_p=%lld p=%lld ap=%d dt=%.6f\n",
                        curve.id, (long long)MAX_P, (long long)p, ap, dt);
                fflush(slow_log);
            }
        }
        return ap;
    };

    // Segmented sieve + on-the-fly a_p computation
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    auto good_prime_for_curve=[&](i64 p)->bool{
        if(p<5)return false;
        i64 a=(curve.a%p+p)%p;
        i64 b=(curve.b%p+p)%p;
        i64 disc=(4*powmod(a,3,p)+27*powmod(b,2,p))%p;
        return disc!=0;
    };

    struct PowerEvent{ i64 n; double norm_logder; };
    struct PrimeObs{ i64 p; int ap; bool good; };
    vector<PowerEvent> power_events;
    vector<PowerEvent> log_events;
    vector<PrimeObs> prime_obs;
    for(int p:small_primes){
        if(!good_prime_for_curve(p))continue;
        if((i64)p*(i64)p>MAX_P)continue;
        int ap=get_ap_cached(p);
        double bkm2=2.0;
        double bkm1=(double)ap;
        i64 n=(i64)p;
        for(int k=2;;k++){
            if(n>MAX_P/p)break;
            n*=p;
            double bk=(double)ap*bkm1-(double)p*bkm2;
            double denom=pow((double)p,0.5*k);
            double term=bk*log((double)p)/denom;
            power_events.push_back({n,term});
            log_events.push_back({n,term});
            bkm2=bkm1;
            bkm1=bk;
        }
    }
    sort(power_events.begin(),power_events.end(),[](const PowerEvent& a,const PowerEvent& b){
        if(a.n!=b.n)return a.n<b.n;
        return a.norm_logder<b.norm_logder;
    });
    size_t next_power_event=0;

    // Sample points for M₂ (logarithmically spaced)
    struct Sample{
        double X;
        double s2r, s2d_global, s2d_local, s2d_log, s2d_mellin;
        double ldr, ldd_global, smooth_explicit, smooth_explicit_d;
        i64 pi_x;
    };
    vector<Sample> samples;
    vector<double> sample_targets;
    for(int i=0;i<1000;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
        sample_targets.push_back(pow(10.0,e));
    }
    sort(sample_targets.begin(),sample_targets.end());
    int next_sample=0;

    double S2=0;
    double LD=0;
    i64 total_primes=0;

    auto apply_power_events=[&](i64 X){
        while(next_power_event<power_events.size()&&power_events[next_power_event].n<=X){
            LD+=power_events[next_power_event].norm_logder;
            next_power_event++;
        }
    };

    // Process small primes first
    for(int p:small_primes){
        int ap=get_ap_cached(p);
        bool good=good_prime_for_curve(p);
        prime_obs.push_back({p,ap,good});
        double v=ap/sqrt((double)p);
        S2+=v;
        if(good){
            double prime_term=v*log((double)p);
            LD+=prime_term;
            log_events.push_back({p,prime_term});
        }
        apply_power_events(p);
        total_primes++;
        while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
            samples.push_back({(double)p,S2,0,0,0,0,LD,0,0,0,total_primes});
            next_sample++;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Small primes done: %lld primes, S2=%.2f (%.1fs)\n",
           total_primes,S2,chrono::duration<double>(T1-T0).count());
    fflush(stdout);

    // Segmented sieve for large primes
    const i64 SEG=1<<17; // 128K segment for more frequent updates
    vector<bool> seg(SEG);
    i64 processed_segs=0;

    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        auto seg_start_time=chrono::high_resolution_clock::now();
        i64 hi=min(lo+SEG-1,MAX_P);
        i64 len=hi-lo+1;
        i64 seg_primes_before=total_primes;
        i64 seg_hits_before=ap_cache_hits;
        i64 seg_misses_before=ap_cache_misses;
        fill(seg.begin(),seg.begin()+len,true);
        for(int sp:small_primes){
            i64 start=((lo+sp-1)/sp)*sp;
            if(start==(i64)sp)start+=sp;
            for(i64 j=start;j<=hi;j+=sp)seg[j-lo]=false;
        }
        for(i64 i=0;i<len;i++){
            if(!seg[i])continue;
            i64 p=lo+i;
            int ap=get_ap_cached(p);
            bool good=good_prime_for_curve(p);
            prime_obs.push_back({p,ap,good});
            double v=ap/sqrt((double)p);
            S2+=v;
            if(good){
                double prime_term=v*log((double)p);
                LD+=prime_term;
                log_events.push_back({p,prime_term});
            }
            apply_power_events(p);
            total_primes++;
            while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
                samples.push_back({(double)p,S2,0,0,0,0,LD,0,0,0,total_primes});
                next_sample++;
            }
        }
        processed_segs++;
        auto seg_end_time=chrono::high_resolution_clock::now();
        double seg_dt=chrono::duration<double>(seg_end_time-seg_start_time).count();
        i64 seg_primes=total_primes-seg_primes_before;
        i64 seg_hits=ap_cache_hits-seg_hits_before;
        i64 seg_misses=ap_cache_misses-seg_misses_before;
        if(seg_log){
            fprintf(seg_log,
                    "curve=%s max_p=%lld lo=%lld hi=%lld primes=%lld hits=%lld misses=%lld dt=%.6f total_primes=%lld\n",
                    curve.id,(long long)MAX_P,(long long)lo,(long long)hi,
                    (long long)seg_primes,(long long)seg_hits,(long long)seg_misses,
                    seg_dt,(long long)total_primes);
            fflush(seg_log);
        }
        if(processed_segs%1==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            fprintf(stderr,"  %.1f%% (%lld primes, seg=%.1fs hits=%lld misses=%lld total=%.1fs)\n",
                    pct,total_primes,seg_dt,(long long)seg_hits,(long long)seg_misses,
                    chrono::duration<double>(tn-T0).count());
            fflush(stderr);
        }
    }

    auto T2=chrono::high_resolution_clock::now();
    sort(log_events.begin(),log_events.end(),[](const PowerEvent& a,const PowerEvent& b){
        if(a.n!=b.n)return a.n<b.n;
        return a.norm_logder<b.norm_logder;
    });

    printf("\n  Total: %lld primes, S2=%.2f, LD_norm=%.2f, power_events=%zu, smooth_events=%zu\n",
           total_primes,S2,LD,power_events.size(),log_events.size());
    printf("  Tempo a_p: %.1fs\n",chrono::duration<double>(T2-T0).count());
    printf("  a_p cache stats: hits=%lld misses=%lld stored=%zu\n",
           (long long)ap_cache_hits,(long long)ap_cache_misses,ap_cache.size());
    fflush(stdout);

    // Compute drift and detrend
    double mu=S2/total_primes;
    double mu_ld=LD/total_primes;
    printf("  Drift μ = %.8f per primo\n",mu);
    printf("  Log-derivative normalized drift μ_LD = %.8f per primo\n",mu_ld);
    fflush(stdout);
    
    // Global detrend using exact prime count
    for(int i=0;i<(int)samples.size();i++){
        samples[i].s2d_global=samples[i].s2r - mu*(double)samples[i].pi_x;
        samples[i].ldd_global=samples[i].ldr - mu_ld*(double)samples[i].pi_x;
    }

    // Remove duplicate X values
    vector<Sample> unique_samples;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        unique_samples.push_back(samples[i]);
    }
    samples=unique_samples;

    const vector<double> smooth_sigmas={0.12,0.16,0.20,0.24,0.28};
    const int default_smooth_idx=2;
    auto compute_smooth_values=[&](const vector<PowerEvent>& events)->pair<vector<vector<double>>,vector<double>>{
        vector<vector<double>> values(smooth_sigmas.size(), vector<double>(samples.size(),0.0));
        vector<double> means(smooth_sigmas.size(),0.0);
        for(size_t si=0;si<smooth_sigmas.size();si++){
            double sigma=smooth_sigmas[si];
            double smooth_sum=0.0;
            for(size_t idx=0;idx<samples.size();idx++){
                auto& s=samples[idx];
                double lx=log(max(3.0,s.X));
                double val=0.0;
                for(auto& ev:events){
                    double z=(log((double)ev.n)-lx)/sigma;
                    if(fabs(z)>5.0)continue;
                    val+=ev.norm_logder*exp(-0.5*z*z);
                }
                values[si][idx]=val;
                smooth_sum+=val;
            }
            means[si]=samples.empty()?0.0:smooth_sum/(double)samples.size();
        }
        return {values,means};
    };

    vector<PowerEvent> log_events_badlocal=log_events;
    int bad_local_primes=0;
    int bad_local_events=0;
    printf("\n── OBSERVABLE AUDIT: BAD LOCAL FACTORS ──\n");
    if(curve.conductor>0){
        for(auto& po:prime_obs){
            if(!divides_conductor(curve,po.p))continue;
            int local_ap=local_ap_for_bad_prime(curve,po.p);
            int events_for_p=0;
            i64 n=1;
            for(int k=1;;k++){
                if(n>MAX_P/po.p)break;
                n*=po.p;
                double coeff=pow((double)local_ap,k);
                if(coeff==0.0)continue;
                double term=coeff*log((double)po.p)/pow((double)po.p,0.5*k);
                log_events_badlocal.push_back({n,term});
                events_for_p++;
                bad_local_events++;
            }
            printf("  p=%lld local_ap=%+d events=%d%s\n",
                   (long long)po.p,local_ap,events_for_p,po.good?" GOOD?":" BAD");
            bad_local_primes++;
        }
    }
    sort(log_events_badlocal.begin(),log_events_badlocal.end(),[](const PowerEvent& a,const PowerEvent& b){
        if(a.n!=b.n)return a.n<b.n;
        return a.norm_logder<b.norm_logder;
    });
    printf("  bad_local_primes=%d bad_local_events=%d base_events=%zu with_bad_events=%zu\n",
           bad_local_primes,bad_local_events,log_events.size(),log_events_badlocal.size());

    vector<vector<double>> smooth_values(smooth_sigmas.size(), vector<double>(samples.size(),0.0));
    vector<double> smooth_means(smooth_sigmas.size(),0.0);
    auto smooth_pair=compute_smooth_values(log_events);
    smooth_values=smooth_pair.first;
    smooth_means=smooth_pair.second;
    auto smooth_bad_pair=compute_smooth_values(log_events_badlocal);
    vector<vector<double>> smooth_bad_values=smooth_bad_pair.first;
    vector<double> smooth_bad_means=smooth_bad_pair.second;
    printf("  bad-local delta by sigma:");
    for(size_t si=0;si<smooth_sigmas.size();si++){
        double mean_abs=0.0,max_abs=0.0;
        for(size_t idx=0;idx<samples.size();idx++){
            double d=fabs(smooth_bad_values[si][idx]-smooth_values[si][idx]);
            mean_abs+=d;
            max_abs=max(max_abs,d);
        }
        mean_abs=samples.empty()?0.0:mean_abs/(double)samples.size();
        printf(" %.2f(mean_abs=%.6f max_abs=%.6f)",smooth_sigmas[si],mean_abs,max_abs);
    }
    printf("\n");
    fflush(stdout);
    for(size_t idx=0;idx<samples.size();idx++){
        samples[idx].smooth_explicit=smooth_values[default_smooth_idx][idx];
        samples[idx].smooth_explicit_d=samples[idx].smooth_explicit-smooth_means[default_smooth_idx];
    }
    printf("  Smooth explicit log-window sigmas:");
    for(size_t si=0;si<smooth_sigmas.size();si++){
        printf(" %.2f(mean=%+.6f)",smooth_sigmas[si],smooth_means[si]);
    }
    printf(" events=%zu default_sigma=%.2f\n",log_events.size(),smooth_sigmas[default_smooth_idx]);

    auto splitmix64=[&](uint64_t x)->uint64_t{
        x+=0x9e3779b97f4a7c15ULL;
        x=(x^(x>>30))*0xbf58476d1ce4e5b9ULL;
        x=(x^(x>>27))*0x94d049bb133111ebULL;
        return x^(x>>31);
    };
    auto unit_hash=[&](uint64_t x)->double{
        return ((splitmix64(x)>>11)*(1.0/9007199254740992.0));
    };
    auto synthetic_theta=[&](i64 p, int seed=0)->double{
        const double pi=acos(-1.0);
        for(uint64_t j=0;j<64;j++){
            uint64_t base=((uint64_t)p<<32)^(uint64_t)(uint32_t)seed;
            double u1=unit_hash(base^(j*0x9e3779b97f4a7c15ULL)^0x12528a1ULL);
            double u2=unit_hash(base^(j*0xbf58476d1ce4e5b9ULL)^0x5eedULL);
            double theta=pi*u1;
            double accept=sin(theta);
            accept*=accept;
            if(u2<=accept)return theta;
        }
        return pi*unit_hash(((uint64_t)p<<32)^(uint64_t)(uint32_t)seed^0x51a7eULL);
    };
    auto st_mean_norm=[&](int k)->double{
        return k==2 ? -1.0 : 0.0;
    };
    auto st_var_norm=[&](int k)->double{
        return (k==1 || k==2) ? 1.0 : 2.0;
    };

    vector<PowerEvent> synthetic_events;
    for(auto& po:prime_obs){
        if(!po.good)continue;
        double theta=synthetic_theta(po.p);
        i64 n=1;
        for(int k=1;;k++){
            if(n>MAX_P/po.p)break;
            n*=po.p;
            double norm_coeff=2.0*cos(k*theta)-st_mean_norm(k);
            double term=norm_coeff*log((double)po.p);
            synthetic_events.push_back({n,term});
        }
    }
    sort(synthetic_events.begin(),synthetic_events.end(),[](const PowerEvent& a,const PowerEvent& b){
        if(a.n!=b.n)return a.n<b.n;
        return a.norm_logder<b.norm_logder;
    });

    vector<vector<double>> synthetic_values(smooth_sigmas.size(), vector<double>(samples.size(),0.0));
    vector<vector<double>> synthetic_env(smooth_sigmas.size(), vector<double>(samples.size(),1.0));
    for(size_t si=0;si<smooth_sigmas.size();si++){
        double sigma=smooth_sigmas[si];
        for(size_t idx=0;idx<samples.size();idx++){
            auto& s=samples[idx];
            double lx=log(max(3.0,s.X));
            double val=0.0,var=0.0;
            for(auto& po:prime_obs){
                if(!po.good)continue;
                double theta=synthetic_theta(po.p);
                i64 n=1;
                for(int k=1;;k++){
                    if(n>MAX_P/po.p)break;
                    n*=po.p;
                    double z=(log((double)n)-lx)/sigma;
                    if(fabs(z)>5.0)continue;
                    double w=exp(-0.5*z*z);
                    double lp=log((double)po.p);
                    val+=(2.0*cos(k*theta)-st_mean_norm(k))*lp*w;
                    var+=st_var_norm(k)*lp*lp*w*w;
                }
            }
            synthetic_values[si][idx]=val;
            synthetic_env[si][idx]=sqrt(max(var,1e-30));
        }
    }
    printf("  Synthetic Sato-Tate centered events=%zu (deterministic hash seed=0x12528a1)\n",
           synthetic_events.size());
    fflush(stdout);

    // Structural log detrend: fit S2 ≈ a*pi(x) + b*pi(x)/log(x).
    double s11=0.0, s12=0.0, s22=0.0, y1=0.0, y2=0.0;
    for(auto& s:samples){
        double n=(double)s.pi_x;
        double l=log(max(3.0,s.X));
        double x1=n;
        double x2=n/l;
        s11+=x1*x1; s12+=x1*x2; s22+=x2*x2;
        y1+=x1*s.s2r; y2+=x2*s.s2r;
    }
    double det=s11*s22-s12*s12;
    double log_a=0.0, log_b=0.0;
    if(fabs(det)>1e-30){
        log_a=(y1*s22-y2*s12)/det;
        log_b=(s11*y2-s12*y1)/det;
    }
    printf("  Log drift fit: S2 ≈ a*pi(x) + b*pi(x)/log(x), a=%+.10f b=%+.10f\n",log_a,log_b);
    for(auto& s:samples){
        double n=(double)s.pi_x;
        double l=log(max(3.0,s.X));
        s.s2d_log=s.s2r-(log_a*n+log_b*n/l);
    }

    // M₂ analysis
    struct Win{double lo,hi;string nm;};
    vector<Win> wins;
    if (cfg.adaptive_windows) {
        double lo0 = 500.0;
        double hi0 = (double)MAX_P;
        int desired = cfg.windows;
        double ratio = pow(hi0 / lo0, 1.0 / desired);
        for (int i = 0; i < desired; i++) {
            double lo = lo0 * pow(ratio, i);
            double hi = lo0 * pow(ratio, i + 1);
            char label[64];
            snprintf(label, sizeof(label), "[%.0f,%.0f]", lo, hi);
            wins.push_back({lo, hi, string(label)});
        }
    } else {
        wins.push_back({5e2,5e3,"[500,5K]"});
        wins.push_back({5e3,5e4,"[5K,50K]"});
        wins.push_back({5e4,5e5,"[50K,500K]"});
        wins.push_back({5e5,5e6,"[500K,5M]"});
        wins.push_back({5e6,5e7,"[5M,50M]"});
    }
    int NW=(int)wins.size();

    double alphas[]={-0.10,0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=7;

    // Local detrend: remove a linear drift fitted independently in each M2 window.
    vector<double> local_mu(NW, 0.0);
    vector<int> local_count(NW, 0);
    for(int wi=0;wi<NW;wi++){
        double sumY=0.0, sumN=0.0;
        for(auto&s:samples){
            if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            sumY += s.s2r;
            sumN += (double)s.pi_x;
            local_count[wi]++;
        }
        if(sumN!=0.0)local_mu[wi]=sumY/sumN;
    }
    for(auto& s:samples){
        s.s2d_local = 0.0;
        for(int wi=0;wi<NW;wi++){
            if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){
                s.s2d_local=s.s2r-local_mu[wi]*(double)s.pi_x;
                break;
            }
        }
    }

    // Explicit-formula/Mellin inspired channel.
    // Pre-registered frequencies are the first zeros validated for 12528.a1.
    vector<double> mellin_gammas;
    if (string(curve.id) == "lmfdb_12528a1") {
        mellin_gammas = {
            0.8137754223416514, 2.270341464024665, 3.195067743918993,
            3.596352615669690, 4.310982271214320, 5.018612376513518,
            5.967237325099127, 6.384476459215515, 7.486451152427524,
            7.768969115359562, 8.206922595638748, 8.897760397010942,
            9.660224357401425, 10.55263409220242, 10.84456276185380,
            11.30484561702672
        };
    }

    auto window_index=[&](const Sample& s)->int{
        for(int wi=0;wi<NW;wi++)if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi)return wi;
        return -1;
    };

    if(calibrated_only || raw_primary){
        struct QuickCalEvent{ i64 n; int p; int k; double logp; double real_raw; double real_centered; };
        vector<QuickCalEvent> cal_events;
        for(auto& po:prime_obs){
            if(!po.good)continue;
            double ap_norm=(double)po.ap/sqrt((double)po.p);
            double ckm2=2.0;
            double ckm1=ap_norm;
            i64 n=1;
            for(int k=1;;k++){
                if(n>MAX_P/po.p)break;
                n*=po.p;
                double ck=0.0;
                if(k==1)ck=ckm1;
                else{
                    ck=ap_norm*ckm1-ckm2;
                    ckm2=ckm1;
                    ckm1=ck;
                }
                cal_events.push_back({n,(int)po.p,k,log((double)po.p),ck,ck-st_mean_norm(k)});
            }
        }
        auto arch_full=[&](double X, double sigma)->double{
            const double pi=acos(-1.0);
            if(curve.conductor<=0)return 0.0;
            double L=log(max(3.0,X));
            double ss=sigma*sigma;
            double g0_exp=-0.5*L*L/ss;
            double g0=(g0_exp<-745.0)?0.0:exp(g0_exp);
            double logQ=log(sqrt((double)curve.conductor)/(2.0*pi));
            auto integrand=[&](double t)->double{
                if(t<1e-7){
                    return -g0*(1.0+L/ss);
                }
                double z=(t-L)/sigma;
                double gz_exp=-0.5*z*z;
                double gz=(gz_exp<-745.0)?0.0:exp(gz_exp);
                double denom=-expm1(-t); // stable 1-exp(-t)
                return exp(-t)*g0/t - exp(-0.5*t)*gz/denom;
            };
            int steps=768;
            if(steps%2)steps++;
            double upper=max(40.0,L+12.0*sigma+2.0);
            double h=upper/(double)steps;
            double sum=integrand(0.0)+integrand(upper);
            for(int i=1;i<steps;i++){
                double t=h*(double)i;
                sum+=(i%2?4.0:2.0)*integrand(t);
            }
            return logQ*g0 + h*sum/3.0;
        };
        vector<vector<double>> arch_cache(smooth_sigmas.size(), vector<double>(samples.size(),0.0));
        for(size_t si=0;si<smooth_sigmas.size();si++){
            for(size_t idx=0;idx<samples.size();idx++){
                arch_cache[si][idx]=arch_full(samples[idx].X,smooth_sigmas[si]);
            }
        }
        if(calibrated_only){
            printf("\n── ARCHIMEDEAN FULL LOG-WINDOW DIAGNOSTICS ──\n");
            printf("  formula: A_arch(X,sigma)=log(Q)g(-logX)+int_0^inf [e^-t/t*g(-logX)-e^-t/2/(1-e^-t)*g(t-logX)]dt\n");
            printf("  applied pointwise as val_completed=val_arith-A_arch(X,sigma)\n");
            for(size_t si=0;si<smooth_sigmas.size();si++){
                printf("  sigma=%.2f\n",smooth_sigmas[si]);
                printf("    %-14s %3s %14s %14s %14s\n","Janela","n","min","mean","max");
                for(int wi=0;wi<NW;wi++){
                    double mn=1e300,mx=-1e300,sum=0.0;
                    int c=0;
                    for(size_t idx=0;idx<samples.size();idx++){
                        int hit=window_index(samples[idx]);
                        if(hit!=wi)continue;
                        double v=arch_cache[si][idx];
                        mn=min(mn,v);
                        mx=max(mx,v);
                        sum+=v;
                        c++;
                    }
                    double mean=c?sum/(double)c:0.0;
                    if(!c){mn=0.0;mx=0.0;}
                    printf("    %-14s %3d %+14.8e %+14.8e %+14.8e\n",
                           wins[wi].nm.c_str(),c,mn,mean,mx);
                }
            }
        }
        if(calibrated_only){
            printf("\n── OBSERVABLE AUDIT: RAW VS SATO-TATE CENTERED ──\n");
            printf("  raw: ck log(p); centered: (ck-E_ST[2cos(k theta)])log(p); k2_shift: +log(p) for k=2\n");
            for(size_t si=0;si<smooth_sigmas.size();si++){
                double sigma=smooth_sigmas[si];
                printf("  sigma=%.2f\n",sigma);
                printf("    %-14s %3s %12s %12s %12s %12s\n",
                       "Janela","n","raw/env","cent/env","k2/env","k2/cent");
                for(int wi=0;wi<NW;wi++){
                    double raw_sum=0.0,cent_sum=0.0,k2_sum=0.0;
                    int c=0;
                    for(size_t idx=0;idx<samples.size();idx++){
                        if(window_index(samples[idx])!=wi)continue;
                        double lx=log(max(3.0,samples[idx].X));
                        double raw=0.0,cent=0.0,k2=0.0,var=0.0;
                        for(auto& ev:cal_events){
                            double z=(log((double)ev.n)-lx)/sigma;
                            if(fabs(z)>5.0)continue;
                            double w=exp(-0.5*z*z);
                            raw+=ev.real_raw*ev.logp*w;
                            cent+=ev.real_centered*ev.logp*w;
                            k2+=(-st_mean_norm(ev.k))*ev.logp*w;
                            var+=st_var_norm(ev.k)*ev.logp*ev.logp*w*w;
                        }
                        double env=sqrt(max(var,1e-30));
                        raw_sum+=raw/env;
                        cent_sum+=cent/env;
                        k2_sum+=k2/env;
                        c++;
                    }
                    double raw_mean=c?raw_sum/(double)c:0.0;
                    double cent_mean=c?cent_sum/(double)c:0.0;
                    double k2_mean=c?k2_sum/(double)c:0.0;
                    double ratio=fabs(cent_mean)>1e-12?k2_mean/cent_mean:0.0;
                    printf("    %-14s %3d %+12.5f %+12.5f %+12.5f %+12.5f\n",
                           wins[wi].nm.c_str(),c,raw_mean,cent_mean,k2_mean,ratio);
                }
            }
        }
        auto calibrated_window_stats_quick=[&](int sigma_idx, int seed, bool real_curve, int arch_variant, bool centered_model)->vector<double>{
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            double sigma=smooth_sigmas[sigma_idx];
            vector<double> theta_by_prime;
            if(!real_curve){
                theta_by_prime.assign(MAX_P+1,0.0);
                for(auto& po:prime_obs)if(po.good)theta_by_prime[(int)po.p]=synthetic_theta(po.p,seed);
            }
            for(size_t idx=0;idx<samples.size();idx++){
                int wi=window_index(samples[idx]);
                if(wi<0)continue;
                double lx=log(max(3.0,samples[idx].X));
                double val=0.0,var=0.0;
                for(auto& ev:cal_events){
                    double z=(log((double)ev.n)-lx)/sigma;
                    if(fabs(z)>5.0)continue;
                    double w=exp(-0.5*z*z);
                    double centered=centered_model?ev.real_centered:ev.real_raw;
                    if(!real_curve){
                        double theta=theta_by_prime[ev.p];
                        centered=2.0*cos(ev.k*theta);
                        if(centered_model)centered-=st_mean_norm(ev.k);
                    }
                    val+=centered*ev.logp*w;
                    var+=st_var_norm(ev.k)*ev.logp*ev.logp*w*w;
                }
                if(real_curve&&arch_variant==1)val-=arch_cache[sigma_idx][idx];
                if(real_curve&&arch_variant==2)val+=arch_cache[sigma_idx][idx];
                double d=val/sqrt(max(var,1e-30));
                mv[wi]+=d*d;
                cc[wi]++;
            }
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)mv[wi]/=cc[wi];
            return mv;
        };
        printf("\n── CALIBRATED %s VS SYNTHETIC NULL ──\n", curve.id);
        printf("  real statistic: %s\n", raw_primary?"PRE-REGISTERED raw_logderivative EC prime powers / theoretical ST variance envelope":"centered/raw EC prime powers / theoretical ST variance envelope");
        printf("  null: 20 deterministic Sato-Tate controls, paired by window and sigma\n");
        printf("  arch additive: %s\n", raw_primary?"none (pre-registered raw primary run)":"full Mellin/log-window A_arch(X,sigma); variants none/subtract/add");
        printf("  criterion: rms_z in [0.70,1.30] and q10-q90 coverage>=0.70 in >=3 consecutive sigmas\n");
        const int null_seeds=20;
        int model_begin=raw_primary?1:0;
        int model_end=raw_primary?2:2;
        for(int model=model_begin;model<model_end;model++){
            bool centered_model=(model==0);
            printf("  observable_model=%s\n",centered_model?"centered":"raw_logderivative");
            vector<vector<vector<double>>> null_cache(smooth_sigmas.size(), vector<vector<double>>(null_seeds, vector<double>(NW,0.0)));
            for(size_t si=0;si<smooth_sigmas.size();si++){
                for(int seed=0;seed<null_seeds;seed++)null_cache[si][seed]=calibrated_window_stats_quick((int)si,seed,false,0,centered_model);
            }
            int arch_begin=0;
            int arch_end=raw_primary?1:3;
            for(int arch_variant=arch_begin;arch_variant<arch_end;arch_variant++){
                const char* label=arch_variant==0?"none":(arch_variant==1?"subtract":"add");
                printf("  arch_variant=%s\n",label);
                printf("  sigma  rms_z max_abs_z qcov  low_z high_z pass\n");
                int cal_run=0,cur_cal_run=0;
                for(size_t si=0;si<smooth_sigmas.size();si++){
                    vector<double> real_stats=calibrated_window_stats_quick((int)si,0,true,arch_variant,centered_model);
                    double z2=0.0,max_abs_z=0.0,low_z=0.0,high_z=0.0;
                    int zc=0,inside=0,qc=0,low_n=0,high_n=0;
                    for(int wi=0;wi<NW;wi++){
                        vector<double> vals;
                        double sum=0.0;
                        for(int seed=0;seed<null_seeds;seed++){vals.push_back(null_cache[si][seed][wi]);sum+=null_cache[si][seed][wi];}
                        double mu=sum/(double)null_seeds;
                        double ss=0.0;
                        for(double v:vals)ss+=(v-mu)*(v-mu);
                        double sd=sqrt(ss/max(1,null_seeds-1));
                        double z=sd>1e-12?(real_stats[wi]-mu)/sd:0.0;
                        z2+=z*z;max_abs_z=max(max_abs_z,fabs(z));zc++;
                        if(wi<NW/2){low_z+=z;low_n++;}else{high_z+=z;high_n++;}
                        sort(vals.begin(),vals.end());
                        int lo_idx=max(0,(int)floor(0.10*(vals.size()-1)));
                        int hi_idx=min((int)vals.size()-1,(int)ceil(0.90*(vals.size()-1)));
                        if(real_stats[wi]>=vals[lo_idx] && real_stats[wi]<=vals[hi_idx])inside++;
                        qc++;
                    }
                    double rms_z=sqrt(z2/max(1,zc));
                    double qcov=(double)inside/max(1,qc);
                    low_z=low_n?low_z/(double)low_n:0.0;
                    high_z=high_n?high_z/(double)high_n:0.0;
                    bool pass=(rms_z>=0.70 && rms_z<=1.30 && qcov>=0.70);
                    if(pass){cur_cal_run++;cal_run=max(cal_run,cur_cal_run);}else cur_cal_run=0;
                    printf("  %.2f   %.4f %.4f    %.4f %+7.3f %+7.3f %s\n",
                           smooth_sigmas[si],rms_z,max_abs_z,qcov,low_z,high_z,pass?"PASS":"FAIL");
                }
                printf("  calibrated %s criterion (%s/%s) >=3 consecutive => %s (run=%d)\n",
                       curve.id,centered_model?"centered":"raw",label,cal_run>=3?"PASS":"FAIL",cal_run);
            }
        }
        printf("\n[%s] stopping after paired calibrated metric.\n", raw_primary?"RAW_PRIMARY":"CALIBRATED_ONLY");
        return 0;
    };

    auto print_smooth_window_diagnostics=[&](){
        printf("\n── SMOOTH EXPLICIT WINDOW DIAGNOSTICS ──\n");
        printf("  metric: mean=E[SE], var=E[(SE-mean)^2], energy=E[SE^2]\n");
        for(size_t si=0;si<smooth_sigmas.size();si++){
            printf("  sigma=%.2f\n",smooth_sigmas[si]);
            printf("    %-14s %3s %14s %14s %14s\n","Janela","n","mean","variance","energy");
            for(int wi=0;wi<NW;wi++){
                double sum=0.0,sumsq=0.0;int c=0;
                for(size_t idx=0;idx<samples.size();idx++){
                    int hit=window_index(samples[idx]);
                    if(hit!=wi)continue;
                    double v=smooth_values[si][idx];
                    sum+=v;sumsq+=v*v;c++;
                }
                double mean=c?sum/(double)c:0.0;
                double energy=c?sumsq/(double)c:0.0;
                double var=max(0.0,energy-mean*mean);
                printf("    %-14s %3d %+14.6f %14.6f %14.6f\n",
                       wins[wi].nm.c_str(),c,mean,var,energy);
            }
            int low_lo=0,low_hi=NW/2-1,high_lo=NW/2,high_hi=NW-1;
            auto block_stats=[&](int lo_w,int hi_w){
                double sum=0.0,sumsq=0.0;int c=0;
                for(size_t idx=0;idx<samples.size();idx++){
                    int hit=window_index(samples[idx]);
                    if(hit<lo_w||hit>hi_w)continue;
                    double v=smooth_values[si][idx];
                    sum+=v;sumsq+=v*v;c++;
                }
                double mean=c?sum/(double)c:0.0;
                double energy=c?sumsq/(double)c:0.0;
                double var=max(0.0,energy-mean*mean);
                return tuple<int,double,double,double>(c,mean,var,energy);
            };
            auto [cl,ml,vl,el]=block_stats(low_lo,low_hi);
            auto [ch,mh,vh,eh]=block_stats(high_lo,high_hi);
            printf("    BLOCK_LOW  n=%d mean=%+.6f var=%.6f energy=%.6f\n",cl,ml,vl,el);
            printf("    BLOCK_HIGH n=%d mean=%+.6f var=%.6f energy=%.6f\n",ch,mh,vh,eh);
            printf("    BLOCK_DRIFT high-low mean=%+.6f energy_ratio=%.6f var_ratio=%.6f\n",
                   mh-ml, el/(eh==0.0?1e-30:eh), vl/(vh==0.0?1e-30:vh));
        }
    };

    if(!calibrated_only)print_smooth_window_diagnostics();

    auto synthetic_window_cv=[&](int sigma_idx)->tuple<double,int,double,double>{
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<0)continue;
            double z=synthetic_values[sigma_idx][idx]/synthetic_env[sigma_idx][idx];
            mv[wi]+=z*z;
            cc[wi]++;
        }
        double mean=0.0;int vv=0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
        if(vv<2)return {1e30,vv,0.0,0.0};
        mean/=vv;
        double var=0.0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
        int low_lo=0,low_hi=NW/2-1,high_lo=NW/2,high_hi=NW-1;
        double low=0.0,high=0.0;int nl=0,nh=0;
        for(int wi=low_lo;wi<=low_hi;wi++)if(cc[wi]>0){low+=mv[wi];nl++;}
        for(int wi=high_lo;wi<=high_hi;wi++)if(cc[wi]>0){high+=mv[wi];nh++;}
        low=nl?low/(double)nl:0.0;
        high=nh?high/(double)nh:0.0;
        return {sqrt(var/vv)/(mean+1e-30),vv,low,high};
    };

    printf("\n── SYNTHETIC SATO-TATE CALIBRATION ──\n");
    printf("  model: deterministic ST angles; centered prime powers; theoretical variance envelope per X\n");
    printf("  criterion: window CV<0.35 in >=3 consecutive sigmas\n");
    printf("  sigma  CV_all n  low_mean high_mean high/low  pass\n");
    int synth_run=0,cur_synth_run=0;
    for(size_t si=0;si<smooth_sigmas.size();si++){
        auto [cv,nwin,low,high]=synthetic_window_cv((int)si);
        bool pass=nwin>=4 && cv<0.35;
        if(pass){cur_synth_run++;synth_run=max(synth_run,cur_synth_run);}else cur_synth_run=0;
        printf("  %.2f   %.4f %d  %.4f   %.4f    %.4f  %s\n",
               smooth_sigmas[si],cv,nwin,low,high,high/(low==0.0?1e-30:low),pass?"PASS":"FAIL");
    }
    printf("  synthetic calibration criterion >=3 consecutive => %s (run=%d)\n",
           synth_run>=3?"PASS":"FAIL",synth_run);

    struct CalEvent{ i64 n; int p; int k; double logp; double real_centered; };
    vector<CalEvent> cal_events;
    for(auto& po:prime_obs){
        if(!po.good)continue;
        double ap_norm=(double)po.ap/sqrt((double)po.p);
        double ckm2=2.0;
        double ckm1=ap_norm;
        i64 n=1;
        for(int k=1;;k++){
            if(n>MAX_P/po.p)break;
            n*=po.p;
            double ck=0.0;
            if(k==1)ck=ckm1;
            else{
                ck=ap_norm*ckm1-ckm2;
                ckm2=ckm1;
                ckm1=ck;
            }
            cal_events.push_back({n,(int)po.p,k,log((double)po.p),ck-st_mean_norm(k)});
        }
    }
    sort(cal_events.begin(),cal_events.end(),[](const CalEvent& a,const CalEvent& b){
        if(a.n!=b.n)return a.n<b.n;
        if(a.p!=b.p)return a.p<b.p;
        return a.k<b.k;
    });

    auto calibrated_window_stats=[&](int sigma_idx, int seed, bool real_curve)->vector<double>{
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        double sigma=smooth_sigmas[sigma_idx];
        vector<double> theta_by_prime;
        if(!real_curve){
            theta_by_prime.assign(MAX_P+1,0.0);
            for(auto& po:prime_obs)if(po.good)theta_by_prime[(int)po.p]=synthetic_theta(po.p,seed);
        }
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<0)continue;
            double lx=log(max(3.0,samples[idx].X));
            double val=0.0,var=0.0;
            for(auto& ev:cal_events){
                double z=(log((double)ev.n)-lx)/sigma;
                if(fabs(z)>5.0)continue;
                double w=exp(-0.5*z*z);
                double centered=ev.real_centered;
                if(!real_curve){
                    double theta=theta_by_prime[ev.p];
                    centered=2.0*cos(ev.k*theta)-st_mean_norm(ev.k);
                }
                val+=centered*ev.logp*w;
                var+=st_var_norm(ev.k)*ev.logp*ev.logp*w*w;
            }
            double d=val/sqrt(max(var,1e-30));
            mv[wi]+=d*d;
            cc[wi]++;
        }
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)mv[wi]/=cc[wi];
        return mv;
    };

    printf("\n── CALIBRATED 12528.a1 VS SYNTHETIC NULL ──\n");
    printf("  real statistic: centered EC prime powers / theoretical ST variance envelope\n");
    printf("  null: 20 deterministic Sato-Tate controls, paired by window and sigma\n");
    printf("  criterion: rms_z in [0.70,1.30] and q10-q90 coverage>=0.70 in >=3 consecutive sigmas\n");
    printf("  sigma  rms_z max_abs_z qcov  low_z high_z pass\n");
    int cal_run=0,cur_cal_run=0;
    const int null_seeds=20;
    for(size_t si=0;si<smooth_sigmas.size();si++){
        vector<double> real_stats=calibrated_window_stats((int)si,0,true);
        vector<vector<double>> null_stats(null_seeds, vector<double>(NW,0.0));
        for(int seed=0;seed<null_seeds;seed++)null_stats[seed]=calibrated_window_stats((int)si,seed,false);
        double z2=0.0,max_abs_z=0.0,low_z=0.0,high_z=0.0;
        int zc=0,inside=0,qc=0,low_n=0,high_n=0;
        for(int wi=0;wi<NW;wi++){
            vector<double> vals;
            double sum=0.0;
            for(int seed=0;seed<null_seeds;seed++){
                vals.push_back(null_stats[seed][wi]);
                sum+=null_stats[seed][wi];
            }
            double mu=sum/(double)null_seeds;
            double ss=0.0;
            for(double v:vals)ss+=(v-mu)*(v-mu);
            double sd=sqrt(ss/max(1,null_seeds-1));
            double z=sd>1e-12?(real_stats[wi]-mu)/sd:0.0;
            z2+=z*z;
            max_abs_z=max(max_abs_z,fabs(z));
            zc++;
            if(wi<NW/2){low_z+=z;low_n++;}else{high_z+=z;high_n++;}
            sort(vals.begin(),vals.end());
            int lo_idx=max(0,(int)floor(0.10*(vals.size()-1)));
            int hi_idx=min((int)vals.size()-1,(int)ceil(0.90*(vals.size()-1)));
            if(real_stats[wi]>=vals[lo_idx] && real_stats[wi]<=vals[hi_idx])inside++;
            qc++;
        }
        double rms_z=sqrt(z2/max(1,zc));
        double qcov=(double)inside/max(1,qc);
        low_z=low_n?low_z/(double)low_n:0.0;
        high_z=high_n?high_z/(double)high_n:0.0;
        bool pass=(rms_z>=0.70 && rms_z<=1.30 && qcov>=0.70);
        if(pass){cur_cal_run++;cal_run=max(cal_run,cur_cal_run);}else cur_cal_run=0;
        printf("  %.2f   %.4f %.4f    %.4f %+7.3f %+7.3f %s\n",
               smooth_sigmas[si],rms_z,max_abs_z,qcov,low_z,high_z,pass?"PASS":"FAIL");
    }
    printf("  calibrated 12528 criterion >=3 consecutive => %s (run=%d)\n",
           cal_run>=3?"PASS":"FAIL",cal_run);
    if(calibrated_only){
        printf("\n[CALIBRATED_ONLY] stopping after paired calibrated metric.\n");
        return 0;
    }

    auto mellin_features=[&](const Sample& s)->vector<double>{
        double X=max(3.0,s.X);
        double l=log(X);
        double n=(double)s.pi_x;
        double conductor_scale = curve.conductor ? sqrt((double)curve.conductor) : 1.0;
        double u=log(X/conductor_scale);
        double amp=sqrt(X/l);
        vector<double> f;
        f.reserve(2 + 2 * mellin_gammas.size());
        f.push_back(n);
        f.push_back(n/l);
        for(double g:mellin_gammas){
            f.push_back(amp*cos(g*u));
            f.push_back(amp*sin(g*u));
        }
        return f;
    };

    auto fit_mellin_coeffs=[&](int parity, bool use_parity)->vector<double>{
        int K = 2 + 2 * (int)mellin_gammas.size();
        vector<vector<double>> ata(K, vector<double>(K, 0.0));
        vector<double> aty(K, 0.0), coeff(K, 0.0), scale(K, 1.0);
        vector<vector<double>> rows;
        vector<double> ys;
        for(auto& s:samples){
            int wi=window_index(s);
            if(wi<0)continue;
            if(use_parity && (wi%2)!=parity)continue;
            rows.push_back(mellin_features(s));
            ys.push_back(s.s2r);
        }
        if((int)rows.size() <= K + 2)return coeff;
        for(int j=0;j<K;j++){
            double ss=0.0;
            for(auto& r:rows)ss+=r[j]*r[j];
            scale[j]=sqrt(ss/(double)rows.size());
            if(scale[j]<1e-12)scale[j]=1.0;
        }
        for(size_t i=0;i<rows.size();i++){
            for(int a=0;a<K;a++){
                double va=rows[i][a]/scale[a];
                aty[a]+=va*ys[i];
                for(int b=0;b<K;b++)ata[a][b]+=va*(rows[i][b]/scale[b]);
            }
        }
        double trace=0.0;
        for(int j=0;j<K;j++)trace+=ata[j][j];
        double ridge=(trace>0.0?trace/K:1.0)*1e-10;
        for(int j=0;j<K;j++)ata[j][j]+=ridge;
        vector<double> scaled_coeff;
        if(!solve_linear_system(ata, aty, scaled_coeff))return coeff;
        for(int j=0;j<K;j++)coeff[j]=scaled_coeff[j]/scale[j];
        return coeff;
    };

    auto mellin_predict=[&](const Sample& s, const vector<double>& coeff)->double{
        vector<double> f=mellin_features(s);
        double y=0.0;
        int K=min((int)f.size(),(int)coeff.size());
        for(int i=0;i<K;i++)y+=coeff[i]*f[i];
        return y;
    };

    vector<double> mellin_coeff=fit_mellin_coeffs(0,false);
    int mellin_params=(int)mellin_coeff.size();
    printf("  Mellin explicit fit: S2 ≈ a*pi(x)+b*pi(x)/log(x)+Σ sqrt(x/log x)[cγ cos(γu)+dγ sin(γu)]\n");
    printf("  Mellin basis: zeros=%d params=%d u=log(x/sqrt(N)); a=%+.10f b=%+.10f\n",
           (int)mellin_gammas.size(),mellin_params,
           mellin_params>0?mellin_coeff[0]:0.0,
           mellin_params>1?mellin_coeff[1]:0.0);
    for(auto& s:samples){
        s.s2d_mellin=s.s2r-mellin_predict(s,mellin_coeff);
    }

    auto residual=[&](const Sample& s, int mode)->double{
        if(mode==1)return s.s2d_local;
        if(mode==2)return s.s2d_log;
        if(mode==3)return s.s2d_mellin;
        if(mode==4)return s.ldd_global;
        if(mode==5)return s.smooth_explicit_d;
        return s.s2d_global;
    };

    auto print_table=[&](const char* title, int mode)->int{
        printf("\n── M₂ %s ──\n", title);
        printf("  %-14s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n  mu_local\n");
        int nonempty=0;
        for(int wi=0;wi<NW;wi++){
            double M[7]={};int c=0;
            for(auto&s:samples){
                if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
                double d=residual(s,mode);
                for(int i=0;i<NA;i++)M[i]+=d*d/pow(s.X,2*alphas[i]);
                c++;
            }
            if(c>0)nonempty++;
            printf("  %-14s",wins[wi].nm.c_str());
            for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
            printf(" %3d %+.6f\n",c,local_mu[wi]);
        }
        return nonempty;
    };

    int nonempty_global=print_table("GLOBAL DETREND",0);
    int nonempty_local=print_table("LOCAL WINDOW DETREND",1);
    int nonempty_log=print_table("LOG STRUCTURAL DETREND",2);
    int nonempty_mellin=print_table("EXPLICIT/MELLIN DETREND",3);
    int nonempty_ld=print_table("LOG-DERIVATIVE EULER-POWER",4);
    int nonempty_smooth=print_table("SMOOTH EXPLICIT LOG-WINDOW",5);

    auto fit_log_on_windows=[&](int parity)->pair<double,double>{
        double hs11=0.0, hs12=0.0, hs22=0.0, hy1=0.0, hy2=0.0;
        for(auto& s:samples){
            int wi_hit=-1;
            for(int wi=0;wi<NW;wi++)if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){wi_hit=wi;break;}
            if(wi_hit<0 || (wi_hit%2)!=parity)continue;
            double n=(double)s.pi_x;
            double l=log(max(3.0,s.X));
            double x1=n, x2=n/l;
            hs11+=x1*x1; hs12+=x1*x2; hs22+=x2*x2;
            hy1+=x1*s.s2r; hy2+=x2*s.s2r;
        }
        double hdet=hs11*hs22-hs12*hs12;
        if(fabs(hdet)<=1e-30)return {0.0,0.0};
        return {(hy1*hs22-hy2*hs12)/hdet,(hs11*hy2-hs12*hy1)/hdet};
    };

    auto holdout_eval=[&](const char* label, int train_parity, int test_parity){
        auto [ha,hb]=fit_log_on_windows(train_parity);
        printf("\n── HOLDOUT DETREND %s ──\n", label);
        printf("  train=%s-index windows, test=%s-index windows, a=%+.10f b=%+.10f\n",
               train_parity==0?"odd":"even",
               test_parity==0?"odd":"even",ha,hb);
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(auto& s:samples){
                int wi_hit=-1;
                for(int wi=0;wi<NW;wi++)if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){wi_hit=wi;break;}
                if(wi_hit<0 || (wi_hit%2)!=test_parity)continue;
                double n=(double)s.pi_x;
                double l=log(max(3.0,s.X));
                double d=s.s2r-(ha*n+hb*n/l);
                double v=d*d/pow(s.X,2*alpha);
                mv[wi_hit]+=v; cc[wi_hit]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        printf("  holdout: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
               best_alpha,best_alpha+0.5,best_cv,best_nonempty,
               best_nonempty<3?" FRAGIL_TEST_WINDOWS<3":"");
        return tuple<double,double,int,double,double>(best_alpha,best_cv,best_nonempty,ha,hb);
    };

    auto [aho,cho,nho,hao,hbo]=holdout_eval("ODD_TRAIN_EVEN_TEST",0,1);
    auto [ahe,che,nhe,hae,hbe]=holdout_eval("EVEN_TRAIN_ODD_TEST",1,0);

    auto holdout_mellin_eval=[&](const char* label, int train_parity, int test_parity){
        vector<double> coeff=fit_mellin_coeffs(train_parity,true);
        printf("\n── HOLDOUT MELLIN DETREND %s ──\n", label);
        printf("  train=%s-index windows, test=%s-index windows, zeros=%d params=%d a=%+.10f b=%+.10f\n",
               train_parity==0?"odd":"even",
               test_parity==0?"odd":"even",
               (int)mellin_gammas.size(), (int)coeff.size(),
               coeff.size()>0?coeff[0]:0.0, coeff.size()>1?coeff[1]:0.0);
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(auto& s:samples){
                int wi_hit=window_index(s);
                if(wi_hit<0 || (wi_hit%2)!=test_parity)continue;
                double d=s.s2r-mellin_predict(s,coeff);
                double v=d*d/pow(s.X,2*alpha);
                mv[wi_hit]+=v; cc[wi_hit]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        printf("  holdout_mellin: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
               best_alpha,best_alpha+0.5,best_cv,best_nonempty,
               best_nonempty<4?" FRAGIL_TEST_WINDOWS<4":"");
        return tuple<double,double,int>(best_alpha,best_cv,best_nonempty);
    };

    auto [amho,cmho,nmho]=holdout_mellin_eval("ODD_TRAIN_EVEN_TEST",0,1);
    auto [amhe,cmhe,nmhe]=holdout_mellin_eval("EVEN_TRAIN_ODD_TEST",1,0);

    auto holdout_ld_eval=[&](const char* label, int train_parity, int test_parity){
        double sumY=0.0, sumN=0.0;
        for(auto& s:samples){
            int wi=window_index(s);
            if(wi<0 || (wi%2)!=train_parity)continue;
            sumY+=s.ldr;
            sumN+=(double)s.pi_x;
        }
        double mu_train=sumN!=0.0?sumY/sumN:0.0;
        printf("\n── HOLDOUT LOG-DERIVATIVE %s ──\n", label);
        printf("  train=%s-index windows, test=%s-index windows, mu_LD_train=%+.10f\n",
               train_parity==0?"odd":"even",
               test_parity==0?"odd":"even",mu_train);
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(auto& s:samples){
                int wi=window_index(s);
                if(wi<0 || (wi%2)!=test_parity)continue;
                double d=s.ldr-mu_train*(double)s.pi_x;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        printf("  holdout_logder: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
               best_alpha,best_alpha+0.5,best_cv,best_nonempty,
               best_nonempty<4?" FRAGIL_TEST_WINDOWS<4":"");
        return tuple<double,double,int>(best_alpha,best_cv,best_nonempty);
    };

    auto [alho,clho,nlho]=holdout_ld_eval("ODD_TRAIN_EVEN_TEST",0,1);
    auto [alhe,clhe,nlhe]=holdout_ld_eval("EVEN_TRAIN_ODD_TEST",1,0);

    auto holdout_smooth_eval=[&](const char* label, int train_parity, int test_parity){
        double sumY=0.0; int count=0;
        for(auto& s:samples){
            int wi=window_index(s);
            if(wi<0 || (wi%2)!=train_parity)continue;
            sumY+=s.smooth_explicit;
            count++;
        }
        double mean_train=count?sumY/(double)count:0.0;
        printf("\n── HOLDOUT SMOOTH EXPLICIT %s ──\n", label);
        printf("  train=%s-index windows, test=%s-index windows, sigma=%.3f, mean_train=%+.10f\n",
               train_parity==0?"odd":"even",
               test_parity==0?"odd":"even",smooth_sigmas[default_smooth_idx],mean_train);
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(auto& s:samples){
                int wi=window_index(s);
                if(wi<0 || (wi%2)!=test_parity)continue;
                double d=s.smooth_explicit-mean_train;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        printf("  holdout_smooth: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
               best_alpha,best_alpha+0.5,best_cv,best_nonempty,
               best_nonempty<4?" FRAGIL_TEST_WINDOWS<4":"");
        return tuple<double,double,int>(best_alpha,best_cv,best_nonempty);
    };

    auto [asho,csho,nsho]=holdout_smooth_eval("ODD_TRAIN_EVEN_TEST",0,1);
    auto [ashe,cshe,nshe]=holdout_smooth_eval("EVEN_TRAIN_ODD_TEST",1,0);

    auto scan_smooth_values=[&](int sigma_idx, int test_parity, bool use_test_parity, double center)->tuple<double,double,int>{
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(size_t idx=0;idx<samples.size();idx++){
                auto& s=samples[idx];
                int wi=window_index(s);
                if(wi<0)continue;
                if(use_test_parity && (wi%2)!=test_parity)continue;
                double d=smooth_values[sigma_idx][idx]-center;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        return {best_alpha,best_cv,best_nonempty};
    };

    auto scan_smooth_window_range=[&](int sigma_idx, int lo_w, int hi_w, double center)->tuple<double,double,int>{
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(size_t idx=0;idx<samples.size();idx++){
                auto& s=samples[idx];
                int wi=window_index(s);
                if(wi<lo_w || wi>hi_w)continue;
                double d=smooth_values[sigma_idx][idx]-center;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        return {best_alpha,best_cv,best_nonempty};
    };

    auto smooth_train_mean=[&](int sigma_idx, int train_parity)->double{
        double sum=0.0; int count=0;
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<0 || (wi%2)!=train_parity)continue;
            sum+=smooth_values[sigma_idx][idx];
            count++;
        }
        return count?sum/(double)count:0.0;
    };

    auto smooth_train_mean_range=[&](int sigma_idx, int lo_w, int hi_w)->double{
        double sum=0.0; int count=0;
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<lo_w || wi>hi_w)continue;
            sum+=smooth_values[sigma_idx][idx];
            count++;
        }
        return count?sum/(double)count:0.0;
    };

    auto smooth_train_mean_energy_parity=[&](int sigma_idx, int parity)->tuple<double,double,int>{
        double sum=0.0,sumsq=0.0; int count=0;
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<0 || (wi%2)!=parity)continue;
            double v=smooth_values[sigma_idx][idx];
            sum+=v; sumsq+=v*v; count++;
        }
        double mean=count?sum/(double)count:0.0;
        double energy=count?sumsq/(double)count-mean*mean:1.0;
        if(energy<=1e-30)energy=1.0;
        return {mean,energy,count};
    };

    auto smooth_train_mean_energy_range=[&](int sigma_idx, int lo_w, int hi_w)->tuple<double,double,int>{
        double sum=0.0,sumsq=0.0; int count=0;
        for(size_t idx=0;idx<samples.size();idx++){
            int wi=window_index(samples[idx]);
            if(wi<lo_w || wi>hi_w)continue;
            double v=smooth_values[sigma_idx][idx];
            sum+=v; sumsq+=v*v; count++;
        }
        double mean=count?sum/(double)count:0.0;
        double energy=count?sumsq/(double)count-mean*mean:1.0;
        if(energy<=1e-30)energy=1.0;
        return {mean,energy,count};
    };

    auto scan_smooth_normalized_parity=[&](int sigma_idx, int test_parity, double center, double energy)->tuple<double,double,int>{
        double scale=sqrt(max(energy,1e-30));
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(size_t idx=0;idx<samples.size();idx++){
                auto& s=samples[idx];
                int wi=window_index(s);
                if(wi<0 || (wi%2)!=test_parity)continue;
                double d=(smooth_values[sigma_idx][idx]-center)/scale;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        return {best_alpha,best_cv,best_nonempty};
    };

    auto scan_smooth_normalized_range=[&](int sigma_idx, int lo_w, int hi_w, double center, double energy)->tuple<double,double,int>{
        double scale=sqrt(max(energy,1e-30));
        double best_alpha=0.0,best_cv=1e30;
        int best_nonempty=0;
        for(int t=0;t<3000;t++){
            double alpha=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(size_t idx=0;idx<samples.size();idx++){
                auto& s=samples[idx];
                int wi=window_index(s);
                if(wi<lo_w || wi>hi_w)continue;
                double d=(smooth_values[sigma_idx][idx]-center)/scale;
                double v=d*d/pow(s.X,2*alpha);
                mv[wi]+=v; cc[wi]++;
            }
            double mean=0.0;int vv=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
            if(vv<2)continue;
            mean/=vv;
            double var=0.0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
            double cv=sqrt(var/vv)/(mean+1e-30);
            if(cv<best_cv){best_cv=cv;best_alpha=alpha;best_nonempty=vv;}
        }
        return {best_alpha,best_cv,best_nonempty};
    };

    auto cv_smooth_normalized_parity_fixed=[&](int sigma_idx, int test_parity, double center, double energy, double alpha)->pair<double,int>{
        double scale=sqrt(max(energy,1e-30));
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        for(size_t idx=0;idx<samples.size();idx++){
            auto& s=samples[idx];
            int wi=window_index(s);
            if(wi<0 || (wi%2)!=test_parity)continue;
            double d=(smooth_values[sigma_idx][idx]-center)/scale;
            double v=d*d/pow(s.X,2*alpha);
            mv[wi]+=v; cc[wi]++;
        }
        double mean=0.0;int vv=0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
        if(vv<2)return {1e30,vv};
        mean/=vv;
        double var=0.0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
        return {sqrt(var/vv)/(mean+1e-30),vv};
    };

    auto cv_smooth_normalized_range_fixed=[&](int sigma_idx, int lo_w, int hi_w, double center, double energy, double alpha)->pair<double,int>{
        double scale=sqrt(max(energy,1e-30));
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        for(size_t idx=0;idx<samples.size();idx++){
            auto& s=samples[idx];
            int wi=window_index(s);
            if(wi<lo_w || wi>hi_w)continue;
            double d=(smooth_values[sigma_idx][idx]-center)/scale;
            double v=d*d/pow(s.X,2*alpha);
            mv[wi]+=v; cc[wi]++;
        }
        double mean=0.0;int vv=0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
        if(vv<2)return {1e30,vv};
        mean/=vv;
        double var=0.0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
        return {sqrt(var/vv)/(mean+1e-30),vv};
    };

    auto explicit_gamma_envelope=[&](double X, double sigma, int variant)->double{
        const double pi=acos(-1.0);
        double x=max(3.0,X);
        double center=max(3.0,curve.conductor>0 ? x/(sqrt((double)curve.conductor)/(2.0*pi)) : x);
        double log_factor=log(max(3.0,variant==0 ? x : center));
        return sqrt(max(1e-30,x*log_factor*sigma));
    };

    auto cv_smooth_envelope_parity=[&](int sigma_idx, int test_parity, double center, int variant)->pair<double,int>{
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        double sigma=smooth_sigmas[sigma_idx];
        for(size_t idx=0;idx<samples.size();idx++){
            auto& s=samples[idx];
            int wi=window_index(s);
            if(wi<0 || (wi%2)!=test_parity)continue;
            double d=(smooth_values[sigma_idx][idx]-center)/explicit_gamma_envelope(s.X,sigma,variant);
            double v=d*d;
            mv[wi]+=v; cc[wi]++;
        }
        double mean=0.0;int vv=0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
        if(vv<2)return {1e30,vv};
        mean/=vv;
        double var=0.0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
        return {sqrt(var/vv)/(mean+1e-30),vv};
    };

    auto cv_smooth_envelope_range=[&](int sigma_idx, int lo_w, int hi_w, double center, int variant)->pair<double,int>{
        vector<double> mv(NW,0.0);
        vector<int> cc(NW,0);
        double sigma=smooth_sigmas[sigma_idx];
        for(size_t idx=0;idx<samples.size();idx++){
            auto& s=samples[idx];
            int wi=window_index(s);
            if(wi<lo_w || wi>hi_w)continue;
            double d=(smooth_values[sigma_idx][idx]-center)/explicit_gamma_envelope(s.X,sigma,variant);
            double v=d*d;
            mv[wi]+=v; cc[wi]++;
        }
        double mean=0.0;int vv=0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];vv++;}
        if(vv<2)return {1e30,vv};
        mean/=vv;
        double var=0.0;
        for(int wi=0;wi<NW;wi++)if(cc[wi]>0)var+=(mv[wi]-mean)*(mv[wi]-mean);
        return {sqrt(var/vv)/(mean+1e-30),vv};
    };

    struct SigmaSweepRow{
        double sigma;
        double ag,cg;
        double ao,co;
        double ae,ce;
        int ngo,no,ne;
        bool pass;
    };
    vector<SigmaSweepRow> sigma_rows;
    printf("\n── SMOOTH EXPLICIT LOCAL SIGMA SWEEP (PARITY) ──\n");
    printf("  sigma  theta_global CV_global  theta_o2e CV_o2e n  theta_e2o CV_e2o n  pass\n");
    for(size_t si=0;si<smooth_sigmas.size();si++){
        auto [ag,cg,ng]=scan_smooth_values((int)si,0,false,smooth_means[si]);
        double mean_odd=smooth_train_mean((int)si,0);
        double mean_even=smooth_train_mean((int)si,1);
        auto [ao,co,no]=scan_smooth_values((int)si,1,true,mean_odd);
        auto [ae,ce,ne]=scan_smooth_values((int)si,0,true,mean_even);
        bool pass=(no>=4 && ne>=4 && co<0.35 && ce<0.35);
        sigma_rows.push_back({smooth_sigmas[si],ag,cg,ao,co,ae,ce,ng,no,ne,pass});
        printf("  %.2f   %.4f       %.4f     %.4f    %.4f %d  %.4f    %.4f %d  %s\n",
               smooth_sigmas[si],ag+0.5,cg,ao+0.5,co,no,ae+0.5,ce,ne,pass?"PASS":"FAIL");
    }
    int best_parity_run=0,cur_parity_run=0;
    for(auto& row:sigma_rows){
        if(row.pass){cur_parity_run++;best_parity_run=max(best_parity_run,cur_parity_run);}
        else cur_parity_run=0;
    }
    printf("  parity criterion: both holdouts CV<0.35 in >=3 consecutive sigmas => %s (run=%d)\n",
           best_parity_run>=3?"PASS":"FAIL",best_parity_run);

    struct SigmaBlockRow{
        double sigma;
        double alh,clh;
        double ahl,chl;
        int nlh,nhl;
        bool pass;
    };
    vector<SigmaBlockRow> block_rows;
    int low_lo=0, low_hi=NW/2-1, high_lo=NW/2, high_hi=NW-1;
    printf("\n── SMOOTH EXPLICIT LOCAL SIGMA SWEEP (CONTIGUOUS BLOCKS) ──\n");
    printf("  blocks: low=[%d,%d], high=[%d,%d]\n",low_lo+1,low_hi+1,high_lo+1,high_hi+1);
    printf("  sigma  theta_low2high CV_low2high n  theta_high2low CV_high2low n  pass\n");
    for(size_t si=0;si<smooth_sigmas.size();si++){
        double mean_low=smooth_train_mean_range((int)si,low_lo,low_hi);
        double mean_high=smooth_train_mean_range((int)si,high_lo,high_hi);
        auto [alh,clh,nlh]=scan_smooth_window_range((int)si,high_lo,high_hi,mean_low);
        auto [ahl,chl,nhl]=scan_smooth_window_range((int)si,low_lo,low_hi,mean_high);
        bool pass=(nlh>=4 && nhl>=4 && clh<0.35 && chl<0.35);
        block_rows.push_back({smooth_sigmas[si],alh,clh,ahl,chl,nlh,nhl,pass});
        printf("  %.2f   %.4f          %.4f %d  %.4f          %.4f %d  %s\n",
               smooth_sigmas[si],alh+0.5,clh,nlh,ahl+0.5,chl,nhl,pass?"PASS":"FAIL");
    }
    int best_block_run=0,cur_block_run=0,best_combined_run=0,cur_combined_run=0;
    for(size_t i=0;i<smooth_sigmas.size();i++){
        if(block_rows[i].pass){cur_block_run++;best_block_run=max(best_block_run,cur_block_run);}
        else cur_block_run=0;
        if(block_rows[i].pass && sigma_rows[i].pass){cur_combined_run++;best_combined_run=max(best_combined_run,cur_combined_run);}
        else cur_combined_run=0;
    }
    printf("  block criterion: both block holdouts CV<0.35 in >=3 consecutive sigmas => %s (run=%d)\n",
           best_block_run>=3?"PASS":"FAIL",best_block_run);
    printf("  combined criterion: parity AND block pass in >=3 consecutive sigmas => %s (run=%d)\n",
           best_combined_run>=3?"PASS":"FAIL",best_combined_run);

    struct SigmaNormRow{
        double sigma;
        double po,pcv_o,pe,pcv_e;
        double blh,bcv_lh,bhl,bcv_hl;
        int pno,pne,bnlh,bnhl;
        bool parity_pass,block_pass,combined_pass;
    };
    vector<SigmaNormRow> norm_rows;
    printf("\n── SMOOTH EXPLICIT ENERGY-NORMALIZED SWEEP ──\n");
    printf("  normalization: d=(SE-mean_train)/sqrt(E_train[(SE-mean_train)^2])\n");
    printf("  sigma  p_theta_o2e p_CV_o2e n  p_theta_e2o p_CV_e2o n  b_theta_l2h b_CV_l2h n  b_theta_h2l b_CV_h2l n  pass\n");
    for(size_t si=0;si<smooth_sigmas.size();si++){
        auto [mean_odd,energy_odd,c_odd]=smooth_train_mean_energy_parity((int)si,0);
        auto [mean_even,energy_even,c_even]=smooth_train_mean_energy_parity((int)si,1);
        auto [po,pcv_o,pno]=scan_smooth_normalized_parity((int)si,1,mean_odd,energy_odd);
        auto [pe,pcv_e,pne]=scan_smooth_normalized_parity((int)si,0,mean_even,energy_even);
        auto [mean_low,energy_low,c_low]=smooth_train_mean_energy_range((int)si,low_lo,low_hi);
        auto [mean_high,energy_high,c_high]=smooth_train_mean_energy_range((int)si,high_lo,high_hi);
        auto [blh,bcv_lh,bnlh]=scan_smooth_normalized_range((int)si,high_lo,high_hi,mean_low,energy_low);
        auto [bhl,bcv_hl,bnhl]=scan_smooth_normalized_range((int)si,low_lo,low_hi,mean_high,energy_high);
        bool parity_pass=(pno>=4 && pne>=4 && pcv_o<0.35 && pcv_e<0.35);
        bool block_pass=(bnlh>=4 && bnhl>=4 && bcv_lh<0.35 && bcv_hl<0.35);
        bool combined_pass=parity_pass && block_pass;
        norm_rows.push_back({smooth_sigmas[si],po,pcv_o,pe,pcv_e,blh,bcv_lh,bhl,bcv_hl,pno,pne,bnlh,bnhl,parity_pass,block_pass,combined_pass});
        printf("  %.2f   %.4f      %.4f %d  %.4f      %.4f %d  %.4f      %.4f %d  %.4f      %.4f %d  %s\n",
               smooth_sigmas[si],
               po+0.5,pcv_o,pno,pe+0.5,pcv_e,pne,
               blh+0.5,bcv_lh,bnlh,bhl+0.5,bcv_hl,bnhl,
               combined_pass?"PASS":(parity_pass?"PARITY_ONLY":(block_pass?"BLOCK_ONLY":"FAIL")));
    }
    int norm_parity_run=0,cur_norm_parity=0;
    int norm_block_run=0,cur_norm_block=0;
    int norm_combined_run=0,cur_norm_combined=0;
    for(auto& row:norm_rows){
        if(row.parity_pass){cur_norm_parity++;norm_parity_run=max(norm_parity_run,cur_norm_parity);}else cur_norm_parity=0;
        if(row.block_pass){cur_norm_block++;norm_block_run=max(norm_block_run,cur_norm_block);}else cur_norm_block=0;
        if(row.combined_pass){cur_norm_combined++;norm_combined_run=max(norm_combined_run,cur_norm_combined);}else cur_norm_combined=0;
    }
    printf("  normalized parity criterion >=3 consecutive => %s (run=%d)\n",norm_parity_run>=3?"PASS":"FAIL",norm_parity_run);
    printf("  normalized block criterion >=3 consecutive => %s (run=%d)\n",norm_block_run>=3?"PASS":"FAIL",norm_block_run);
    printf("  normalized combined criterion >=3 consecutive => %s (run=%d)\n",norm_combined_run>=3?"PASS":"FAIL",norm_combined_run);

    const double fixed_alpha=0.5;
    printf("\n── SMOOTH EXPLICIT ENERGY-NORMALIZED FIXED-ALPHA ──\n");
    printf("  preregistered alpha=%.2f theta_EC=%.2f; no theta scan\n",fixed_alpha,fixed_alpha+0.5);
    printf("  sigma  p_CV_o2e n  p_CV_e2o n  b_CV_l2h n  b_CV_h2l n  pass\n");
    int fixed_parity_run=0,cur_fixed_parity=0;
    int fixed_block_run=0,cur_fixed_block=0;
    int fixed_combined_run=0,cur_fixed_combined=0;
    for(size_t si=0;si<smooth_sigmas.size();si++){
        auto [mean_odd,energy_odd,c_odd]=smooth_train_mean_energy_parity((int)si,0);
        auto [mean_even,energy_even,c_even]=smooth_train_mean_energy_parity((int)si,1);
        auto [pcv_o,pno]=cv_smooth_normalized_parity_fixed((int)si,1,mean_odd,energy_odd,fixed_alpha);
        auto [pcv_e,pne]=cv_smooth_normalized_parity_fixed((int)si,0,mean_even,energy_even,fixed_alpha);
        auto [mean_low,energy_low,c_low]=smooth_train_mean_energy_range((int)si,low_lo,low_hi);
        auto [mean_high,energy_high,c_high]=smooth_train_mean_energy_range((int)si,high_lo,high_hi);
        auto [bcv_lh,bnlh]=cv_smooth_normalized_range_fixed((int)si,high_lo,high_hi,mean_low,energy_low,fixed_alpha);
        auto [bcv_hl,bnhl]=cv_smooth_normalized_range_fixed((int)si,low_lo,low_hi,mean_high,energy_high,fixed_alpha);
        bool parity_pass=(pno>=4 && pne>=4 && pcv_o<0.35 && pcv_e<0.35);
        bool block_pass=(bnlh>=4 && bnhl>=4 && bcv_lh<0.35 && bcv_hl<0.35);
        bool combined_pass=parity_pass && block_pass;
        if(parity_pass){cur_fixed_parity++;fixed_parity_run=max(fixed_parity_run,cur_fixed_parity);}else cur_fixed_parity=0;
        if(block_pass){cur_fixed_block++;fixed_block_run=max(fixed_block_run,cur_fixed_block);}else cur_fixed_block=0;
        if(combined_pass){cur_fixed_combined++;fixed_combined_run=max(fixed_combined_run,cur_fixed_combined);}else cur_fixed_combined=0;
        printf("  %.2f   %.4f %d  %.4f %d  %.4f %d  %.4f %d  %s\n",
               smooth_sigmas[si],pcv_o,pno,pcv_e,pne,bcv_lh,bnlh,bcv_hl,bnhl,
               combined_pass?"PASS":(parity_pass?"PARITY_ONLY":(block_pass?"BLOCK_ONLY":"FAIL")));
    }
    printf("  fixed-alpha parity criterion >=3 consecutive => %s (run=%d)\n",fixed_parity_run>=3?"PASS":"FAIL",fixed_parity_run);
    printf("  fixed-alpha block criterion >=3 consecutive => %s (run=%d)\n",fixed_block_run>=3?"PASS":"FAIL",fixed_block_run);
    printf("  fixed-alpha combined criterion >=3 consecutive => %s (run=%d)\n",fixed_combined_run>=3?"PASS":"FAIL",fixed_combined_run);

    printf("\n── SMOOTH EXPLICIT GAMMA-ENVELOPE HOLDOUT ──\n");
    printf("  preregistered envelopes: v0=sqrt(X*log(X)*sigma), v1=sqrt(X*log(X/(sqrt(N)/(2pi)))*sigma)\n");
    printf("  no alpha scan; centers are train means only\n");
    for(int variant=0;variant<2;variant++){
        int env_parity_run=0,cur_env_parity=0;
        int env_block_run=0,cur_env_block=0;
        int env_combined_run=0,cur_env_combined=0;
        printf("  envelope_v%d\n",variant);
        printf("  sigma  p_CV_o2e n  p_CV_e2o n  b_CV_l2h n  b_CV_h2l n  pass\n");
        for(size_t si=0;si<smooth_sigmas.size();si++){
            double mean_odd=smooth_train_mean((int)si,0);
            double mean_even=smooth_train_mean((int)si,1);
            auto [pcv_o,pno]=cv_smooth_envelope_parity((int)si,1,mean_odd,variant);
            auto [pcv_e,pne]=cv_smooth_envelope_parity((int)si,0,mean_even,variant);
            double mean_low=smooth_train_mean_range((int)si,low_lo,low_hi);
            double mean_high=smooth_train_mean_range((int)si,high_lo,high_hi);
            auto [bcv_lh,bnlh]=cv_smooth_envelope_range((int)si,high_lo,high_hi,mean_low,variant);
            auto [bcv_hl,bnhl]=cv_smooth_envelope_range((int)si,low_lo,low_hi,mean_high,variant);
            bool parity_pass=(pno>=4 && pne>=4 && pcv_o<0.35 && pcv_e<0.35);
            bool block_pass=(bnlh>=4 && bnhl>=4 && bcv_lh<0.35 && bcv_hl<0.35);
            bool combined_pass=parity_pass && block_pass;
            if(parity_pass){cur_env_parity++;env_parity_run=max(env_parity_run,cur_env_parity);}else cur_env_parity=0;
            if(block_pass){cur_env_block++;env_block_run=max(env_block_run,cur_env_block);}else cur_env_block=0;
            if(combined_pass){cur_env_combined++;env_combined_run=max(env_combined_run,cur_env_combined);}else cur_env_combined=0;
            printf("  %.2f   %.4f %d  %.4f %d  %.4f %d  %.4f %d  %s\n",
                   smooth_sigmas[si],pcv_o,pno,pcv_e,pne,bcv_lh,bnlh,bcv_hl,bnhl,
                   combined_pass?"PASS":(parity_pass?"PARITY_ONLY":(block_pass?"BLOCK_ONLY":"FAIL")));
        }
        printf("  envelope_v%d parity criterion >=3 consecutive => %s (run=%d)\n",variant,env_parity_run>=3?"PASS":"FAIL",env_parity_run);
        printf("  envelope_v%d block criterion >=3 consecutive => %s (run=%d)\n",variant,env_block_run>=3?"PASS":"FAIL",env_block_run);
        printf("  envelope_v%d combined criterion >=3 consecutive => %s (run=%d)\n",variant,env_combined_run>=3?"PASS":"FAIL",env_combined_run);
    }

    // θ_eff global
    auto find_best=[&](int mode)->pair<double,double>{
        double ba=0,bc=1e30;
        for(int t=0;t<3000;t++){
            double a=-0.2+0.8*t/2999.0;
            vector<double> mv(NW,0.0);
            vector<int> cc(NW,0);
            for(auto&s:samples){
                double d=residual(s,mode);
                double v=d*d;
                v/=pow(s.X,2*a);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=v;cc[w]++;}
            }
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=a;}
        }
        return{ba,bc};
    };

    auto[adg,cdg]=find_best(0);
    auto[adl,cdl]=find_best(1);
    auto[adz,cdz]=find_best(2);
    auto[adm,cdm]=find_best(3);
    auto[ald,cld]=find_best(4);
    auto[asmth,csmth]=find_best(5);

    printf("\n── θ_eff GLOBAL (Detrended) ──\n");
    if(nonempty_global>=4 && cdg<1e20) {
        printf("  global: α=%.4f → θ_EC=%.4f (CV=%.4f)\n",adg,adg+0.5,cdg);
    } else {
        printf("  global: INCONCLUSIVO (%d janelas nao vazias)\n",nonempty_global);
    }
    if(nonempty_local>=4 && cdl<1e20) {
        printf("  local:  α=%.4f → θ_EC=%.4f (CV=%.4f)\n",adl,adl+0.5,cdl);
    } else {
        printf("  local:  INCONCLUSIVO (%d janelas nao vazias)\n",nonempty_local);
    }
    if(nonempty_log>=4 && cdz<1e20) {
        printf("  log:    α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",adz,adz+0.5,cdz);
    } else {
        printf("  log:    INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_log);
    }
    if(nonempty_mellin>=4 && cdm<1e20) {
        printf("  mellin: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",adm,adm+0.5,cdm);
    } else {
        printf("  mellin: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_mellin);
    }
    if(nonempty_ld>=4 && cld<1e20) {
        printf("  logder: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",ald,ald+0.5,cld);
    } else {
        printf("  logder: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_ld);
    }
    if(nonempty_smooth>=4 && csmth<1e20) {
        printf("  smooth: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",asmth,asmth+0.5,csmth);
    } else {
        printf("  smooth: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_smooth);
    }

    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  M2 EC profile: %-44s ║\n", curve.id);
    printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
    if(nonempty_global>=4 && cdg<1e20) {
        printf("║  θ_EC global detrend:           %.3f ± %.3f               ║\n",adg+0.5,cdg);
    } else {
        printf("║  θ_EC global detrend:           INCONCLUSIVO              ║\n");
    }
    if(nonempty_local>=4 && cdl<1e20) {
        printf("║  θ_EC local detrend:            %.3f ± %.3f               ║\n",adl+0.5,cdl);
    } else {
        printf("║  θ_EC local detrend:            INCONCLUSIVO              ║\n");
    }
    if(nonempty_log>=4 && cdz<1e20) {
        printf("║  θ_EC log detrend:              %.3f ± %.3f               ║\n",adz+0.5,cdz);
    } else {
        printf("║  θ_EC log detrend:              INCONCLUSIVO              ║\n");
    }
    if(nonempty_mellin>=4 && cdm<1e20) {
        printf("║  θ_EC explicit/Mellin:          %.3f ± %.3f               ║\n",adm+0.5,cdm);
    } else {
        printf("║  θ_EC explicit/Mellin:          INCONCLUSIVO              ║\n");
    }
    if(nonempty_ld>=4 && cld<1e20) {
        printf("║  θ_EC log-derivative:           %.3f ± %.3f               ║\n",ald+0.5,cld);
    } else {
        printf("║  θ_EC log-derivative:           INCONCLUSIVO              ║\n");
    }
    if(nonempty_smooth>=4 && csmth<1e20) {
        printf("║  θ_EC smooth explicit:          %.3f ± %.3f               ║\n",asmth+0.5,csmth);
    } else {
        printf("║  θ_EC smooth explicit:          INCONCLUSIVO              ║\n");
    }
    if(nho>=3)printf("║  θ_EC holdout odd->even:        %.3f ± %.3f               ║\n",aho+0.5,cho);
    else printf("║  θ_EC holdout odd->even:        INCONCLUSIVO (<3 janelas) ║\n");
    if(nhe>=3)printf("║  θ_EC holdout even->odd:        %.3f ± %.3f               ║\n",ahe+0.5,che);
    else printf("║  θ_EC holdout even->odd:        INCONCLUSIVO (<3 janelas) ║\n");
    if(nmho>=4)printf("║  θ_EC Mellin holdout odd->even: %.3f ± %.3f               ║\n",amho+0.5,cmho);
    else printf("║  θ_EC Mellin holdout odd->even: INCONCLUSIVO (<4 janelas) ║\n");
    if(nmhe>=4)printf("║  θ_EC Mellin holdout even->odd: %.3f ± %.3f               ║\n",amhe+0.5,cmhe);
    else printf("║  θ_EC Mellin holdout even->odd: INCONCLUSIVO (<4 janelas) ║\n");
    if(nlho>=4)printf("║  θ_EC LD holdout odd->even:     %.3f ± %.3f               ║\n",alho+0.5,clho);
    else printf("║  θ_EC LD holdout odd->even:     INCONCLUSIVO (<4 janelas) ║\n");
    if(nlhe>=4)printf("║  θ_EC LD holdout even->odd:     %.3f ± %.3f               ║\n",alhe+0.5,clhe);
    else printf("║  θ_EC LD holdout even->odd:     INCONCLUSIVO (<4 janelas) ║\n");
    if(nsho>=4)printf("║  θ_EC smooth holdout odd->even: %.3f ± %.3f               ║\n",asho+0.5,csho);
    else printf("║  θ_EC smooth holdout odd->even: INCONCLUSIVO (<4 janelas) ║\n");
    if(nshe>=4)printf("║  θ_EC smooth holdout even->odd: %.3f ± %.3f               ║\n",ashe+0.5,cshe);
    else printf("║  θ_EC smooth holdout even->odd: INCONCLUSIVO (<4 janelas) ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n");

    return 0;
}
