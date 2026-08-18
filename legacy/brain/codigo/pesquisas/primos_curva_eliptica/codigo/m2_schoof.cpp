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

using namespace std;
typedef long long i64;
typedef __int128_t i128;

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
    
    // Check discriminant
    i64 disc = (4 * a * a * a + 27 * b * b) % p;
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

// CURVA GENÉRICA: y² = x³ + 3x + 5 (SEM CM)
const i64 CURVE_A = 3, CURVE_B = 5;
int compute_ap_generic(i64 p){
    if(p<5)return 0;
    i64 disc=(4*CURVE_A*CURVE_A*CURVE_A+27*CURVE_B*CURVE_B)%p;
    if(disc==0)return 0;
    return schoof_ap(CURVE_A, CURVE_B, p);
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=100000; // 100K — curva genérica viável
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ GENERIC: y²=x³+3x+5 (NO CM) Schoof C++ 500K           ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");

    // Segmented sieve + on-the-fly a_p computation
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    // Sample points for M₂ (logarithmically spaced)
    struct Sample{double X; double s2r, s2d; i64 pi_x;};
    vector<Sample> samples;
    vector<double> sample_targets;
    for(int i=0;i<1000;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
        sample_targets.push_back(pow(10.0,e));
    }
    sort(sample_targets.begin(),sample_targets.end());
    int next_sample=0;

    double S2=0; 
    i64 total_primes=0, split_primes=0;

    // Process small primes first
    for(int p:small_primes){
        int ap=compute_ap_generic(p);
        double v=ap/sqrt((double)p);
        S2+=v;
        total_primes++;
        split_primes++;
        while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
            samples.push_back({(double)p,S2,0,total_primes});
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
        i64 hi=min(lo+SEG-1,MAX_P);
        i64 len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int sp:small_primes){
            i64 start=((lo+sp-1)/sp)*sp;
            if(start==(i64)sp)start+=sp;
            for(i64 j=start;j<=hi;j+=sp)seg[j-lo]=false;
        }
        for(i64 i=0;i<len;i++){
            if(!seg[i])continue;
            i64 p=lo+i;
            int ap=compute_ap_generic(p);
            double v=ap/sqrt((double)p);
            S2+=v;
            total_primes++;
            split_primes++;
            while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
                samples.push_back({(double)p,S2,0,total_primes});
                next_sample++;
            }
        }
        processed_segs++;
        if(processed_segs%1==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            fprintf(stderr,"  %.1f%% (%lld primes, %.1fs)\n",pct,total_primes,
                    chrono::duration<double>(tn-T0).count());
            fflush(stderr);
        }
    }

    auto T2=chrono::high_resolution_clock::now();
    printf("\n  Total: %lld primes (%lld split), S2=%.2f\n",total_primes,split_primes,S2);
    printf("  Tempo a_p: %.1fs\n",chrono::duration<double>(T2-T0).count());

    // Compute drift and detrend
    double mu=S2/total_primes;
    printf("  Drift μ = %.8f per primo\n",mu);
    
    // Detrend samples using EXACT prime count
    for(int i=0;i<(int)samples.size();i++){
        samples[i].s2d=samples[i].s2r - mu*(double)samples[i].pi_x;
    }

    // Remove duplicate X values
    vector<Sample> unique_samples;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        unique_samples.push_back(samples[i]);
    }
    samples=unique_samples;

    // M₂ analysis
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"}};
    int NW=5;

    double alphas[]={-0.10,0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=7;

    printf("\n── M₂ DETRENDED ──\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[7]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
        printf(" %3d\n",c);
    }

    // θ_eff global
    auto find_best=[&]()->pair<double,double>{
        double ba=0,bc=1e30;
        for(int t=0;t<3000;t++){
            double a=-0.2+0.8*t/2999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:samples){
                double v=s.s2d*s.s2d;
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

    auto[ad,cd]=find_best();

    printf("\n── θ_eff GLOBAL (Detrended) ──\n");
    printf("  α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",ad,ad+0.5,cd);

    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  CURVA GENÉRICA y²=x³+3x+5 (sem CM, sem atalho)            ║\n");
    printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
    printf("║  θ_EC(gen)  (Σ a_p/√p):         %.3f ± %.3f               ║\n",ad+0.5,cd);
    printf("╚═══════════════════════════════════════════════════════════════╝\n");

    return 0;
}
