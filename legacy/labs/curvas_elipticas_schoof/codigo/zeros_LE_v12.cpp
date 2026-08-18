// zeros_LE_v12.cpp — AFE (Approximate Functional Equation) for L(E,s) zeros
// Curve: y²=x³+7 (secp256k1, LMFDB 21168.ce2)
// N=21168, ε=+1, rank 0, CM disc=-3
//
// Key insight: AFE needs only ~√N ≈ 146 terms (vs 8000 in theta/Mellin)
// and converges at any height γ on the critical line.
//
// AFE formula:
//   L(E,s) = Σ a_n/n^s · V(s, 2πn/√N) + ε·(Γ(2-s)/Γ(s))·(√N/2π)^{2-2s} · Σ a_n/n^{2-s} · V(2-s, 2πn/√N)
// where V(s,x) = (1/2πi) ∫ Γ(s+w)/Γ(s) · x^{-w} dw/w  (incomplete gamma ratio)
//
// g++ -O3 -march=native -std=c++17 -o zeros_LE_v12 zeros_LE_v12.cpp
#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <complex>
#include <algorithm>
#include <chrono>
#include <random>
using namespace std;
typedef long long i64;
typedef __int128_t i128;
typedef complex<double> C;

// ═══════════════════════════════════════════════════════
// MODULAR ARITHMETIC
// ═══════════════════════════════════════════════════════

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}

i64 sqrtmod(i64 n, i64 p) {
    n = ((n % p) + p) % p;
    if (n == 0) return 0;
    if (powmod(n, (p - 1) / 2, p) != 1) return -1;
    if (p % 4 == 3) return powmod(n, (p + 1) / 4, p);
    i64 q = p - 1, s = 0;
    while (q % 2 == 0) { q /= 2; s++; }
    i64 z = 2;
    while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
    i64 M = s, c = powmod(z, q, p), t = powmod(n, q, p), R = powmod(n, (q + 1) / 2, p);
    while (true) {
        if (t == 1) return R;
        i64 i = 1; i64 tmp = (i64)(((i128)t * t) % p);
        while (tmp != 1) { tmp = (i64)(((i128)tmp * tmp) % p); i++; }
        i64 bb = c;
        for (i64 j = 0; j < M - i - 1; j++) bb = (i64)(((i128)bb * bb) % p);
        M = i; c = (i64)(((i128)bb * bb) % p);
        t = (i64)(((i128)t * c) % p); R = (i64)(((i128)R * bb) % p);
    }
}

// ═══════════════════════════════════════════════════════
// CORNACCHIA + CM ENGINE
// ═══════════════════════════════════════════════════════

struct EisInt { i64 A, B; };

