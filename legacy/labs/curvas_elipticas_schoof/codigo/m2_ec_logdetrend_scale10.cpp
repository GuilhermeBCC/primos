// m2_ec_logdetrend_scale10.cpp
// CM Point Counting for y²=x³+7 up to 10^10 using algebraic formula
// S_det(X) = S2(X) - mu*pi(X)
// Fits theta in |S_det| ~ X^theta / sqrt(ln X)
//
// Compile: g++ -O3 -march=native -std=c++17 -o m2_scale10.exe m2_ec_logdetrend_scale10.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;

typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) {
        if (e & 1) r = (i64)(((i128)r * b) % m);
        b = (i64)(((i128)b * b) % m);
        e >>= 1;
    }
    return r;
}

struct EisInt { i64 A, B; };

EisInt cornacchia_primary(i64 p) {
    if (p % 3 != 1) return {0, 0};

    // Find cube root of unity mod p
    i64 exp = (p - 1) / 3;
    i64 omega = 0;
    for (i64 g = 2; g < p; g++) {
        i64 w = powmod(g, exp, p);
        if (w != 1) { omega = w; break; }
    }
    if (omega == 0) return {0, 0};

    i64 r = (2 * omega + 1) % p;
    if (r < 0) r += p;
    if (r % 2 == 0) r = p - r;

    // Euclidean algorithm
    i64 a = 2 * p, b = r;
    i64 limit = 4 * p;
    while ((i128)b * b >= limit) {
        i64 t = a % b;
        a = b;
        b = t;
    }

    i64 u = b;
    i64 rem = 4 * p - u * u;
    if (rem % 3 != 0) return {0, 0};
    i64 v2 = rem / 3;
    i64 v = (i64)round(sqrt((double)v2));
    if (v * v != v2) return {0, 0};

    i64 A = (u + v) / 2, B = v;
    if (A * A - A * B + B * B != p) return {0, 0};

    EisInt assocs[6] = {
        {A, B}, {-A, -B},
        {-B, A - B}, {B, B - A},
        {B - A, -A}, {A - B, A}
    };
    for (auto& assoc : assocs) {
        i64 am = ((assoc.A % 3) + 3) % 3;
        i64 bm = ((assoc.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return assoc;
    }
    return {0, 0};
}

i64 compute_ap_algebraic(i64 p, i64 D = 7) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0;
    if (p == D) return 0; // ramified
    
    EisInt pi = cornacchia_primary(p);
    if (pi.A == 0 && pi.B == 0) return 0;
    
    i64 pi_a = pi.A, pi_b = pi.B;
    
    i64 pi_b_inv = powmod(pi_b, p - 2, p);
    i64 w0 = (-pi_a % p) * pi_b_inv % p;
    if (w0 < 0) w0 += p;
    
    i64 g = powmod(4 * D, (p - 1) / 6, p);
    
    i64 cu = 0, cv = 0;
    i64 w0_2 = w0 * w0 % p;
    if (g == 1) {
        cu = 1; cv = 0;
    } else if (g == (1 + w0) % p) {
        cu = 1; cv = 1;
    } else if (g == w0) {
        cu = 0; cv = 1;
    } else if (g == p - 1) {
        cu = -1; cv = 0;
    } else if (g == w0_2) {
        cu = -1; cv = -1;
    } else if (g == (p - w0) % p) {
        cu = 0; cv = -1;
    } else {
        return 0;
    }
    
    i64 conj_a = pi_a - pi_b;
    i64 conj_b = -pi_b;
    
    i64 ru = conj_a * cu - conj_b * cv;
    i64 rv = conj_a * cv + conj_b * cu - conj_b * cv;
    
    return -(2 * ru - rv);
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    const i64 MAX_P = 10000000000LL; // 10^10
    
    printf("============================================================\n");
    printf("  M2 SCALE 10: ALGEBRAIC Hecke Factorization method\n");
    printf("  Curva: y^2 = x^3 + 7 (secp256k1)\n");
    printf("  Escala: %.0e\n", (double)MAX_P);
    printf("============================================================\n\n");
    
    // Sieve setup para primos base
    i64 sqr = (i64)sqrt((double)MAX_P) + 2;
    vector<bool> ss(sqr + 1, true);
    ss[0] = ss[1] = false;
    for (i64 i = 2; i * i <= sqr; i++) {
        if (ss[i]) {
            for (i64 j = i * i; j <= sqr; j += i) ss[j] = false;
        }
    }
    vector<int> sp;
    for (i64 i = 2; i <= sqr; i++) {
        if (ss[i]) sp.push_back((int)i);
    }
    
    struct Sample { double X; double s2r; i64 pi_x; };
    vector<Sample> samples;
    vector<double> tgts;
    
    // Logarithmic sampling targets
    for (int i = 0; i < 1500; i++) {
        double e = log10(500.0) + (log10((double)MAX_P) - log10(500.0)) * i / 1499.0;
        tgts.push_back(pow(10.0, e));
    }
    sort(tgts.begin(), tgts.end());
    
    int ns = 0;
    double S2 = 0;
    i64 tp = 0;
    
    // Primos pequenos (base)
    for (int p : sp) {
        i64 ap = compute_ap_algebraic(p);
        S2 += ap / sqrt((double)p);
        tp++;
        while (ns < (int)tgts.size() && (double)p >= tgts[ns]) {
            samples.push_back({(double)p, S2, tp});
            ns++;
        }
    }
    
    // Segmented Sieve
    const i64 SEG = 1 << 20; // 1MB segment size
    vector<char> seg(SEG);
    i64 sc = 0;
    
    for (i64 lo = sqr + 1; lo <= MAX_P; lo += SEG) {
        i64 hi = min(lo + SEG - 1, MAX_P);
        i64 len = hi - lo + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        
        for (int s : sp) {
            i64 st = ((lo + s - 1) / s) * s;
            if (st == (i64)s) st += s;
            for (i64 j = st; j <= hi; j += s) {
                seg[j - lo] = 0;
            }
        }
        
        for (i64 i = 0; i < len; i++) {
            if (!seg[i]) continue;
            i64 p = lo + i;
            i64 ap = compute_ap_algebraic(p);
            S2 += ap / sqrt((double)p);
            tp++;
            
            while (ns < (int)tgts.size() && (double)p >= tgts[ns]) {
                samples.push_back({(double)p, S2, tp});
                ns++;
            }
        }
        
        sc++;
        if (sc % 1000 == 0) {
            auto tn = chrono::high_resolution_clock::now();
            double elapsed = chrono::duration<double>(tn - T0).count();
            double progress = 100.0 * hi / MAX_P;
            double eta = (progress > 0) ? (elapsed / progress) * (100.0 - progress) : 0;
            fprintf(stderr, "  %.1f%% | Primos: %lld | %.0fs (ETA: %.0fs)\n", progress, tp, elapsed, eta);
        }
    }
    
    printf("  Total: %lld primos, S2=%.2f (%.0fs)\n", tp, S2, chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
    
    // Deduplicate samples
    vector<Sample> us;
    for (int i = 0; i < (int)samples.size(); i++) {
        if (i > 0 && samples[i].X == samples[i - 1].X) continue;
        us.push_back(samples[i]);
    }
    samples = us;
    printf("  %d amostras logaritmicas coletadas.\n\n", (int)samples.size());
    
    double mu = S2 / tp;
    printf("  mu = %.8f\n\n", mu);
    
    // Build detrended series: S_det = S2 - mu*pi(X)
    struct DS { double X; double sdet; double lnX; };
    vector<DS> ds;
    for (auto& s : samples) {
        double det = s.s2r - mu * (double)s.pi_x;
        ds.push_back({s.X, det, log(s.X)});
    }
    
    // Print window statistics (M2 and Log-log)
    struct Win { double lo, hi; const char* nm; };
    Win wins[] = {
        {5e2, 5e3, "[500, 5K]"},
        {5e3, 5e4, "[5K, 50K]"},
        {5e4, 5e5, "[50K, 500K]"},
        {5e5, 5e6, "[500K, 5M]"},
        {5e6, 5e7, "[5M, 50M]"},
        {5e7, 5e8, "[50M, 500M]"},
        {5e8, 5e9, "[500M, 5G]"},
        {5e9, 1e10, "[5G, 10G]"}
    };
    int NW = 8;
    
    printf("  === M2 MODIFICADO: S_det^2 * ln(X) / X^{2a} ===\n");
    double als[] = {0.20, 0.30, 0.35, 0.40, 0.45, 0.50, 0.55, 0.60};
    int NA = 8;
    printf("  %-12s", "Janela");
    for (int i = 0; i < NA; i++) printf(" a=%.2f", als[i]);
    printf("  n\n");
    for (int wi = 0; wi < NW; wi++) {
        double M[8] = {};
        int c = 0;
        for (auto& s : ds) {
            if (s.X < wins[wi].lo || s.X > wins[wi].hi) continue;
            for (int i = 0; i < NA; i++) {
                M[i] += s.sdet * s.sdet * s.lnX / pow(s.X, 2 * als[i]);
            }
            c++;
        }
        printf("  %-12s", wins[wi].nm);
        for (int i = 0; i < NA; i++) {
            if (c > 0) M[i] /= c;
            printf(" %7.2f", M[i]);
        }
        printf(" %3d\n", c);
    }
    
    // Global log-log fit
    double sx = 0, sy = 0, sxx = 0, sxy = 0;
    int nn = 0;
    for (auto& s : ds) {
        if (fabs(s.sdet) < 1e-10 || s.X < 1000) continue;
        double lx = log(s.X), ly = log(fabs(s.sdet));
        sx += lx; sy += ly; sxx += lx * lx; sxy += lx * ly;
        nn++;
    }
    double slope_global = (nn * sxy - sx * sy) / (nn * sxx - sx * sx);
    
    // Corrected theta fit: log|S_det| = theta * log(X) - 0.5 * log(ln X) + C
    sx = sy = sxx = sxy = 0;
    nn = 0;
    for (auto& s : ds) {
        if (fabs(s.sdet) < 1e-10 || s.X < 1000) continue;
        double x = log(s.X), y = log(fabs(s.sdet)) + 0.5 * log(log(s.X));
        sx += x; sy += y; sxx += x * x; sxy += x * y;
        nn++;
    }
    double theta_corrected = (nn * sxy - sx * sy) / (nn * sxx - sx * sx);
    
    printf("\n============================================================\n");
    printf("  RESULTADO FINAL (Escala 10^10)\n");
    printf("============================================================\n");
    printf("  theta_log-log_global = %.6f (slope direto)\n", slope_global);
    printf("  theta_corrigido      = %.6f (com sqrt(lnX) de Kummer)\n", theta_corrected);
    printf("  theta_Riemann (ref)  = 0.503000\n");
    printf("============================================================\n");
    printf("Tempo total de execucao: %.1fs\n", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
    
    return 0;
}
