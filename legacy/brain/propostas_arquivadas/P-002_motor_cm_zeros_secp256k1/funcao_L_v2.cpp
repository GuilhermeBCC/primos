/**
 * FUNÇÃO-L v2: Motor CM O(log³ p) + Euler Product + Zero Search
 *
 * Curva: y² = x³ + D (CM disc -3, default D=7 = secp256k1)
 *
 * Compilar: g++ -O3 -march=native -std=c++17 -o funcao_L_v2 funcao_L_v2.cpp
 * Uso:      ./funcao_L_v2 [MAX_P] [D]
 *           MAX_P = upper bound on primes (default 10,000,000)
 *           D     = curve parameter (default 7)
 */
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
#include <random>
#include <algorithm>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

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
        i64 b = c;
        for (i64 j = 0; j < M - i - 1; j++) b = (i64)(((i128)b * b) % p);
        M = i; c = (i64)(((i128)b * b) % p);
        t = (i64)(((i128)t * c) % p); R = (i64)(((i128)R * b) % p);
    }
}

// ═══════════════════════════════════════════════════════
// CORNACCHIA (Euclidean) — O(log² p)
// Decompose p = A² - AB + B² via 4p = u² + 3v²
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
    while ((i128)b * b >= (i128)4 * p) {
        i64 t = a % b; a = b; b = t;
    }

    i64 u = b;
    i64 rem = (i64)((i128)4 * p - (i128)u * u);
    if (rem % 3 != 0) return {0, 0};
    i64 v2 = rem / 3;
    i64 v = (i64)round(sqrt((double)v2));
    while (v > 0 && v * v > v2) v--;
    while ((i64)((i128)(v + 1) * (v + 1)) <= v2) v++;
    if (v * v != v2) return {0, 0};

    i64 A = (u + v) / 2, B = v;
    if (A * A - A * B + B * B != p) return {0, 0};

    EisInt assocs[6] = {
        {A, B}, {-A, -B},
        {-B, A - B}, {B, B - A},
        {B - A, -A}, {A - B, A}
    };
    for (auto& aa : assocs) {
        i64 am = ((aa.A % 3) + 3) % 3, bm = ((aa.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return aa;
    }
    return {0, 0};
}

// ═══════════════════════════════════════════════════════
// JACOBIAN EC ARITHMETIC: y² = x³ + D (a=0)
// ═══════════════════════════════════════════════════════

struct JPoint { i64 X, Y, Z; };

JPoint jac_dbl(JPoint P, i64 b, i64 p) {
    if (P.Z == 0) return P;
    i64 YY = (i64)(((i128)P.Y * P.Y) % p);
    i64 S = (i64)((4 * (i128)P.X % p * YY) % p);
    i64 M = (i64)((3 * (i128)P.X % p * P.X) % p);
    i64 X3 = (i64)(((i128)M * M - 2 * S) % p); if (X3 < 0) X3 += p;
    i64 YYYY = (i64)(((i128)YY * YY) % p);
    i64 Y3 = (i64)(((i128)M * ((S - X3 + p) % p) - 8 * YYYY % p) % p); if (Y3 < 0) Y3 += p;
    i64 Z3 = (i64)((2 * (i128)P.Y % p * P.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_add(JPoint P, JPoint Q, i64 b, i64 p) {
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
    if (H == 0) { return (R == 0) ? jac_dbl(P, b, p) : JPoint{1, 1, 0}; }
    i64 HH = (i64)(((i128)H * H) % p);
    i64 HHH = (i64)(((i128)HH * H) % p);
    i64 V = (i64)(((i128)U1 * HH) % p);
    i64 X3 = (i64)(((i128)R * R - HHH - 2 * V % p) % p); if (X3 < 0) X3 += p;
    i64 Y3 = (i64)(((i128)R * ((V - X3 + p) % p) - (i128)S1 * HHH % p) % p); if (Y3 < 0) Y3 += p;
    i64 Z3 = (i64)(((i128)H * P.Z % p * Q.Z) % p);
    return {X3, Y3, Z3};
}

JPoint jac_mul(i64 n, JPoint P, i64 b, i64 p) {
    if (n == 0) return {1, 1, 0};
    if (n < 0) { P.Y = (p - P.Y) % p; n = -n; }
    JPoint R = {1, 1, 0};
    while (n > 0) {
        if (n & 1) R = jac_add(R, P, b, p);
        P = jac_dbl(P, b, p);
        n >>= 1;
    }
    return R;
}

// ═══════════════════════════════════════════════════════
// CM ENGINE: Legendre mod-3 filter + point elimination
// ═══════════════════════════════════════════════════════

i64 cm_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0;
    if (D % p == 0) return 0; // bad reduction (additive)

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

    // Phase 1: Legendre mod-3 filter
    // a_p ≡ -Legendre(D, p) mod 3  (since x→x³ is 3-to-1 on Fp*)
    {
        i64 Dmod = ((D % p) + p) % p;
        i64 leg = powmod(Dmod, (p - 1) / 2, p);
        i64 target_mod3 = (leg == 1) ? 2 : 1;

        vector<i64> filtered;
        for (i64 c : cands) {
            i64 cmod3 = ((c % 3) + 3) % 3;
            if (cmod3 == target_mod3) filtered.push_back(c);
        }
        if (!filtered.empty()) cands = filtered;
    }
    if (cands.size() == 1) return cands[0];

    // Phase 2: Point elimination
    i64 Dmod = ((D % p) + p) % p;
    const int MAX_POINTS = 8;
    mt19937_64 rng(p ^ (D * 31));

    for (int pt = 0; pt < MAX_POINTS && cands.size() > 1; pt++) {
        JPoint P = {1, 1, 0};
        for (int tries = 0; tries < 100; tries++) {
            i64 x;
            if (pt == 0 && tries == 0) x = 1;
            else x = (i64)(rng() % (p - 1)) + 1;
            i64 rhs = (i64)(((i128)x * x % p * x + Dmod) % p);
            if (rhs == 0) continue;
            i64 y = sqrtmod(rhs, p);
            if (y < 0) continue;
            P = {x, y, 1};
            break;
        }
        if (P.Z == 0) continue;

        vector<i64> survivors;
        for (i64 c : cands) {
            i64 N = p + 1 - c;
            JPoint R = jac_mul(N, P, Dmod, p);
            if (R.Z == 0) survivors.push_back(c);
        }
        if (!survivors.empty()) cands = survivors;
    }
    return cands[0];
}

// ═══════════════════════════════════════════════════════
// SIEVE
// ═══════════════════════════════════════════════════════

vector<int> primes;

void sieve(int limit) {
    vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (int i = 2; (long long)i * i <= limit; i++)
        if (is_p[i]) for (int j = i * i; j <= limit; j += i) is_p[j] = false;
    for (int i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back(i);
}

// ═══════════════════════════════════════════════════════
// L-FUNCTION: Euler product
// ═══════════════════════════════════════════════════════

// L(E, s) for s real
double L_real(const vector<int>& ap, double s, int max_idx = -1) {
    if (max_idx < 0) max_idx = (int)ap.size();
    double logL = 0;
    for (int i = 0; i < max_idx; i++) {
        int p = primes[i];
        double ps = pow((double)p, -s);
        double eps = (i64)7 % p == 0 ? 0.0 : 1.0; // ε=0 for bad primes
        double factor = 1.0 - ap[i] * ps + eps * p * ps * ps;
        if (factor > 0) logL -= log(factor);
        else logL -= log(fabs(factor));
    }
    return exp(logL);
}

// L(E, σ + it) → (Re, Im)
void L_complex(const vector<int>& ap, double sigma, double t,
               double &reL, double &imL, i64 D_param) {
    double re_sum = 0, im_sum = 0;
    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        double logp = log((double)p);
        double p_neg_sigma = pow((double)p, -sigma);
        double eps = (D_param % p == 0) ? 0.0 : 1.0;
        double p_1_2sigma = eps * pow((double)p, 1.0 - 2.0 * sigma);

        double cos_tlogp = cos(t * logp);
        double sin_tlogp = sin(t * logp);

        double re_ps = p_neg_sigma * cos_tlogp;
        double im_ps = -p_neg_sigma * sin_tlogp;

        double re_p12s = p_1_2sigma * cos(2 * t * logp);
        double im_p12s = -p_1_2sigma * sin(2 * t * logp);

        double re_f = 1.0 - ap[i] * re_ps + re_p12s;
        double im_f = -ap[i] * im_ps + im_p12s;

        double abs_f = sqrt(re_f * re_f + im_f * im_f);
        if (abs_f < 1e-15) continue;
        re_sum -= log(abs_f);
        im_sum -= atan2(im_f, re_f);
    }
    double magnitude = exp(re_sum);
    reL = magnitude * cos(im_sum);
    imL = magnitude * sin(im_sum);
}

// ═══════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════

int main(int argc, char** argv) {
    int MAX_P = 10000000; // default 10M
    i64 D = 7;            // default secp256k1

    if (argc > 1) MAX_P = atoi(argv[1]);
    if (argc > 2) D = atoll(argv[2]);

    auto t0 = chrono::high_resolution_clock::now();

    // ── Sieve ──
    fprintf(stderr, "Crivando primos até %d...\n", MAX_P);
    sieve(MAX_P);
    auto t1 = chrono::high_resolution_clock::now();
    double sieve_ms = chrono::duration<double, milli>(t1 - t0).count();
    fprintf(stderr, "  %d primos encontrados (%.1f ms)\n", (int)primes.size(), sieve_ms);

    // ── Compute a_p ──
    fprintf(stderr, "Calculando a_p via Motor CM [O(log³ p)]...\n");
    vector<int> ap(primes.size());
    int n_split = 0, n_inert = 0, n_bad = 0;

    for (int i = 0; i < (int)primes.size(); i++) {
        int p = primes[i];
        ap[i] = (int)cm_ap(D, p);
        if (p % 3 == 1 && D % p != 0) n_split++;
        else if (p % 3 == 2) n_inert++;
        else n_bad++;

        if ((i + 1) % 100000 == 0)
            fprintf(stderr, "  %d/%d primos (%d%%)\n", i + 1, (int)primes.size(),
                    (int)(100.0 * (i + 1) / primes.size()));
    }
    auto t2 = chrono::high_resolution_clock::now();
    double ap_ms = chrono::duration<double, milli>(t2 - t1).count();
    fprintf(stderr, "  Pronto! Split=%d Inert=%d Bad=%d (%.1f ms, %.4f ms/primo)\n",
            n_split, n_inert, n_bad, ap_ms, ap_ms / primes.size());

    // ═══════════════════════════════════════════
    // OUTPUT
    // ═══════════════════════════════════════════

    printf("╔══════════════════════════════════════════════════════════════╗\n");
    printf("║  FUNÇÃO-L de y² = x³ + %lld  (CM disc -3)                  ║\n", D);
    printf("║  Motor CM: Cornacchia Euclidiano + Legendre mod 3          ║\n");
    printf("║  %d primos (até p = %d)                              ║\n",
           (int)primes.size(), primes.back());
    printf("╚══════════════════════════════════════════════════════════════╝\n\n");

    printf("Timing: sieve %.1fs, a_p %.1fs (%.4f ms/primo)\n\n",
           sieve_ms / 1000, ap_ms / 1000, ap_ms / primes.size());

    // ── Part 1: Convergência de L(E, 1) ──
    printf("═══ CONVERGÊNCIA DE L(E, s=1) ═══\n\n");
    printf("  Primos até      L(E,1)         Δ relativo\n");
    printf("  ─────────────  ─────────────  ──────────\n");

    double prevL = 0;
    int limits[] = {100, 500, 1000, 5000, 10000, 50000, 100000,
                    500000, 1000000, 5000000, 10000000};
    for (int lim : limits) {
        if (lim > MAX_P) break;
        // find index
        int idx = (int)(lower_bound(primes.begin(), primes.end(), lim + 1) - primes.begin());
        double L = L_real(ap, 1.0, idx);
        double delta = prevL > 0 ? fabs(L - prevL) / prevL * 100 : 0;
        printf("  %10d     %12.8f    %7.4f%%\n", lim, L, delta);
        prevL = L;
    }

    // ── Part 2: L(E, s) para vários s ──
    printf("\n═══ L(E, s) PARA VÁRIOS s ═══\n\n");
    printf("  s       L(E,s)\n");
    printf("  ─────  ─────────────\n");
    for (double s = 0.5; s <= 3.01; s += 0.25) {
        double L = L_real(ap, s);
        printf("  %.2f   %12.8f\n", s, L);
    }

    // ── Part 3: Zeros na linha crítica ──
    printf("\n═══ ZEROS DE L(E, 1+it) — LINHA CRÍTICA ═══\n\n");
    printf("  Varrendo t ∈ [0, 100] com passo 0.005...\n\n");
    printf("  t             Re(L)        Im(L)        |L|\n");
    printf("  ──────────  ──────────  ──────────  ──────────\n");

    double prev_re = 0;
    vector<double> zeros_t;

    for (double t = 0.005; t <= 100.0; t += 0.005) {
        double reL, imL;
        L_complex(ap, 1.0, t, reL, imL, D);

        if (t > 0.01 && prev_re * reL < 0) {
            // Bisection refinement
            double lo = t - 0.005, hi = t;
            double lo_re = prev_re;
            for (int iter = 0; iter < 60; iter++) {
                double mid = (lo + hi) / 2;
                double re_mid, im_mid;
                L_complex(ap, 1.0, mid, re_mid, im_mid, D);
                if (lo_re * re_mid < 0) hi = mid;
                else { lo = mid; lo_re = re_mid; }
            }
            double t_z = (lo + hi) / 2;
            double re_z, im_z;
            L_complex(ap, 1.0, t_z, re_z, im_z, D);
            double abs_z = sqrt(re_z * re_z + im_z * im_z);
            printf("  %10.6f  %10.2e  %10.2e  %10.2e", t_z, re_z, im_z, abs_z);
            if (abs_z < 0.5) {
                printf("  ← ZERO");
                zeros_t.push_back(t_z);
            }
            printf("\n");
        }
        prev_re = reL;
    }
    printf("\n  %d zeros candidatos em [0, 100]\n", (int)zeros_t.size());

    // ── Part 4: Estatísticas Sato-Tate ──
    printf("\n═══ DISTRIBUIÇÃO DE a_p/(2√p) — SATO-TATE ═══\n");
    printf("  (CM: deve ser UNIFORME, não semicircular)\n\n");

    const int NBINS = 20;
    int hist[NBINS] = {};
    int n_norm = 0;
    for (int i = 0; i < (int)primes.size(); i++) {
        if (primes[i] % 3 != 1 || ap[i] == 0) continue;
        double norm = ap[i] / (2.0 * sqrt(primes[i]));
        int bin = (int)((norm + 1.0) * (NBINS / 2));
        if (bin < 0) bin = 0;
        if (bin >= NBINS) bin = NBINS - 1;
        hist[bin]++;
        n_norm++;
    }

    printf("  Bin          Count    Density   Ideal(unif)\n");
    printf("  ──────────  ──────  ─────────  ──────────\n");
    double ideal_density = 1.0 / 2.0; // uniform on [-1,1]: density = 0.5
    for (int i = 0; i < NBINS; i++) {
        double lo = -1.0 + i * (2.0 / NBINS);
        double hi = lo + (2.0 / NBINS);
        double density = (double)hist[i] / n_norm / (2.0 / NBINS);
        printf("  [%+.1f,%+.1f)  %6d    %.4f      %.4f\n",
               lo, hi, hist[i], density, ideal_density);
    }

    // KS-like statistic
    double max_dev = 0;
    double cum = 0;
    for (int i = 0; i < NBINS; i++) {
        cum += (double)hist[i] / n_norm;
        double expected = (double)(i + 1) / NBINS;
        double dev = fabs(cum - expected);
        if (dev > max_dev) max_dev = dev;
    }
    printf("\n  KS-statistic (max |F_emp - F_unif|): %.6f\n", max_dev);
    printf("  (< 0.02 = excelente uniformidade)\n");

    // ── Part 5: Salvar dados ──
    char fname[256];
    snprintf(fname, sizeof(fname), "ap_D%lld_%dM.csv", D, MAX_P / 1000000);
    FILE* f = fopen(fname, "w");
    fprintf(f, "p,ap,p_mod3\n");
    for (int i = 0; i < (int)primes.size(); i++)
        fprintf(f, "%d,%d,%d\n", primes[i], ap[i], primes[i] % 3);
    fclose(f);
    fprintf(stderr, "Dados salvos em %s\n", fname);

    auto t3 = chrono::high_resolution_clock::now();
    double total_ms = chrono::duration<double, milli>(t3 - t0).count();
    printf("\n═══ TEMPO TOTAL: %.1f s ═══\n", total_ms / 1000);

    return 0;
}