EisInt cornacchia_primary(i64 p) {
    if (p % 3 != 1) return {0, 0};
    i64 exp = (p - 1) / 3;
    i64 omega = 0;
    for (i64 g = 2; g < p; g++) {
        i64 w = powmod(g, exp, p);
        if (w != 1) { omega = w; break; }
    }
    if (omega == 0) return {0, 0};
    i64 r = (i64)(((i128)2 * omega + 1) % p);
    if (r % 2 == 0) r = p - r;
    i64 a = 2 * p, b = r;
    while ((i128)b * b >= (i128)4 * p) { i64 t = a % b; a = b; b = t; }
    i64 u = b;
    i64 rem = (i64)((i128)4 * p - (i128)u * u);
    if (rem % 3 != 0) return {0, 0};
    i64 v2 = rem / 3;
    i64 v = (i64)round(sqrt((double)v2));
    while (v > 0 && v * v > v2) v--;
    while ((i64)((i128)(v + 1) * (v + 1)) <= v2) v++;
    if (v * v != v2) return {0, 0};
    i64 AA = (u + v) / 2, BB = v;
    if (AA * AA - AA * BB + BB * BB != p) return {0, 0};
    EisInt assocs[6] = {
        {AA, BB}, {-AA, -BB}, {-BB, AA - BB}, {BB, BB - AA}, {BB - AA, -AA}, {AA - BB, AA}
    };
    for (auto& ai : assocs) {
        i64 am = ((ai.A % 3) + 3) % 3, bm = ((ai.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return ai;
    }
    return {0, 0};
}

struct JPoint { i64 X, Y, Z; };

JPoint jac_dbl(JPoint P, i64 bv, i64 p) {
    if (P.Z == 0) return P;
    i64 YY = (i64)(((i128)P.Y * P.Y) % p);
    i64 S = (i64)((4 * (i128)P.X % p * YY) % p);
    i64 MM = (i64)((3 * (i128)P.X % p * P.X) % p);
    i64 X3 = (i64)(((i128)MM * MM - 2 * S) % p); if (X3 < 0) X3 += p;
    i64 YYYY = (i64)(((i128)YY * YY) % p);
    i64 Y3 = (i64)(((i128)MM * ((S - X3 + p) % p) - 8 * YYYY % p) % p); if (Y3 < 0) Y3 += p;
    i64 Z3 = (i64)((2 * (i128)P.Y % p * P.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_add(JPoint P, JPoint Q, i64 bv, i64 p) {
    if (P.Z == 0) return Q;
    if (Q.Z == 0) return P;
    i64 Z1Z1 = (i64)(((i128)P.Z * P.Z) % p);
    i64 Z2Z2 = (i64)(((i128)Q.Z * Q.Z) % p);
    i64 U1 = (i64)(((i128)P.X * Z2Z2) % p);
    i64 U2 = (i64)(((i128)Q.X * Z1Z1) % p);
    i64 S1 = (i64)(((i128)P.Y * Q.Z % p * Z2Z2) % p);
    i64 S2 = (i64)(((i128)Q.Y * P.Z % p * Z1Z1) % p);
    i64 H = (U2 - U1 + p) % p;
    i64 R = (S2 - S1 + p) % p;
    if (H == 0) { return (R == 0) ? jac_dbl(P, bv, p) : JPoint{1, 1, 0}; }
    i64 HH = (i64)(((i128)H * H) % p);
    i64 HHH = (i64)(((i128)HH * H) % p);
    i64 V = (i64)(((i128)U1 * HH) % p);
    i64 X3 = (i64)(((i128)R * R - HHH - 2 * V % p) % p); if (X3 < 0) X3 += p;
    i64 Y3 = (i64)(((i128)R * ((V - X3 + p) % p) - (i128)S1 * HHH % p) % p); if (Y3 < 0) Y3 += p;
    i64 Z3 = (i64)(((i128)H * P.Z % p * Q.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_mul(i64 n, JPoint P, i64 bv, i64 p) {
    if (n == 0) return {1, 1, 0};
    if (n < 0) { P.Y = (p - P.Y) % p; n = -n; }
    JPoint R = {1, 1, 0};
    while (n > 0) { if (n & 1) R = jac_add(R, P, bv, p); P = jac_dbl(P, bv, p); n >>= 1; }
    return R;
}

i64 cm_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0;
    if (D % p == 0) return 0;
    EisInt pi = cornacchia_primary(p);
    if (pi.A == 0 && pi.B == 0) return 0;
    i64 A = pi.A, B = pi.B;
    i64 traces[3] = { 2*A - B, A + B, 2*B - A };
    vector<i64> cands;
    i64 hasse = 2 * (i64)ceil(sqrt((double)p));
    for (int i = 0; i < 3; i++) {
        if (abs(traces[i]) <= hasse) {
            bool d1 = false, d2 = false;
            for (i64 c : cands) { if (c == traces[i]) d1 = true; if (c == -traces[i]) d2 = true; }
            if (!d1) cands.push_back(traces[i]);
            if (!d2) cands.push_back(-traces[i]);
        }
    }
    if (cands.size() == 1) return cands[0];
    if (cands.empty()) return 0;
    {
        i64 Dmod = ((D % p) + p) % p;
        i64 leg = powmod(Dmod, (p - 1) / 2, p);
        i64 target_mod3 = (leg == 1) ? 2 : 1;
        vector<i64> filtered;
        for (i64 c : cands) { i64 cm3 = ((c % 3) + 3) % 3; if (cm3 == target_mod3) filtered.push_back(c); }
        if (!filtered.empty()) cands = filtered;
    }
    if (cands.size() == 1) return cands[0];
    i64 Dmod = ((D % p) + p) % p;
    mt19937_64 rng(p ^ (D * 31));
    for (int pt = 0; pt < 8 && cands.size() > 1; pt++) {
        JPoint P = {1, 1, 0};
        for (int tries = 0; tries < 100; tries++) {
            i64 x = (pt == 0 && tries == 0) ? 1 : (i64)(rng() % (p - 1)) + 1;
            i64 rhs = (i64)(((i128)x * x % p * x + Dmod) % p);
            if (rhs == 0) continue;
            i64 y = sqrtmod(rhs, p);
            if (y < 0) continue;
            P = {x, y, 1}; break;
        }
        if (P.Z == 0) continue;
        vector<i64> surv;
        for (i64 c : cands) { if (jac_mul(p + 1 - c, P, Dmod, p).Z == 0) surv.push_back(c); }
        if (!surv.empty()) cands = surv;
    }
    return cands[0];
}

// ═══════════════════════════════════════════════════════
// COMPLEX GAMMA (Lanczos, 15-digit precision)
// ═══════════════════════════════════════════════════════

C lngamma(C z) {
    static const double c[] = {0.99999999999980993, 676.5203681218851, -1259.1392167224028,
        771.32342877765313, -176.61502916214059, 12.507343278686905,
        -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7};
    if (z.real() < 0.5) return log(M_PI / sin(M_PI * z)) - lngamma(1.0 - z);
    z -= 1.0; C x = c[0]; for (int i = 1; i < 9; i++) x += c[i] / (z + (double)i);
    C t = z + 7.5;
    return 0.5 * log(2.0 * M_PI) + (z + 0.5) * log(t) - t + log(x);
}

C cgamma(C z) { return exp(lngamma(z)); }

// ═══════════════════════════════════════════════════════
// INCOMPLETE GAMMA RATIO V(s, x) for AFE
// ═══════════════════════════════════════════════════════
// V(s, x) = Γ(s, x) / Γ(s) where Γ(s, x) = ∫_x^∞ t^{s-1} e^{-t} dt
// For the AFE: V(s, x) = (1/Γ(s)) ∫_x^∞ t^{s-1} e^{-t} dt
// Computed via continued fraction for large x (Lentz's method)

C upper_gamma_cf(C s, C x, int maxiter = 200) {
    // Γ(s, x) via Lentz continued fraction: a_0/(b_0+ a_1/(b_1+ ...))
    // CF: Γ(s,x) = x^s · e^{-x} · (1/(x+1-s- 1·(1-s)/(x+3-s- 2·(2-s)/(x+5-s- ...))))
    // Using the standard CF representation
    C f = C(1e-30, 0); // tiny
    C Cf = f, Df = C(0, 0);
    
    // Lentz: b_0 = x+1-s, a_1 = 1, a_{2k} = k, a_{2k+1} = k-s, b_n = x+n*2+1-s... 
    // Actually, let's use the simpler series/CF from DLMF 8.9.2
    // Γ(s,x) = x^{s-1} e^{-x} · CF where CF = 1/(1+ (1-s)/(x+1+ 1/(1+ (2-s)/(x+1+ ...))))
    
    // More practical: use the well-known CF
    // Γ(s,x) = e^{-x} x^s · 1/(x + 1-s - 1(1-s)/(x+3-s - 2(2-s)/(x+5-s - ...)))
    
    // Simplified Lentz for: Γ(s,x)/e^{-x}/x^{s-1} = 1/(x + (1-s)/(1 + 1/(x + (2-s)/(1 + 2/(x + ...)))))
    // Actually let's just use a well-tested version:
    
    // Standard CF (Numerical Recipes / DLMF 8.9.2):
    // Γ(s,x) = e^{-x} x^s · (1/(x+1-s+) 1·(1-s)/(x+3-s+) 2·(2-s)/(x+5-s+) ...)
    // using modified Lentz's algorithm
    
    C b = x + 1.0 - s;
    C c = C(1.0/1e-30, 0);
    C d = 1.0 / b;
    C h = d;
    
    for (int n = 1; n <= maxiter; n++) {
        C an = -(double)n * ((double)n - s);
        b += 2.0;
        d = b + an * d;
        if (abs(d) < 1e-30) d = C(1e-30, 0);
        c = b + an / c;
        if (abs(c) < 1e-30) c = C(1e-30, 0);
        d = 1.0 / d;
        C delta = c * d;
        h *= delta;
        if (abs(delta - 1.0) < 1e-14) break;
    }
    
    return exp(-x + s * log(x)) * h;  // This is Γ(s, x)
}

C V_afe(C s, double x) {
    // V(s, x) = Γ(s, x) / Γ(s)
    if (x > 0.5) {
        C gamma_upper = upper_gamma_cf(s, C(x, 0));
        return gamma_upper / cgamma(s);
    } else {
        // For small x, use 1 - γ*(s,x)/Γ(s) where γ* is lower incomplete gamma
        // γ*(s,x) = x^s/s · M(1, s+1, -x) = x^s · Σ (-x)^k / (s(s+1)...(s+k)·k!)
        C sum(0, 0), term(1, 0);
        for (int k = 0; k < 100; k++) {
            sum += term / (s + (double)k);
            term *= -C(x, 0) / (double)(k + 1);
            if (abs(term) < 1e-16) break;
        }
        C lower_g = pow(C(x, 0), s) * sum;
        return 1.0 - lower_g / cgamma(s);
    }
}

// ═══════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════

int main() {
    setbuf(stdout, NULL);
    auto T0 = chrono::high_resolution_clock::now();

    const i64 D = 7;
    const int NN = 21168;
    const double eps = 1.0;
    const int NTERMS = 5000;   // more terms → better precision at high γ
    double sqrtN = sqrt((double)NN);

    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  ZEROS OF L(E,s) — AFE ENGINE (v12)                            ║\n");
    printf("║  Curve: y²=x³+7 (secp256k1, LMFDB 21168.ce2)                  ║\n");
    printf("║  N=%d, ε=+1, rank 0, CM disc=-3                             ║\n", NN);
    printf("║  Method: Approximate Functional Equation (~%d terms)          ║\n", NTERMS);
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    // [1] Sieve + CM engine for a_p
    printf("[1] Computing a_p for p ≤ %d via Motor CM...\n", NTERMS);
    vector<bool> isp(NTERMS + 1, true); isp[0] = isp[1] = false;
    for (int i = 2; i * i <= NTERMS; i++) if (isp[i]) for (int j = i * i; j <= NTERMS; j += i) isp[j] = false;

    vector<int> apt(NTERMS + 1, 0);
    for (int p = 2; p <= NTERMS; p++)
        if (isp[p]) apt[p] = (int)cm_ap(D, p);

    // [2] Build a_n multiplicatively
    printf("[2] Building a_n for n ≤ %d...\n", NTERMS);
    vector<double> an(NTERMS + 1, 0); an[1] = 1;
    vector<int> spf(NTERMS + 1, 0);
    for (int p = 2; p <= NTERMS; p++) { if (spf[p]) continue; for (int j = p; j <= NTERMS; j += p) if (!spf[j]) spf[j] = p; }

    auto is_bad = [](int p) { return p == 2 || p == 3 || p == 7; };

    for (int n = 2; n <= NTERMS; n++) {
        int p = spf[n], m = n, k = 0;
        while (m % p == 0) { m /= p; k++; }
        double apk;
        if (is_bad(p)) {
            apk = 0;
        } else {
            if (k == 1) apk = apt[p];
            else {
                double p2 = 1, p1 = apt[p];
                for (int i = 2; i <= k; i++) { double t = apt[p] * p1 - p * p2; p2 = p1; p1 = t; }
                apk = p1;
            }
        }
        an[n] = (m == 1) ? apk : apk * an[m];
    }

    printf("  a_1..a_20: ");
    for (int i = 1; i <= 20; i++) printf("%.0f ", an[i]);
    printf("\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("  Done in %.3fs\n", chrono::duration<double>(T1 - T0).count());

    // [3] AFE evaluation of L(E, s)
    // L(E,s) = S1(s) + ε · Λ_ratio(s) · S1(2-s)
    // S1(s) = Σ a_n/n^s · V(s, 2πn/√N)
    // Λ_ratio(s) = (√N/(2π))^{2-2s} · Γ(2-s)/Γ(s)
    
    auto eval_L_afe = [&](C s) -> C {
        double alpha = 2.0 * M_PI / sqrtN;
        
        // S1(s) = Σ a_n · n^{-s} · V(s, α·n)
        C S1(0, 0);
        for (int n = 1; n <= NTERMS; n++) {
            if (an[n] == 0) continue;
            double xn = alpha * n;
            C ns = exp(-s * log((double)n));
            C v = V_afe(s, xn);
            S1 += an[n] * ns * v;
        }
        
        // S2(s) = Σ a_n · n^{-(2-s)} · V(2-s, α·n)
        C s2 = 2.0 - s;
        C S2(0, 0);
        for (int n = 1; n <= NTERMS; n++) {
            if (an[n] == 0) continue;
            double xn = alpha * n;
            C ns = exp(-s2 * log((double)n));
            C v = V_afe(s2, xn);
            S2 += an[n] * ns * v;
        }
        
        // Λ_ratio = (√N/(2π))^{2-2s} · Γ(2-s) / Γ(s)
        C lambda_ratio = exp((2.0 - 2.0*s) * log(sqrtN / (2.0 * M_PI)) + lngamma(s2) - lngamma(s));
        
        return S1 + eps * lambda_ratio * S2;
    };

    // [3] L(E,1)
    printf("\n[3] L(E,1) via AFE = ");
    C L1 = eval_L_afe(C(1, 0));
    printf("%.15f + %.15fi  %s\n", L1.real(), L1.imag(),
           fabs(L1.real()) < 1e-10 ? "→ ZERO (rank ≥ 1)" : "→ NON-ZERO (rank 0)");

    // [4] Evaluate at LMFDB zeros
    double lmfdb_zeros[] = {
        0.8173126364220043, 1.329861266233467,  2.407403007941167,
        3.220306593318979,  3.766939207339082,  4.442376363190028,
        5.281461070328148,  5.913537243787103,  6.318360922404466,
        7.082395822335311,  7.911626493914281,  8.094540820215498,
        9.030382425377664,  9.351282134932699,  10.08589465851105,
        10.67727583602905,  11.19022839702959,  11.86615458193025,
        12.07490493598606,  13.04456432629155,  13.53035167367578,
        13.87541060919501,  14.29960615510944,  15.27170364430101,
        15.69466643980113,  15.98065439527006,  16.48224917100326,
        17.33868070532048,  17.71330648273974,  18.21323842381827,
        18.65110565880395,  19.28605426916888,  19.69035760686816
    };
    int n_lmfdb = 33;
    printf("\n[4] |L(E,1+iγ)| at LMFDB zeros (AFE):\n");
    printf("    %-20s  %12s  %s\n", "LMFDB γ", "|L|", "Status");
    for (int i = 0; i < n_lmfdb; i++) {
        double v = abs(eval_L_afe(C(1, lmfdb_zeros[i])));
        printf("    %-20.16f  %12.4e  %s\n", lmfdb_zeros[i], v,
               v < 1e-8 ? "✓✓ EXACT" : v < 1e-4 ? "✓ ZERO" : v < 0.01 ? "~ NEAR" : "✗ MISS");
    }

    // [5] Full scan for zeros
    double T_MAX = 50.0;
    double dt = 0.01;  // fine grid for precision
    printf("\n[5] Scanning for zeros, t ∈ [0, %.0f], dt=%.2f...\n", T_MAX, dt);
    auto T2 = chrono::high_resolution_clock::now();
    int nt = (int)(T_MAX / dt) + 1;
    vector<double> absLv(nt), tv(nt);
    for (int i = 0; i < nt; i++) {
        tv[i] = i * dt;
        absLv[i] = abs(eval_L_afe(C(1, tv[i])));
    }
    auto T3 = chrono::high_resolution_clock::now();
    printf("  %d pts in %.1fs\n", nt, chrono::duration<double>(T3 - T2).count());

    struct Z { double t, v; };
    vector<Z> zeros;
    for (int i = 1; i < nt - 1; i++) {
        if (absLv[i] < absLv[i - 1] && absLv[i] < absLv[i + 1] && absLv[i] < 0.5) {
            double lo = tv[i - 1], hi = tv[i + 1], gr = (sqrt(5.0) - 1) / 2;
            for (int it = 0; it < 50; it++) {
                double d = hi - lo, t1 = hi - gr * d, t2 = lo + gr * d;
                if (abs(eval_L_afe(C(1, t1))) < abs(eval_L_afe(C(1, t2)))) hi = t2; else lo = t1;
            }
            double tz = (lo + hi) / 2;
            zeros.push_back({tz, abs(eval_L_afe(C(1, tz)))});
        }
    }
    sort(zeros.begin(), zeros.end(), [](auto& a, auto& b) { return a.t < b.t; });

    printf("\n  Found %d zero candidates:\n", (int)zeros.size());
    printf("  %-4s %-18s %12s  %s\n", "#", "γ", "|L|", "Quality");
    for (int i = 0; i < (int)zeros.size() && i < 80; i++) {
        const char* q = zeros[i].v < 1e-8 ? "★★★ EXACT" : zeros[i].v < 1e-4 ? "★★ GOOD" :
                        zeros[i].v < 0.01 ? "★ OK" : "? MARGINAL";
        printf("  %-4d %-18.14f  %10.2e  %s\n", i + 1, zeros[i].t, zeros[i].v, q);
    }

    // [6] Cross-validation with LMFDB
    printf("\n╔═══════════════════════════════════════════════════════════╗\n");
    printf("║  CROSS-VALIDATION: Our zeros vs LMFDB                    ║\n");
    printf("╚═══════════════════════════════════════════════════════════╝\n");
    printf("%-4s %-18s %-18s %-12s %-10s %s\n", "#", "LMFDB γ", "Our γ", "Error", "|L|", "Grade");
    int matched = 0;
    for (int i = 0; i < n_lmfdb; i++) {
        double best = 1e30; int bj = -1;
        for (int j = 0; j < (int)zeros.size(); j++) {
            double e = fabs(zeros[j].t - lmfdb_zeros[i]); if (e < best) { best = e; bj = j; }
        }
        if (bj >= 0 && best < 0.15) {
            const char* g = best < 0.001 ? "✓✓✓ EXACT" : best < 0.01 ? "✓✓ GOOD" : best < 0.05 ? "✓ OK" : "~ FAIR";
            printf("%-4d %-18.14f %-18.14f %-12.8f %-10.2e %s\n",
                   i + 1, lmfdb_zeros[i], zeros[bj].t, best, zeros[bj].v, g);
            if (best < 0.1) matched++;
        } else {
            printf("%-4d %-18.14f %-18s\n", i + 1, lmfdb_zeros[i], "MISS");
        }
    }

    auto T4 = chrono::high_resolution_clock::now();
    printf("\n╔═══════════════════════════════════════════════════════════════════╗\n");
    printf("║  RESULT: %2d / %2d LMFDB zeros reproduced (AFE method)          ║\n", matched, n_lmfdb);
    printf("║  Total zeros found: %-3d (up to γ ≈ %.1f)                       ║\n",
           (int)zeros.size(), zeros.empty() ? 0 : zeros.back().t);
    printf("║  Total time: %.1fs                                               ║\n",
           chrono::duration<double>(T4 - T0).count());
    printf("╚═══════════════════════════════════════════════════════════════════╝\n");
    return 0;
}
