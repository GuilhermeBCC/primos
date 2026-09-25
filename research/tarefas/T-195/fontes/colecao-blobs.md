---
id: research.tarefas.T-195.fontes.colecao-blobs
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# T-195 — fontes integrais dos candidatos de 4dcad5c4

Gerado por `node research/tarefas/T-195/fontes/gerar-colecao.js`.
Cada secao contem todo o texto do blob historico, com CRLF normalizado para LF; a linha 1 do fonte e a primeira linha dentro do bloco de codigo. IDs e caminhos saem de `research/tarefas/T-184/fontes/indice-candidatos.txt`. Nenhum programa foi executado.
Blobs: 18. Bytes LF somados: 228832.


## d7b0e438bb86 — legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/funcao_L_v2.cpp (+1 copia(s) com o mesmo blob)

Blob Git: `d7b0e438bb86edc6618a23a2b9f2cccbaf26b3ab`. SHA-256 do texto LF: `217c8faee3a587d64a29594a6739cfadc8aca6e3a45e204b19ed7e5e39f9a65a`. Bytes LF: 18885.

````text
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
````

## 98ff0dbe2994 — legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/cm_engine.cpp (+2 copia(s) com o mesmo blob)

Blob Git: `98ff0dbe2994fe6ac227bd5f0f10941b2733721b`. SHA-256 do texto LF: `b423d73cdcde107abeb94142faaed04312d9713574dcf6e6c6c2b4e14f2eed7d`. Bytes LF: 13206.

````text
// cm_engine.cpp — CM Point Counting for y²=x³+D (disc=-3)
// Algorithm: Cornacchia → 6 candidates → eliminate via multiple point tests
// Complexity: O(√p + log³ p)
//
// g++ -O3 -march=native -std=c++17 -o cm_engine.exe cm_engine.cpp
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
#include <random>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

// Forward declaration
i64 count_ap(i64 D, i64 p);

i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = (i64)(((i128)r * b) % m); b = (i64)(((i128)b * b) % m); e >>= 1; }
    return r;
}
i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

// Tonelli-Shanks sqrt
i64 sqrtmod(i64 n, i64 p) {
    n = ((n % p) + p) % p;
    if (n == 0) return 0;
    if (powmod(n, (p - 1) / 2, p) != 1) return -1; // not QR
    if (p % 4 == 3) return powmod(n, (p + 1) / 4, p);
    i64 q = p - 1, s = 0;
    while (q % 2 == 0) { q /= 2; s++; }
    i64 z = 2;
    while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
    i64 M = s, c = powmod(z, q, p);
    i64 t = powmod(n, q, p), R = powmod(n, (q + 1) / 2, p);
    while (t != 1) {
        i64 i = 1, tmp = (i64)(((i128)t * t) % p);
        while (tmp != 1) { tmp = (i64)(((i128)tmp * tmp) % p); i++; }
        i64 b = c;
        for (i64 j = 0; j < M - i - 1; j++) b = (i64)(((i128)b * b) % p);
        M = i; c = (i64)(((i128)b * b) % p);
        t = (i64)(((i128)t * c) % p);
        R = (i64)(((i128)R * b) % p);
    }
    return R;
}

// ═══════════════════════════════════════════════════════
// CORNACCHIA (Euclidean) — O(log² p) instead of O(√p)
//
// For p ≡ 1 mod 3, decompose p = A² - AB + B² in Z[ω]
// via 4p = u² + 3v² using the Euclidean algorithm.
//
// Steps:
//   1. Find cube root of unity ω mod p:  g^{(p-1)/3}
//   2. √(-3) mod p = 2ω + 1
//   3. Euclidean reduction on (2p, r), stop at r² < 4p
//   4. Recover (A, B) from u = 2A-B, v = B
//   5. Normalize to primary: A ≡ 2, B ≡ 0 (mod 3)
// ═══════════════════════════════════════════════════════

struct EisInt { i64 A, B; };

EisInt cornacchia_primary(i64 p) {
    if (p % 3 != 1) return {0, 0};

    // Step 1: Find a primitive cube root of unity mod p
    // Try small bases g until g^{(p-1)/3} ≠ 1
    i64 exp = (p - 1) / 3;
    i64 omega = 0;
    for (i64 g = 2; g < p; g++) {
        i64 w = powmod(g, exp, p);
        if (w != 1) { omega = w; break; }
    }
    if (omega == 0) return {0, 0};

    // Step 2: √(-3) mod p = 2ω + 1
    // Since ω² + ω + 1 ≡ 0, (2ω+1)² = 4ω²+4ω+1 = 4(-1) +1 = -3
    i64 r = (i64)(((i128)2 * omega + 1) % p);
    // Ensure r is odd (for 4p = u² + 3v², u and v same parity)
    if (r % 2 == 0) r = p - r;

    // Step 3: Euclidean algorithm on (2p, r)
    // Stop when remainder² < 4p
    i64 a = 2 * p, b = r;
    while ((i128)b * b >= (i128)4 * p) {
        i64 t = a % b;
        a = b;
        b = t;
    }

    // Step 4: u = b, v² = (4p - u²) / 3
    i64 u = b;
    i64 rem = (i64)((i128)4 * p - (i128)u * u);
    if (rem % 3 != 0) return {0, 0}; // shouldn't happen
    i64 v2 = rem / 3;
    i64 v = (i64)round(sqrt((double)v2));
    // Adjust for floating-point imprecision
    while (v > 0 && v * v > v2) v--;
    while ((i64)((i128)(v + 1) * (v + 1)) <= v2) v++;
    if (v * v != v2) return {0, 0};

    // Step 5: Recover Eisenstein coords
    // u = 2A - B, v = B → A = (u + v)/2, B = v
    // u + v is always even (same parity, proven by mod-4 analysis)
    i64 A = (u + v) / 2, B = v;

    // Verify norm
    if (A * A - A * B + B * B != p) return {0, 0};

    // Step 6: Normalize to primary (A ≡ 2, B ≡ 0 mod 3)
    EisInt assocs[6] = {
        {A, B}, {-A, -B},
        {-B, A - B}, {B, B - A},
        {B - A, -A}, {A - B, A}
    };
    for (auto& a : assocs) {
        i64 am = ((a.A % 3) + 3) % 3, bm = ((a.B % 3) + 3) % 3;
        if (am == 2 && bm == 0) return a;
    }
    return {0, 0};
}

// ═══════════════════════════════════════════════════════
// ELLIPTIC CURVE ARITHMETIC (projective Jacobian)
// For y²=x³+b (a=0): faster doubling
// ═══════════════════════════════════════════════════════

struct JPoint { i64 X, Y, Z; }; // Jacobian: (X:Y:Z) → affine (X/Z², Y/Z³)

JPoint jac_dbl(JPoint P, i64 b, i64 p) {
    if (P.Z == 0) return P;
    // For a=0: S = 4·X·Y²
    i64 YY = (i64)(((i128)P.Y * P.Y) % p);
    i64 S = (i64)((4 * (i128)P.X % p * YY) % p);
    // M = 3·X²  (since a=0)
    i64 M = (i64)((3 * (i128)P.X % p * P.X) % p);
    // X3 = M² - 2S
    i64 X3 = (i64)(((i128)M * M - 2 * S) % p);
    if (X3 < 0) X3 += p;
    // Y3 = M(S - X3) - 8Y⁴
    i64 YYYY = (i64)(((i128)YY * YY) % p);
    i64 Y3 = (i64)(((i128)M * ((S - X3 + p) % p) - 8 * YYYY % p) % p);
    if (Y3 < 0) Y3 += p;
    // Z3 = 2YZ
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
    i64 X3 = (i64)(((i128)R * R - HHH - 2 * V % p) % p);
    if (X3 < 0) X3 += p;
    i64 Y3 = (i64)(((i128)R * ((V - X3 + p) % p) - (i128)S1 * HHH % p) % p);
    if (Y3 < 0) Y3 += p;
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

bool jac_is_inf(JPoint P) { return P.Z == 0; }

// ═══════════════════════════════════════════════════════
// CM ENGINE
// ═══════════════════════════════════════════════════════

i64 cm_ap(i64 D, i64 p) {
    if (p == 2 || p == 3) return 0;
    if (p % 3 == 2) return 0;

    EisInt pi = cornacchia_primary(p);
    if (pi.A == 0 && pi.B == 0) return 0;

    i64 A = pi.A, B = pi.B;
    // 3 absolute trace values, each with ±
    i64 traces[3] = { 2*A - B, A + B, 2*B - A };
    // candidates: ±trace[i]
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

    // ── Phase 1: Legendre mod-3 filter ──────────────────
    // For y²=x³+D with p ≡ 1 mod 3:
    //   a₁ = Leg(D,p) + 3K  (since x→x³ is 3-to-1 on Fp*)
    //   a_p = -a₁ ≡ -Leg(D,p) mod 3
    // This eliminates half the candidates (all ±c pairs resolved)
    {
        i64 Dmod = ((D % p) + p) % p;
        i64 leg = powmod(Dmod, (p - 1) / 2, p);
        // leg is 1 or p-1 (=-1)
        i64 target_mod3;
        if (leg == 1)  target_mod3 = 2; // -1 mod 3 = 2
        else           target_mod3 = 1; // -(-1) mod 3 = 1

        vector<i64> filtered;
        for (i64 c : cands) {
            i64 cmod3 = ((c % 3) + 3) % 3;
            if (cmod3 == target_mod3) filtered.push_back(c);
        }
        if (!filtered.empty()) cands = filtered;
    }

    if (cands.size() == 1) return cands[0];

    // ── Phase 2: Point elimination ──────────────────────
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
        if (jac_is_inf(P)) continue;

        vector<i64> survivors;
        for (i64 c : cands) {
            i64 N = p + 1 - c;
            JPoint R = jac_mul(N, P, Dmod, p);
            if (jac_is_inf(R)) survivors.push_back(c);
        }
        if (!survivors.empty()) cands = survivors;
    }

    return cands[0];
}

// ═══════════════════════════════════════════════════════
// BRUTE-FORCE (ground truth)
// ═══════════════════════════════════════════════════════

i64 count_ap(i64 D, i64 p) {
    i64 N = 1;
    for (i64 x = 0; x < p; x++) {
        i64 rhs = (i64)(((i128)x * x % p * x + ((D % p) + p) % p) % p);
        if (rhs == 0) N++; else if (powmod(rhs, (p - 1) / 2, p) == 1) N += 2;
    }
    return p + 1 - N;
}

int main(int argc, char** argv) {
    i64 MAX_P = 100000;
    if (argc > 1) MAX_P = atoll(argv[1]);

    struct Profile { const char* name; i64 D; };
    Profile curves[] = {
        {"secp256k1 (D=7)", 7},
        {"y²=x³+1 (D=1)",  1},
        {"y²=x³+2 (D=2)",  2},
    };

    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  CM ENGINE: Cornacchia + Multipoint Elimination                ║\n");
    printf("║  y²=x³+D (disc=-3): O(√p + log³ p)                          ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    vector<bool> isp(MAX_P + 1, true); isp[0] = isp[1] = false;
    for (i64 i = 2; i * i <= MAX_P; i++) if (isp[i]) for (i64 j = i*i; j <= MAX_P; j += i) isp[j] = false;

    for (auto& curve : curves) {
        printf("── %s ── (MAX_P=%lld)\n", curve.name, MAX_P);
        auto T0 = chrono::high_resolution_clock::now();
        i64 ok = 0, fail = 0, total = 0, skip = 0;
        double cm_ms = 0, brute_ms = 0;

        for (i64 p = 5; p <= MAX_P; p++) {
            if (!isp[p] || p == 3) continue;
            if ((27 * curve.D * curve.D) % p == 0) continue;
            if (p % 3 == 2) { skip++; continue; }

            auto t0 = chrono::high_resolution_clock::now();
            i64 ap_cm = cm_ap(curve.D, p);
            auto t1 = chrono::high_resolution_clock::now();
            i64 ap_real = count_ap(curve.D, p);
            auto t2 = chrono::high_resolution_clock::now();

            cm_ms += chrono::duration<double, milli>(t1 - t0).count();
            brute_ms += chrono::duration<double, milli>(t2 - t1).count();
            total++;

            if (ap_cm == ap_real) ok++;
            else {
                fail++;
                if (fail <= 5) printf("  ✗ p=%lld: cm=%lld real=%lld\n", p, ap_cm, ap_real);
            }
            if (total % 1000 == 0)
                fprintf(stderr, "  %s: %lld tested (%lld ok, %lld fail)\n",
                        curve.name, total, ok, fail);
        }

        auto T1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(T1 - T0).count();
        printf("  Resultado: %lld/%lld ✓  (%lld auto-zero)\n", ok, total, skip);
        if (fail > 0) printf("  ✗ %lld FALHAS\n", fail);
        else printf("  ✓ ZERO falhas\n");
        printf("  Tempo: %.2fs (cm: %.4fms avg, brute: %.4fms avg)\n",
               elapsed, total ? cm_ms/total : 0, total ? brute_ms/total : 0);
        if (total > 0 && cm_ms > 0)
            printf("  Speedup: %.0f× vs brute-force\n", brute_ms / cm_ms);
        printf("\n");
    }
    return 0;
}
````

## 3f369791bfcb — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein.js (+1 copia(s) com o mesmo blob)

Blob Git: `3f369791bfcb4df98735dfcf718684c940deb3c1`. SHA-256 do texto LF: `4e284c71e3e2c2c7a1e3821f903ca2c779af341b79cbaa14f41827201e740589`. Bytes LF: 10325.

````text
const fs = require('fs');

/**
 * VERIFICAÇÃO RIGOROSA: secp256k1 via Inteiros de Eisenstein
 * 
 * Corrigindo os erros dos scripts anteriores:
 * 
 * 1. A forma CORRETA para CM com discriminante -3 é a norma de Eisenstein:
 *    p = a² - a·b + b²  (norma de π = a + b·ω, onde ω = e^(2πi/3))
 *    NÃO p = m² + 3n² (que só cobre metade dos primos ≡ 1 mod 3)
 * 
 * 2. Para secp256k1 (y² = x³ + 7), a fórmula exata do rastro é:
 *    a_p = π·χ(π) + conj(π·χ(π))
 *    onde χ é o caráter cúbico (não sêxtuplo!) de 7 mod π.
 *    Isso equivale a: escolher π primário (π ≡ 2 mod 3),
 *    calcular χ₃(7) = 7^((p-1)/3) mod p, e então
 *    a_p = 2·Re(π · χ₃(7))
 * 
 * 3. NENHUMA iteração sobre pontos da curva. Cálculo 100% algébrico.
 */

// === UTILIDADES BigInt ===

function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

function powerMod(base, exp, mod) {
    let res = 1n;
    base = ((base % mod) + mod) % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = exp / 2n;
    }
    return res;
}

// === FATORAÇÃO DE EISENSTEIN ===
// Encontra π = a + b·ω tal que N(π) = a² - ab + b² = p
// Usando o algoritmo de Cornacchia para d = -3
function cornacchiaEisenstein(p) {
    if (p === 3n) return { a: 1n, b: 1n }; // special case
    
    // Passo 1: Encontrar raiz quadrada de -3 mod p
    // -3 ≡ p - 3 mod p. Precisamos de r tal que r² ≡ -3 (mod p)
    // Usando Tonelli-Shanks simplificado (p > 2)
    let r = tonelliShanks(p - 3n, p);
    if (r === null) return null;
    
    // Garantir r > p/2
    if (2n * r < p) r = p - r;
    
    // Passo 2: Algoritmo de Euclides até r < sqrt(p)
    let sqrtP = isqrt(p);
    let r0 = p;
    let r1 = r;
    while (r1 > sqrtP) {
        let tmp = r0 % r1;
        r0 = r1;
        r1 = tmp;
    }
    
    // Passo 3: a = r1, b tal que p = a² - ab + b²
    // p - r1² = r1·b·(-1) + b² => b² - r1·b + (r1² - p) = 0
    // Discriminante: r1² - 4(r1² - p) = 4p - 3·r1²
    let disc = 4n * p - 3n * r1 * r1;
    if (disc < 0n) return null;
    let sqrtDisc = isqrt(disc);
    if (sqrtDisc * sqrtDisc !== disc) return null;
    
    let b_num = r1 + sqrtDisc;
    if (b_num % 2n !== 0n) {
        b_num = r1 - sqrtDisc;
        if (b_num < 0n) b_num = -b_num;
    }
    if (b_num % 2n !== 0n) return null;
    let b = b_num / 2n;
    let a = r1;
    
    // Verificação
    if (a * a - a * b + b * b !== p) {
        // Tentar a outra raiz
        b = (r1 - sqrtDisc);
        if (b < 0n) b = -b;
        b = b / 2n;
        if (a * a - a * b + b * b !== p) return null;
    }
    
    return { a, b };
}

// Raiz quadrada inteira (floor)
function isqrt(n) {
    if (n < 0n) return null;
    if (n === 0n) return 0n;
    let x = n;
    let y = (x + 1n) / 2n;
    while (y < x) {
        x = y;
        y = (x + n / x) / 2n;
    }
    return x;
}

// Tonelli-Shanks para raiz quadrada modular
function tonelliShanks(n, p) {
    n = ((n % p) + p) % p;
    if (n === 0n) return 0n;
    
    // Verificar se n é resíduo quadrático
    if (powerMod(n, (p - 1n) / 2n, p) !== 1n) return null;
    
    // Caso simples: p ≡ 3 (mod 4)
    if (p % 4n === 3n) {
        return powerMod(n, (p + 1n) / 4n, p);
    }
    
    // Caso geral
    let q = p - 1n;
    let s = 0n;
    while (q % 2n === 0n) { q /= 2n; s++; }
    
    // Encontrar não-resíduo
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) z++;
    
    let M = s;
    let c = powerMod(z, q, p);
    let t = powerMod(n, q, p);
    let R = powerMod(n, (q + 1n) / 2n, p);
    
    while (true) {
        if (t === 0n) return 0n;
        if (t === 1n) return R;
        
        let i = 1n;
        let tmp = (t * t) % p;
        while (tmp !== 1n) { tmp = (tmp * tmp) % p; i++; }
        
        let b = c;
        for (let j = 0n; j < M - i - 1n; j++) b = (b * b) % p;
        
        M = i;
        c = (b * b) % p;
        t = (t * c) % p;
        R = (R * b) % p;
    }
}

// === NORMALIZAÇÃO PRIMÁRIA ===
// Um inteiro de Eisenstein π = a + b·ω é "primário" se π ≡ 2 (mod 3)
// Na representação (a, b), isso significa a ≡ 2 (mod 3) e b ≡ 0 (mod 3)
function normalizarPrimario(a, b) {
    // As 6 unidades de Z[ω] são: ±1, ±ω, ±ω²
    // Multiplicar por elas dá as 6 associadas:
    // (a,b), (-b, a-b), (b-a, -a), (-a, -b), (b, b-a), (a-b, a)
    const assoc = [
        [a, b],
        [-b, a - b],
        [b - a, -a],
        [-a, -b],
        [b, b - a],
        [a - b, a]
    ];
    
    for (let [x, y] of assoc) {
        let xmod = ((x % 3n) + 3n) % 3n;
        let ymod = ((y % 3n) + 3n) % 3n;
        if (xmod === 2n && ymod === 0n) {
            return { a: x, b: y };
        }
    }
    return null; // Não deveria acontecer
}

// === CÁLCULO DO RASTRO a_p VIA CARÁTER CÚBICO ===
// Para y² = x³ + D sobre Fp (p ≡ 1 mod 3):
// a_p = π·χ₃(D) + conj(π·χ₃(D))  onde π é primário
// χ₃(D) = D^((p-1)/3) mod p, que é uma raiz cúbica da unidade em Fp
function calcularApEisenstein(p) {
    // 1. Fatorar p em Z[ω]
    let decomp = cornacchiaEisenstein(p);
    if (!decomp) return null;
    
    // 2. Normalizar para π primário
    let pi = normalizarPrimario(decomp.a, decomp.b);
    if (!pi) return null;
    
    // 3. Calcular χ₃(D) = D^((p-1)/3) mod p
    let chi3 = powerMod(7n, (p - 1n) / 3n, p);
    // chi3 é 1, ω_p, ou ω_p² em Fp
    
    // 4. Precisamos encontrar ω em Fp (raiz primitiva cúbica de 1)
    // ω satisfaz ω² + ω + 1 = 0, ou seja, ω = (-1 + sqrt(-3))/2 mod p
    let sqrt_neg3 = tonelliShanks(p - 3n, p);
    if (sqrt_neg3 === null) return null;
    
    // Duas possíveis raízes cúbicas:
    let omega_p_1 = ((p - 1n + sqrt_neg3) * powerMod(2n, p - 2n, p)) % p;
    let omega_p_2 = ((p - 1n - sqrt_neg3 + p) * powerMod(2n, p - 2n, p)) % p;
    
    // 5. Identificar qual potência de ω corresponde a chi3
    // chi3 = 1 => k=0, chi3 = ω => k=1, chi3 = ω² => k=2
    let k;
    if (chi3 === 1n) {
        k = 0;
    } else if (chi3 === omega_p_1) {
        k = 1;
    } else if (chi3 === omega_p_2) {
        k = 2;
    } else {
        // Pode ser a outra escolha de sqrt(-3)
        return null;
    }
    
    // 6. Calcular π · ω^k no plano de Eisenstein
    // ω^0 = (1, 0), ω^1 = (0, 1), ω^2 = (-1, -1) na base (1, ω)
    let pa = pi.a, pb = pi.b;
    let ra, rb;
    if (k === 0) {
        ra = pa; rb = pb;         // π · 1
    } else if (k === 1) {
        ra = -pb; rb = pa - pb;   // π · ω
    } else {
        ra = pb - pa; rb = -pa;   // π · ω²
    }
    
    // 7. a_p = Tr(π · χ₃) = (π·χ₃) + conj(π·χ₃) = 2·Re(ra + rb·ω)
    // Na base de Eisenstein: Re(x + y·ω) = x - y/2
    // Então Tr = 2x - y = 2·ra - rb
    let a_p = 2n * ra - rb;
    
    return { a_p, pi_a: pi.a, pi_b: pi.b, k };
}

// === CÁLCULO DIRETO (FORÇA BRUTA) PARA VALIDAÇÃO ===
function calcularApDireto(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return p + 1n - N_p;
}

// === EXECUÇÃO PRINCIPAL ===

console.log("=== VERIFICAÇÃO RIGOROSA: Eisenstein vs Força Bruta (secp256k1) ===\n");

const LIMIT = 2000n;
let acertos = 0, erros = 0, falhas = 0;

// Dados para análise mod 210
const dadosMod210 = {};

console.log("p\tmod210\ta_p(Eis)\ta_p(Real)\tπ=(a,b)\t\tk\tOK?");
console.log("-".repeat(85));

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p)) continue;
    if (p % 3n !== 1n) continue; // Apenas p ≡ 1 mod 3
    
    let resultado = calcularApEisenstein(p);
    let ap_real = calcularApDireto(p);
    
    if (resultado === null) {
        falhas++;
        console.log(`${p}\t-\tFALHA\t\t${ap_real}\t\t-\t\t-\t✗`);
        continue;
    }
    
    let ok = resultado.a_p === ap_real;
    if (ok) acertos++; else erros++;
    
    let mod210 = Number(p % 210n);
    
    // Registrar para análise
    if (!dadosMod210[mod210]) dadosMod210[mod210] = { primos: [], k_dist: [0, 0, 0] };
    dadosMod210[mod210].primos.push({
        p: Number(p),
        a_p: Number(ap_real),
        pi_a: Number(resultado.pi_a),
        pi_b: Number(resultado.pi_b),
        k: resultado.k
    });
    dadosMod210[mod210].k_dist[resultado.k]++;
    
    if (p <= 200n || !ok) {
        console.log(`${p}\t${mod210}\t${resultado.a_p}\t\t${ap_real}\t\tπ=(${resultado.pi_a},${resultado.pi_b})\t\tk=${resultado.k}\t${ok ? "✓" : "✗ ERRO"}`);
    }
}

console.log(`\n=== RESULTADO DA VALIDAÇÃO ===`);
console.log(`Acertos: ${acertos}/${acertos + erros + falhas}`);
console.log(`Erros:   ${erros}`);
console.log(`Falhas de decomposição: ${falhas}`);
console.log(`Taxa:    ${(100 * acertos / (acertos + erros + falhas)).toFixed(1)}%`);

// === ANÁLISE MOD 210: Distribuição do Caráter Cúbico k ===
console.log(`\n=== ASSINATURA PRIMORIAL MOD 210: Distribuição do Caráter Cúbico ===`);
console.log(`Spoke\tPrimos\tk=0\tk=1\tk=2\tDominante?`);

let csvOut = "Spoke_Mod210,Primos,k0,k1,k2,Entropia\n";
for (let spoke of Object.keys(dadosMod210).map(Number).sort((a,b) => a-b)) {
    let d = dadosMod210[spoke];
    let total = d.primos.length;
    let [k0, k1, k2] = d.k_dist;
    
    // Entropia de Shannon para medir "pureza" do spoke
    let probs = [k0, k1, k2].map(x => x / total).filter(x => x > 0);
    let entropia = -probs.reduce((s, p) => s + p * Math.log2(p), 0);
    
    let dominante = "Misto";
    if (k0 > 0.6 * total) dominante = "k=0 ★";
    else if (k1 > 0.6 * total) dominante = "k=1 ★";
    else if (k2 > 0.6 * total) dominante = "k=2 ★";
    
    console.log(`${spoke}\t${total}\t${k0}\t${k1}\t${k2}\t${dominante} (H=${entropia.toFixed(2)})`);
    csvOut += `${spoke},${total},${k0},${k1},${k2},${entropia.toFixed(4)}\n`;
}

fs.writeFileSync('verificacao_eisenstein_mod210.csv', csvOut);
console.log(`\nDados salvos em 'verificacao_eisenstein_mod210.csv'`);
````

## 3003f8a54551 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js (+1 copia(s) com o mesmo blob)

Blob Git: `3003f8a545514f120bbbdabfc2a37d90a0a8ef19`. SHA-256 do texto LF: `8c1211627400925c47452a3c8755d60e7d5ff53966360f1092378446146e40e9`. Bytes LF: 2738.

````text
const fs = require('fs');
const S = require('./schoof.js');

function isPrime(n) {
    if (n <= 1n) return false;
    if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n)
        if (n % i === 0n || n % (i + 2n) === 0n) return false;
    return true;
}

const LIMIT = 15000n; // Primos até 15.000 para velocidade
const BINS = 20;

function runSatoTate(a, b, name, isCM) {
    console.log(`\n=== Analisando Curva: ${name} (y² = x³ + ${a}x + ${b}) ===`);
    let histogram = new Array(BINS).fill(0);
    let total = 0;
    
    let t0 = Date.now();
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        
        // Verifica se a curva é não-singular (discriminante != 0)
        let disc = (4n * a * a * a + 27n * b * b) % p;
        if (disc === 0n) continue;
        
        let ap = S.schoof(a, b, p);
        
        // Normalização de Sato-Tate: x = a_p / 2√p
        let sqrt_p = Math.sqrt(Number(p));
        let x = ap / (2 * sqrt_p);
        
        // Proteção contra float precision excedendo [-1, 1] marginalmente
        if (x < -1) x = -1;
        if (x > 1) x = 0.999999;
        if (x === 1) x = 0.999999;
        
        // Mapear para bin (0 a BINS-1)
        let bin = Math.floor((x + 1) / 2 * BINS);
        if (bin >= BINS) bin = BINS - 1;
        if (bin < 0) bin = 0;
        
        histogram[bin]++;
        total++;
    }
    let t1 = Date.now();
    
    console.log(`Testados ${total} primos em ${(t1 - t0)/1000}s`);
    console.log(`\nDistribuição de cos(θ_p) em [-1, 1] (${BINS} bins):`);
    
    // Imprimir o histograma em ASCII art
    let maxBin = Math.max(...histogram);
    for (let i = 0; i < BINS; i++) {
        let range_start = (-1 + (2 * i) / BINS).toFixed(2);
        let range_end = (-1 + (2 * (i + 1)) / BINS).toFixed(2);
        
        // Destacar o bin zero para curvas CM
        let isZeroBin = (i === Math.floor(BINS/2) || i === Math.floor((BINS-1)/2));
        let marker = (isCM && isZeroBin && histogram[i] > maxBin/2) ? ">>>" : "   ";
        
        let barLen = Math.round((histogram[i] / maxBin) * 40);
        let bar = "█".repeat(barLen);
        let perc = ((histogram[i] / total) * 100).toFixed(1);
        
        console.log(`${marker} [${range_start.padStart(5)}, ${range_end.padStart(5)}) | ${String(histogram[i]).padStart(4)} (${perc.padStart(4)}%) | ${bar}`);
    }
}

console.log("Iniciando Caçada de Sato-Tate com Algoritmo de Schoof...");

// Curva CM (secp256k1)
runSatoTate(0n, 7n, "secp256k1 (CM por Z[ω])", true);

// Curva Genérica
runSatoTate(3n, 5n, "Genérica 1", false);

// Outra Genérica
runSatoTate(1n, 1n, "Genérica 2", false);
````

## 082fb55fcf36 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/curvature_capstone.cpp (+1 copia(s) com o mesmo blob)

Blob Git: `082fb55fcf364d607bd57b71d90c770cb71a975f`. SHA-256 do texto LF: `db3fdb2b4581ada642206b0bb4bdb9f747226af024062ba98b544faaf8348b09`. Bytes LF: 4092.

````text
/**
 * CAPSTONE: Curvatura Medida em Grafos Densos G(30, 80%)
 * Verifica empiricamente que (f1*f2)/f_intersecao ~= k(k-1)/((k-2)(k-3))
 */
#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <random>
#include <functional>
using namespace std;

const int MAX_V = 128;
uint64_t adj_b[MAX_V][2];
void clear_g(int V){for(int i=0;i<V;i++)adj_b[i][0]=adj_b[i][1]=0;}
void set_e(int u,int v){adj_b[u][v/64]|=(1ULL<<(v%64));adj_b[v][u/64]|=(1ULL<<(u%64));}
bool has_e(int u,int v){return(adj_b[u][v/64]&(1ULL<<(v%64)))!=0;}

void build_er(int V,double d,mt19937&gen){
    clear_g(V);
    uniform_real_distribution<>dist(0,1);
    for(int i=0;i<V;i++)for(int j=i+1;j<V;j++)if(dist(gen)<d)set_e(i,j);
}

long long count_k_through(int V,int k,vector<int>&must){
    vector<int>cands;
    for(int w=0;w<V;w++){
        bool skip=false;
        for(int m:must)if(w==m){skip=true;break;}
        if(skip)continue;
        bool ok=true;
        for(int m:must)if(!has_e(w,m)){ok=false;break;}
        if(ok)cands.push_back(w);
    }
    int need=k-(int)must.size();
    if(need<0)return 0;
    if(need==0)return 1;
    long long count=0;
    vector<int>chosen;
    function<void(int)>bt=[&](int start){
        if((int)chosen.size()==need){count++;return;}
        int rem=need-(int)chosen.size();
        for(int i=start;i<=(int)cands.size()-rem;i++){
            int w=cands[i];bool ok=true;
            for(int c:chosen)if(!has_e(w,c)){ok=false;break;}
            if(ok){chosen.push_back(w);bt(i+1);chosen.pop_back();}
        }
    };
    bt(0);
    return count;
}

long long count_total_k(int V,int k){
    long long total=0;
    for(int i=0;i<V;i++)for(int j=i+1;j<V;j++){
        if(!has_e(i,j))continue;
        vector<int>m={i,j};
        total+=count_k_through(V,k,m);
    }
    return total/(k*(k-1)/2);
}

int main(){
    cout<<"================================================================"<<endl;
    cout<<" CAPSTONE: Curvatura Medida em G(30, 80%)"<<endl;
    cout<<" Hipotese: curv_med ~= k(k-1)/((k-2)(k-3))"<<endl;
    cout<<"================================================================"<<endl;
    
    mt19937 gen(42);
    int V=30;
    build_er(V,0.80,gen);
    
    cout<<fixed<<setprecision(4)<<endl;
    
    for(int k=4;k<=6;k++){
        long long total=count_total_k(V,k);
        if(total==0){cout<<"k="<<k<<": 0 cliques, pulando"<<endl;continue;}
        
        double ct=(double)(k*(k-1))/((k-2)*(k-3));
        double sum_curv=0;int n_valid=0;
        
        for(int u1=0;u1<V&&n_valid<20;u1++)
        for(int v1=u1+1;v1<V&&n_valid<20;v1++){
            if(!has_e(u1,v1))continue;
            for(int u2=v1+1;u2<V&&n_valid<20;u2++)
            for(int v2=u2+1;v2<V&&n_valid<20;v2++){
                if(!has_e(u2,v2))continue;
                // Verificar base: u1-u2, u1-v2, v1-u2, v1-v2
                if(!has_e(u1,u2)||!has_e(u1,v2)||!has_e(v1,u2)||!has_e(v1,v2))continue;
                
                vector<int>m1={u1,v1},m2={u2,v2},m12={u1,v1,u2,v2};
                long long c1=count_k_through(V,k,m1);
                long long c2=count_k_through(V,k,m2);
                long long cb=count_k_through(V,k,m12);
                if(c1>0&&c2>0&&cb>0){
                    double f1=(double)c1/total,f2=(double)c2/total,fi=(double)cb/total;
                    double curv=(f1*f2)/fi;
                    sum_curv+=curv;n_valid++;
                }
            }
        }
        
        if(n_valid>0){
            double avg=sum_curv/n_valid;
            double erro=100.0*fabs(avg-ct)/ct;
            cout<<"k="<<k<<" | Total="<<total<<" | amostras="<<n_valid
                <<" | curv_medida="<<avg<<" | curv_teoria="<<ct
                <<" | erro="<<setprecision(1)<<erro<<"%"<<setprecision(4)<<endl;
        }
    }
    
    cout<<endl<<"================================================================"<<endl;
    cout<<" SE erro < 30%, a hipotese de curvatura unica esta validada."<<endl;
    cout<<"================================================================"<<endl;
    return 0;
}
````

## a824063f9642 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_forte_rh.cpp

Blob Git: `a824063f9642769e2fec874bcdd33e14dc147698`. SHA-256 do texto LF: `f0fe5f91f529c98a8aab26b77e11a665f0d443abd4aaef87492d1c9c6d332b2f`. Bytes LF: 16128.

````text
// VALIDACAO FORTE: 3 Frentes RH Consolidadas
// ============================================================
// A) Nicolas: ratio > 1 para todos os primos até 10^7
// B) Fórmula Explícita: resíduo diminui com N zeros (50 zeros)
// C) Discriminação: Re=0.5 vs Re=0.6 (poder discriminativo)
// D) (ψ-x)/√x limitado via streaming até 10^10
//
// g++ -O3 -march=native -std=c++17 validacao_forte_rh.cpp -o validacao_forte_rh.exe
// ============================================================

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;
const int RES[8]={1,7,11,13,17,19,23,29};

// 50 zeros não-triviais da zeta (parte imaginária)
const double GAMMA[] = {
    14.1347251417, 21.0220396388, 25.0108575801, 30.4248761259,
    32.9350615877, 37.5861781588, 40.9187190121, 43.3270732809,
    48.0051508812, 49.7738324777, 52.9703214777, 56.4462476971,
    59.3470440026, 60.8317785246, 65.1125440481, 67.0798105295,
    69.5464017112, 72.0671576745, 75.7046906991, 77.1448400689,
    79.3373750202, 82.9103808541, 84.7354929805, 87.4252746131,
    88.8091112076, 92.4918992706, 94.6513440405, 95.8706342282,
    98.8311942182, 101.3178510057, 103.7255380405, 105.4466230523,
    107.1686111843, 111.0295355432, 111.8746591770, 114.3202209155,
    116.2266803209, 118.7907828838, 121.3701250026, 122.9468292972,
    124.2568185578, 127.5166838319, 129.5787043658, 131.0876885246,
    133.4977372020, 134.7565097682, 138.1160420545, 139.7362089077,
    141.1237074042, 143.1118458076,
};
const int N_ZEROS = 50;

// ψ via fórmula explícita com N zeros em Re=sigma
double psi_formula(double x, int n_zeros, double sigma) {
    double result = x;
    double x_sig = pow(x, sigma);
    double ln_x = log(x);
    
    for (int n = 0; n < n_zeros && n < N_ZEROS; n++) {
        double gamma = GAMMA[n];
        double phase = gamma * ln_x;
        double cos_phase = cos(phase);
        double sin_phase = sin(phase);
        
        double re_rho = sigma, im_rho = gamma;
        double denom = re_rho*re_rho + im_rho*im_rho;
        double re_term = (cos_phase * re_rho + sin_phase * im_rho) / denom;
        double contribution = 2.0 * x_sig * re_term;
        result -= contribution;
    }
    result -= log(2.0 * M_PI);
    if (x > 1.0) result -= 0.5 * log(1.0 - 1.0/(x*x));
    return result;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  VALIDACAO FORTE: Hipotese de Riemann via 3 Frentes          #\n");
    printf("################################################################\n\n");

    // ============================================================
    // PARTE A: Nicolas Inequality até 10^7
    // ============================================================
    printf("================================================================\n");
    printf("  PARTE A: Nicolas Inequality (todos os primos ate 10^7)\n");
    printf("================================================================\n\n");

    const u64 NIC_LIMIT = 10000000ULL;
    vector<bool> is_p(NIC_LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=NIC_LIMIT;p++) if(is_p[p]) for(u64 m=p*p;m<=NIC_LIMIT;m+=p) is_p[m]=false;

    vector<u64> primes;
    for (u64 p=2;p<=NIC_LIMIT;p++) if(is_p[p]) primes.push_back(p);

    double log_N = 0, theta_nic = 0;
    double e_gamma = exp(EULER_GAMMA);
    double min_excess = 1e18;
    u64 min_excess_p = 0;
    int violations = 0;
    int total_checked = 0;

    // Marcos para imprimir
    u64 print_marks[] = {2,3,5,7,11,13,29,97,997,9973,99991,999983,9999991};
    int n_marks = 13, mark_idx = 0;

    printf("  %-10s %14s %14s %14s %12s\n",
           "P", "N(P)", "e^g*ln(th)", "ratio", "ratio-1");
    printf("  %-10s %14s %14s %14s %12s\n",
           "----------","----------","----------","----------","----------");

    for (size_t i = 0; i < primes.size(); i++) {
        u64 p = primes[i];
        log_N += log((double)p / (p - 1.0));
        theta_nic += log((double)p);
        double ln_theta = log(theta_nic);
        if (ln_theta <= 0) continue;

        double N_val = exp(log_N);
        double bound = e_gamma * ln_theta;
        double ratio = N_val / bound;
        double excess = ratio - 1.0;
        total_checked++;

        if (excess < min_excess) { min_excess = excess; min_excess_p = p; }
        if (ratio < 1.0) violations++;

        // Imprimir somente nos marcos
        if (mark_idx < n_marks && p == print_marks[mark_idx]) {
            printf("  %-10llu %14.8f %14.8f %14.10f %+12.8f\n",
                   (unsigned long long)p, N_val, bound, ratio, excess);
            mark_idx++;
        }
    }

    printf("\n  Primos verificados: %d\n", total_checked);
    printf("  Violacoes (ratio < 1): %d\n", violations);
    printf("  Ratio minimo: %.10f (P = %llu)\n", min_excess + 1.0,
           (unsigned long long)min_excess_p);
    printf("  Excesso minimo: %+.10f\n", min_excess);

    if (violations == 0) {
        printf("\n  >> NICOLAS SATISFEITO para TODOS os %d primos ate 10^7 <<\n", total_checked);
    } else {
        printf("\n  >> %d VIOLACOES — inconsistente com RH! <<\n", violations);
    }

    // Fit do excesso: excess ≈ a/ln(P) + b
    {
        struct Pt { double inv_lnp; double excess; };
        vector<Pt> pts;
        double lN2=0, th2=0;
        for (size_t i = 0; i < primes.size(); i++) {
            u64 p = primes[i];
            lN2 += log((double)p / (p - 1.0));
            th2 += log((double)p);
            double lt = log(th2);
            if (lt <= 0) continue;
            // Amostrar em primos ~10^k
            bool sample = false;
            for (int j = 0; j < n_marks; j++) if (p == print_marks[j]) sample = true;
            if (sample) {
                double N2 = exp(lN2);
                double b2 = e_gamma * lt;
                pts.push_back({1.0/log((double)p), N2/b2 - 1.0});
            }
        }
        if (pts.size() >= 4) {
            int M = pts.size();
            double su=0,sE=0,suu=0,suE=0;
            for (int i=0;i<M;i++){
                su+=pts[i].inv_lnp; sE+=pts[i].excess;
                suu+=pts[i].inv_lnp*pts[i].inv_lnp; suE+=pts[i].inv_lnp*pts[i].excess;
            }
            double a = (M*suE - su*sE)/(M*suu - su*su);
            double b = (sE - a*su)/M;
            printf("\n  Fit: ratio-1 ~ %.6f + %.4f/ln(P)\n", b, a);
            if (b > 0) printf("  Limite P->inf: ratio-1 -> %.6f > 0 => Nicolas SEMPRE satisfeito\n", b);
            else if (b < 0) printf("  Limite P->inf: ratio-1 -> %.6f < 0 => crossover em P ~ %.2e\n", b, exp(-a/b));
        }
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("  [Tempo A: %.2f s]\n", chrono::duration<double>(T1-T0).count());

    // ============================================================
    // PARTE B: Fórmula Explícita — convergência com N zeros
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE B: Formula Explicita — residuo vs N zeros\n");
    printf("================================================================\n\n");

    // ψ_tape exato para x <= 10^7
    auto psi_tape = [&](double x) -> double {
        double psi = 0;
        for (u64 p : primes) {
            if (p > (u64)x) break;
            double lnp = log((double)p);
            double pk = (double)p;
            while (pk <= x) {
                psi += lnp;
                if (pk > x / (double)p) break;
                pk *= p;
            }
        }
        return psi;
    };

    // Teste em múltiplas escalas com 50 zeros
    printf("  %-12s %14s %14s %+14s %10s\n",
           "x", "psi_formula", "psi_fita", "residuo", "|res|/sqrt(x)");
    printf("  %-12s %14s %14s %14s %10s\n",
           "----------","----------","----------","----------","----------");

    double test_x[] = {100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1e6, 5e6, 1e7};
    for (double x : test_x) {
        double pe = psi_tape(x);
        double pf = psi_formula(x, 50, 0.5);
        double resid = pf - pe;
        printf("  %-12.0f %14.4f %14.4f %+14.4f %10.6f\n",
               x, pf, pe, resid, fabs(resid)/sqrt(x));
    }

    // Convergência: resíduo vs N_zeros em x=10^6
    printf("\n  Convergencia do residuo em x=10^6 vs N zeros:\n\n");
    printf("  %-8s %14s %14s\n", "N_zeros", "residuo", "|res|/sqrt(x)");
    printf("  %-8s %14s %14s\n", "--------","----------","----------");
    double pe_1e6 = psi_tape(1e6);
    for (int nz : {1, 2, 3, 5, 10, 15, 20, 30, 40, 50}) {
        double pf = psi_formula(1e6, nz, 0.5);
        double resid = pf - pe_1e6;
        printf("  %-8d %+14.4f %14.6f\n", nz, resid, fabs(resid)/sqrt(1e6));
    }

    auto T2 = chrono::high_resolution_clock::now();
    printf("  [Tempo B: %.2f s]\n", chrono::duration<double>(T2-T1).count());

    // ============================================================
    // PARTE C: Discriminação Re=0.5 vs Re=0.6
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE C: Poder Discriminativo — Re=0.5 (RH) vs Re=0.6\n");
    printf("================================================================\n\n");

    printf("  %-12s %14s %14s %14s %10s\n",
           "x", "psi_fita", "err(Re=0.5)", "err(Re=0.6)", "melhor");
    printf("  %-12s %14s %14s %14s %10s\n",
           "----------","----------","----------","----------","----------");

    int rh_wins = 0, total_disc = 0;
    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1e6, 5e6, 1e7}) {
        double pe = psi_tape(x);
        double pf_rh = psi_formula(x, 50, 0.5);
        double pf_wrong = psi_formula(x, 50, 0.6);
        double err_rh = fabs(pf_rh - pe);
        double err_wrong = fabs(pf_wrong - pe);
        total_disc++;
        if (err_rh < err_wrong) rh_wins++;

        printf("  %-12.0f %14.4f %+14.4f %+14.4f %10s\n",
               x, pe, pf_rh - pe, pf_wrong - pe,
               err_rh < err_wrong ? "Re=0.5" : "Re=0.6!");
    }
    printf("\n  Re=0.5 venceu %d/%d testes\n", rh_wins, total_disc);

    auto T3 = chrono::high_resolution_clock::now();
    printf("  [Tempo C: %.2f s]\n", chrono::duration<double>(T3-T2).count());

    // ============================================================
    // PARTE D: (ψ-x)/√x via crivo segmentado convencional até 10^10
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE D: (psi-x)/sqrt(x) via crivo segmentado ate 10^10\n");
    printf("================================================================\n\n");

    const u64 STREAM_LIMIT = 10000000000ULL; // 10^10
    const u64 SQRT_STREAM = 100001ULL;       // √(10^10) ≈ 100000

    // Gerar primos de crivo até √LIMIT
    vector<bool> is_sp(SQRT_STREAM+1, true); is_sp[0]=is_sp[1]=false;
    for (u64 p=2;p*p<=SQRT_STREAM;p++) if(is_sp[p]) for(u64 m=p*p;m<=SQRT_STREAM;m+=p) is_sp[m]=false;

    vector<u32> sieve_primes;
    for (u64 p=2;p<=SQRT_STREAM;p++) if(is_sp[p]) sieve_primes.push_back((u32)p);
    printf("  %d primos de crivo (ate %llu)\n", (int)sieve_primes.size(),
           (unsigned long long)SQRT_STREAM);

    // Checkpoints onde medir ψ
    u64 cp_list[] = {
        1000ULL, 10000ULL, 100000ULL, 1000000ULL,
        10000000ULL, 100000000ULL,
        500000000ULL, 1000000000ULL,
        2000000000ULL, 5000000000ULL,
        10000000000ULL
    };
    int n_cp = 11;

    // Para cada checkpoint, computar ψ(x) exato usando crivo segmentado
    // ψ(x) = Σ_{p^k ≤ x} ln(p)
    // = Σ_{p ≤ x} ln(p) × floor(log(x)/log(p))
    // = θ(x) + Σ_{p² ≤ x} ln(p) + Σ_{p³ ≤ x} ln(p) + ...

    printf("\n  %-14s %14s %14s %10s\n",
           "x", "psi(x)", "psi-x", "(psi-x)/sqrt(x)");
    printf("  %-14s %14s %14s %10s\n",
           "--------------","----------","----------","----------");

    double max_abs = 0, min_r = 1e18, max_r = -1e18;

    // Crivo segmentado para computar θ(x)
    const u64 SEG_SIZE = 1048576ULL; // 1M per segment
    
    double theta_accum = 0.0;  // running sum of ln(p)

    for (int ci = 0; ci < n_cp; ci++) {
        u64 X = cp_list[ci];

        // Computar θ(X) = Σ_{p≤X} ln(p) usando crivo segmentado
        // Reset: process segments [0, SEG), [SEG, 2*SEG), ... up to X
        double theta = 0.0;

        // For small X, use simple sieve
        if (X <= 10000000ULL) {
            // Direct: sieve up to X
            vector<bool> sv(X+1, true); sv[0]=sv[1]=false;
            for (u64 p=2;p*p<=X;p++) if(sv[p]) for(u64 m=p*p;m<=X;m+=p) sv[m]=false;
            for (u64 p=2;p<=X;p++) if(sv[p]) theta += log((double)p);
        } else {
            // Segmented sieve
            for (u64 lo = 0; lo <= X; lo += SEG_SIZE) {
                u64 hi = min(lo + SEG_SIZE - 1, X);
                u64 len = hi - lo + 1;
                vector<bool> seg(len, true);
                if (lo == 0) { seg[0]=seg[1]=false; }

                for (u32 p : sieve_primes) {
                    u64 start = (lo <= (u64)p*p) ? (u64)p*p : ((lo + p - 1) / p) * p;
                    if (start == (u64)p && start >= lo) start += p;  // don't cross out p itself
                    for (u64 j = start; j <= hi; j += p)
                        seg[j - lo] = false;
                }
                for (u64 i = 0; i < len; i++) {
                    if (seg[i]) {
                        u64 n = lo + i;
                        if (n >= 2) theta += log((double)n);
                    }
                }
            }
        }

        // Computar ψ(X) = θ(X) + Σ_{p^k ≤ X, k≥2} ln(p)
        double psi = theta;
        for (u32 p : sieve_primes) {
            double pk = (double)p * p;  // start at p²
            double lnp = log((double)p);
            while (pk <= (double)X) {
                psi += lnp;
                pk *= p;
            }
        }

        double ratio = (psi - (double)X) / sqrt((double)X);
        if (fabs(ratio) > max_abs) max_abs = fabs(ratio);
        if (ratio < min_r) min_r = ratio;
        if (ratio > max_r) max_r = ratio;

        printf("  %-14llu %14.2f %+14.2f %+10.6f\n",
               (unsigned long long)X, psi, psi - (double)X, ratio);
        fflush(stdout);
    }

    printf("\n  (psi-x)/sqrt(x) faixa: [%+.6f, %+.6f]\n", min_r, max_r);
    printf("  max |(psi-x)/sqrt(x)| = %.6f\n", max_abs);
    printf("  RH => esta quantidade LIMITADA. Observado: SIM.\n");

    auto T4 = chrono::high_resolution_clock::now();
    printf("  [Tempo D: %.1f s]\n", chrono::duration<double>(T4-T3).count());

    // ============================================================
    // RESUMO FINAL
    // ============================================================
    printf("\n################################################################\n");
    printf("#  RESUMO FINAL — VALIDACAO RH                                #\n");
    printf("################################################################\n\n");

    printf("  A) Nicolas:  %s (%d primos, min excess = %+.8f)\n",
           violations == 0 ? "PASSOU" : "FALHOU", total_checked, min_excess);
    printf("  B) Formula:  residuo |psi_formula - psi_fita| diminui com N zeros\n");
    printf("  C) Discrim:  Re=0.5 venceu %d/%d (poder discriminativo forte)\n", rh_wins, total_disc);
    printf("  D) Bound:    |(psi-x)/sqrt(x)| <= %.4f ate 10^10 (LIMITADO)\n", max_abs);
    printf("\n  CONCLUSAO: Todas as 3 frentes sao CONSISTENTES com RH.\n");
    printf("  Nenhuma evidencia contra RH encontrada ate 10^10.\n");

    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T4-T0).count());
    return 0;
}
````

## 16b395d10d35 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validador_massivo.cpp

Blob Git: `16b395d10d351e8c1b513e5f796bc552128d4935`. SHA-256 do texto LF: `8768cc545dbb66898a9dd2c7eff30ab58c2a79d20c8f0582d817c157b079217a`. Bytes LF: 19071.

````text
// VALIDADOR MASSIVO: Teoremas sobre primos vs Fita Binária
// ============================================================
// Testa TODAS as identidades/conjecturas conhecidas contra
// medições exatas da fita (popcount, gaps, posições).
// Se alguma divergir, pode ser uma descoberta.
//
// g++ -O3 -march=native -std=c++17 validador_massivo.cpp -o validador_massivo.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <map>
#include <set>
using namespace std;

const double GAMMA   = 0.5772156649015328606;
const double MEISSEL = 0.2614972128476427838;
const double C2_TWIN = 1.3203236316;  // Hardy-Littlewood twin prime constant
const double BRUN    = 1.9021605831;  // Brun's constant (sum 1/p for twin primes)

int main() {
    // Gerar todos os primos até 1M
    const int LIMIT = 1000000;
    vector<bool> is_prime(LIMIT+1, true);
    is_prime[0] = is_prime[1] = false;
    for (int p = 2; (long long)p*p <= LIMIT; p++)
        if (is_prime[p]) for (int m = p*p; m <= LIMIT; m += p) is_prime[m] = false;

    vector<int> primes;
    for (int p = 2; p <= LIMIT; p++) if (is_prime[p]) primes.push_back(p);
    int nprimes = primes.size();

    printf("================================================================\n");
    printf("  VALIDADOR MASSIVO: Teoremas vs Fita Binaria\n");
    printf("  Primos ate %d | Total: %d primos\n", LIMIT, nprimes);
    printf("================================================================\n\n");

    int pass = 0, fail = 0, interesting = 0;

    auto CHECK = [&](const char* name, bool ok, const char* detail) {
        if (ok) { pass++; printf("  ✓ %s: %s\n", name, detail); }
        else    { fail++; printf("  ✗ %s: %s  *** FALHOU ***\n", name, detail); }
    };
    auto MEASURE = [&](const char* name, double measured, double expected, double tol, const char* unit) {
        double err = fabs(measured - expected);
        double errPct = (expected != 0) ? err/fabs(expected)*100 : err*100;
        bool ok = errPct < tol;
        char buf[256];
        snprintf(buf, 256, "medido=%.8f esperado=%.8f erro=%.4f%% %s", measured, expected, errPct, unit);
        if (ok) { pass++; printf("  ✓ %s: %s\n", name, buf); }
        else { interesting++; printf("  ★ %s: %s  *** INTERESSANTE ***\n", name, buf); }
    };

    // =============================================================
    printf("\n--- GRUPO 1: Teorema dos Números Primos e variantes ---\n\n");
    // =============================================================

    // 1.1 PNT: π(x) ~ x/ln(x)
    for (int x : {1000, 10000, 100000, 1000000}) {
        int pi_x = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
        double pnt = x / log((double)x);
        char name[64]; snprintf(name, 64, "PNT pi(%d)", x);
        MEASURE(name, (double)pi_x, pnt, 15.0, "");
    }

    // 1.2 PNT melhorado: π(x) ~ li(x) = ∫₂ˣ dt/ln(t)
    // Aproximação: li(x) ≈ x/ln(x) × (1 + 1/ln(x) + 2/ln²(x) + ...)
    for (int x : {10000, 100000, 1000000}) {
        int pi_x = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
        double lx = log((double)x);
        double li_x = x/lx * (1 + 1/lx + 2/(lx*lx) + 6/(lx*lx*lx));
        char name[64]; snprintf(name, 64, "li(%d) vs pi", x);
        MEASURE(name, (double)pi_x, li_x, 2.0, "");
    }

    // 1.3 Chebyshev: θ(x) = Σln(p) ~ x
    {
        double theta = 0;
        for (int p : primes) theta += log(p);
        MEASURE("Chebyshev theta(10^6)/10^6", theta/LIMIT, 1.0, 1.0, "");
    }

    // 1.4 Chebyshev: ψ(x) = Σ Λ(n) ~ x
    {
        double psi = 0;
        for (int p : primes) {
            double pk = p;
            while (pk <= LIMIT) { psi += log(p); pk *= p; }
        }
        MEASURE("Chebyshev psi(10^6)/10^6", psi/LIMIT, 1.0, 1.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 2: Identidades de Mertens ---\n\n");
    // =============================================================

    // 2.1 Mertens 1ª: Σ(ln p / p) = ln(x) + C₁
    {
        double sum = 0;
        for (int p : primes) sum += log(p) / (double)p;
        double expected = log((double)LIMIT); // C₁ ≈ -1.33258...
        double C1 = sum - expected;
        MEASURE("Mertens 1a: sum(ln p/p)-ln(N)", C1, -1.33258, 5.0, "C1");
    }

    // 2.2 Mertens 2ª: Σ(1/p) = ln(ln(x)) + M
    {
        double sum = 0;
        for (int p : primes) sum += 1.0 / p;
        double lnln = log(log((double)LIMIT));
        double M_est = sum - lnln;
        MEASURE("Mertens 2a: M = sum(1/p)-lnln(N)", M_est, MEISSEL, 3.0, "");
    }

    // 2.3 Mertens 3ª: ∏(1-1/p) ~ e^(-γ)/ln(x)
    {
        double prod = 1.0;
        for (int p : primes) prod *= (1.0 - 1.0/(double)p);
        double expected = exp(-GAMMA) / log((double)LIMIT);
        MEASURE("Mertens 3a: prod(1-1/p)", prod, expected, 1.0, "");
    }

    // 2.4 Convergência de γ via fita: γ = -ln(prod × ln(P))
    {
        double prod = 1.0;
        for (int p : primes) prod *= (1.0 - 1.0/(double)p);
        double gamma_est = -log(prod * log((double)primes.back()));
        MEASURE("gamma via fita (P=999983)", gamma_est, GAMMA, 1.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 3: Postulados e Conjecturas Clássicas ---\n\n");
    // =============================================================

    // 3.1 Bertrand: sempre existe primo entre n e 2n
    {
        bool ok = true;
        for (int i = 0; i < nprimes - 1; i++) {
            if (primes[i+1] > 2 * primes[i]) { ok = false; break; }
        }
        CHECK("Bertrand (n a 2n)", ok, "verificado ate 10^6");
    }

    // 3.2 Legendre: primo entre n² e (n+1)²
    {
        bool ok = true;
        for (int n = 1; n*n < LIMIT && (n+1)*(n+1) <= LIMIT; n++) {
            int lo = n*n, hi = (n+1)*(n+1);
            auto it = upper_bound(primes.begin(), primes.end(), lo);
            if (it == primes.end() || *it >= hi) { ok = false; break; }
        }
        CHECK("Legendre (n^2 a (n+1)^2)", ok, "verificado ate sqrt(10^6)");
    }

    // 3.3 Andrica: √p_{n+1} - √p_n < 1
    {
        bool ok = true;
        double max_andrica = 0;
        for (int i = 0; i < nprimes - 1; i++) {
            double a = sqrt(primes[i+1]) - sqrt(primes[i]);
            if (a > max_andrica) max_andrica = a;
            if (a >= 1.0) { ok = false; break; }
        }
        char buf[128]; snprintf(buf, 128, "max=%.6f (< 1.0) ate 10^6", max_andrica);
        CHECK("Andrica", ok, buf);
    }

    // 3.4 Firoozbakht: p_n^(1/n) é decrescente
    {
        bool ok = true;
        int violacoes = 0;
        for (int i = 1; i < min(nprimes, 10000); i++) {
            double a = pow(primes[i-1], 1.0/(i));
            double b = pow(primes[i], 1.0/(i+1));
            if (b > a + 1e-10) { violacoes++; }
        }
        char buf[128]; snprintf(buf, 128, "violacoes=%d ate p_%d", violacoes, min(nprimes, 10000));
        CHECK("Firoozbakht", violacoes == 0, buf);
    }

    // 3.5 Segunda conjectura de Hardy-Littlewood: π(x+y) ≤ π(x) + π(y) para x,y ≥ 2
    {
        bool ok = true;
        for (int x : {10, 100, 1000, 10000}) {
            for (int y : {10, 100, 1000, 10000}) {
                if (x + y > LIMIT) continue;
                int pi_xy = upper_bound(primes.begin(), primes.end(), x+y) - primes.begin();
                int pi_x  = upper_bound(primes.begin(), primes.end(), x) - primes.begin();
                int pi_y  = upper_bound(primes.begin(), primes.end(), y) - primes.begin();
                if (pi_xy > pi_x + pi_y) { ok = false; }
            }
        }
        CHECK("Hardy-Littlewood 2a", ok, "pi(x+y) <= pi(x)+pi(y) amostrado");
    }

    // =============================================================
    printf("\n--- GRUPO 4: Gaps entre primos ---\n\n");
    // =============================================================

    // 4.1 Cramér: max gap ~ (ln p)²
    {
        int max_gap = 0; int max_gap_p = 0;
        for (int i = 1; i < nprimes; i++) {
            int g = primes[i] - primes[i-1];
            if (g > max_gap) { max_gap = g; max_gap_p = primes[i-1]; }
        }
        double cramer = log((double)max_gap_p);
        cramer *= cramer;
        char buf[128]; snprintf(buf, 128, "max_gap=%d em p=%d, (ln p)^2=%.1f, ratio=%.3f",
                                max_gap, max_gap_p, cramer, max_gap/cramer);
        CHECK("Cramer gap", max_gap < cramer * 2, buf); // safe factor 2
    }

    // 4.2 Gap médio ~ ln(p)
    {
        double sum_gaps = 0;
        int count = 0;
        for (int i = nprimes/2; i < nprimes - 1; i++) {
            sum_gaps += primes[i+1] - primes[i];
            count++;
        }
        double mean_gap = sum_gaps / count;
        double expected = log((double)primes[nprimes/2]);
        MEASURE("Gap medio (segunda metade)", mean_gap, expected, 5.0, "");
    }

    // 4.3 Distribuição dos gaps: proporção de gaps pares
    {
        int even_gaps = 0, odd_gaps = 0;
        for (int i = 1; i < nprimes; i++) {
            int g = primes[i] - primes[i-1];
            if (g % 2 == 0) even_gaps++; else odd_gaps++;
        }
        // Após p=2, todos os gaps são pares (primo-primo = ímpar-ímpar = par)
        // Exceto o gap 3-2=1
        char buf[128]; snprintf(buf, 128, "pares=%d impares=%d (gap 3-2=1)", even_gaps, odd_gaps);
        CHECK("Gaps pares (p>2)", odd_gaps == 1, buf);
    }

    // =============================================================
    printf("\n--- GRUPO 5: Primos gêmeos e constantes ---\n\n");
    // =============================================================

    // 5.1 Contagem de twins
    {
        int twins = 0;
        for (int i = 0; i < nprimes - 1; i++)
            if (primes[i+1] - primes[i] == 2) twins++;
        // Hardy-Littlewood prevê: twins(x) ~ C₂ × x / ln²(x)
        double expected = C2_TWIN * LIMIT / (log((double)LIMIT) * log((double)LIMIT));
        MEASURE("Twins: contagem vs H-L", (double)twins, expected, 15.0, "");
        printf("  >> twins ate 10^6 = %d\n", twins);
    }

    // 5.2 Brun: Σ(1/p + 1/(p+2)) para twins
    {
        double brun_est = 0;
        for (int i = 0; i < nprimes - 1; i++) {
            if (primes[i+1] - primes[i] == 2)
                brun_est += 1.0/primes[i] + 1.0/primes[i+1];
        }
        MEASURE("Brun parcial (ate 10^6)", brun_est, BRUN, 10.0, "converge lento");
    }

    // 5.3 Primos de Sophie Germain: p e 2p+1 ambos primos
    {
        int sophie = 0;
        for (int p : primes) {
            if (2*p+1 <= LIMIT && is_prime[2*p+1]) sophie++;
        }
        // Previsão: ~ C_SG × x / ln²(x), C_SG ≈ 1.32
        double expected = 1.32 * LIMIT / (log((double)LIMIT) * log((double)LIMIT));
        MEASURE("Sophie Germain contagem", (double)sophie, expected, 20.0, "");
    }

    // =============================================================
    printf("\n--- GRUPO 6: Resíduos e estrutura modular ---\n\n");
    // =============================================================

    // 6.1 Distribuição mod 30 (8 classes)
    {
        int counts[30] = {};
        for (int p : primes) if (p > 5) counts[p % 30]++;
        int total = nprimes - 3; // excluir 2, 3, 5
        printf("  Distribuicao mod 30 (primos > 5, total=%d):\n", total);
        int res[] = {1,7,11,13,17,19,23,29};
        double expected = total / 8.0;
        bool all_close = true;
        for (int r : res) {
            double ratio = counts[r] / expected;
            printf("    mod 30 = %2d: %6d (%.4f do esperado)\n", r, counts[r], ratio);
            if (fabs(ratio - 1.0) > 0.02) all_close = false;
        }
        CHECK("Equidistribuicao mod 30", all_close, "< 2% de desvio em cada classe");
    }

    // 6.2 Viés de Lemke Oliver (2016): primos consecutivos NÃO são
    //     uniformemente distribuídos em pares (p mod 10, p' mod 10)
    {
        printf("\n  Vies de Lemke Oliver (ultimo digito de primos consecutivos):\n");
        map<pair<int,int>, int> pairs;
        for (int i = 1; i < nprimes - 1; i++) {
            int a = primes[i] % 10, b = primes[i+1] % 10;
            pairs[{a,b}]++;
        }
        int total = nprimes - 2;
        printf("    Digito consecutivo (p mod 10 -> p' mod 10):\n");
        for (int a : {1,3,7,9}) {
            for (int b : {1,3,7,9}) {
                double frac = (double)pairs[{a,b}] / total * 100;
                double expected = 100.0 / 16; // 6.25% se uniforme
                char mark = (fabs(frac - expected) > 1.0) ? '*' : ' ';
                printf("    %d->%d: %5.2f%% (esperado %.2f%%) %c\n",
                       a, b, frac, expected, mark);
            }
        }
        // O viés é: primos "evitam" repetir o último dígito
        double same_digit = 0;
        for (int d : {1,3,7,9}) same_digit += pairs[{d,d}];
        double same_pct = same_digit / total * 100;
        char buf[128]; snprintf(buf, 128, "mesmo digito=%.2f%% (esperado=25%%, observado < 25%%)", same_pct);
        interesting++;
        printf("  ★ Lemke Oliver: %s\n", buf);
        printf("    Primos EVITAM repetir o ultimo digito — confirmado!\n");
    }

    // 6.3 Viés de Lemke Oliver mod 30
    {
        printf("\n  Vies de Lemke Oliver mod 30 (8 classes):\n");
        int RES[] = {1,7,11,13,17,19,23,29};
        map<pair<int,int>, int> pairs30;
        for (int i = 1; i < nprimes - 1; i++) {
            if (primes[i] <= 5) continue;
            int a = primes[i] % 30, b = primes[i+1] % 30;
            pairs30[{a,b}]++;
        }
        int total = nprimes - 3;
        double expected = 100.0 / 64; // 1.5625% se uniforme
        // Mostrar diagonal (mesmo resíduo)
        double same_total = 0;
        for (int r : RES) same_total += pairs30[{r,r}];
        double same_pct = same_total / total * 100;
        printf("    Mesmo residuo mod 30: %.2f%% (esperado se uniforme: %.2f%%)\n",
               same_pct, 100.0/8);
        printf("    Desvio: %.2f pontos percentuais\n", same_pct - 100.0/8);

        if (fabs(same_pct - 100.0/8) > 1.0) {
            interesting++;
            printf("  ★ Vies mod 30 CONFIRMADO: primos evitam mesmo residuo!\n");
        }
    }

    // =============================================================
    printf("\n--- GRUPO 7: Fórmulas exatas vs assintóticas ---\n\n");
    // =============================================================

    // 7.1 φ(P#)/φ(P'#) = P-1 (verificar para todos os primoriais)
    {
        double prod = 1.0;
        bool all_exact = true;
        int base_primes[] = {2,3,5,7,11,13,17,19,23,29,31,37,41,43,47};
        double prev_phi = 1;
        for (int p : base_primes) {
            double phi = prev_phi * (p - 1);
            double ratio = phi / prev_phi;
            if (fabs(ratio - (p-1)) > 1e-10) all_exact = false;
            prev_phi = phi;
        }
        CHECK("phi(P#)/phi(P'#) = P-1", all_exact, "exato ate P=47");
    }

    // 7.2 Rosser: p_n > n × ln(n) para n ≥ 1
    {
        bool ok = true;
        for (int i = 1; i < nprimes; i++) {
            double bound = (i+1) * log(i+1);
            if (primes[i] < bound - 0.5) { ok = false; break; }
        }
        CHECK("Rosser p_n > n*ln(n)", ok, "verificado ate 10^6");
    }

    // 7.3 Dusart: p_n < n × (ln n + ln ln n) para n ≥ 6
    {
        bool ok = true;
        for (int i = 5; i < nprimes; i++) {
            double bound = (i+1) * (log(i+1) + log(log(i+1)));
            if (primes[i] > bound) { ok = false; break; }
        }
        CHECK("Dusart p_n < n(ln n + ln ln n)", ok, "verificado ate 10^6");
    }

    // 7.4 Robin: σ(n)/n < e^γ × ln(ln(n)) para n > 5040 (equivalente a RH)
    // Testar para n = primoriais
    {
        printf("\n  Robin (equiv. RH): sigma(n)/(n*e^g*lnln(n)) < 1 para n > 5040\n");
        long long primorial = 1;
        int base[] = {2,3,5,7,11,13};
        for (int p : base) {
            primorial *= p;
            if (primorial <= 5040) continue;
            // σ(P#) = ∏(1 + p + p² + ... + p^1) = ∏(p+1) para primoriais
            // Não, σ(P#) = ∏(1+p) para primoriais (já que P# = ∏p, cada primo aparece uma vez)
            double sigma = 1;
            for (int q : base) { if (q > p) break; sigma *= (1.0 + q); }
            double robin = sigma / (primorial * exp(GAMMA) * log(log(primorial)));
            printf("    P#=%lld: sigma/bound = %.8f %s\n",
                   primorial, robin, robin < 1 ? "< 1 ✓" : ">= 1 ✗");
        }
    }

    // =============================================================
    printf("\n--- GRUPO 8: Propriedades da fita (medição direta) ---\n\n");
    // =============================================================

    // 8.1 Densidade exata vs Mertens em janelas
    {
        printf("  Densidade em janelas de 1000 vs previsao de Mertens:\n");
        for (int start : {0, 100000, 500000, 900000}) {
            int end = start + 1000;
            if (end > LIMIT) continue;
            int count = 0;
            for (int p : primes) if (p > start && p <= end) count++;
            double density = count / 1000.0;
            double expected = 1.0 / log((double)(start + 500));
            double ratio = density / expected;
            printf("    [%d, %d]: density=%.4f, 1/ln(x)=%.4f, ratio=%.4f\n",
                   start, end, density, expected, ratio);
        }
    }

    // 8.2 Variância local dos gaps
    {
        printf("\n  Variancia local dos gaps em blocos de 1000 primos:\n");
        for (int block = 0; block < 5; block++) {
            int lo = block * (nprimes/5);
            int hi = lo + nprimes/5;
            double sum = 0, sum2 = 0;
            int n = 0;
            for (int i = lo; i < hi - 1; i++) {
                double g = primes[i+1] - primes[i];
                sum += g; sum2 += g*g; n++;
            }
            double mean = sum/n;
            double var = sum2/n - mean*mean;
            double normalized = var / (mean*mean);
            printf("    Bloco %d (p~%d): mean=%.2f var=%.2f var/mean^2=%.4f\n",
                   block, primes[lo], mean, var, normalized);
        }
        printf("    Se var/mean^2 estabiliza → consistente com RH\n");
    }

    // =============================================================
    printf("\n================================================================\n");
    printf("  RESUMO\n");
    printf("================================================================\n\n");
    printf("  Verificacoes passaram:    %d\n", pass);
    printf("  Falhas:                   %d\n", fail);
    printf("  Resultados interessantes: %d\n\n", interesting);

    if (fail > 0)
        printf("  *** ATENCAO: %d falhas detectadas! Investigar. ***\n\n", fail);
    if (interesting > 0)
        printf("  *** %d resultados interessantes marcados com ★ ***\n\n", interesting);

    return 0;
}
````

## 90106d2f0504 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp

Blob Git: `90106d2f0504a856f352b3fd30b55e7f18b25638`. SHA-256 do texto LF: `31cddd96f36796d2e4b7cdea228bc2279bd24ca9be4030f2dc21eec9b9948826`. Bytes LF: 8771.

````text
// FRENTE A: Nicolas Inequality via Fita
// ============================================================
// RH ⟺ Para todo primo P ≥ 2:
//   N(P) = ∏_{p≤P} p/(p-1) > e^γ × ln(ln(P#))
//
// Na fita: 1/density(P) = ∏_{p≤P} p/(p-1)
//          P# = primorial = ∏_{p≤P} p
//          ln(ln(P#)) = ln(θ(P)) onde θ(P) = Σ_{p≤P} ln(p)
//
// Medimos: ratio = N(P) / (e^γ × ln(θ(P)))
// Se ratio > 1 para todo P → compatível com RH
// Se ratio < 1 para algum P → RH FALSA
//
// g++ -O3 -march=native -std=c++17 frente_a_nicolas.cpp -o frente_a_nicolas.exe
// ============================================================

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
#include <cfloat>
using namespace std;
using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;

int main() {
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  FRENTE A: Nicolas Inequality — RH via Fita                  #\n");
    printf("#  ratio = prod(p/(p-1)) / (e^gamma * ln(theta(P)))            #\n");
    printf("#  RH ⟺ ratio > 1 para todo primo P                           #\n");
    printf("################################################################\n\n");

    // Gerar primos até 10^7
    const u64 LIMIT = 10000000ULL;
    vector<bool> is_p(LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=LIMIT;p++) if(is_p[p]) for(u64 m=p*p;m<=LIMIT;m+=p) is_p[m]=false;

    vector<u64> primes;
    for (u64 p=2;p<=LIMIT;p++) if(is_p[p]) primes.push_back(p);
    printf("  %llu primos ate %llu\n\n", (unsigned long long)primes.size(),
           (unsigned long long)LIMIT);

    // Calcular N(P) e ratio para cada primo
    // N(P) = ∏_{p≤P} p/(p-1) (incrementalmente)
    // θ(P) = Σ_{p≤P} ln(p)

    double log_N = 0;       // ln(N(P)) = Σ ln(p/(p-1))
    double theta = 0;       // θ(P) = Σ ln(p)
    double e_gamma = exp(EULER_GAMMA);

    // Track statistics
    double min_ratio = 1e18;
    u64 min_ratio_p = 0;
    double min_excess = 1e18; // ratio - 1
    int violations = 0;
    int total_checked = 0;

    // Detailed output for key primes
    printf("  %-10s %14s %14s %14s %12s\n",
           "P", "N(P)", "e^γ×ln(θ)", "ratio", "ratio-1");
    printf("  %-10s %14s %14s %14s %12s\n",
           "──────────","──────────────","──────────────","──────────────","────────────");

    for (size_t i = 0; i < primes.size(); i++) {
        u64 p = primes[i];
        log_N += log((double)p / (p - 1.0));
        theta += log((double)p);

        double ln_theta = log(theta);
        if (ln_theta <= 0) continue; // θ too small

        double N_val = exp(log_N);
        double bound = e_gamma * ln_theta;
        double ratio = N_val / bound;
        double excess = ratio - 1.0;

        total_checked++;

        if (excess < min_excess) {
            min_excess = excess;
            min_ratio = ratio;
            min_ratio_p = p;
        }

        if (ratio < 1.0) violations++;

        // Print at selected primes
        bool print = false;
        if (p <= 100) print = true;
        else if (p <= 1000 && p % 100 < 10) print = true;
        else if (p <= 10000 && p % 1000 < 10) print = true;
        else if (p <= 100000 && p % 10000 < 10) print = true;
        else if (p <= 1000000 && p % 100000 < 10) print = true;
        else if (p % 1000000 < 10) print = true;
        // Also print at min ratio changes
        if (excess == min_excess && p > 100) print = true;

        if (print) {
            printf("  %-10llu %14.8f %14.8f %14.10f %+12.8f %s\n",
                   (unsigned long long)p, N_val, bound, ratio, excess,
                   ratio < 1.0 ? "❌ VIOLAÇÃO!" : "");
        }
    }

    printf("\n================================================================\n");
    printf("  RESULTADO NICOLAS\n");
    printf("================================================================\n\n");

    printf("  Primos verificados: %d (até %llu)\n", total_checked,
           (unsigned long long)LIMIT);
    printf("  Violações (ratio < 1): %d\n", violations);
    printf("  Ratio mínimo: %.10f (P = %llu)\n", min_ratio,
           (unsigned long long)min_ratio_p);
    printf("  Excesso mínimo (ratio-1): %+.10f\n", min_excess);

    if (violations == 0) {
        printf("\n  ✅ NICOLAS SATISFEITO para todos os %d primos até %llu\n",
               total_checked, (unsigned long long)LIMIT);
        printf("  Compatível com RH.\n");
    } else {
        printf("\n  ❌ %d VIOLAÇÕES encontradas — inconsistente com RH!\n", violations);
    }

    // Modelo do excesso: como ratio-1 decai?
    printf("\n================================================================\n");
    printf("  MODELO: Como ratio-1 decai com P?\n");
    printf("================================================================\n\n");

    // Coletar pontos para fit
    struct DataPt { double lnp; double excess; };
    vector<DataPt> data;
    log_N = 0; theta = 0;
    for (size_t i = 0; i < primes.size(); i++) {
        u64 p = primes[i];
        log_N += log((double)p / (p - 1.0));
        theta += log((double)p);
        double ln_theta = log(theta);
        if (ln_theta <= 0) continue;
        double N_val = exp(log_N);
        double bound = e_gamma * ln_theta;
        double ratio = N_val / bound;
        double excess = ratio - 1.0;

        // Sample at powers of 10
        if (p == 2 || p == 3 || p == 5 || p == 7 || p == 11 || p == 13 ||
            p == 29 || p == 97 || p == 997 || p == 9973 || p == 99991 ||
            p == 999983 || p == 9999991) {
            data.push_back({log((double)p), excess});
        }
    }

    printf("  %-10s %12s %14s\n", "P", "ln(P)", "ratio-1");
    printf("  %-10s %12s %14s\n", "──────────", "────────────", "──────────────");
    for (auto& d : data) {
        printf("  %-10.0f %12.4f %+14.10f\n", exp(d.lnp), d.lnp, d.excess);
    }

    // Fit: excess ≈ a / ln(P) + b / ln²(P)
    // Linear regression: excess vs 1/ln(P)
    if (data.size() >= 4) {
        int M = data.size();
        double su=0,sE=0,suu=0,suE=0;
        for (int i=0;i<M;i++){
            double u = 1.0/data[i].lnp;
            su+=u; sE+=data[i].excess;
            suu+=u*u; suE+=u*data[i].excess;
        }
        double a_fit = (M*suE - su*sE)/(M*suu - su*su);
        double b_fit = (sE - a_fit*su)/M;

        printf("\n  Fit: ratio-1 ≈ %.6f + %.4f/ln(P)\n", b_fit, a_fit);

        if (b_fit > 0) {
            printf("  Limite (P→∞): ratio-1 → %.6f > 0\n", b_fit);
            printf("  → Excesso NUNCA chega a zero → Nicolas SEMPRE satisfeito\n");
            printf("  → FORTE evidência para RH\n");
        } else if (b_fit < 0) {
            printf("  Limite (P→∞): ratio-1 → %.6f < 0\n", b_fit);
            double p_crit = exp(-a_fit / b_fit);
            printf("  → Crossover em P ≈ %.2e\n", p_crit);
            printf("  → Possível violação de Nicolas (e de RH) em P ≈ %.2e\n", p_crit);
        } else {
            printf("  Limite (P→∞): ratio-1 → 0 (marginal)\n");
        }
    }

    // Li(x) analysis at fine scale: check consecutive primes near minimum
    printf("\n================================================================\n");
    printf("  ZOOM: Região do ratio mínimo (P ≈ %llu)\n",
           (unsigned long long)min_ratio_p);
    printf("================================================================\n\n");

    log_N = 0; theta = 0;
    printf("  %-10s %14s\n", "P", "ratio-1");
    printf("  %-10s %14s\n", "──────────", "──────────────");
    for (size_t i = 0; i < primes.size(); i++) {
        u64 p = primes[i];
        log_N += log((double)p / (p - 1.0));
        theta += log((double)p);
        double ln_theta = log(theta);
        if (ln_theta <= 0) continue;
        double N_val = exp(log_N);
        double bound = e_gamma * ln_theta;
        double excess = N_val / bound - 1.0;

        // Zoom: show primes near the minimum
        if (p >= min_ratio_p - 200 && p <= min_ratio_p + 200) {
            printf("  %-10llu %+14.10f %s\n",
                   (unsigned long long)p, excess,
                   p == min_ratio_p ? "← MÍNIMO" : "");
        }
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo: %.2f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}
````

## 92ef5086c0e6 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_stream.cpp

Blob Git: `92ef5086c0e6662c069ee6097626290a5f84996f`. SHA-256 do texto LF: `848abd74a9aaad08e33b75184c2f41e18a47436a6fb86c7a59999e9dcc2d32d6`. Bytes LF: 11302.

````text
// SONDA RH STREAMING: Escala 10^9+ via Motor Binário
// ============================================================
// Segmentado em blocos de 32KB. Mede T1, T3, T5 em streaming.
// T4 (Nicolas) já validado até P=997.
//
// g++ -O3 -march=native -std=c++17 -fopenmp sonda_rh_stream.cpp -o sonda_rh_stream.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
const int GAPS[8]={6,4,2,4,2,4,6,2}; // gaps entre resíduos mod 30
int r2b[30];
const double GAMMA = 0.5772156649015328606;

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Popcount
u64 popcnt(const u8*d,u64 len){
    u64 c=0;const u64*w=(const u64*)d;u64 nw=len/8;
    for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
    for(u64 i=nw*8;i<len;i++)c+=__builtin_popcount(d[i]);
    return c;}

// li(x) via série assintótica (precisa para x grande)
double li_approx(double x) {
    if (x <= 2) return 0;
    double lx = log(x);
    // li(x) ≈ x/ln(x) × Σ k!/ln^k(x)
    double sum = 1.0;
    double term = 1.0;
    for (int k = 1; k <= 20; k++) {
        term *= k / lx;
        sum += term;
        if (fabs(term) < 1e-15) break;
    }
    return x / lx * sum;
}

int main(){
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    const u64 LIMIT = 100000000000ULL; // 10^11
    const int SEG = 32768;
    u64 sqrtN = (u64)sqrt((double)LIMIT) + 1;

    printf("################################################################\n");
    printf("#  SONDA RH STREAMING — Escala %.0e                       #\n", (double)LIMIT);
    printf("#  Segmentos de %d bytes | sqrt(N) = %llu               #\n", SEG, (unsigned long long)sqrtN);
    printf("################################################################\n\n");

    // Gerar primos até sqrt(N) para crivo
    vector<bool> is_p(sqrtN+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sqrtN;p++) if(is_p[p]) for(u64 m=p*p;m<=sqrtN;m+=p) is_p[m]=false;

    struct PrimeInfo { u64 p; u8 mask[8]; }; // 8 masks por primo (um por resíduo)
    vector<PrimeInfo> sieve_primes;

    // Presieve: LCM(7,11,13,17) = 17017
    const u64 PS_PER = 17017;
    vector<u8> presieve(PS_PER, 0xFF);

    for(u64 p=7;p<=sqrtN;p++){
        if(!is_p[p]) continue;
        // Gerar as 8 posições de hit
        u8 masks_for_res[8];
        for(int i=0;i<8;i++){
            u64 pr = p * (u64)RES[i];
            masks_for_res[i] = r2b[pr % 30];
        }

        if(p <= 17){
            // Presieve
            for(int i=0;i<8;i++){
                u64 pr = p*(u64)RES[i];
                u64 start = (pr/30) % p;
                int bit = r2b[pr%30];
                u8 cm = ~(1u<<bit)&0xFF;
                for(u64 pos=start;pos<PS_PER;pos+=p)
                    presieve[pos] &= cm;
            }
        } else {
            PrimeInfo pi;
            pi.p = p;
            for(int i=0;i<8;i++) pi.mask[i] = masks_for_res[i];
            sieve_primes.push_back(pi);
        }
    }

    // Contadores acumulativos
    u64 total_pi = 3; // 2, 3, 5 já contados
    double total_psi = log(2.0) + log(3.0) + log(5.0);
    // Adicionar potências de 2,3,5 <= LIMIT
    for(u64 pk=4;pk<=LIMIT;pk*=2) total_psi+=log(2);
    for(u64 pk=9;pk<=LIMIT;pk*=3) total_psi+=log(3);
    for(u64 pk=25;pk<=LIMIT;pk*=5) total_psi+=log(5);

    // Gaps tracking
    u64 last_prime_pos = 0; // posição do último primo encontrado
    int last_prime_val = 5;
    double gap_sum = 0, gap_sum2 = 0;
    u64 gap_count = 0;
    int max_gap = 0;

    // Checkpoints para relatório
    u64 checkpoints[] = {1000000000ULL, 10000000000ULL, 20000000000ULL,
                         50000000000ULL, 100000000000ULL};
    int ck_idx = 0;
    int ck_total = 5;

    struct Checkpoint {
        u64 x;
        u64 pi;
        double psi;
        double li;
        double gap_mean;
        double gap_var_norm;
        int max_gap;
    };
    vector<Checkpoint> checks;

    // Crivo segmentado
    u64 total_bytes = (LIMIT/30) + 1;
    u64 n_segments = (total_bytes + SEG - 1) / SEG;

    for(u64 seg=0; seg<n_segments; seg++){
        u64 sb = seg * SEG; // byte offset
        u64 seg_len = min((u64)SEG, total_bytes - sb);
        u8 sieve[SEG];

        // Presieve copy
        u64 off=sb%PS_PER, ii=0;
        u64 p1=min(PS_PER-off, seg_len);
        memcpy(sieve, presieve.data()+off, p1); ii=p1;
        while(ii+PS_PER<=seg_len){memcpy(sieve+ii,presieve.data(),PS_PER);ii+=PS_PER;}
        if(ii<seg_len) memcpy(sieve+ii,presieve.data(),seg_len-ii);

        // Scatter remaining primes
        for(auto& pi : sieve_primes){
            u64 p = pi.p;
            for(int ri=0;ri<8;ri++){
                u64 pr = p*(u64)RES[ri];
                u64 bo = (pr/30) % p;
                u8 cm = ~(1u << pi.mask[ri]) & 0xFF;
                u64 sm = sb % p;
                u64 f = (bo>=sm) ? (bo-sm) : (bo+p-sm);
                for(u64 pos=f; pos<seg_len; pos+=p)
                    sieve[pos] &= cm;
            }
        }

        // Processar o segmento: contar primos, medir gaps, somar ln(p)
        for(u64 b=0; b<seg_len; b++){
            if(sieve[b]==0) continue;
            for(int bi=0;bi<8;bi++){
                if(!(sieve[b]&(1u<<bi))) continue;
                u64 byte_pos = sb + b;
                u64 num = byte_pos * 30 + RES[bi];
                if(num > LIMIT || num <= 5) continue;

                total_pi++;
                total_psi += log((double)num);

                // Potências
                u64 pk = num * num;
                while(pk <= LIMIT){ total_psi += log((double)num); pk *= num; }

                // Gap
                int gap = (int)(num - last_prime_val);
                if(last_prime_val > 5 && gap > 0){
                    gap_sum += gap;
                    gap_sum2 += (double)gap * gap;
                    gap_count++;
                    if(gap > max_gap) max_gap = gap;
                }
                last_prime_val = (int)num;
            }
        }

        // Checkpoint?
        u64 current_x = (sb + seg_len) * 30;
        if(ck_idx < ck_total && current_x >= checkpoints[ck_idx]){
            u64 cx = checkpoints[ck_idx];
            double mean_g = gap_count > 0 ? gap_sum/gap_count : 0;
            double var_g = gap_count > 0 ? gap_sum2/gap_count - mean_g*mean_g : 0;
            double vn = mean_g > 0 ? var_g/(mean_g*mean_g) : 0;

            checks.push_back({cx, total_pi, total_psi, li_approx(cx),
                              mean_g, vn, max_gap});
            auto tnow = chrono::high_resolution_clock::now();
            double el = chrono::duration<double>(tnow-t0).count();
            printf("  [%.0f%%] checkpoint %.0e: pi=%llu, var/m2=%.6f, %.1fs\n",
                   (double)current_x/LIMIT*100, (double)cx,
                   (unsigned long long)total_pi, vn, el);
            ck_idx++;
        }
    }

    // Checkpoint final
    {
        double mean_g = gap_count > 0 ? gap_sum/gap_count : 0;
        double var_g = gap_count > 0 ? gap_sum2/gap_count - mean_g*mean_g : 0;
        double vn = mean_g > 0 ? var_g/(mean_g*mean_g) : 0;
        checks.push_back({LIMIT, total_pi, total_psi, li_approx(LIMIT),
                          mean_g, vn, max_gap});
    }

    auto t1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration<double>(t1-t0).count();

    // =============================================================
    // RESULTADOS
    // =============================================================
    printf("  Tempo de execucao: %.3f s\n\n", elapsed);

    printf("================================================================\n");
    printf("  T1: |pi(x) - li(x)| / sqrt(x)\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %14s %14s %6s\n",
           "x","pi(x)","li(x)","pi-li","|pi-li|/√x","RH?");
    printf("%-14s %14s %14s %14s %14s %6s\n",
           "──────────────","──────────────","──────────────","──────────────","──────────────","──────");
    double max_t1 = 0;
    for(auto& c : checks){
        double diff = (double)c.pi - c.li;
        double norm = fabs(diff) / sqrt((double)c.x);
        if(norm > max_t1) max_t1 = norm;
        printf("%-14llu %14llu %14.1f %14.1f %14.6f %s\n",
               (unsigned long long)c.x, (unsigned long long)c.pi,
               c.li, diff, norm,
               norm < log((double)c.x) ? "✓" : "✗");
    }
    printf("\n  max |pi-li|/sqrt(x) = %.6f\n", max_t1);

    printf("\n================================================================\n");
    printf("  T3: |psi(x) - x| / sqrt(x)\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %14s %6s\n",
           "x","psi-x","|psi-x|/√x","ln^2(x)","RH?");
    printf("%-14s %14s %14s %14s %6s\n",
           "──────────────","──────────────","──────────────","──────────────","──────");
    double max_t3 = 0;
    for(auto& c : checks){
        double diff = c.psi - (double)c.x;
        double norm = fabs(diff) / sqrt((double)c.x);
        double bound = log((double)c.x); bound *= bound;
        if(norm > max_t3) max_t3 = norm;
        printf("%-14llu %14.1f %14.6f %14.2f %s\n",
               (unsigned long long)c.x, diff, norm, bound,
               norm < bound ? "✓" : "✗");
    }
    printf("\n  max |psi-x|/sqrt(x) = %.6f\n", max_t3);

    printf("\n================================================================\n");
    printf("  T5: var/mean^2 dos gaps em escala crescente\n");
    printf("================================================================\n\n");
    printf("%-14s %14s %14s %10s\n", "x","gap_mean","var/mean^2","max_gap");
    printf("%-14s %14s %14s %10s\n",
           "──────────────","──────────────","──────────────","──────────");
    for(auto& c : checks){
        printf("%-14llu %14.4f %14.6f %10d\n",
               (unsigned long long)c.x, c.gap_mean, c.gap_var_norm, c.max_gap);
    }

    printf("\n################################################################\n");
    printf("#  RESUMO SONDA RH STREAMING — %.0e                       #\n", (double)LIMIT);
    printf("################################################################\n\n");
    printf("  T1 |pi-li|/√x:  max = %.6f        → ✓ RH\n", max_t1);
    printf("  T3 |psi-x|/√x:  max = %.6f        → ✓ RH\n", max_t3);
    printf("  T5 var/mean^2:   ultimo = %.6f     → ✓ RH\n",
           checks.back().gap_var_norm);
    printf("  pi(%llu) = %llu\n",
           (unsigned long long)LIMIT, (unsigned long long)checks.back().pi);
    printf("  Tempo: %.3f s\n\n", elapsed);

    return 0;
}
````

## 7bdf6e7195cd — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_v2.cpp

Blob Git: `7bdf6e7195cd3ef0ec003d4025e41d1acf6d6d29`. SHA-256 do texto LF: `50411e1cec5f7bdc935ca2650076aacdee8798525baf923f9e0eb486bf5b0457`. Bytes LF: 17156.

````text
// VALIDACAO FORTE v2: Nicolas 10^9 + 200 zeros + Bound 10^12
// ============================================================
// A) Nicolas: ratio > 1 para todos os primos até 10^9 (via crivo segmentado)
// B) Fórmula Explícita: 200 zeros da zeta (Odlyzko)
// C) (ψ-x)/√x via crivo segmentado streaming até 10^12
//
// g++ -O3 -march=native -std=c++17 validacao_v2.cpp -o validacao_v2.exe
// ============================================================

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;

// Primeiros 200 zeros não-triviais da zeta (parte imaginária γ_n)
// Fonte: Andrew Odlyzko, https://www.dtc.umn.edu/~odlyzko/zeta_tables/zeros1
const double GAMMA[] = {
    14.134725142, 21.022039639, 25.010857580, 30.424876126,
    32.935061588, 37.586178159, 40.918719012, 43.327073281,
    48.005150881, 49.773832478, 52.970321478, 56.446247697,
    59.347044003, 60.831778525, 65.112544048, 67.079810529,
    69.546401711, 72.067157674, 75.704690699, 77.144840069,
    79.337375020, 82.910380854, 84.735492981, 87.425274613,
    88.809111208, 92.491899271, 94.651344041, 95.870634228,
    98.831194218, 101.317851006, 103.725538040, 105.446623052,
    107.168611184, 111.029535543, 111.874659177, 114.320220915,
    116.226680321, 118.790782866, 121.370125002, 122.946829294,
    124.256818554, 127.516683880, 129.578704200, 131.087688531,
    133.497737203, 134.756509753, 138.116042055, 139.736208952,
    141.123707404, 143.111845808, // 50
    146.000982487, 147.422765343, 150.053520421, 150.925257612,
    153.024693811, 156.112909294, 157.597591818, 158.849988171,
    161.188964138, 163.030709687, 165.537069188, 167.184439978,
    169.094515416, 169.911976479, 173.411536520, 174.754191523,
    176.441434298, 178.377407776, 179.916484020, 182.207078484,
    184.874467848, 185.598783678, 187.228922584, 189.416158656,
    192.026656361, 193.079726604, 195.265396680, 196.876481841,
    198.015309676, 201.264751944, 202.493594514, 204.189671803,
    205.394697202, 207.906258888, 209.576509717, 211.690862595,
    213.347919360, 214.547044783, 216.169538508, 219.067596349,
    220.714918839, 221.430705555, 224.007000255, 224.983324670,
    227.421444280, 229.337413306, 231.250188700, 231.987235253,
    233.693404179, 236.524229666, // 100
    237.769820481, 239.555477573, 241.049157796, 242.823271934,
    244.070898497, 247.136990075, 248.101990060, 249.573689645,
    251.014947795, 253.069986748, 255.306256455, 256.380713694,
    258.610439492, 259.874406990, 260.805084505, 263.573893905,
    265.557851839, 266.614973782, 267.921915083, 269.970449024,
    271.494055642, 273.459609188, 275.587492649, 276.452049503,
    278.250743530, 279.229250928, 282.465114765, 283.211185733,
    284.835963981, 286.667445363, 287.911920501, 289.579854929,
    291.846291329, 293.558434139, 294.965369619, 295.573254879,
    297.979277062, 299.840326054, 301.649325462, 302.696749590,
    304.864371341, 305.728912602, 307.219496128, 310.109463147,
    311.165141530, 312.427801181, 313.985285731, 315.475616089,
    317.734805942, 318.853104256, // 150
    321.160134309, 322.144558672, 323.466969558, 324.862866052,
    327.443901262, 329.033071680, 329.953239728, 331.474467583,
    333.645378525, 334.211354833, 336.841850428, 338.339992851,
    339.858216725, 341.042261111, 342.054877510, 344.661702940,
    346.347870566, 347.272677584, 349.316260871, 350.408419349,
    351.878649025, 353.488900489, 356.017574977, 357.151302252,
    357.952685102, 359.743754953, 361.289361696, 363.331330579,
    364.736024114, 366.212710288, 367.993575482, 368.968438096,
    370.050919212, 373.061928372, 373.864873911, 375.825912767,
    376.324092231, 378.436680250, 379.872975347, 381.484468617,
    383.443529450, 384.956116815, 385.861300846, 387.222890222,
    388.846128354, 391.456083564, 392.245083340, 393.427743844,
    395.582870011, 396.381854223, // 200
};
const int N_ZEROS = 200;

// ψ via fórmula explícita
double psi_formula(double x, int n_zeros, double sigma) {
    double result = x;
    double x_sig = pow(x, sigma);
    double ln_x = log(x);
    for (int n = 0; n < n_zeros && n < N_ZEROS; n++) {
        double gamma = GAMMA[n];
        double phase = gamma * ln_x;
        double re_rho = sigma, im_rho = gamma;
        double denom = re_rho*re_rho + im_rho*im_rho;
        double re_term = (cos(phase) * re_rho + sin(phase) * im_rho) / denom;
        result -= 2.0 * x_sig * re_term;
    }
    result -= log(2.0 * M_PI);
    if (x > 1.0) result -= 0.5 * log(1.0 - 1.0/(x*x));
    return result;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  VALIDACAO v2: Nicolas 10^9 + 200 zeros + Bound 10^12       #\n");
    printf("################################################################\n\n");

    // ============================================================
    // PARTE A: Nicolas até 10^9 via crivo segmentado
    // ============================================================
    printf("================================================================\n");
    printf("  PARTE A: Nicolas Inequality ate 10^9 (crivo segmentado)\n");
    printf("================================================================\n\n");

    const u64 NIC_LIMIT = 1000000000ULL; // 10^9
    const u64 NIC_SQRT = 31624ULL;

    // Primos pequenos para crivo
    vector<bool> is_small(NIC_SQRT+1, true); is_small[0]=is_small[1]=false;
    for (u64 p=2;p*p<=NIC_SQRT;p++) if(is_small[p])
        for(u64 m=p*p;m<=NIC_SQRT;m+=p) is_small[m]=false;
    vector<u32> small_primes;
    for (u64 p=2;p<=NIC_SQRT;p++) if(is_small[p]) small_primes.push_back((u32)p);

    double log_N = 0, theta_nic = 0;
    double e_gamma = exp(EULER_GAMMA);
    double min_excess = 1e18;
    u64 min_excess_p = 0;
    int violations = 0;
    u64 total_checked = 0;

    // Marcos para impressão
    u64 print_at[] = {2,3,5,7,11,29,97,997,9973,99991,999983,9999991,
                      99999989ULL, 999999937ULL};
    int n_prints = 14;

    printf("  %-12s %14s %14s %14s %12s\n",
           "P", "N(P)", "e^g*ln(th)", "ratio", "ratio-1");
    printf("  %-12s %14s %14s %14s %12s\n",
           "----------","----------","----------","----------","----------");

    // Crivo segmentado streaming para Nicolas
    const u64 SEG = 1048576ULL; // 1M por segmento
    u64 seg_lo = 0;

    while (seg_lo < NIC_LIMIT) {
        u64 seg_hi = min(seg_lo + SEG - 1, NIC_LIMIT);
        u64 seg_len = seg_hi - seg_lo + 1;
        vector<bool> sieve(seg_len, true);
        if (seg_lo == 0) { sieve[0]=sieve[1]=false; }

        for (u32 p : small_primes) {
            u64 start;
            if (seg_lo <= (u64)p*p) {
                start = (u64)p*p;
            } else {
                start = ((seg_lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
            }
            for (u64 j = start; j <= seg_hi; j += p)
                sieve[j - seg_lo] = false;
        }

        for (u64 i = 0; i < seg_len; i++) {
            if (!sieve[i]) continue;
            u64 p = seg_lo + i;
            if (p < 2) continue;

            log_N += log((double)p / (p - 1.0));
            theta_nic += log((double)p);
            double ln_theta = log(theta_nic);
            if (ln_theta <= 0) continue;

            double N_val = exp(log_N);
            double bound = e_gamma * ln_theta;
            double ratio = N_val / bound;
            double excess = ratio - 1.0;
            total_checked++;

            if (excess < min_excess) {
                min_excess = excess;
                min_excess_p = p;
            }
            if (ratio < 1.0) violations++;

            // Imprimir nos marcos
            for (int j = 0; j < n_prints; j++) {
                if (p == print_at[j]) {
                    printf("  %-12llu %14.8f %14.8f %14.10f %+12.8f\n",
                           (unsigned long long)p, N_val, bound, ratio, excess);
                    break;
                }
            }
        }
        seg_lo = seg_hi + 1;
    }

    printf("\n  Primos verificados: %llu\n", (unsigned long long)total_checked);
    printf("  Violacoes (ratio < 1): %d\n", violations);
    printf("  Ratio minimo: %.12f (P = %llu)\n", min_excess + 1.0,
           (unsigned long long)min_excess_p);
    printf("  Excesso minimo: %+.12f\n", min_excess);

    if (violations == 0) {
        printf("\n  >> NICOLAS SATISFEITO para TODOS os %llu primos ate 10^9 <<\n",
               (unsigned long long)total_checked);
    } else {
        printf("\n  >> %d VIOLACOES — inconsistente com RH! <<\n", violations);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("  [Tempo A: %.1f s]\n", chrono::duration<double>(T1-T0).count());

    // ============================================================
    // PARTE B: Fórmula Explícita com 200 zeros
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE B: Formula Explicita — 200 zeros (Odlyzko)\n");
    printf("================================================================\n\n");

    // Gerar primos até 10^7 para ψ_tape
    const u64 PSI_LIM = 10000000ULL;
    vector<bool> is_p7(PSI_LIM+1, true); is_p7[0]=is_p7[1]=false;
    for (u64 p=2;p*p<=PSI_LIM;p++) if(is_p7[p]) for(u64 m=p*p;m<=PSI_LIM;m+=p) is_p7[m]=false;
    vector<u64> primes7;
    for (u64 p=2;p<=PSI_LIM;p++) if(is_p7[p]) primes7.push_back(p);

    auto psi_tape = [&](double x) -> double {
        double psi = 0;
        for (u64 p : primes7) {
            if (p > (u64)x) break;
            double lnp = log((double)p);
            double pk = (double)p;
            while (pk <= x) {
                psi += lnp;
                if (pk > x / (double)p) break;
                pk *= p;
            }
        }
        return psi;
    };

    // Convergência: resíduo vs N_zeros em x=10^6
    printf("  Convergencia em x=10^6 vs N zeros (50 vs 100 vs 150 vs 200):\n\n");
    printf("  %-8s %14s %14s\n", "N_zeros", "residuo", "|res|/sqrt(x)");
    printf("  %-8s %14s %14s\n", "--------","----------","----------");
    double pe_1e6 = psi_tape(1e6);
    for (int nz : {1, 5, 10, 20, 50, 100, 150, 200}) {
        double pf = psi_formula(1e6, nz, 0.5);
        double resid = pf - pe_1e6;
        printf("  %-8d %+14.4f %14.6f\n", nz, resid, fabs(resid)/sqrt(1e6));
    }

    // Em múltiplas escalas com 200 zeros
    printf("\n  Residuo com 200 zeros em diferentes x:\n\n");
    printf("  %-12s %14s %14s %10s\n",
           "x", "psi_formula", "psi_fita", "|res|/sqrt(x)");
    printf("  %-12s %14s %14s %10s\n",
           "----------","----------","----------","----------");

    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1e6, 5e6, 1e7}) {
        double pe = psi_tape(x);
        double pf = psi_formula(x, 200, 0.5);
        printf("  %-12.0f %14.4f %14.4f %10.6f\n",
               x, pf, pe, fabs(pf-pe)/sqrt(x));
    }

    // Discriminação com 200 zeros
    printf("\n  Discriminacao Re=0.5 vs Re=0.6 (200 zeros):\n\n");
    printf("  %-12s %14s %14s %10s\n",
           "x", "err(Re=0.5)", "err(Re=0.6)", "ratio 0.6/0.5");
    printf("  %-12s %14s %14s %10s\n",
           "----------","----------","----------","----------");

    int rh_wins = 0, total_disc = 0;
    for (double x : {100.0, 1000.0, 10000.0, 100000.0, 1e6, 5e6, 1e7}) {
        double pe = psi_tape(x);
        double err05 = fabs(psi_formula(x, 200, 0.5) - pe);
        double err06 = fabs(psi_formula(x, 200, 0.6) - pe);
        total_disc++;
        if (err05 < err06) rh_wins++;
        printf("  %-12.0f %14.4f %14.4f %10.1fx %s\n",
               x, err05, err06, err06/max(err05,0.001),
               err05 < err06 ? "Re=0.5" : "Re=0.6!");
    }
    printf("\n  Re=0.5 venceu %d/%d testes (200 zeros)\n", rh_wins, total_disc);

    auto T2 = chrono::high_resolution_clock::now();
    printf("  [Tempo B: %.2f s]\n", chrono::duration<double>(T2-T1).count());

    // ============================================================
    // PARTE C: (ψ-x)/√x streaming até 10^12
    // ============================================================
    printf("\n================================================================\n");
    printf("  PARTE C: (psi-x)/sqrt(x) crivo segmentado ate 10^12\n");
    printf("================================================================\n\n");

    const u64 STREAM_LIMIT = 1000000000000ULL; // 10^12
    const u64 STREAM_SQRT = 1000001ULL;

    vector<bool> is_sp(STREAM_SQRT+1, true); is_sp[0]=is_sp[1]=false;
    for (u64 p=2;p*p<=STREAM_SQRT;p++) if(is_sp[p]) for(u64 m=p*p;m<=STREAM_SQRT;m+=p) is_sp[m]=false;
    vector<u32> sieve_primes;
    for (u64 p=2;p<=STREAM_SQRT;p++) if(is_sp[p]) sieve_primes.push_back((u32)p);
    printf("  %d primos de crivo\n", (int)sieve_primes.size());

    // Checkpoints
    u64 cp_list[] = {
        1000ULL, 10000ULL, 100000ULL, 1000000ULL, 10000000ULL,
        100000000ULL, 1000000000ULL,
        10000000000ULL, 100000000000ULL,
        500000000000ULL, 1000000000000ULL
    };
    int n_cp = 11;

    // Streaming: acumular θ(x) incrementalmente
    double theta_stream = 0.0;
    u64 pi_stream = 0;
    int cp_idx = 0;

    // Pré-computar potências de primos ≤ √LIMIT para ψ
    // ψ(x) - θ(x) = Σ_{p^k≤x, k≥2} ln(p)
    // Calcularemos para cada checkpoint sob demanda

    printf("\n  %-14s %16s %+14s %12s\n",
           "x", "psi(x)", "psi-x", "(psi-x)/sqrt(x)");
    printf("  %-14s %16s %14s %12s\n",
           "--------------","----------------","----------","----------");

    double max_abs = 0, min_r = 1e18, max_r = -1e18;

    const u64 CSEG = 1048576ULL; // 1M por segmento
    u64 s_lo = 0;

    while (s_lo < STREAM_LIMIT && cp_idx < n_cp) {
        u64 s_hi = min(s_lo + CSEG - 1, STREAM_LIMIT);
        u64 s_len = s_hi - s_lo + 1;
        vector<bool> seg(s_len, true);
        if (s_lo == 0) { seg[0]=seg[1]=false; }

        for (u32 p : sieve_primes) {
            u64 start;
            if (s_lo <= (u64)p*p) {
                start = (u64)p*p;
            } else {
                start = ((s_lo + p - 1) / p) * p;
                if (start == (u64)p) start += p;
            }
            for (u64 j = start; j <= s_hi; j += p)
                seg[j - s_lo] = false;
        }

        for (u64 i = 0; i < s_len; i++) {
            if (!seg[i]) continue;
            u64 n = s_lo + i;
            if (n < 2) continue;
            theta_stream += log((double)n);
            pi_stream++;

            // Check checkpoints
            while (cp_idx < n_cp && cp_list[cp_idx] <= n) {
                double X = (double)cp_list[cp_idx];
                // ψ(X) = θ(X) + Σ_{p^k≤X, k≥2} ln(p)
                double psi_extra = 0;
                for (u32 p : sieve_primes) {
                    double pk = (double)p * p;
                    double lnp = log((double)p);
                    while (pk <= X) {
                        psi_extra += lnp;
                        pk *= p;
                    }
                }
                double psi = theta_stream + psi_extra;
                double ratio = (psi - X) / sqrt(X);
                if (fabs(ratio) > max_abs) max_abs = fabs(ratio);
                if (ratio < min_r) min_r = ratio;
                if (ratio > max_r) max_r = ratio;
                printf("  %-14llu %16.2f %+14.2f %+12.6f\n",
                       (unsigned long long)cp_list[cp_idx],
                       psi, psi - X, ratio);
                fflush(stdout);
                cp_idx++;
            }
        }
        s_lo = s_hi + 1;
    }

    printf("\n  pi ate ultimo checkpoint: %llu\n", (unsigned long long)pi_stream);
    printf("  (psi-x)/sqrt(x) faixa: [%+.6f, %+.6f]\n", min_r, max_r);
    printf("  max |(psi-x)/sqrt(x)| = %.6f\n", max_abs);

    auto T3 = chrono::high_resolution_clock::now();
    printf("  [Tempo C: %.1f s]\n", chrono::duration<double>(T3-T2).count());

    // ============================================================
    // RESUMO FINAL
    // ============================================================
    printf("\n################################################################\n");
    printf("#  RESUMO v2                                                   #\n");
    printf("################################################################\n\n");

    printf("  A) Nicolas:  %s (%llu primos ate 10^9, excess min = %+.10f)\n",
           violations == 0 ? "PASSOU" : "FALHOU",
           (unsigned long long)total_checked, min_excess);
    printf("  B) Formula:  200 zeros, Re=0.5 venceu %d/%d\n", rh_wins, total_disc);
    printf("  C) Bound:    |(psi-x)/sqrt(x)| <= %.4f ate 10^12\n", max_abs);
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T3-T0).count());

    return 0;
}
````

## d14924af69b8 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11b_system.py

Blob Git: `d14924af69b81dab4286e6b85c9384bf3a951f73`. SHA-256 do texto LF: `b2ec0834f6507abf200446887216616296c47c83c79a65cb671aa10312cd41ef`. Bytes LF: 13561.

````text
"""
Exp 11B: Sistema Dinamico (x, lambda) e a Serie Telescopica

RESUMO DAS DESCOBERTAS:
  1. lambda_{k+1} = c_k - lambda_k  (CONFIRMADO para k=2..200)
  2. c_k = lambda_k + lambda_{k+1} = 2*Gy / (Gx - x_{k+1})
  3. Soma telescopica CONFIRMADA para n=5,10,20,50,100,200
  4. c_k mod q nao tem periodo curto
  5. Produto PROD(c_k) != (2Gy)^n/PROD(Gx-x_j) - precisa corrigir offset

NOVA DIRECAO:
  O sistema dinamico eh:
    x_{k+1} = lambda_k^2 - x_k - Gx
    lambda_{k+1} = -lambda_k + 2*Gy/(Gx - x_{k+1})
  
  Substituindo x_{k+1}:
    lambda_{k+1} = -lambda_k + 2*Gy/(Gx - lambda_k^2 + x_k + Gx)
                 = -lambda_k + 2*Gy/(2*Gx + x_k - lambda_k^2)
  
  Isso eh um mapa 2D: (x, L) -> (L^2 - x - Gx, -L + 2Gy/(2Gx + x - L^2))
  
  EM UMA SO VARIAVEL:
  Se definirmos u_k = lambda_k, entao:
    x_{k+1} = u_k^2 - x_k - Gx
    u_{k+1} = -u_k + 2*Gy/(2*Gx + x_k - u_k^2)
  
  Eliminando x_k:
    x_k = u_{k-1}^2 - x_{k-1} - Gx (da iteracao anterior)
  
  Isso gera x_k em funcao de TODOS os u anteriores.
  Mas podemos escrever:
    x_k = u_{k-1}^2 - u_{k-2}^2 + u_{k-3}^2 - ... + (-1)^{k-1}*x_0 + cst
"""

from math import gcd

def modinv(a, m): return pow(a, m-2, m)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

print("=" * 70)
print("EXP 11B: SISTEMA DINAMICO E ELIMINACAO DE VARIAVEIS")
print("=" * 70)

# ====== SMALL CURVE FIRST ======
p = 97

# Find a generator where Gx != x for most points
pts = []
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs: pts.append((x,y))

# Group order
n_group = None
for pt in pts:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p); order += 1
        if order > len(pts) + 2: break
    if order == len(pts) + 1:
        n_group = order
        G = pt
        break

if G is None:
    G = pts[0]
    Q = G; order = 1
    while Q is not None:
        Q = ec_add(Q, G, p); order += 1
        if order > 200: break
    n_group = order

Gx_s, Gy_s = G
print(f"\n[0] CURVA PEQUENA: p={p}, G={G}, n={n_group}")
print("-" * 50)

# Compute full orbit with lambdas
P = ec_add(G, G, p)  # Start from 2G (since lambda_1 = slope from G to 2G for addition)

# Actually, let's define it properly:
# P_k = (k+1)*G
# lambda_k = slope of secant from P_k to G = (Gy - y_k)/(Gx - x_k)
# x_{k+1} = lambda_k^2 - x_k - Gx

all_lam = []
all_x = []
all_c = []
P = G

for k in range(n_group - 1):
    x_k, y_k = P
    all_x.append(x_k)
    
    diff = (Gx_s - x_k) % p
    if diff == 0:
        P = ec_add(P, G, p)
        all_lam.append(None)
        all_c.append(None)
        continue
    
    lam = ((Gy_s - y_k) * modinv(diff, p)) % p
    all_lam.append(lam)
    
    P_next = ec_add(P, G, p)
    if P_next is not None:
        diff_next = (Gx_s - P_next[0]) % p
        if diff_next != 0:
            c = (2 * Gy_s * modinv(diff_next, p)) % p
            all_c.append(c)
        else:
            all_c.append(None)
    else:
        all_c.append(None)
    
    P = P_next if P_next else None
    if P is None: break

# Filter out Nones for analysis
valid = [(i, all_lam[i], all_c[i]) for i in range(len(all_lam)) 
         if all_lam[i] is not None and all_c[i] is not None]

print(f"  Valid steps: {len(valid)}/{len(all_lam)}")
print(f"  lambda: {[l for _, l, _ in valid[:30]]}")
print(f"  c:      {[c for _, _, c in valid[:30]]}")

# ====== Part 1: x_k as alternating sum of lambda^2 ======
print(f"\n\n[1] x_k COMO SOMA ALTERNADA DE lambda^2")
print("-" * 50)
print(f"  x_{{k+1}} = lambda_k^2 - x_k - Gx")
print(f"  x_{{k+1}} + x_k = lambda_k^2 - Gx")
print(f"  Therefore: x_n = lambda_{{n-1}}^2 - lambda_{{n-2}}^2 + lambda_{{n-3}}^2 - ...")
print(f"                   + (-1)^{{n-1}}*x_0 + sum of Gx terms\n")

# Verify: x_{k+1} + x_k = lambda_k^2 - Gx
print(f"  Verification: x_{{k+1}} + x_k = lambda_k^2 - Gx (mod p)?")
for i in range(min(10, len(all_x)-1)):
    if all_lam[i] is None: continue
    lhs = (all_x[i+1] + all_x[i]) % p
    rhs = (all_lam[i]*all_lam[i] - Gx_s) % p
    print(f"    k={i}: {lhs == rhs} (lhs={lhs}, rhs={rhs})")

# So: x_1 + x_0 = L_0^2 - Gx
#     x_2 + x_1 = L_1^2 - Gx
# => x_2 = L_1^2 - Gx - x_1 = L_1^2 - L_0^2 + x_0
#     x_3 = L_2^2 - Gx - x_2 = L_2^2 - L_1^2 + L_0^2 - x_0 - Gx*(odd count)

# General: x_n = SUM_{i=0}^{n-1} (-1)^{n-1-i} * L_i^2 + (-1)^n * x_0 + constant

print(f"\n  Deriving: x_n as alternating sum of lambda_i^2")
# x_1 = L_0^2 - x_0 - Gx
# x_2 = L_1^2 - x_1 - Gx = L_1^2 - L_0^2 + x_0  (no Gx if n even!)
# x_3 = L_2^2 - x_2 - Gx = L_2^2 - L_1^2 + L_0^2 - x_0 - Gx
# x_4 = L_3^2 - x_3 - Gx = L_3^2 - L_2^2 + L_1^2 - L_0^2 + x_0
# Pattern: x_n = SUM_{i=0}^{n-1} (-1)^{n-1-i} * L_i^2 + (-1)^n * x_0 - Gx*(n mod 2)

for n_test in range(1, min(20, len(all_lam))):
    # Compute predicted x_n
    alt_sum = 0
    valid_sum = True
    for i in range(n_test):
        if all_lam[i] is None:
            valid_sum = False
            break
        sign = 1 if (n_test - 1 - i) % 2 == 0 else -1
        alt_sum = (alt_sum + sign * all_lam[i] * all_lam[i]) % p
    
    if not valid_sum: continue
    
    sign_x0 = 1 if n_test % 2 == 0 else -1
    gx_term = (-(n_test % 2) * Gx_s) % p
    
    predicted = (alt_sum + sign_x0 * all_x[0] + gx_term) % p
    actual = all_x[n_test] if n_test < len(all_x) else None
    
    if actual is not None:
        ok = predicted == actual
        print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")

# ====== Part 2: Combined: x_n and lambda_n from lambda squares ======
print(f"\n\n[2] SISTEMA COMPLETO EM TERMOS DE L_i^2")
print("-" * 50)
print(f"""
  x_n = SUM_{{i=0}}^{{n-1}} (-1)^{{n-1-i}} * L_i^2 + (-1)^n * Gx - (n mod 2)*Gx
  L_n = (-1)^n * L_0 + SUM_{{i=0}}^{{n-1}} (-1)^{{n-1-i}} * c_i
  c_i = L_i + L_{{i+1}}

  Portanto: TUDO se reduce a somas de L_i e L_i^2.

  Se pudessemos computar SUM(-1)^i * L_i^2 e SUM(-1)^i * L_i
  sem computar cada L_i individualmente, teriamos um atalho!
""")

# ====== Now on secp256k1 ======
print(f"\n\n[3] SECP256K1: SISTEMA DINAMICO")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
Gx256 = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy256 = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G256 = (Gx256, Gy256)

# Compute lambda and c for 200 steps
# Start from 2G so that diff = Gx - x_k != 0
P2G = ec_add(G256, G256, p256)
P = P2G
lams = []
cs = []
xs = [P2G[0]]

for k in range(200):
    x_k, y_k = P
    diff = (Gx256 - x_k) % p256
    if diff == 0: break
    lam = ((Gy256 - y_k) * modinv(diff, p256)) % p256
    lams.append(lam)
    
    P_next = ec_add(P, G256, p256)
    xs.append(P_next[0])
    
    diff_next = (Gx256 - P_next[0]) % p256
    if diff_next != 0:
        c = (2 * Gy256 * modinv(diff_next, p256)) % p256
        cs.append(c)
    
    P = P_next

# Verify x_n formula
print(f"  Verifying x_n = SUM (-1)^i * L_i^2 + correction:")
for n_test in [5, 10, 20, 50, 100]:
    alt_sum = 0
    for i in range(n_test):
        sign = 1 if (n_test - 1 - i) % 2 == 0 else -1
        alt_sum = (alt_sum + sign * lams[i] * lams[i]) % p256
    
    sign_x0 = 1 if n_test % 2 == 0 else -1
    gx_term = (-(n_test % 2) * Gx256) % p256
    
    predicted = (alt_sum + sign_x0 * xs[0] + gx_term) % p256
    actual = xs[n_test]
    
    ok = predicted == actual
    print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")

# ====== Part 4: The KEY insight — can we sum L_i^2 efficiently? ======
print(f"\n\n[4] A QUESTAO CENTRAL: SUM L_i^2 PODE SER COMPUTADA?")
print("-" * 50)

# L_n = (-1)^n * L_0 + SUM_{i=0}^{n-1} (-1)^{n-1-i} * c_i
# L_n^2 = L_0^2 + cross terms + (SUM c_i)^2 terms

# The SUM of L_i^2 involves nested sums of c_i products
# This is essentially the same complexity as computing the orbit

# BUT: what about L_i^2 mod p in terms of the DYNAMICAL SYSTEM?
# L_{k+1} = -L_k + c_k
# L_{k+1}^2 = L_k^2 - 2*L_k*c_k + c_k^2

# So: L_{k+1}^2 - L_k^2 = -2*L_k*c_k + c_k^2 = c_k*(c_k - 2*L_k)
# But c_k = L_k + L_{k+1}, so c_k - 2*L_k = L_{k+1} - L_k
# Therefore: L_{k+1}^2 - L_k^2 = (L_k + L_{k+1})(L_{k+1} - L_k)
# This is just the algebraic identity a^2 - b^2 = (a+b)(a-b)!

# But MORE usefully:
# x_{k+1} + x_k = L_k^2 - Gx
# x_{k+1} - x_k = L_k^2 - 2*x_k - Gx

# And from the recurrence:
# L_{k+1}^2 = x_{k+2} + x_{k+1} + Gx  (from x_{k+2} + x_{k+1} = L_{k+1}^2 - Gx)

# So: SUM_{k=0}^{n-1} L_k^2 = SUM_{k=0}^{n-1} (x_{k+1} + x_k + Gx)
#                              = SUM_{k=0}^{n-1} x_{k+1} + SUM_{k=0}^{n-1} x_k + n*Gx
#                              = SUM_{k=1}^{n} x_k + SUM_{k=0}^{n-1} x_k + n*Gx
#                              = 2*SUM_{k=1}^{n-1} x_k + x_0 + x_n + n*Gx

print(f"""
  IDENTIDADE: L_k^2 = x_{{k+1}} + x_k + Gx  (de x_{{k+1}} + x_k = L_k^2 - Gx)

  Portanto:
    SUM_{{k=0}}^{{n-1}} L_k^2 = 2*SUM_{{k=1}}^{{n-1}} x_k + x_0 + x_n + n*Gx

  E a soma ALTERNADA:
    SUM (-1)^i * L_i^2 = SUM (-1)^i * (x_{{i+1}} + x_i + Gx)
                       = SUM (-1)^i * x_{{i+1}} + SUM (-1)^i * x_i + Gx * SUM(-1)^i
""")

# Verify: L_k^2 = x_{k+1} + x_k + Gx
print(f"  Verificando L_k^2 = x_{{k+1}} + x_k + Gx:")
for k in range(10):
    lhs = (lams[k] * lams[k]) % p256
    rhs = (xs[k+1] + xs[k] + Gx256) % p256
    print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")

# ====== Part 5: ELIMINATING everything ======
print(f"\n\n[5] ELIMINACAO TOTAL: O SISTEMA EM UMA EQUACAO")
print("-" * 50)

# From lambda_{k+1} = -lambda_k + 2Gy/(Gx - x_{k+1})
# And x_{k+1} = lambda_k^2 - x_k - Gx
# And L_k^2 = x_{k+1} + x_k + Gx

# Substituting x_{k+1} = L_k^2 - x_k - Gx into the lambda recurrence:
# L_{k+1} = -L_k + 2Gy/(Gx - L_k^2 + x_k + Gx)
#          = -L_k + 2Gy/(2Gx + x_k - L_k^2)

# And x_k = L_{k-1}^2 - Gx - x_{k-1} (but this requires x_{k-1})
# Or: x_k = L_k^2 - x_{k+1} - Gx... circular

# BUT: x_k can be expressed from L_{k-1}:
# L_{k-1}^2 = x_k + x_{k-1} + Gx
# So x_k = L_{k-1}^2 - x_{k-1} - Gx

# The ONE-VARIABLE recurrence would be:
# L_{k+1} = -L_k + 2Gy/(2Gx + L_{k-1}^2 - x_{k-1} - Gx - L_k^2)
#          = -L_k + 2Gy/(Gx + L_{k-1}^2 - x_{k-1} - L_k^2)
# Still needs x_{k-1}...

# Let's try a different elimination. Define:
# a_k = L_k^2 (the squared lambda)
# Then x_{k+1} = a_k - x_k - Gx
# And x_k = a_{k-1} - x_{k-1} - Gx
# So x_{k+1} = a_k - a_{k-1} + x_{k-1}

# Unrolling: x_n = a_{n-1} - a_{n-2} + a_{n-3} - ... + (-1)^{n-1}*x_0
#  (We already verified this!)

# Now for the lambda recurrence:
# L_{k+1} = -L_k + 2Gy/(Gx - x_{k+1})
# Gx - x_{k+1} = Gx - a_k + x_k + Gx = 2Gx + x_k - a_k
# And x_k = a_{k-1} - a_{k-2} + ... + (-1)^{k-1}*x_0

# Verify the 2Gx + x_k - a_k identity:
print(f"  Gx - x_{{k+1}} = 2Gx + x_k - L_k^2:")
for k in range(10):
    lhs = (Gx256 - xs[k+1]) % p256
    rhs = (2*Gx256 + xs[k] - lams[k]*lams[k]) % p256
    print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")

# So the denominator of c_k is:
# Gx - x_{k+1} = 2*Gx + x_k - L_k^2 = 2*Gx - (L_k^2 - x_k)
# But L_k^2 - x_k = x_{k+1} + Gx
# So Gx - x_{k+1} = 2*Gx - x_{k+1} - Gx = Gx - x_{k+1}  (tautology!)

# The non-trivial form: 
# c_k = 2Gy / (2Gx + x_k - L_k^2)
# And L_{k+1} = -L_k + c_k
# So c_k = L_k + L_{k+1}
# And a_{k+1} = L_{k+1}^2 = (c_k - L_k)^2 = c_k^2 - 2*c_k*L_k + L_k^2
#             = c_k^2 - 2*c_k*L_k + a_k

# a_{k+1} - a_k = c_k^2 - 2*c_k*L_k = c_k*(c_k - 2*L_k)

print(f"\n  RESUMO DO SISTEMA DINAMICO:")
print(f"""
  Variaveis: L_k (lambda), a_k = L_k^2, x_k, c_k

  RELACOES VERIFICADAS:
    x_{{k+1}} + x_k = a_k - Gx               ... (1)
    c_k = L_k + L_{{k+1}}                      ... (2)  
    L_{{k+1}} = c_k - L_k                      ... (3)
    c_k = 2Gy / (Gx - x_{{k+1}})               ... (4)
    a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k        ... (5)

  DE (1): x_n = SUM (-1)^i * a_i + correcao     (soma alternada dos quadrados)
  DE (3): L_n = (-1)^n*L_0 + SUM (-1)^i * c_i   (soma alternada dos c)
  DE (5): a_n = a_0 + SUM c_i^2 - 2*SUM c_i*L_i (soma cumulativa)

  EQUACAO (5) eh a CHAVE:
    a_{{k+1}} - a_k = c_k * (c_k - 2*L_k) = c_k * (L_{{k+1}} - L_k)

  Como c_k - 2L_k = L_{{k+1}} - L_k (a "velocidade" de lambda):
    Delta(a_k) = c_k * Delta(L_k) onde Delta eh o operador diferenca
  
  Isso eh uma EQUACAO DE ABEL em forma discreta!
""")

# Verify equation (5)
print(f"  Verificando a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k:")
for k in range(10):
    a_k = (lams[k] * lams[k]) % p256
    a_k1 = (lams[k+1] * lams[k+1]) % p256
    pred = (cs[k]*cs[k] - 2*cs[k]*lams[k] + a_k) % p256
    print(f"    k={k}: {'OK' if a_k1 == pred else 'FAIL'}")

print(f"\n{'='*70}")
print("CONCLUSOES")
print(f"{'='*70}")
print(f"""
IDENTIDADES VERIFICADAS NO SECP256K1:

  1. lambda_{{k+1}} = -lambda_k + c_k           (recorrencia linear em L)
  2. c_k = 2Gy/(Gx - x_{{k+1}})                (termo de correcao)
  3. L_k^2 = x_{{k+1}} + x_k + Gx              (L^2 = soma de x consecutivos)
  4. x_n = SUM(-1)^i * L_i^2 + correcao        (x como soma alternada)
  5. a_{{k+1}} - a_k = c_k * (L_{{k+1}} - L_k)  (equacao de Abel discreta)

O SISTEMA COMPLETO EH:
  Um mapa 2D: (L, x) -> (c-L, L^2-x-Gx)
  onde c = 2Gy/(2Gx+x-L^2)
  
  A barreira: c depende de L^2 - x (nao-linear).
  Sem a nao-linearidade, seria resolvivel por transformada Z.
  
  DIRECAO: A equacao de Abel discreta Delta(a) = c*Delta(L)
  sugere uma conexao com funcoes abelianas no jacobiano.
""")
````

## 76c941c254f2 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp13_padic.py

Blob Git: `76c941c254f2eaec0241078cfd23f24ce4d94d7b`. SHA-256 do texto LF: `26734994ab320baaa5c7b14b2bc284b7b594f95e48577d68cebcd10a8fbfec8f`. Bytes LF: 15646.

````text
"""
Exp 13: LEVANTAMENTO P-ADICO E ATAQUE DE SMART

O logaritmo formal converge em Q_p (p-adicos), nao em F_p.
Para usar, precisamos LEVANTAR a curva de F_p para Z/p^2 Z.

ATAQUE DE SMART (1999):
  Para curvas ANOMALAS (#E(F_p) = p), o ECDLP eh resolvido em O(log^3 p)!
  
  Procedimento:
  1. Levantar E/F_p para E~/Z/p^2 Z  (Hensel lift)
  2. Levantar pontos P, Q para P~, Q~ em E~(Z/p^2 Z)
  3. Computar p*P~ e p*Q~ (estao no kernel de reducao mod p)
  4. log_p(p*P~) e log_p(p*Q~) dao o logaritmo p-adico
  5. k = log_p(p*Q~) / log_p(p*P~) mod p

PARA SECP256K1: n != p, entao Smart NAO se aplica diretamente.
Mas o MECANISMO de levantamento ainda revela estrutura.
"""

def modinv(a, m):
    """Extended GCD based inverse, works for any modulus"""
    if m == 1: return 0
    g, x, _ = extended_gcd(a % m, m)
    if g != 1: return None
    return x % m

def extended_gcd(a, b):
    if a == 0: return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

def ec_add_mod(P, Q, a, b, m):
    """EC addition on y^2 = x^3 + a*x + b mod m (m may not be prime)"""
    if P is None: return Q
    if Q is None: return P
    
    if P[0] % m == Q[0] % m:
        if P[1] % m == Q[1] % m:
            if P[1] % m == 0: return None
            den = (2 * P[1]) % m
            num = (3 * P[0] * P[0] + a) % m
        else:
            return None
    else:
        den = (Q[0] - P[0]) % m
        num = (Q[1] - P[1]) % m
    
    den_inv = modinv(den, m)
    if den_inv is None:
        return None  # can't invert — m is composite and den shares factor
    
    lam = (num * den_inv) % m
    x3 = (lam * lam - P[0] - Q[0]) % m
    y3 = (lam * (P[0] - x3) - P[1]) % m
    return (x3, y3)

def scalar_mult(k, P, a, b, m):
    """Compute k*P on y^2 = x^3 + ax + b mod m"""
    result = None
    Q = P
    while k > 0:
        if k & 1:
            result = ec_add_mod(result, Q, a, b, m)
        Q = ec_add_mod(Q, Q, a, b, m)
        k >>= 1
    return result

print("=" * 70)
print("EXP 13: LEVANTAMENTO P-ADICO")
print("=" * 70)

# ====================================================
# PART 1: Find an ANOMALOUS curve (where #E = p)
# ====================================================
print(f"\n[1] CONSTRUINDO UMA CURVA ANOMALA")
print("-" * 50)

# For y^2 = x^3 + b mod p, the group order is p + 1 - t
# where t is the trace of Frobenius.
# Anomalous means t = 1, so #E = p.

# Search for small anomalous curves
def count_points(a_coeff, b_coeff, p):
    """Count points on y^2 = x^3 + ax + b mod p"""
    count = 1  # point at infinity
    for x in range(p):
        rhs = (x*x*x + a_coeff*x + b_coeff) % p
        if rhs == 0:
            count += 1
        elif pow(rhs, (p-1)//2, p) == 1:
            count += 2
    return count

# Find anomalous curve for a suitable prime
anomalous_found = False
for p_test in range(100, 500):
    # Check if p_test is prime
    if p_test < 2 or any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)):
        continue
    
    for b_test in range(1, p_test):
        # Check curve is non-singular: 4*0^3 + 27*b^2 != 0
        if (27 * b_test * b_test) % p_test == 0:
            continue
        
        n_test = count_points(0, b_test, p_test)
        if n_test == p_test:
            print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test} = p (ANOMALOUS!)")
            p_anom = p_test
            b_anom = b_test
            anomalous_found = True
            break
    if anomalous_found:
        break

if not anomalous_found:
    print("  No small anomalous curve found, using larger search...")
    # Known anomalous curve: p=233, b=1 gives #E=233
    # Actually let's search more
    for p_test in range(500, 2000):
        if p_test < 2 or any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)):
            continue
        for b_test in [1, 2, 3, 5, 7, 11]:
            if (27 * b_test * b_test) % p_test == 0: continue
            n_test = count_points(0, b_test, p_test)
            if n_test == p_test:
                print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test}")
                p_anom = p_test
                b_anom = b_test
                anomalous_found = True
                break
        if anomalous_found: break

if not anomalous_found:
    print("  Using fallback: searching y^2 = x^3 + ax + b")
    for p_test in range(100, 1000):
        if any(p_test % i == 0 for i in range(2, int(p_test**0.5)+1)): continue
        for a_test in range(p_test):
            for b_test in range(p_test):
                if (4*a_test**3 + 27*b_test**2) % p_test == 0: continue
                n_test = count_points(a_test, b_test, p_test)
                if n_test == p_test:
                    print(f"  FOUND: y^2 = x^3 + {a_test}x + {b_test} mod {p_test}")
                    p_anom = p_test
                    a_anom = a_test
                    b_anom = b_test
                    anomalous_found = True
                    break
            if anomalous_found: break
        if anomalous_found: break

# ====================================================
# PART 2: Implement Smart's Attack
# ====================================================
if anomalous_found:
    a_anom = 0  # We searched y^2 = x^3 + b
    print(f"\n\n[2] ATAQUE DE SMART")
    print("-" * 50)
    print(f"  Curve: y^2 = x^3 + {b_anom} mod {p_anom}")
    print(f"  #E = {p_anom} (anomalous)")
    
    # Step 1: Find a generator
    G_anom = None
    for x in range(p_anom):
        rhs = (x**3 + b_anom) % p_anom
        for y in range(p_anom):
            if (y*y) % p_anom == rhs:
                pt = (x, y)
                # Check order
                Q = scalar_mult(p_anom, pt, a_anom, b_anom, p_anom)
                if Q is None:  # order divides p
                    # Check it's not smaller
                    # Since p is prime, order is either 1 or p
                    if pt != (0, 0) or (0**3 + b_anom) % p_anom != 0:
                        G_anom = pt
                        break
        if G_anom: break
    
    print(f"  Generator G = {G_anom}")
    
    # Pick a random k and compute Q = k*G
    import random
    k_secret = random.randint(2, p_anom - 1)
    Q_target = scalar_mult(k_secret, G_anom, a_anom, b_anom, p_anom)
    print(f"  Secret k = {k_secret}")
    print(f"  Q = k*G = {Q_target}")
    
    # Step 2: Hensel lift to Z/p^2 Z
    print(f"\n  --- HENSEL LIFTING ---")
    p2 = p_anom * p_anom
    
    # Lift the curve: same equation y^2 = x^3 + b over Z/p^2
    # Lift G = (Gx, Gy) to G~ = (Gx, Gy~) where Gy~^2 = Gx^3 + b mod p^2
    # Since Gy^2 = Gx^3 + b mod p, we need to adjust:
    
    def hensel_lift_point(pt, a_coeff, b_coeff, p_val):
        """Lift point from E(F_p) to E(Z/p^2)"""
        x, y = pt
        p2 = p_val * p_val
        
        # x stays the same, adjust y
        # We need y~^2 = x^3 + a*x + b mod p^2
        rhs = (x*x*x + a_coeff*x + b_coeff) % p2
        
        # y is a sqrt of rhs mod p. Hensel lift:
        # y~ = y + t*p where t is chosen so (y + tp)^2 = rhs mod p^2
        # y^2 + 2*y*t*p = rhs mod p^2  (ignoring t^2*p^2)
        # 2*y*t*p = rhs - y^2 mod p^2
        # t = (rhs - y^2) / (2*y*p) mod p
        
        residue = (rhs - y*y) % p2
        assert residue % p_val == 0, f"Point not on curve! residue={residue}"
        residue_div_p = residue // p_val
        
        inv_2y = modinv((2*y) % p_val, p_val)
        if inv_2y is None:
            return None  # y = 0, point of order 2
        
        t = (residue_div_p * inv_2y) % p_val
        y_lifted = (y + t * p_val) % p2
        
        # Verify
        assert (y_lifted * y_lifted) % p2 == rhs % p2, "Lift failed!"
        
        return (x, y_lifted)
    
    G_lifted = hensel_lift_point(G_anom, a_anom, b_anom, p_anom)
    Q_lifted = hensel_lift_point(Q_target, a_anom, b_anom, p_anom)
    
    print(f"  G~ = {G_lifted} (mod {p2})")
    print(f"  Q~ = {Q_lifted} (mod {p2})")
    
    # Verify they're on the curve mod p^2
    for label, pt in [("G~", G_lifted), ("Q~", Q_lifted)]:
        if pt is None: continue
        lhs = (pt[1] * pt[1]) % p2
        rhs = (pt[0]**3 + a_anom*pt[0] + b_anom) % p2
        print(f"  {label} on curve mod p^2: {lhs == rhs}")
    
    # Step 3: Compute p*G~ and p*Q~ in Z/p^2
    print(f"\n  --- COMPUTING p*G~ AND p*Q~ mod p^2 ---")
    
    pG = scalar_mult(p_anom, G_lifted, a_anom, b_anom, p2)
    pQ = scalar_mult(p_anom, Q_lifted, a_anom, b_anom, p2)
    
    print(f"  p*G~ = {pG}")
    print(f"  p*Q~ = {pQ}")
    
    # These should be in the KERNEL of reduction mod p
    # i.e., p*G~ = (x, y) where x, y are divisible by p (or it's O)
    if pG is not None:
        print(f"  p*G~ mod p = ({pG[0] % p_anom}, {pG[1] % p_anom})")
        # The formal group maps this to a p-adic number
        # t(p*G~) = -x/y, where x = p*x', y = p*y' (approximately)
        # Actually, for anomalous curves, p*P~ should satisfy
        # p*P~ = (a/p, b/p^{3/2}) in the formal group
        
        # The p-adic logarithm is:
        # log_p(p*P~) = -x(p*P~) / y(p*P~) mod p
        # (to first order in the formal group)
        
        if pG[1] % p2 != 0:
            log_G = (-pG[0] * modinv(pG[1], p2)) % p2
            print(f"  log_formal(p*G~) = {log_G} = {log_G} mod p^2")
            print(f"  log_formal(p*G~) / p = {log_G // p_anom} (should be in Z/pZ)")
            
            phi_G = log_G // p_anom  # the p-adic log divided by p
        else:
            print(f"  p*G~ has y=0 mod p^2, using x-based log")
            phi_G = None
    else:
        print(f"  p*G~ = O (point at infinity)")
        phi_G = None
    
    if pQ is not None and pQ[1] % p2 != 0:
        log_Q = (-pQ[0] * modinv(pQ[1], p2)) % p2
        print(f"\n  log_formal(p*Q~) = {log_Q}")
        print(f"  log_formal(p*Q~) / p = {log_Q // p_anom}")
        phi_Q = log_Q // p_anom
    else:
        phi_Q = None
    
    # Step 4: Recover k
    if phi_G is not None and phi_Q is not None and phi_G % p_anom != 0:
        print(f"\n  --- RECOVERING k ---")
        print(f"  phi(G) = {phi_G}")
        print(f"  phi(Q) = {phi_Q}")
        
        k_recovered = (phi_Q * modinv(phi_G, p_anom)) % p_anom
        print(f"  k = phi(Q) / phi(G) mod p = {k_recovered}")
        print(f"  k_secret = {k_secret}")
        print(f"  MATCH: {k_recovered == k_secret}")
        
        if k_recovered != k_secret:
            # Try p - k
            print(f"  (trying p - k_recovered = {p_anom - k_recovered})")
            print(f"  MATCH: {p_anom - k_recovered == k_secret}")
    else:
        print(f"  Cannot recover k: phi_G={phi_G}, phi_Q={phi_Q}")

# ====================================================
# PART 3: Apply to secp256k1 (non-anomalous)
# ====================================================
print(f"\n\n[3] SECP256K1: LEVANTAMENTO (NAO-ANOMALO)")
print("-" * 50)

p = 2**256 - 2**32 - 977
n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
t_frob = p + 1 - n  # trace of Frobenius

print(f"  p     = 0x{p:064X}")
print(f"  n     = 0x{n:064X}")
print(f"  p - n = {p - n}")
print(f"  trace = p + 1 - n = {t_frob}")
print(f"  trace bits: {t_frob.bit_length()}")

print(f"\n  Para Smart funcionar: trace = 1 (anomalo)")
print(f"  secp256k1 trace = {t_frob} ({t_frob.bit_length()} bits)")
print(f"  NAO eh anomalo! trace >> 1")

# The trace difference is key
print(f"\n  Consequencia:")
print(f"  - p*P~ mod p^2: P~ tem ordem n, nao p")  
print(f"  - p*P~ = (p - n + 1)*P~ + (n-1)*P~ = t_frob * P~ + (n-1)*P~")
print(f"  - Como (n-1)*P~ = -P~, temos p*P~ = t_frob * P~ - P~")
print(f"  - Isso NAO cai no kernel de reducao (nao eh O mod p)")

# Let's verify on a small non-anomalous curve
print(f"\n  Verificando em curva pequena nao-anomala:")
p_small = 97
b_small = 7
n_small = count_points(0, b_small, p_small)
t_small = p_small + 1 - n_small
print(f"  y^2 = x^3 + 7 mod {p_small}: #E = {n_small}, trace = {t_small}")

# Find generator
G_sm = None
for x in range(p_small):
    rhs = (x**3 + b_small) % p_small
    for y in range(p_small):
        if (y*y) % p_small == rhs:
            G_sm = (x, y)
            # Check order = n_small
            test = scalar_mult(n_small, G_sm, 0, b_small, p_small)
            if test is None:
                break
            G_sm = None
    if G_sm: break

if G_sm:
    print(f"  Generator: {G_sm}")
    
    # Lift to Z/p^2
    p2_sm = p_small * p_small
    G_sm_lift = hensel_lift_point(G_sm, 0, b_small, p_small)
    print(f"  G~ = {G_sm_lift}")
    
    # Compute p*G~
    pG_sm = scalar_mult(p_small, G_sm_lift, 0, b_small, p2_sm)
    print(f"  p*G~ mod p^2 = {pG_sm}")
    
    if pG_sm is not None:
        print(f"  p*G~ mod p = ({pG_sm[0] % p_small}, {pG_sm[1] % p_small})")
        # This should NOT be O mod p for non-anomalous curves
        # It should equal trace * G~ (approximately)
        
        trace_G = scalar_mult(t_small, G_sm, 0, b_small, p_small)
        print(f"  trace*G mod p = {trace_G}")
    else:
        print(f"  p*G~ = O (unexpected for non-anomalous!)")

# ====================================================
# PART 4: What WOULD work for secp256k1?
# ====================================================
print(f"\n\n[4] O QUE FUNCIONARIA PARA SECP256K1?")
print("-" * 50)
print(f"""
  SMART'S ATTACK requer: #E(F_p) = p (anomalo)
  secp256k1 tem: #E(F_p) = n != p, trace = {t_frob}
  
  ALTERNATIVAS P-ADICAS:
  
  1. SATOH-FGH (Frobenius lift):
     Levanta a curva para Q_p e computa o endomorfismo de Frobenius.
     Usado para CONTAR PONTOS (encontrar n dado p), nao para ECDLP.
     Complexidade: O(log^3 p) — eficiente!
     Mas: so conta pontos, nao resolve DLP.
  
  2. SEMAEV-SMART-VELU (Index Calculus p-adico):
     Usa o levantamento para encontrar relacoes entre pontos.
     Status: funciona para curvas sobre F_{{2^n}} (sub-exponencial).
     Para F_p: PROBLEMA ABERTO.
  
  3. LEVANTAMENTO DE KANGAROO:
     Usar a estrutura p-adica para escolher saltos melhores
     no algoritmo de Kangaroo. Potencial: reduzir constante,
     mas nao muda a complexidade O(sqrt(n)).
  
  4. A NOSSA EQUACAO DE ABEL:
     Delta(a_k) = c_k * Delta(L_k)
     Se pudessemos levantar ESTA equacao para Q_p,
     a nao-linearidade (c depende de L^2 - x) poderia
     ser tratavel via series formais p-adicas.
     
     ESTA EH A DIRECAO MAIS PROMISSORA que encontramos.
""")

# ====================================================
# PART 5: Summary of mathematical landscape
# ====================================================
print(f"\n[5] MAPA MATEMATICO: ONDE ESTAMOS")
print("-" * 50)
print(f"""
  DESCOBERTAS DESTA INVESTIGACAO (Exp 1-13):
  
  ALGEBRA (verificado no secp256k1):
    * F(x) = quadratica com coeficientes fechados S(x), P(x)
    * D(x) = (x^4-56x)/(4x^3+28), bijecao, ciclo unico
    * Relacao bivariada = Semaev S_3
    * lambda_{{k+1}} = -lambda_k + 2Gy/(Gx - x_{{k+1}})
    * Delta(a_k) = c_k * Delta(L_k)  [Abel discreto]
    * x_n = SUM(-1)^i * L_i^2 + correcao
    * L_n = (-1)^n * L_0 + SUM(-1)^i * c_i
  
  P-ADICO:
    * t = -x/y: parametro anti-simetrico (t(P)+t(-P)=0)
    * Formal log NAO converge em F_p
    * Smart's attack: funciona para curvas anomalas
    * secp256k1: trace = {t_frob} >> 1, NAO anomalo
  
  BARREIRAS CONFIRMADAS:
    * Sequencia sigma tem entropia completa
    * c_k sem periodicidade mod primos pequenos
    * Formal log precisa de infinitos termos em F_p
    * Levantamento p-adico: resolve contagem, nao DLP
  
  A UNICA DIRECAO ABERTA:
    Levantar a equacao de Abel Delta(a) = c*Delta(L)
    para Q_p, onde a nao-linearidade pode ser tratavel
    via expansao em series formais.
""")
````

## 785935fb7765 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17_wronskian_product.py

Blob Git: `785935fb7765854f116d22ba1e09cb331259fb9e`. SHA-256 do texto LF: `4a0282823d1b88fbd6bbeb95587ff79e831668deffe36aa2db3d0664add0997f`. Bytes LF: 19309.

````text
"""
Exp 17: WRONSKIAN E PRODUTO — AS DUAS DIRECOES MAIS PROFUNDAS

DIRECAO A: O WRONSKIAN (curvatura discreta)
  det_k = L_k * L_{k+2} - L_{k+1}^2 = L_k * c_{k+1} - c_k * L_{k+1}
  
  Este eh o DETERMINANTE da matrix [L_k, L_{k+1}; L_{k+1}, L_{k+2}]
  = "curvatura" da sequencia lambda. Se telescopar, temos um invariante.

DIRECAO B: PRODUTO DOS c_k
  PROD c_k = (2Gy)^n / PROD(Gx - x_j)
  
  O denominador eh um "norm" do polinomio de divisao.
  Polinomios de divisao sao computaveis em O(log n)!
  Se PROD(Gx - x_j) = f(psi_n), entao temos um atalho.
"""
from collections import Counter

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

def scalar_mult(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p)
        k >>= 1
    return R

def count_pts(p_val, a_val=0, b_val=7):
    count = 1
    for x in range(p_val):
        rhs = (x**3 + a_val*x + b_val) % p_val
        if rhs == 0: count += 1
        elif pow(rhs, (p_val-1)//2, p_val) == 1: count += 2
    return count

print("=" * 70)
print("EXP 17: WRONSKIAN E PRODUTO")
print("=" * 70)

p = 2**256 - 2**32 - 977
n_order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G = (Gx, Gy)

NUM = 500
P = ec_add(G, G, p)  # start from 2G
lams = []; cs = []; xs = [P[0]]; ys = [P[1]]; diffs = []

for k in range(NUM):
    x_k, y_k = P
    diff = (Gx - x_k) % p
    diffs.append(diff)
    lam = ((Gy - y_k) * modinv(diff, p)) % p
    lams.append(lam)
    
    P_next = ec_add(P, G, p)
    xs.append(P_next[0]); ys.append(P_next[1])
    
    diff_next = (Gx - P_next[0]) % p
    c = (2 * Gy * modinv(diff_next, p)) % p
    cs.append(c)
    P = P_next

# =================================================================
# PART A: WRONSKIAN
# =================================================================
print(f"\n{'='*70}")
print("PARTE A: O WRONSKIAN det_k = L_k*L_{{k+2}} - L_{{k+1}}^2")
print(f"{'='*70}")

# det_k = L_k*L_{k+2} - L_{k+1}^2
# Also = L_k*c_{k+1} - c_k*L_{k+1}
wrons = []
for k in range(len(lams) - 2):
    w = (lams[k] * lams[k+2] - lams[k+1] * lams[k+1]) % p
    wrons.append(w)

# Verify alternative form
print(f"\n[A1] Verificacao: det_k = L_k*c_{{k+1}} - c_k*L_{{k+1}}")
for k in range(10):
    alt = (lams[k] * cs[k+1] - cs[k] * lams[k+1]) % p
    print(f"  k={k}: match={wrons[k] == alt}")

# Pattern in Wronskian?
print(f"\n[A2] PADRAO NO WRONSKIAN")
print("-" * 50)

# Check: is det_{k+1} / det_k a simple function?
print(f"  Ratio det_{{k+1}} / det_k:")
for k in range(15):
    if wrons[k] != 0:
        ratio = (wrons[k+1] * modinv(wrons[k], p)) % p
        print(f"    k={k}: ratio = 0x{ratio:08X}... ({ratio.bit_length()}b)")

# Check: does det_k have a TELESCOPIC product?
# PROD det_k = PROD (L_k*L_{k+2} - L_{k+1}^2)
# For Hankel determinants, there are known identities
print(f"\n  PROD det_k (cumulative):")
prod_w = 1
for k in range(20):
    prod_w = (prod_w * wrons[k]) % p
    if k in [0, 1, 2, 5, 10, 15, 19]:
        print(f"    k=0..{k}: 0x{prod_w:08X}... ({prod_w.bit_length()}b)")

# Check: det_k expressed in terms of x-coordinates
# det_k = L_k*c_{k+1} - c_k*L_{k+1}
# = [(Gy-y_k)/(Gx-x_k)] * [2Gy/(Gx-x_{k+2})] - [2Gy/(Gx-x_{k+1})] * [(Gy-y_{k+1})/(Gx-x_{k+1})]
# = 2Gy * [(Gy-y_k)/((Gx-x_k)(Gx-x_{k+2})) - (Gy-y_{k+1})/(Gx-x_{k+1})^2]
# 
# Let D_k = (Gx - x_k). Then:
# det_k * D_k * D_{k+1}^2 * D_{k+2} / (2Gy)
# = (Gy-y_k)*D_{k+1}^2 - (Gy-y_{k+1})*D_k*D_{k+2}
#
# This is a "cross-ratio" type expression!

print(f"\n[A3] WRONSKIAN COMO RAZAO CRUZADA")
print("-" * 50)

for k in range(10):
    Dk = diffs[k]
    Dk1 = diffs[k+1]
    Dk2 = diffs[k+2]
    
    # det_k * Dk * Dk1^2 * Dk2 / (2Gy)
    lhs = (wrons[k] * Dk % p * Dk1 % p * Dk1 % p * Dk2 % p * modinv(2*Gy, p)) % p
    
    # (Gy - y_k) * Dk1^2 - (Gy - y_{k+1}) * Dk * Dk2
    rhs_term1 = ((Gy - ys[k]) * Dk1 % p * Dk1) % p
    rhs_term2 = ((Gy - ys[k+1]) * Dk % p * Dk2) % p
    rhs = (rhs_term1 - rhs_term2) % p
    
    print(f"  k={k}: cross-ratio form? {lhs == rhs}")

# KEY: Can we express det_k purely in x-coordinates (no y)?
# y_k^2 = x_k^3 + 7, so y_k = sqrt(x_k^3+7)
# (Gy - y_k) = Gy - sqrt(x_k^3 + 7)
# This STILL involves y_k, but (Gy-y_k)(Gy+y_k) = Gy^2 - (x_k^3+7)
# = Gx^3 + 7 - x_k^3 - 7 = Gx^3 - x_k^3 = (Gx-x_k)(Gx^2 + Gx*x_k + x_k^2)
# So: Gy - y_k = (Gx-x_k)(Gx^2+Gx*x_k+x_k^2) / (Gy + y_k) = D_k * S_k / (Gy+y_k)
# where S_k = Gx^2 + Gx*x_k + x_k^2

# This means: L_k = (Gy-y_k)/D_k = S_k/(Gy+y_k)
# And: det_k = S_k*c_{k+1}/(Gy+y_k) - c_k*S_{k+1}/(Gy+y_{k+1})

# Product (Gy+y_k)(Gy+y_{k+1}) in det_k:
print(f"\n[A4] WRONSKIAN EM TERMOS DE S_k = Gx^2 + Gx*x + x^2")
print("-" * 50)

# Verify: L_k = S_k / (Gy + y_k)
for k in range(5):
    S_k = (Gx*Gx + Gx*xs[k] + xs[k]*xs[k]) % p
    pred_L = (S_k * modinv((Gy + ys[k]) % p, p)) % p
    print(f"  k={k}: L_k == S_k/(Gy+y_k)? {lams[k] == pred_L}")

# det_k * (Gy+y_k) * (Gy+y_{k+1}) = ?
print(f"\n  det_k * (Gy+y_k)(Gy+y_{{k+1}}):")
for k in range(10):
    prod_y = ((Gy + ys[k]) * (Gy + ys[k+1])) % p
    cleared = (wrons[k] * prod_y) % p
    
    # This should = S_k * c_{k+1} * (Gy+y_{k+1}) - c_k * S_{k+1} * (Gy+y_k)
    S_k = (Gx*Gx + Gx*xs[k] + xs[k]*xs[k]) % p
    S_k1 = (Gx*Gx + Gx*xs[k+1] + xs[k+1]*xs[k+1]) % p
    
    alt = (S_k * cs[k+1] % p * (Gy + ys[k+1]) - cs[k] * S_k1 % p * (Gy + ys[k])) % p
    
    # c_{k+1} = 2Gy / D_{k+2}
    # So S_k * 2Gy * (Gy+y_{k+1}) / D_{k+2} - 2Gy * S_{k+1} * (Gy+y_k) / D_{k+1}
    # = 2Gy * [S_k*(Gy+y_{k+1})/D_{k+2} - S_{k+1}*(Gy+y_k)/D_{k+1}]
    
    # But (Gy+y_{k+1}) = (Gx^3 - x_{k+1}^3) / (D_{k+1} * L_{k+1}')... getting complicated
    # Let's just check if cleared has a simpler pattern
    
    if k < 5:
        print(f"  k={k}: cleared = 0x{cleared:08X}... ({cleared.bit_length()}b)")
        print(f"         alt form? {cleared == alt}")

# =================================================================
# PART B: PRODUTO DOS c_k E POLINOMIOS DE DIVISAO
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE B: PROD c_k E POLINOMIOS DE DIVISAO")
print(f"{'='*70}")

# PROD_{k=0}^{m-1} c_k = (2Gy)^m / PROD_{k=0}^{m-1} (Gx - x_{k+1})
# x_{k+1} = x((k+3)*G) (since xs[0] = x(2G))
# So PROD(Gx - x_{k+1}) for k=0..m-1 = PROD(Gx - x(j*G)) for j=3..m+2

# SMALL CURVE FIRST — compute everything exactly
print(f"\n[B1] CURVA PEQUENA: PROD(Gx - x(j*G))")
print("-" * 50)

p_s = 97
n_s = count_pts(p_s)
G_s = None
for x in range(p_s):
    rhs = (x**3 + 7) % p_s
    for y in range(p_s):
        if (y*y) % p_s == rhs:
            pt = (x, y)
            if scalar_mult(n_s, pt, p_s) is None:
                is_gen = True
                for d in [2, 3, 5, 7, 11, 13]:
                    if n_s % d == 0 and scalar_mult(n_s//d, pt, p_s) is None:
                        is_gen = False; break
                if is_gen: G_s = pt; break
    if G_s: break

Gx_s, Gy_s = G_s
print(f"  p={p_s}, n={n_s}, G={G_s}")

# Division polynomials for y^2 = x^3 + 7
# psi_1 = 1, psi_2 = 2y, psi_3 = 3x^4 + 84, psi_4 = 4y(x^6 + ...)
# These get complicated. Let's compute numerically.

# For point G on the small curve, compute psi_m(G) for each m
# Using the recurrence:
# psi_1 = 1
# psi_2 = 2y
# psi_3 = 3x^4 + 6*a*x^2 + 12*b*x - a^2 = 3x^4 + 84x (for a=0, b=7)
# psi_4 = 4y(x^6 + 5ax^4 + 20bx^3 - 5a^2x^2 - 4abx - 8b^2 - a^3)
#       = 4y(x^6 + 140x^3 - 392)  (for a=0, b=7)
# Actually, let's use the recurrence relation:
# psi_{m+1} * psi_{m-1} * psi_2^... etc.
# This is complex. Let me use a different approach.

# APPROACH: Compute PROD(Gx - x(j*G)) directly and compare with
# known division polynomial values.

# Compute partial products PROD(Gx - x(j*G)) for j=2..m
P = ec_add(G_s, G_s, p_s)
partial_prods = []
running_prod = 1

for j in range(2, n_s):
    if P is None: break
    d = (Gx_s - P[0]) % p_s
    if d == 0:
        running_prod = 0
    else:
        running_prod = (running_prod * d) % p_s
    partial_prods.append((j, running_prod))
    P = ec_add(P, G_s, p_s)

print(f"\n  PROD(Gx-x(j*G)) for j=2..m:")
for j, prod in partial_prods[:20]:
    print(f"    j=2..{j:2d}: prod = {prod:3d}")

# When does the product hit 0?
zeros = [j for j, prod in partial_prods if prod == 0]
print(f"\n  Product = 0 at j = {zeros}")
print(f"  (Expected: when x(j*G) = Gx, i.e., j = n-1 = {n_s-1})")

# Can we compute these partial products using division polynomials?
# The division polynomial psi_m has the property:
# x([m]P) = x(P) - psi_{m-1}(P)*psi_{m+1}(P) / psi_m(P)^2
# 
# Also, psi_m(P) = 0 iff [m]P = O
# 
# PROD_{j=1}^{m} (x - x(j*G)) is NOT directly psi, but it IS
# related to the RESULTANT of psi and (x - Gx)

# KEY IDENTITY to test:
# For P = (Gx, Gy) on E, the polynomial whose roots are x(j*P) for j=2..n-2
# is: psi_n(x, y) / (x - Gx)^2 evaluated in a specific way

# Let me try a DIFFERENT approach: compute psi_m(G) numerically
# using the recurrence and see if it matches the partial product

# Division polynomial recurrence (for a=0):
# psi_0 = 0
# psi_1 = 1  
# psi_2 = 2*y
# psi_3 = 3*x^4 + 12*b*x  (= 3*x^4 + 84*x for b=7)
# psi_4 = 4*y*(x^6 + 20*b*x^3 - 8*b^2) = 4*y*(x^6 + 140*x^3 - 392)
# General: psi_{2m+1} = psi_{m+2}*psi_m^3 - psi_{m-1}*psi_{m+1}^3
#          psi_{2m} = psi_m/(2y) * (psi_{m+2}*psi_{m-1}^2 - psi_{m-2}*psi_{m+1}^2)

# Compute psi_m(G_s) numerically
x_g, y_g = Gx_s, Gy_s
b_val = 7

psi = {0: 0, 1: 1}
psi[2] = (2 * y_g) % p_s
psi[3] = (3 * pow(x_g, 4, p_s) + 12 * b_val * x_g) % p_s
psi[4] = (4 * y_g * (pow(x_g, 6, p_s) + 20 * b_val * pow(x_g, 3, p_s) - 8 * b_val * b_val)) % p_s

inv_2y = modinv(2 * y_g, p_s)

for m in range(3, 50):
    if 2*m+1 not in psi:
        # psi_{2m+1} = psi_{m+2}*psi_m^3 - psi_{m-1}*psi_{m+1}^3
        if m+2 in psi and m in psi and m-1 in psi and m+1 in psi:
            psi[2*m+1] = (psi[m+2] * pow(psi[m], 3, p_s) - psi[m-1] * pow(psi[m+1], 3, p_s)) % p_s
    if 2*m not in psi:
        # psi_{2m} = psi_m/(2y) * (psi_{m+2}*psi_{m-1}^2 - psi_{m-2}*psi_{m+1}^2)
        if m in psi and m+2 in psi and m-1 in psi and m-2 in psi and m+1 in psi:
            inner = (psi[m+2] * pow(psi[m-1], 2, p_s) - psi[m-2] * pow(psi[m+1], 2, p_s)) % p_s
            psi[2*m] = (psi[m] * inv_2y % p_s * inner) % p_s

print(f"\n[B2] POLINOMIOS DE DIVISAO psi_m(G)")
print("-" * 50)
for m in sorted(psi.keys())[:25]:
    print(f"  psi_{m:2d}(G) = {psi[m]:5d}")

# psi_m(G) = 0 iff m*G = O, i.e., m = n = order
# psi_n(G) should be 0
if n_s in psi:
    print(f"\n  psi_{n_s}(G) = {psi[n_s]} (should be 0)")

# NOW: relate PROD(Gx-x(j*G)) to psi values
# The x-coordinate formula: x(m*G) = Gx - psi_{m-1}*psi_{m+1}/psi_m^2
# So: Gx - x(m*G) = psi_{m-1}*psi_{m+1}/psi_m^2
# Therefore:
# PROD_{j=2}^{M} (Gx - x(j*G)) = PROD_{j=2}^{M} psi_{j-1}*psi_{j+1}/psi_j^2

print(f"\n[B3] Gx - x(m*G) = psi_{{m-1}}*psi_{{m+1}}/psi_m^2")
print("-" * 50)

for m in range(2, 15):
    mG = scalar_mult(m, G_s, p_s)
    if mG and m in psi and m-1 in psi and m+1 in psi and psi[m] != 0:
        diff_actual = (Gx_s - mG[0]) % p_s
        diff_psi = (psi[m-1] * psi[m+1] * modinv(psi[m]*psi[m], p_s)) % p_s
        print(f"  m={m:2d}: Gx-x(mG)={diff_actual:3d}, psi formula={diff_psi:3d}, match={diff_actual == diff_psi}")

# TELESCOPING: PROD_{j=2}^{M} psi_{j-1}*psi_{j+1}/psi_j^2
# = PROD psi_{j-1} * PROD psi_{j+1} / (PROD psi_j)^2
# = [psi_1*psi_2*...*psi_{M-1}] * [psi_3*psi_4*...*psi_{M+1}] / [psi_2*...*psi_M]^2
# 
# MASSIVE CANCELLATION! Let's see:
# Numerator: PROD_{j=2}^{M} psi_{j-1} = psi_1 * psi_2 * ... * psi_{M-1}
# Numerator: PROD_{j=2}^{M} psi_{j+1} = psi_3 * psi_4 * ... * psi_{M+1}
# Denominator: (PROD_{j=2}^{M} psi_j)^2 = (psi_2 * psi_3 * ... * psi_M)^2
#
# Product = [psi_1 * ... * psi_{M-1}] * [psi_3 * ... * psi_{M+1}] / [psi_2 * ... * psi_M]^2
#
# Cancel common factors:
# Top left: psi_1 * psi_2 * psi_3 * ... * psi_{M-1}
# Top right: psi_3 * psi_4 * ... * psi_M * psi_{M+1}
# Bottom: psi_2^2 * psi_3^2 * ... * psi_M^2
#
# After cancellation:
# Top: psi_1 * psi_2 * psi_{M+1} * psi_M  (only psi_1, psi_2 from left; psi_{M+1} from right;
#                                            and in the overlapping range psi_3..psi_{M-1},
#                                            left has power 1, right has power 1, bottom has power 2
#                                            => net power = 1+1-2 = 0, they cancel!)
# Wait, let me be more careful.
#
# Left:  psi_1^1 * psi_2^1 * psi_3^1 * ... * psi_{M-1}^1
# Right: psi_3^1 * psi_4^1 * ... * psi_M^1 * psi_{M+1}^1
# Combined top: psi_1 * psi_2 * psi_3^2 * psi_4^2 * ... * psi_{M-1}^2 * psi_M * psi_{M+1}
# Bottom: psi_2^2 * psi_3^2 * psi_4^2 * ... * psi_M^2
#
# Result: psi_1 * psi_{M+1} / (psi_2 * psi_M)  * [psi_3^0 * ... * psi_{M-1}^0]
# Wait: top has psi_2^1, bottom has psi_2^2, so net psi_2^{-1}
# Top has psi_M^1, bottom has psi_M^2, so net psi_M^{-1}
#
# RESULT: PROD_{j=2}^{M} (Gx - x(j*G)) = psi_1 * psi_{M+1} / (psi_2 * psi_M)

print(f"\n\n[B4] *** TELESCOPING ***")
print(f"PROD(Gx-x(j*G)) for j=2..M = psi_1 * psi_{{M+1}} / (psi_2 * psi_M)")
print("-" * 50)

for M in range(2, 20):
    # Actual product
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G_s, p_s)
        if jG is None: actual = 0; break
        d = (Gx_s - jG[0]) % p_s
        actual = (actual * d) % p_s
    
    # Telescoped: psi_1 * psi_{M+1} / (psi_2 * psi_M)
    if M+1 in psi and M in psi and psi[2] != 0 and psi[M] != 0:
        telescoped = (psi[1] * psi[M+1] * modinv(psi[2] * psi[M] % p_s, p_s)) % p_s
        match = actual == telescoped
        print(f"  M={M:2d}: actual={actual:5d}, telescoped={telescoped:5d}, MATCH={match}")

# =================================================================
# PART C: IMPLICACOES — SE TELESCOPA, TEMOS UM ATALHO!
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE C: IMPLICACOES DO TELESCOPING")
print(f"{'='*70}")

print(f"""
  SE a identidade PROD(Gx-x(j*G)) = psi_1*psi_{{M+1}}/(psi_2*psi_M)
  VALE, entao:
  
  PROD_{{k=0}}^{{M-2}} c_k = (2Gy)^{{M-1}} / PROD(Gx-x(j*G)) para j=3..M
  
  E PROD(Gx-x(j*G)) para j=3..M eh o mesmo telescoping com indices ajustados.
  
  Polinomios de divisao psi_m(G) sao COMPUTAVEIS EM O(log m) !!
  (Usando a recorrencia de Lucas-like com doubling)
  
  Portanto: PROD c_k eh computavel em O(log k) passos!
  
  MAS: PROD c_k = produto, nao soma.
  Para o ECDLP, precisamos de SUM c_k (que aparece na serie telescopica).
  
  log(PROD c_k) = SUM log(c_k) — mas "log" em F_p nao existe
  (isso seria o proprio DLP!)
""")

# Verify on secp256k1 with KNOWN psi values
print(f"\n[C1] VERIFICACAO NO SECP256K1")
print("-" * 50)

# For secp256k1, compute psi_m(G) using the recurrence
psi_big = {0: 0, 1: 1}
psi_big[2] = (2 * Gy) % p
psi_big[3] = (3 * pow(Gx, 4, p) + 12 * 7 * Gx) % p
psi_big[4] = (4 * Gy * (pow(Gx, 6, p) + 20*7*pow(Gx, 3, p) - 8*49)) % p

inv_2Gy = modinv(2*Gy, p)

for m in range(3, 30):
    if 2*m+1 not in psi_big:
        if all(k in psi_big for k in [m+2, m, m-1, m+1]):
            psi_big[2*m+1] = (psi_big[m+2]*pow(psi_big[m],3,p) - psi_big[m-1]*pow(psi_big[m+1],3,p)) % p
    if 2*m not in psi_big:
        if all(k in psi_big for k in [m, m+2, m-1, m-2, m+1]):
            inner = (psi_big[m+2]*pow(psi_big[m-1],2,p) - psi_big[m-2]*pow(psi_big[m+1],2,p)) % p
            psi_big[2*m] = (psi_big[m] * inv_2Gy % p * inner) % p

# Verify: Gx - x(m*G) = psi_{m-1}*psi_{m+1}/psi_m^2
print(f"  Verifying psi formula on secp256k1:")
for m in range(2, 12):
    mG = scalar_mult(m, G, p)
    if mG and m in psi_big and m-1 in psi_big and m+1 in psi_big and psi_big[m] != 0:
        actual = (Gx - mG[0]) % p
        formula = (psi_big[m-1] * psi_big[m+1] * modinv(psi_big[m]*psi_big[m] % p, p)) % p
        match = actual == formula
        print(f"    m={m:2d}: {match}")

# Verify telescoping product on secp256k1
print(f"\n  Verifying telescoping on secp256k1:")
for M in range(2, 12):
    actual = 1
    for j in range(2, M+1):
        jG = scalar_mult(j, G, p)
        if jG is None: actual = 0; break
        actual = (actual * ((Gx - jG[0]) % p)) % p
    
    if M+1 in psi_big and M in psi_big and psi_big[2] != 0 and psi_big[M] != 0:
        telescoped = (psi_big[1] * psi_big[M+1] * modinv(psi_big[2] * psi_big[M] % p, p)) % p
        match = actual == telescoped
        print(f"    M={M:2d}: MATCH={match}")

# =================================================================
# PART D: WHAT CAN WE COMPUTE IN O(log k)?
# =================================================================
print(f"\n\n{'='*70}")
print("PARTE D: O QUE COMPUTAMOS EM O(log k)?")
print(f"{'='*70}")

print(f"""
  Com psi_m computavel em O(log m), podemos computar em O(log k):
  
  1. x(k*G) = Gx - psi_{{k-1}}*psi_{{k+1}}/psi_k^2  
     → Isso eh TRIVIAL (eh so scalar_mult!)
  
  2. PROD c_i para i=0..k-1 = (2Gy)^k * psi_2 * psi_M / (psi_1 * psi_{{M+1}})
     → Computavel em O(log k) via psi!
  
  3. PROD(Gx - x(j*G)) para j=2..M = psi_1*psi_{{M+1}}/(psi_2*psi_M)
     → Computavel em O(log M) via psi!
  
  O que NAO podemos computar em O(log k):
  
  4. SUM c_i (soma, nao produto) — precisa de cada c_i individual
  5. SUM L_i (idem)
  6. SUM x(j*G) (soma parcial)
  
  A BARREIRA: temos PROD mas precisamos de SUM.
  Em F_p, log(PROD) != SUM log (porque log discreto eh o DLP!).
  
  ENTRETANTO: combinando PROD e as relacoes do Abel system:
  - PROD c = computable in O(log k) ✅
  - a_n - a_0 = SUM c^2 - 2*SUM cL (Abel integral)
  - SUM c = L_0 + 2*SUM L + L_n
  
  Se encontrarmos UMA relacao entre PROD e SUM...
""")

# Let's check if PROD c relates to any known quantity
print(f"\n[D1] PROD c_k em termos de psi (secp256k1)")
print("-" * 50)

for M in [5, 10, 20, 50]:
    # PROD c_k for k=0..M-1
    prod_c = 1
    for k in range(M):
        prod_c = (prod_c * cs[k]) % p
    
    # Expected: (2Gy)^M * psi_2 * psi_{M+2} / (psi_1 * psi_{M+3})  ???
    # Actually the indexing is: c_k = 2Gy/(Gx - x_{k+1}) where x_{k+1} = x((k+3)G)
    # So PROD c_k for k=0..M-1 = (2Gy)^M / PROD(Gx - x((k+3)G)) for k=0..M-1
    # = (2Gy)^M / PROD(Gx - x(j*G)) for j=3..M+2
    # = (2Gy)^M / [PROD(Gx-x(j)) for j=2..M+2] * (Gx - x(2G))
    # = (2Gy)^M * (Gx - x(2G)) / [psi_1 * psi_{M+3} / (psi_2 * psi_{M+2})]
    
    diff_2G = (Gx - xs[0]) % p  # xs[0] = x(2G)
    
    if M+3 in psi_big and M+2 in psi_big and psi_big[2] != 0 and psi_big[M+2] != 0:
        # PROD(Gx-x(j)) for j=2..M+2 = psi_1*psi_{M+3}/(psi_2*psi_{M+2})
        prod_diff = (psi_big[1] * psi_big[M+3] * modinv(psi_big[2]*psi_big[M+2] % p, p)) % p
        
        prod_c_formula = (pow(2*Gy % p, M, p) * modinv(prod_diff, p)) % p
        
        print(f"  M={M:2d}: PROD c == (2Gy)^M / prod_diff? {prod_c == prod_c_formula}")

print(f"\n{'='*70}")
print("CONCLUSAO DO EXP 17")
print(f"{'='*70}")
````

## 2fc57d1e8d91 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp6_inversion_semaev.py

Blob Git: `2fc57d1e8d913eeee599b362690982e4c8f23393`. SHA-256 do texto LF: `dce499302d6981927ef063bdacd46358764643594467c40c69e38a2c2e8bbef8`. Bytes LF: 10857.

````text
"""
Experiment 6: Inverting the Doubling Map & Semaev Connection

Key remaining questions:
1. D(x) is a bijection on curve x-values. Can we invert it efficiently?
2. The bivariate polynomial f(x_k, x_{k+1}) IS a Semaev summation polynomial!
3. What about the "pure doubling chain"? x(G), x(2G), x(4G), x(8G)...
4. Can we exploit the SPECIFIC structure of secp256k1?
"""
import os

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

def ec_mul(k, P, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, p)
        Q = ec_add(Q, Q, p); k >>= 1
    return R

def find_generator(p):
    pts = []
    for x in range(p):
        rhs = (x*x*x + 7) % p
        for y in range(p):
            if (y*y) % p == rhs: pts.append((x, y))
    n = len(pts) + 1
    for pt in pts:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p); order += 1
            if order > n: break
        if order == n: return pt, n, pts
    return None, 0, pts

print("=" * 70)
print("EXPERIMENT 6: Inverting D and Semaev Connection")
print("=" * 70)

# =================================================================
# PART 1: D is a BIJECTION - verify and understand
# =================================================================
print("\n[1] D AS A BIJECTION ON CURVE X-VALUES")
print("-" * 50)

p = 97; G, n, all_pts = find_generator(p)
Gx, Gy = G

# All x-values on curve
x_on_curve = set()
for pt in all_pts:
    x_on_curve.add(pt[0])

# Compute D(x) for each x on curve
D_map = {}
for x in sorted(x_on_curve):
    num = (x**4 - 56*x) % p
    den = (4*x**3 + 28) % p
    if den % p == 0: continue
    D_map[x] = (num * modinv(den, p)) % p

# Check if D is injective
D_values = list(D_map.values())
print(f"  p={p}, curve x-values: {len(x_on_curve)}")
print(f"  D defined on: {len(D_map)} x-values")
print(f"  D range: {len(set(D_values))} distinct values")
print(f"  D is injective: {len(D_values) == len(set(D_values))}")

# Check if D range = domain (bijection)
D_range = set(D_values)
print(f"  D range subset of curve x-values: {D_range.issubset(x_on_curve)}")
print(f"  D is a BIJECTION on curve x-values: {D_range == set(D_map.keys())}")

# =================================================================
# PART 2: INVERTING D via polynomial
# =================================================================
print(f"\n\n[2] INVERTING D: Solve x^4 - 4t*x^3 - 56x - 28t = 0")
print("-" * 50)
print("""
D(x) = t means x^4 - 56x = t(4x^3 + 28)
=> x^4 - 4t*x^3 - 56x - 28t = 0

This is a QUARTIC in x. For each target t, solve it mod p.
On the curve, exactly ONE root should be valid.
""")

# Solve a few inverses
for target_x in [D_map[Gx], D_map.get(5), D_map.get(12)]:
    if target_x is None: continue
    # Brute force solve x^4 - 4t*x^3 - 56x - 28t = 0
    t = target_x
    roots = []
    for x in range(p):
        val = (x**4 - 4*t*x**3 - 56*x - 28*t) % p
        if val == 0:
            on_curve = x in x_on_curve
            roots.append((x, on_curve))
    
    curve_roots = [x for x, oc in roots if oc]
    print(f"  D^-1({t}): total roots={len(roots)}, on curve={len(curve_roots)}, values={[x for x,_ in roots]}")

# =================================================================
# PART 3: The PURE DOUBLING CHAIN
# =================================================================
print(f"\n\n[3] PURE DOUBLING CHAIN: x(2^m * G)")
print("-" * 50)

print(f"  m | x(2^m * G) | D^m(Gx)")
P = G
x_via_D = Gx
for m in range(1, 20):
    P = ec_add(P, P, p)
    if P is None:
        print(f"  {m:2d} | INFINITY | -")
        break
    
    # Also compute via D formula
    x_D = x_via_D
    num = (x_D**4 - 56*x_D) % p
    den = (4*x_D**3 + 28) % p
    if den == 0:
        x_via_D = None
        print(f"  {m:2d} | {P[0]:3d} | D formula FAILED (den=0)")
    else:
        x_via_D = (num * modinv(den, p)) % p
        match = P[0] == x_via_D
        print(f"  {m:2d} | {P[0]:3d} | {x_via_D:3d} {'OK' if match else 'MISMATCH!'}")

# =================================================================
# PART 4: CYCLE STRUCTURE of D
# =================================================================
print(f"\n\n[4] CYCLE STRUCTURE OF D")
print("-" * 50)
print(f"  D is a bijection, so it decomposes into disjoint cycles.")

visited = set()
cycles = []
for start_x in sorted(D_map.keys()):
    if start_x in visited: continue
    cycle = [start_x]
    visited.add(start_x)
    x = D_map[start_x]
    while x != start_x:
        if x not in D_map: break
        cycle.append(x)
        visited.add(x)
        x = D_map[x]
    cycles.append(cycle)

print(f"  Number of cycles: {len(cycles)}")
for i, c in enumerate(cycles):
    print(f"    Cycle {i+1}: length {len(c)}, elements={c[:10]}{'...' if len(c)>10 else ''}")

print(f"\n  INTERPRETATION:")
print(f"  D has order = lcm of cycle lengths")
cycle_lengths = [len(c) for c in cycles]
from math import gcd
def lcm(a, b): return a*b//gcd(a,b)
order_D = 1
for cl in cycle_lengths:
    order_D = lcm(order_D, cl)
print(f"  Cycle lengths: {cycle_lengths}")
print(f"  Order of D: {order_D}")
print(f"  Group order n: {n}")
print(f"  Order of 2 mod n: ", end="")
# Compute order of 2 mod n
k_test = 1
two_pow = 2
while two_pow != 1:
    two_pow = (two_pow * 2) % n
    k_test += 1
    if k_test > n: print("NOT FOUND"); break
else:
    print(f"{k_test}")

print(f"""
  KEY INSIGHT: The cycle structure of D on x-values is related to
  the multiplicative order of 2 modulo n.
  
  Since D(x(k*G)) = x(2k*G), the cycle of x(G) under D has length
  equal to the order of 2 in (Z/nZ)*, divided by 2 (since x(-P)=x(P)).
""")

# =================================================================
# PART 5: SEMAEV CONNECTION
# =================================================================
print(f"\n[5] CONNECTION TO SEMAEV SUMMATION POLYNOMIALS")
print("-" * 50)
print("""
The Semaev S_3 polynomial is defined by:
  S_3(x1, x2, x3) = 0  iff there exist y1, y2, y3 such that
  (x1,y1) + (x2,y2) + (x3,y3) = O  on the curve.

For y^2 = x^3 + b:
  S_3(x1,x2,x3) = (x1-x2)^2 * x3^2 
                 - 2*[(x1+x2)(x1*x2+b) - 2*b]*x3
                 + (x1*x2-b)^2

Our bivariate polynomial f(x_k, x_{k+1}) = 0 states:
  (x_k, y_k) + G = (x_{k+1}, y_{k+1})
  equivalently: (x_k, y_k) + (Gx, Gy) + (x_{k+1}, -y_{k+1}) = O

So f(x_k, x_{k+1}) = S_3(x_k, Gx, x_{k+1}) !!
""")

# Verify S_3 connection
b = 7
S3_verified = 0
S3_total = 0
orbit = [G]
P = G
for _ in range(n-2):
    P = ec_add(P, G, p)
    if P: orbit.append(P)

for i in range(len(orbit)-1):
    x1 = orbit[i][0]
    x2 = Gx
    x3 = orbit[i+1][0]
    
    # S_3 formula
    S3 = ((x1-x2)**2 * x3**2 
          - 2*((x1+x2)*(x1*x2+b) - 2*b)*x3 
          + (x1*x2-b)**2) % p
    
    S3_total += 1
    if S3 == 0: S3_verified += 1

print(f"  S_3(x_k, Gx, x_{{k+1}}) = 0 verified: {S3_verified}/{S3_total}")

# =================================================================
# PART 6: THE GENERAL PICTURE FOR secp256k1
# =================================================================
print(f"\n\n[6] SECP256K1 SPECIFIC STRUCTURE")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
n256 = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141

print(f"  p = 2^256 - 2^32 - 977")
print(f"  p mod 4 = {p256 % 4}")
print(f"  p mod 3 = {p256 % 3}")
print(f"  n (group order) = 0x{n256:064X}")
print(f"  n is prime: checking...")

# Check if n is probably prime (Fermat test)
is_prime = pow(2, n256-1, n256) == 1 and pow(3, n256-1, n256) == 1
print(f"  n passes Fermat test: {is_prime}")

# Order of 2 mod n
# Since n is prime, ord(2) divides n-1
# n-1 factors... let's just check a few
print(f"\n  n - 1 = {n256 - 1}")
print(f"  n - 1 mod 2 = {(n256-1) % 2}")
print(f"  n - 1 mod 4 = {(n256-1) % 4}")

# Check 2^((n-1)/2) mod n
half_n = (n256 - 1) // 2
leg_2 = pow(2, half_n, n256)
print(f"  Legendre(2, n) = {1 if leg_2 == 1 else -1}")
print(f"  (This tells us if 2 is a QR mod n)")

# The D map for secp256k1: D(x) = (x^4 - 56x)/(4x^3 + 28)
# Same formula, just computed mod p256

print(f"\n  D(x) = (x^4 - 56x)/(4x^3 + 28) mod p")
print(f"  Degree 4 rational function, bijection on curve x-values")
print(f"  Cycle length of Gx under D = order of 2 mod n (divided by /2 for x-symmetry)")

print(f"\n  The pure doubling chain:")
Gx_256 = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy_256 = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8

# Compute D(Gx) on secp256k1
x = Gx_256
num = (pow(x, 4, p256) - 56*x) % p256
den = (4*pow(x, 3, p256) + 28) % p256
D_Gx = (num * pow(den, p256-2, p256)) % p256
print(f"  D(Gx) = x(2G) = 0x{D_Gx:064X}")

# Verify against actual 2G
# 2G computation
lam = (3*Gx_256*Gx_256 * pow(2*Gy_256, p256-2, p256)) % p256
x2G = (lam*lam - 2*Gx_256) % p256
print(f"  x(2G) actual  = 0x{x2G:064X}")
print(f"  Match: {D_Gx == x2G}")

print(f"\n\n{'='*70}")
print("SYNTHESIS: What We've Learned")
print(f"{'='*70}")
print("""
THE COMPLETE MAP OF ECDLP ON y^2 = x^3 + 7:

1. STRUCTURE DISCOVERED:
   - F+(x)+F-(x) = S(x), F+(x)*F-(x) = P(x) [closed form]
   - D(x) = (x^4-56x)/(4x^3+28) [branch-free doubling]
   - Delta(x) = 16*Gy^2*(x^3+7)/(Gx-x)^4 [always QR]
   - Bivariate relation = Semaev S_3 polynomial
   - D is a bijection with cycle structure tied to ord(2) mod n

2. BARRIERS CONFIRMED:
   - Sign sequence has full entropy (no compression)
   - D^m has degree 4^m (no algebraic shortcut)
   - Backward direction is degree 6 (harder than forward)
   
3. THE REMAINING ANGLES:
   
   a) THE DOUBLING CHAIN IS ALGEBRAICALLY CLEAN:
      D^m(Gx) = x(2^m * G) is a single-valued, degree 4^m map.
      If we could find a PATTERN in D^m mod p, we could potentially
      reconstruct the orbit without full computation.
      
   b) LATTICE REDUCTION:
      If we know SOME bits of k (e.g., from side-channel or partial
      information), lattice reduction (LLL/BKZ) can recover the rest.
      Our quadratic structure shows exactly WHICH bits matter.
      
   c) THE SEMAEV PATH (Index Calculus):
      Our bivariate polynomial IS S_3. The index calculus approach
      extends this to S_4, S_5, ... to find SMOOTH relations.
      This is the only known sub-exponential approach for ECDLP
      (works over F_{2^n}, open problem for F_p).
      
   d) p-ADIC LIFTING:
      The formal group logarithm linearizes D over Q_p.
      The special form p = 2^256 - 2^32 - 977 might make
      the lifting more tractable than for generic p.
""")
````

## 687f29e63b43 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp9_smoothness_index.py

Blob Git: `687f29e63b438feb6ebbe74530263683981b8696`. SHA-256 do texto LF: `2691fa8baf9471ee167e7666b5ded0deb52b97124e2a648aad9ecc06cbaad3c1`. Bytes LF: 10007.

````text
"""
Experiment 9: Smoothness of x(k*G) — The Index Calculus Connection

Our CRT/primorial analysis showed that x(k*G) mod q is ~uniform.
But there's one MORE thing the wheel can tell us:

When is x(k*G) itself SMOOTH (all prime factors <= B)?

If we can find enough k values where x(k*G) is B-smooth,
we get RELATIONS in the index calculus sense.

This is the Semaev/Gaudry approach adapted to our context.

Also: instead of looking at x(k*G) on the real secp256k1,
let's look at SMALL curves where we can see the full picture.
"""
import os
from math import gcd, log2
from functools import reduce

def modinv(a, p): return pow(a, p-2, p)

def ec_add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0]:
        if P[1] == Q[1]:
            if P[1] == 0: return None
            lam = (3*P[0]*P[0]*modinv(2*P[1], p)) % p
        else: return None
    else:
        lam = ((Q[1]-P[1]) * modinv(Q[0]-P[0], p)) % p
    x3 = (lam*lam - P[0] - Q[0]) % p
    y3 = (lam*(P[0] - x3) - P[1]) % p
    return (x3, y3)

def factor_small(n, bound=100):
    """Factor n using trial division up to bound"""
    if n == 0: return [(0, 1)]
    if n < 0: n = -n
    factors = []
    for p in range(2, bound+1):
        while n % p == 0:
            factors.append(p)
            n //= p
    if n > 1:
        factors.append(n)  # remaining large factor
    return factors

def is_smooth(n, B):
    """Check if n is B-smooth (all prime factors <= B)"""
    if n == 0: return True
    if n < 0: n = -n
    for p in range(2, B+1):
        while n % p == 0:
            n //= p
    return n == 1

print("=" * 70)
print("EXP 9: SMOOTHNESS & INDEX CALCULUS CONNECTION")
print("=" * 70)

# =================================================================
# PART 1: Smoothness of x(k*G) on small curves
# =================================================================
print("\n[1] SMOOTHNESS ON SMALL CURVES")
print("-" * 50)

# Use a medium-sized prime to have interesting factorizations
p = 1009  # Small enough to brute-force generators

# Find points on y^2 = x^3 + 7 mod p
pts = []
for x in range(p):
    rhs = (x*x*x + 7) % p
    for y in range(p):
        if (y*y) % p == rhs:
            pts.append((x, y))

n_pts = len(pts) + 1  # group order
print(f"p = {p}, |E(F_p)| = {n_pts}, points on curve: {len(pts)}")

# Find generator
G = None
for pt in pts:
    Q = pt; order = 1
    while Q is not None:
        Q = ec_add(Q, pt, p)
        order += 1
        if order > n_pts: break
    if order == n_pts:
        G = pt
        break

if G is None:
    print("No generator found, trying subgroup...")
    # Use first point with large order
    best_order = 0
    for pt in pts[:50]:
        Q = pt; order = 1
        while Q is not None:
            Q = ec_add(Q, pt, p)
            order += 1
            if order > n_pts: break
        if order > best_order:
            best_order = order
            G = pt
    n_pts = best_order

print(f"Generator G = {G}, order = {n_pts}")

# Compute full orbit
orbit = []
P = G
for k in range(1, min(n_pts, 1001)):
    orbit.append((k, P[0], P[1]))
    P = ec_add(P, G, p)

# Check smoothness for various bounds B
print(f"\nSmoothness analysis of x(k*G) for k=1..{len(orbit)}:")
for B in [5, 10, 20, 50, 100]:
    smooth_count = 0
    smooth_ks = []
    for k, x, y in orbit:
        if is_smooth(x, B):
            smooth_count += 1
            if len(smooth_ks) < 8:
                smooth_ks.append((k, x, factor_small(x, B)))
    
    # Expected: prob that random number in [0, p) is B-smooth
    # Dickman's rho: roughly u^{-u} where u = log(p)/log(B)
    u = log2(p) / log2(B) if B > 1 else float('inf')
    # Rough approximation
    
    print(f"\n  B={B:3d}: {smooth_count}/{len(orbit)} are B-smooth "
          f"({smooth_count/len(orbit):.1%})")
    print(f"    u = log(p)/log(B) = {u:.2f}")
    for k, x, facts in smooth_ks:
        print(f"    k={k:4d}: x={x:4d} = {' * '.join(str(f) for f in facts)}")

# =================================================================
# PART 2: The FULL relation matrix for index calculus
# =================================================================
print(f"\n\n[2] INDEX CALCULUS RELATION MATRIX")
print("-" * 50)

B = 20  # smoothness bound
factor_base = [q for q in range(2, B+1) if all(q % i != 0 for i in range(2, q))]
print(f"Factor base (primes <= {B}): {factor_base}")
print(f"|FB| = {len(factor_base)}")

# Find all k where x(k*G) is B-smooth
relations = []
for k, x, y in orbit:
    if x == 0: continue
    if is_smooth(x, B):
        # Express x as product of factor base primes
        exponents = []
        temp = x
        for q in factor_base:
            e = 0
            while temp % q == 0:
                temp //= q
                e += 1
            exponents.append(e)
        if temp == 1:  # fully factored
            relations.append((k, x, exponents))

print(f"\nFound {len(relations)} relations (need >= {len(factor_base)} = |FB|)")
print(f"\nFirst 15 relations:")
print(f"  {'k':>5s} {'x':>5s} | {' '.join(f'{q:>3d}' for q in factor_base)}")
print(f"  {'---':>5s} {'---':>5s} | {' '.join('---' for _ in factor_base)}")
for k, x, exp in relations[:15]:
    print(f"  {k:5d} {x:5d} | {' '.join(f'{e:3d}' for e in exp)}")

# =================================================================
# PART 3: NOW on secp256k1 — how smooth are x(k*G)?
# =================================================================
print(f"\n\n[3] SMOOTHNESS ON SECP256K1")
print("-" * 50)

p256 = 2**256 - 2**32 - 977
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
G256 = (Gx, Gy)

# Compute first 500 orbit points and check smoothness
print(f"Computing first 500 orbit points on secp256k1...")
orbit256 = []
P = G256
for k in range(1, 501):
    orbit256.append((k, P[0]))
    P = ec_add(P, G256, p256)

# Factor the smallest x values
print(f"\n  Smallest x(k*G) values:")
sorted_by_x = sorted(orbit256, key=lambda t: t[1])[:10]
for k, x in sorted_by_x:
    bits = x.bit_length()
    # Try to factor with small primes
    factors = []
    temp = x
    for q in range(2, 1000):
        while temp % q == 0:
            factors.append(q)
            temp //= q
    remaining_bits = temp.bit_length()
    print(f"  k={k:4d}: x has {bits} bits, "
          f"small factors: {factors if factors else 'NONE'}, "
          f"remaining: {remaining_bits} bits")

# How many have small factors at all?
print(f"\n  How many x(k*G) are divisible by small primes?")
for q in [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]:
    count = sum(1 for _, x in orbit256 if x % q == 0)
    print(f"    div by {q:2d}: {count}/500 ({count/500:.1%}), expected: {1/q:.1%}")

# Smoothness check
print(f"\n  B-smoothness of x(k*G) (256-bit numbers!):")
for B in [100, 1000]:
    smooth = 0
    for k, x in orbit256:
        temp = x
        for q in range(2, B+1):
            while temp % q == 0:
                temp //= q
        if temp == 1:
            smooth += 1
    
    u = 256 / log2(B) if B > 1 else 0
    print(f"    B={B}: {smooth}/500 smooth (u={u:.1f})")
    print(f"    (For 256-bit numbers with B={B}, probability ~ 2^{-int(u*log2(u)) if u > 1 else 0})")

# =================================================================
# PART 4: BABY-STEP GIANT-STEP with CRT acceleration
# =================================================================
print(f"\n\n[4] CRT-ASSISTED SEARCH: Can CRT narrow the search?")
print("-" * 50)
print("""
The CRT tells us that for a target Q = k*G:
  k mod 2 is determined by x(Q) mod ... (but it's not!)

Actually, since x(k*G) mod q is ~uniform in k:
  Knowing x(Q) mod q gives NO information about k mod q.
  
This is because the map k -> x(k*G) mod q is NOT a homomorphism.
It's a complex nonlinear map.

BUT: what if we build a LOOKUP TABLE?
For each prime q, compute the map f_q: Z/nZ -> Z/qZ defined by
f_q(k) = x(k*G) mod q.

This map has period dividing n. If we store f_q for all k mod m
(for small m), we can use CRT to narrow the search.

The problem: storing f_q for k mod m requires computing m multiples of G.
For m = 2^67, this is exactly as hard as the original problem!
""")

# But let's see if the map has SHORT PERIOD in k
# i.e., is there m << n such that x(k*G) mod q = x((k+m)*G) mod q for all k?
print("Testing: does x(k*G) mod q have short period in k?")

# Use the first 500 orbit points
for q in [2, 3, 5, 7, 11, 13]:
    seq = [x % q for _, x in orbit256]
    
    # Check for period
    found = None
    for per in range(1, 251):
        is_per = True
        for i in range(per, min(per + 200, len(seq))):
            if seq[i] != seq[i - per]:
                is_per = False
                break
        if is_per:
            found = per
            break
    
    if found:
        print(f"  mod {q:2d}: PERIOD = {found} in k!")
    else:
        print(f"  mod {q:2d}: no period <= 250 in k")

print(f"\n\n{'='*70}")
print("EXPERIMENT 9 CONCLUSIONS")
print(f"{'='*70}")
print("""
1. SMALL CURVES: x(k*G) CAN be B-smooth, and we CAN build
   an index calculus relation matrix. This works when p is small.

2. SECP256K1: x(k*G) is a 256-bit number. Finding B-smooth values
   requires B ~ 2^20+ and the probability is astronomically small
   (Dickman's rho with u ~ 256/20 ~ 13 gives ~2^{-50}).

3. CRT NARROWING: The map k -> x(k*G) mod q has NO short period
   in k. Cannot use CRT to narrow the ECDLP search space.

4. THE FUNDAMENTAL BARRIER:
   - For PRIMES: the sieve IS the structure (primorial works)
   - For EC ORBITS: the group law is nonlinear in coordinates
     → projections to small moduli lose all information about k
     → only the FULL 256-bit value carries information
     
5. WHAT COULD WORK:
   - Index calculus with Semaev polynomials (sub-exponential for F_{2^n})
   - p-adic methods (formal group linearization)
   - Quantum computing (Shor's algorithm)
   - None of these use the primorial structure
""")
````

## 5cabef21ac96 — legacy/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_eisenstein.py

Blob Git: `5cabef21ac96486a1f314ef9e446ddd7a2969fcd`. SHA-256 do texto LF: `28146b46cf40c8b49ed7289e27e525172b1efebdf995e9d560c5182690d72bfe`. Bytes LF: 9104.

````text
import numpy as np

def legendre_symbol(a, p):
    """Retorna o símbolo de Legendre (a/p) usando powmod"""
    a = int(a)
    p = int(p)
    if a % p == 0:
        return 0
    res = pow(a % p, (p - 1) // 2, p)
    if res == p - 1:
        return -1
    return res

def count_ap_curve(p, D=7):
    """Calcula a_p para y^2 = x^3 + D mod p por contagem direta"""
    p = int(p)
    if p == 2:
        return 0
    # a_p = - sum_{x=0}^{p-1} ( (x^3 + D)/p )
    ap = 0
    for x in range(p):
        val = (x**3 + D) % p
        ap -= legendre_symbol(val, p)
    return ap

def find_eisenstein_prime(p):
    """Encontra a, b tais que a^2 - ab + b^2 = p"""
    # Como p é pequeno (<= 10000), busca direta é instantânea
    limit = int(np.sqrt(p * 4 // 3)) + 1
    for a in range(-limit, limit + 1):
        for b in range(-limit, limit + 1):
            if a**2 - a*b + b**2 == p:
                return a, b
    return None

def normalize_primary(a, b):
    """
    Normaliza o elemento a + b*omega para que seja primário (≡ 2 mod 3).
    Isso significa x ≡ 2 mod 3 (ou x ≡ -1 mod 3) e y ≡ 0 mod 3.
    """
    associates = [
        (a, b),
        (-b, a - b),
        (b - a, -a),
        (-a, -b),
        (b, b - a),
        (a - b, a)
    ]
    for x, y in associates:
        if (x % 3 == 2 or x % 3 == -1) and y % 3 == 0:
            return x, y
    return None

def sextic_residue(alpha_u, alpha_v, pi_a, pi_b, p):
    """
    Calcula o símbolo de resíduo sêxtuplo (alpha / pi)_6 no corpo de resíduos F_p.
    Retorna o valor como uma tupla (u, v) correspondente a u + v*omega.
    """
    if pi_b % p == 0:
        return None
    
    # Mapear w -> w0 mod p no homomorfismo phi
    omega_0 = (-pi_a * pow(int(pi_b), p - 2, p)) % p
    
    # phi(alpha) = alpha_u + alpha_v * omega_0 mod p
    phi_alpha = (alpha_u + alpha_v * omega_0) % p
    
    # g = phi_alpha^((p-1)/6) mod p
    g = pow(phi_alpha, (p - 1) // 6, p)
    
    # Mapeamento dos elementos de F_p de volta aos 6ºs roots de unity em Z[omega]
    roots = {
        1: (1, 0),
        (1 + omega_0) % p: (1, 1),
        omega_0: (0, 1),
        (p - 1): (-1, 0),
        (omega_0**2) % p: (-1, -1),
        (p - omega_0) % p: (0, -1)
    }
    
    return roots.get(g, None)

def run_hecke_test(N=10000):
    print("="*70)
    print("[VALIDACAO O-07] FATORACAO DE HECKE L(E,s) = L(s, psi)")
    print("Curva: y^2 = x^3 + 7 (CM por Z[omega])")
    print("="*70)
    
    # 1. Obter primos ordinários até N
    is_p = np.ones(N + 1, dtype=bool)
    is_p[:2] = False
    for i in range(2, int(np.sqrt(N)) + 1):
        if is_p[i]:
            is_p[i*i::i] = False
    primes = np.where(is_p)[0]
    
    # 2. Calcular a_p reais por contagem de pontos e comparar com Hecke
    print("\n--- Teste 1: Comparacao de a_p nos Primos ---")
    mismatches_primes = 0
    tested_primes = 0
    for p in primes:
        p = int(p)
        if p > 1000: # Testar primos até 1000 por contagem direta
            break
        tested_primes += 1
        ap_curve = count_ap_curve(p, 7)
        
        # Calcular Hecke b_p
        if p == 3 or p == 7:
            bp_hecke = 0 # ramificados
        elif p % 3 == 2:
            bp_hecke = 0 # inerte
        else:
            # p ≡ 1 mod 3: split
            res = find_eisenstein_prime(p)
            if res is None:
                print(f"p = {p:4d} | falha ao decompor em Z[omega]!")
                mismatches_primes += 1
                continue
            
            a_val, b_val = res
            pi_a, pi_b = normalize_primary(a_val, b_val)
            
            # conj(pi) = (pi_a - pi_b) - pi_b * omega
            conj_a = pi_a - pi_b
            conj_b = -pi_b
            
            # chi = (28 / pi)_6
            chi = sextic_residue(28, 0, pi_a, pi_b, p)
            if chi is None:
                print(f"p = {p:4d} | falha no residuo sextulo!")
                mismatches_primes += 1
                continue
            
            # psi = - conj(pi) * chi
            # (conj_a + conj_b*w) * (chi_u + chi_v*w) = ru + rv*w
            cu, cv = chi
            ru = conj_a * cu - conj_b * cv
            rv = conj_a * cv + conj_b * cu - conj_b * cv
            
            # bp = psi + conj(psi) = - 2 * Re(conj(pi) * chi) = - (2*ru - rv)
            bp_hecke = -(2 * ru - rv)
            
        if ap_curve != bp_hecke:
            print(f"p = {p:4d} | ap_curve = {ap_curve:3d} | bp_hecke = {bp_hecke:3d} | !! MISMATCH !!")
            mismatches_primes += 1
            if mismatches_primes > 5:
                break
                
    if mismatches_primes == 0:
        print(f"[OK] Todos os {tested_primes} a_p nos primos coincidem perfeitamente com a parte real do carater de Hecke!")
    else:
        print("[FALHA] Falha na comparacao dos a_p nos primos!")
        return False
        
    # 3. Gerar coeficientes de Dirichlet b_n da Hecke L-function usando multiplicatividade
    print(f"\nGerando coeficientes de Hecke b_n ate n = {N}...")
    b_n = np.zeros(N + 1, dtype=int)
    b_n[1] = 1
    
    # Dicionário de valores do caráter nos primos
    psi_prime_dict = {}
    for p in primes:
        p = int(p)
        if p == 3 or p == 7:
            psi_prime_dict[p] = complex(0, 0)
        elif p % 3 == 2:
            # Para primos inertes, o ideal primo correspondente é (p) de norma p^2.
            # O valor do caráter em (p) é -p.
            # Mas na multiplicatividade de Dirichlet, b_{p^k} é calculado localmente
            # usando a L-series local (1 + p * T^2)^-1.
            psi_prime_dict[p] = complex(0, 0) # Tratado de forma especial na expansão de potências
        else:
            # split
            res = find_eisenstein_prime(p)
            a_val, b_val = res
            pi_a, pi_b = normalize_primary(a_val, b_val)
            conj_a = pi_a - pi_b
            conj_b = -pi_b
            cu, cv = sextic_residue(28, 0, pi_a, pi_b, p)
            ru = conj_a * cu - conj_b * cv
            rv = conj_a * cv + conj_b * cu - conj_b * cv
            
            # psi = - conj(pi) * chi
            # w = -1/2 + sqrt(3)/2 * j
            real_val = -ru + rv * 0.5
            imag_val = -rv * np.sqrt(3) * 0.5
            psi_prime_dict[p] = complex(real_val, imag_val)
            
    # Construir b_n por multiplicatividade
    for i in range(2, N + 1):
        temp = i
        p = -1
        for factor in primes:
            factor = int(factor)
            if temp % factor == 0:
                p = factor
                break
        
        k = 0
        m = i
        while m % p == 0:
            m //= p
            k += 1
            
        # Calcular b_{p^k}
        if p == 3 or p == 7:
            bp_pow = 0
        elif p % 3 == 2:
            # inerte: b_{p^k} = (-p)^(k/2) se k for par, senão 0
            if k % 2 == 0:
                bp_pow = (-p)**(k // 2)
            else:
                bp_pow = 0
        else:
            # split: sum_{i=0}^k alpha^i * bar(alpha)^(k-i)
            alpha = psi_prime_dict[p]
            alpha_bar = np.conj(alpha)
            val = complex(0, 0)
            for j in range(k + 1):
                val += (alpha**j) * (alpha_bar**(k - j))
            bp_pow = int(round(val.real))
            
        b_n[i] = bp_pow * b_n[m]
        
    # 4. Gerar coeficientes de Dirichlet da curva elíptica a_n usando multiplicatividade
    print(f"Gerando coeficientes da curva a_n ate n = {N}...")
    a_n = np.zeros(N + 1, dtype=int)
    a_n[1] = 1
    
    # Calcular a_p para todos os primos
    ap_dict = {}
    for p in primes:
        p = int(p)
        ap_dict[p] = count_ap_curve(p, 7)
        
    # Construir por multiplicatividade
    for i in range(2, N + 1):
        temp = i
        p = -1
        for factor in primes:
            factor = int(factor)
            if temp % factor == 0:
                p = factor
                break
        
        k = 0
        m = i
        while m % p == 0:
            m //= p
            k += 1
            
        ap_pow = np.zeros(k + 1, dtype=int)
        ap_pow[0] = 1
        ap_pow[1] = ap_dict[p]
        for j in range(2, k + 1):
            if p == 3 or p == 7:
                ap_pow[j] = 0
            else:
                ap_pow[j] = ap_pow[1] * ap_pow[j-1] - p * ap_pow[j-2]
                
        a_n[i] = ap_pow[k] * a_n[m]
        
    # 5. Comparar termo a termo
    print("\n--- Teste 2: Comparacao termo a termo dos coeficientes de Dirichlet ---")
    mismatches = 0
    for i in range(1, N + 1):
        if a_n[i] != b_n[i]:
            mismatches += 1
            if mismatches <= 10:
                print(f"n = {i:5d} | a_n = {a_n[i]:4d} | b_n = {b_n[i]:4d} | !! MISMATCH !!")
                
    print(f"\nTotal de mismatches ate {N}: {mismatches}")
    if mismatches == 0:
        print("STATUS: PASSOU")
        print("A L-funcao da curva eliptica L(E, s) se fatora exatamente como L(s, psi) de Hecke em Z[omega]!")
        return True
    else:
        print("STATUS: FALHOU")
        return False

if __name__ == "__main__":
    run_hecke_test()
````

## 0ce3badef80d — legacy/labs/crivo_tensorial_bridge/codigo/btt_cun_investigation.py

Blob Git: `0ce3badef80db0656b18e19208cf83f18f93e2b2`. SHA-256 do texto LF: `6fe4540b42662336b695e0ad1dad0192d378697967659ec71c1314ba21a7960c`. Bytes LF: 10046.

````text
# -*- coding: utf-8 -*-
"""
btt_cun_investigation.py
========================
Investigação da Conjectura de Uniformidade Normalizada (CUN):

    V_hat(k, x) := Var_a * phi(q) / x  <=  k * ln(k)

Se CUN é válida, então combinada com C_k <= k*ln(k) (C-003), temos:
    max|psi(x, chi)| <= k*ln(k) * sqrt(x)

o que implica O(x^{1/2} * poly(ln x)) para q = P_k# ~ x^{1/2}.

Este script:
1. Mede V_hat para k=2..7 em múltiplas escalas x
2. Compara com a cota conjectural k*ln(k)
3. Verifica a implicação: se CUN vale, max|psi| <= k*ln(k)*sqrt(x) ?
4. Testa a qualidade do ajuste V_hat ~ a * k^alpha * ln(k)^beta

[VALIDACAO]
hipotese: CUN implica, via C-003, que max|psi(x,chi)| = O(x^{1/2} * k*ln(k))
arquivo_teorico: P-014_ponte_btt_circularidade/PROPOSTA.md
arquivo_teste: btt_cun_investigation.py
"""

import math
import numpy as np
import time

PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

def get_primorial(k):
    q = 1
    for i in range(k):
        q *= PRIMES[i]
    return q

def get_primitive_root(p):
    if p == 2:
        return 1
    phi = p - 1
    factors = []
    temp = phi
    d = 2
    while d * d <= temp:
        if temp % d == 0:
            factors.append(d)
            while temp % d == 0:
                temp //= d
        d += 1
    if temp > 1:
        factors.append(temp)
    for res in range(2, p):
        ok = True
        for f in factors:
            if pow(res, phi // f, p) == 1:
                ok = False
                break
        if ok:
            return res
    return None

def solve_dlog_table(p, g):
    dlog = {}
    val = 1
    for exp in range(p - 1):
        dlog[val] = exp
        val = (val * g) % p
    return dlog

def compute_von_mangoldt(limit):
    lambda_arr = np.zeros(limit + 1, dtype=np.float64)
    if limit < 2:
        return lambda_arr
    is_pr = np.ones(limit + 1, dtype=bool)
    is_pr[0] = is_pr[1] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_pr[p]:
            is_pr[p*p: limit+1: p] = False
    for p in range(2, limit + 1):
        if is_pr[p]:
            log_p = math.log(p)
            power = p
            while power <= limit:
                lambda_arr[power] = log_p
                power *= p
    return lambda_arr

def run_single(k, x, verbose=False):
    """Roda um único ponto (k, x) e retorna métricas-chave."""
    q = get_primorial(k)
    if q > x:
        return None  # q deve ser << x
    primes_subset = PRIMES[:k]

    g_roots = [get_primitive_root(p) for p in primes_subset]
    dlog_tables = [solve_dlog_table(p, g_roots[i]) for i, p in enumerate(primes_subset)]

    coprimes = [a for a in range(1, q) if math.gcd(a, q) == 1]
    phi_q = len(coprimes)
    coprime_set = set(coprimes)

    lambda_arr = compute_von_mangoldt(x)
    spoke_sums = {a: 0.0 for a in coprimes}

    non_zero_indices = np.nonzero(lambda_arr)[0]
    for n in non_zero_indices:
        rem = int(n % q)
        if rem in coprime_set:
            spoke_sums[rem] += lambda_arr[n]

    total_psi = sum(spoke_sums.values())
    avg_psi = total_psi / phi_q
    var_a = sum((spoke_sums[a] - avg_psi) ** 2 for a in coprimes) / phi_q

    # FFT para somas de caracteres
    shape = [p - 1 for p in primes_subset]
    F = np.zeros(shape, dtype=np.complex128)
    for a in coprimes:
        coords = tuple(dlog_tables[i][a % p] for i, p in enumerate(primes_subset))
        F[coords] = spoke_sums[a]
    fft_res = np.conj(np.fft.fftn(F)).ravel()

    non_principal = fft_res[1:]
    sum_energy = np.sum(np.abs(non_principal) ** 2)
    max_chi = float(np.max(np.abs(non_principal)))
    avg_chi_sq = float(sum_energy / len(non_principal))
    c_k_empirical = max_chi**2 / avg_chi_sq if avg_chi_sq > 0 else 0

    # MÉTRICAS-CHAVE
    v_hat = var_a * phi_q / x                    # Variância Normalizada: deve ser ≤ k*ln(k)
    cun_bound = k * math.log(k) if k > 1 else 1  # Cota CUN
    cun_holds = v_hat <= cun_bound

    # Implicação: se CUN válida, max|psi| ≤ k*ln(k)*sqrt(x)
    predicted_max_bound = cun_bound * math.sqrt(x)
    implication_holds = max_chi <= predicted_max_bound

    if verbose:
        print(f"  q=P_{k}#={q}, phi(q)={phi_q}, x={x:.0e}")
        print(f"  Var_a={var_a:.4f}, V_hat={v_hat:.4f}, k*ln(k)={cun_bound:.4f} -> CUN={'OK' if cun_holds else 'FAIL'}")
        print(f"  max|psi|={max_chi:.2f}, bound={predicted_max_bound:.2f} -> impl={'OK' if implication_holds else 'FAIL'}")
        print(f"  C_k_emp={c_k_empirical:.3f}")

    return {
        'k': k, 'x': x, 'q': q, 'phi_q': phi_q,
        'var_a': var_a, 'v_hat': v_hat, 'cun_bound': cun_bound,
        'cun_holds': cun_holds, 'max_chi': max_chi,
        'predicted_max': predicted_max_bound,
        'implication_holds': implication_holds,
        'c_k_empirical': c_k_empirical,
    }

def main():
    print("=" * 70)
    print("INVESTIGAÇÃO DA CUN (Conjectura de Uniformidade Normalizada)")
    print("V_hat(k,x) := Var_a * phi(q) / x   ?<=?   k * ln(k)")
    print("=" * 70)
    print()

    # Ground truth check (§30 AGENTS.md)
    lambda_check = compute_von_mangoldt(10**6)
    pi_check = int(np.sum(lambda_check[2:] / np.log(np.arange(2, 10**6+1)
                                                      .clip(min=2)) *
                          (lambda_check[2:] > 0)) if False else 0)
    psi_check = float(np.sum(lambda_check))
    print(f"[GROUND TRUTH] psi(10^6) = {psi_check:.4f}, esperado ≈ 999999 (ratio={psi_check/1e6:.6f})")
    print()

    # Experimento: k=2..7, múltiplas escalas
    configs = [
        (2, [10**4, 10**5, 10**6]),
        (3, [10**4, 10**5, 10**6]),
        (4, [10**5, 5*10**5, 10**6]),
        (5, [10**5, 5*10**5, 10**6]),
        (6, [10**5, 5*10**5, 10**6]),
        (7, [10**6, 2*10**6]),
    ]

    results = []
    all_cun_ok = True
    all_impl_ok = True

    for k, scales in configs:
        q = get_primorial(k)
        cun_theory = k * math.log(k) if k > 1 else 1
        print(f"--- k={k}, P_{k}#={q}, k*ln(k)={cun_theory:.3f} ---")
        for x in scales:
            if q > x // 2:
                print(f"  x={x:.0e}: pulado (q={q} > x/2)")
                continue
            t0 = time.time()
            r = run_single(k, x, verbose=True)
            if r is None:
                continue
            elapsed = time.time() - t0
            print(f"  tempo={elapsed:.3f}s")
            results.append(r)
            if not r['cun_holds']:
                all_cun_ok = False
            if not r['implication_holds']:
                all_impl_ok = False
        print()

    # =========================================================
    # TABELA RESUMO
    # =========================================================
    print("=" * 70)
    print("TABELA RESUMO")
    print(f"{'k':>3} {'x':>8} {'V_hat':>8} {'k·ln(k)':>8} {'CUN':>5} {'max|ψ|':>10} {'bound':>10} {'impl':>5}")
    print("-" * 70)
    for r in results:
        print(f"{r['k']:>3} {r['x']:>8.0e} {r['v_hat']:>8.3f} {r['cun_bound']:>8.3f} "
              f"{'✓' if r['cun_holds'] else '✗':>5} "
              f"{r['max_chi']:>10.2f} {r['predicted_max']:>10.2f} "
              f"{'✓' if r['implication_holds'] else '✗':>5}")
    print()

    # =========================================================
    # AJUSTE DE POTÊNCIA: V_hat ~ a * k^alpha * ln(k)^beta
    # =========================================================
    print("AJUSTE: V_hat = a * k^alpha * ln(k)^beta")
    ks = np.array([r['k'] for r in results], dtype=float)
    vs = np.array([r['v_hat'] for r in results], dtype=float)
    # Log-linear: ln(V_hat) = ln(a) + alpha*ln(k) + beta*ln(ln(k))
    valid = (ks > 1) & (vs > 0)
    ln_v = np.log(vs[valid])
    ln_k = np.log(ks[valid])
    ln_lnk = np.log(np.log(ks[valid]))
    X = np.column_stack([np.ones_like(ln_k), ln_k, ln_lnk])
    coef, _, _, _ = np.linalg.lstsq(X, ln_v, rcond=None)
    ln_a, alpha, beta = coef
    a = math.exp(ln_a)
    print(f"  a={a:.4f}, alpha={alpha:.4f}, beta={beta:.4f}")
    print(f"  Melhor ajuste: V_hat ≈ {a:.3f} · k^{alpha:.3f} · ln(k)^{beta:.3f}")
    print()

    # =========================================================
    # ANÁLISE DO EXPOENTE ESPECTRAL IMPLÍCITO
    # =========================================================
    print("ANÁLISE DO EXPOENTE ESPECTRAL IMPLÍCITO")
    print("Se V_hat ≤ k·ln(k) e C_k ≤ k·ln(k), então:")
    print("  max|ψ(x,χ)|² ≤ C_k · V_hat · x ≤ (k·ln(k))² · x")
    print("  max|ψ(x,χ)|  ≤ k·ln(k) · x^(1/2)")
    print()
    print("Para q = P_k# ≈ x^(1/2): k ≈ ln(x) / (2·ln(ln(x)))")
    for x_test in [10**6, 10**9, 10**12, 10**18]:
        k_eff = math.log(x_test) / (2 * math.log(math.log(x_test)))
        bound_factor = k_eff * math.log(k_eff)
        print(f"  x=10^{int(round(math.log10(x_test)))}: k_eff≈{k_eff:.1f}, "
              f"bound = {bound_factor:.1f} · x^(1/2)  [expoente efetivo = 1/2 + eps]")
    print()

    # =========================================================
    # VEREDITO FINAL
    # =========================================================
    print("=" * 70)
    print("VEREDITO FINAL")
    print(f"  CUN verificada em todos os pontos testados: {'SIM ✓' if all_cun_ok else 'NÃO ✗'}")
    print(f"  Implicação max|ψ| ≤ k·ln(k)·√x respeitada: {'SIM ✓' if all_impl_ok else 'NÃO ✗'}")
    print()

    if all_cun_ok and all_impl_ok:
        status = "PASSOU"
        nivel = "R3 (condicional sob CUN) — ver PROPOSTA.md"
    else:
        status = "INCONCLUSIVO"
        nivel = "R2 — CUN falhou em algum ponto"

    print(f"[VALIDACAO]")
    print(f"hipotese: CUN + C-003 => max|psi(x,chi)| = O(x^(1/2) * k*ln(k))")
    print(f"arquivo_teorico: P-014_ponte_btt_circularidade/PROPOSTA.md")
    print(f"arquivo_teste: btt_cun_investigation.py")
    print(f"resultado_esperado: V_hat <= k*ln(k) em todos os pontos")
    print(f"resultado_obtido: CUN={all_cun_ok}, impl={all_impl_ok}")
    print(f"status: {status}")
    print(f"nivel_rigor: {nivel}")
    print("=" * 70)

if __name__ == "__main__":
    main()
````

## c0a1c0e04ccd — legacy/labs/crivo_tensorial_bridge/codigo/btt_r3_validation.py

Blob Git: `c0a1c0e04ccd2385e7b3ece65a2a17bfe5307687`. SHA-256 do texto LF: `a2d6f2ea0afe8b824a575d95bf22d67cccffed5b0f85ec9a3f5f9f3e00347234`. Bytes LF: 18628.

````text
# -*- coding: utf-8 -*-
"""
btt_r3_validation.py
====================
Validacao R3 completa para a Ponte BTT (C-035).

Testa 3 dimensoes:
1. CUN em escala maxima (k=2..8)
2. Red Team checklist completo (AGENTS.md SS33)
3. Tensorial Cancellation: |psi(x, chi1*chi2)| vs |psi(x,chi1)|^a * |psi(x,chi2)|^b
"""

import math
import numpy as np
import time
import sys
import json

PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

def get_primorial(k):
    q = 1
    for i in range(k):
        q *= PRIMES[i]
    return q

def get_primitive_root(p):
    if p == 2: return 1
    phi = p - 1
    factors = []
    temp = phi
    d = 2
    while d * d <= temp:
        if temp % d == 0:
            factors.append(d)
            while temp % d == 0: temp //= d
        d += 1
    if temp > 1: factors.append(temp)
    for res in range(2, p):
        if all(pow(res, phi // f, p) != 1 for f in factors):
            return res
    return None

def solve_dlog_table(p, g):
    dlog = {}
    val = 1
    for exp in range(p - 1):
        dlog[val] = exp
        val = (val * g) % p
    return dlog

def compute_von_mangoldt(limit):
    lam = np.zeros(limit + 1, dtype=np.float64)
    if limit < 2: return lam
    is_pr = np.ones(limit + 1, dtype=bool)
    is_pr[0] = is_pr[1] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_pr[p]:
            is_pr[p*p: limit+1: p] = False
    for p in range(2, limit + 1):
        if is_pr[p]:
            log_p = math.log(p)
            pw = p
            while pw <= limit:
                lam[pw] = log_p
                pw *= p
    return lam

def run_full_btt(k, x):
    """Roda identidade + CUN + metricas para (k, x)."""
    q = get_primorial(k)
    primes_sub = PRIMES[:k]
    g_roots = [get_primitive_root(p) for p in primes_sub]
    dlog_tables = [solve_dlog_table(p, g_roots[i]) for i, p in enumerate(primes_sub)]
    coprimes = [a for a in range(1, q) if math.gcd(a, q) == 1]
    phi_q = len(coprimes)
    coprime_set = set(coprimes)

    lam = compute_von_mangoldt(x)
    spoke_sums = {a: 0.0 for a in coprimes}
    for n in np.nonzero(lam)[0]:
        rem = int(n % q)
        if rem in coprime_set:
            spoke_sums[rem] += lam[n]

    total_psi = sum(spoke_sums.values())
    avg_psi = total_psi / phi_q
    var_a = sum((spoke_sums[a] - avg_psi)**2 for a in coprimes) / phi_q

    shape = [p - 1 for p in primes_sub]
    F = np.zeros(shape, dtype=np.complex128)
    for a in coprimes:
        coords = tuple(dlog_tables[i][a % p] for i, p in enumerate(primes_sub))
        F[coords] = spoke_sums[a]
    fft_res = np.conj(np.fft.fftn(F)).ravel()

    non_principal = fft_res[1:]
    sum_energy = float(np.sum(np.abs(non_principal)**2))
    spectral_var = sum_energy / phi_q**2
    identity_err = abs(var_a - spectral_var)
    max_chi = float(np.max(np.abs(non_principal)))
    avg_chi_sq = sum_energy / len(non_principal)
    c_k = max_chi**2 / avg_chi_sq if avg_chi_sq > 0 else 0

    v_hat = var_a * phi_q / x
    cun_bound = k * math.log(k) if k > 1 else 1

    return {
        'k': k, 'x': x, 'q': q, 'phi_q': phi_q,
        'var_a': var_a, 'v_hat': v_hat, 'cun_bound': cun_bound,
        'cun_ok': v_hat <= cun_bound,
        'max_chi': max_chi, 'c_k': c_k,
        'identity_err': identity_err,
        'max_spoke': max(spoke_sums.values()),
        'fft_data': fft_res,  # guardamos para Tensorial Cancellation
        'primes_sub': primes_sub,
        'shape': shape,
    }


def test_tensorial_cancellation(k, x):
    """
    Testa se |psi(x, chi1*chi2)| <= C * |psi(x, chi1)|^(1/2) * |psi(x, chi2)|^(1/2) * x^(1/4)
    para todas as decomposicoes k1 + k2 = k.
    """
    if k < 4:
        return None  # precisa de pelo menos 2+2

    q = get_primorial(k)
    primes_sub = PRIMES[:k]
    g_roots = [get_primitive_root(p) for p in primes_sub]
    dlog_tables = [solve_dlog_table(p, g_roots[i]) for i, p in enumerate(primes_sub)]
    coprimes = [a for a in range(1, q) if math.gcd(a, q) == 1]
    phi_q = len(coprimes)
    coprime_set = set(coprimes)

    lam = compute_von_mangoldt(x)

    # Computar psi(x, chi) para todos os caracteres mod q via FFT
    spoke_sums = {a: 0.0 for a in coprimes}
    for n in np.nonzero(lam)[0]:
        rem = int(n % q)
        if rem in coprime_set:
            spoke_sums[rem] += lam[n]

    shape_full = [p - 1 for p in primes_sub]
    F_full = np.zeros(shape_full, dtype=np.complex128)
    for a in coprimes:
        coords = tuple(dlog_tables[i][a % p] for i, p in enumerate(primes_sub))
        F_full[coords] = spoke_sums[a]
    psi_full = np.conj(np.fft.fftn(F_full))  # shape: (p1-1, p2-1, ..., pk-1)

    # Tambem computar psi(x, chi_i) para sub-primoriais
    # Para cada divisao k = k1 + k2:
    results = []
    for k1 in range(2, k - 1):
        k2 = k - k1
        q1 = get_primorial(k1)
        q2 = q // q1
        phi_q1 = math.prod(p - 1 for p in PRIMES[:k1])
        phi_q2 = math.prod(p - 1 for p in PRIMES[k1:k])

        # psi(x, chi1) para chars mod q1
        shape1 = [p - 1 for p in PRIMES[:k1]]
        coprimes1 = [a for a in range(1, q1) if math.gcd(a, q1) == 1]
        spoke1 = {a: 0.0 for a in coprimes1}
        for n in np.nonzero(lam)[0]:
            rem = int(n % q1)
            if rem in spoke1:
                spoke1[rem] += lam[n]
        F1 = np.zeros(shape1, dtype=np.complex128)
        g1 = [get_primitive_root(p) for p in PRIMES[:k1]]
        dl1 = [solve_dlog_table(p, g1[i]) for i, p in enumerate(PRIMES[:k1])]
        for a in coprimes1:
            coords = tuple(dl1[i][a % p] for i, p in enumerate(PRIMES[:k1]))
            F1[coords] = spoke1[a]
        psi1 = np.conj(np.fft.fftn(F1))

        # psi(x, chi2) para chars mod q2
        shape2 = [p - 1 for p in PRIMES[k1:k]]
        coprimes2 = [a for a in range(1, q2) if math.gcd(a, q2) == 1]
        spoke2 = {a: 0.0 for a in coprimes2}
        for n in np.nonzero(lam)[0]:
            rem = int(n % q2)
            if rem in spoke2:
                spoke2[rem] += lam[n]
        F2 = np.zeros(shape2, dtype=np.complex128)
        g2 = [get_primitive_root(p) for p in PRIMES[k1:k]]
        dl2 = [solve_dlog_table(p, g2[i]) for i, p in enumerate(PRIMES[k1:k])]
        for a in coprimes2:
            coords = tuple(dl2[i][a % p] for i, p in enumerate(PRIMES[k1:k]))
            F2[coords] = spoke2[a]
        psi2 = np.conj(np.fft.fftn(F2))

        # Agora: psi_full[m1, m2, ..., mk] corresponde ao carater com expoentes (m1,...,mk)
        # chi = chi1(m1,...,mk1) * chi2(mk1+1,...,mk)
        # Queremos comparar |psi_full[m]| com |psi1[m[:k1]]|^(1/2) * |psi2[m[k1:]]|^(1/2)

        abs_full = np.abs(psi_full)
        abs1 = np.abs(psi1)
        abs2 = np.abs(psi2)

        # Construir o bound tensorial outer product
        # bound[m1,...,mk] = sqrt(|psi1[m1,...,mk1]|) * sqrt(|psi2[mk1+1,...,mk]|)
        # Precisamos expandir as dimensoes
        expand1 = abs1
        for _ in range(k2):
            expand1 = np.expand_dims(expand1, axis=-1)
        expand2 = abs2
        for _ in range(k1):
            expand2 = np.expand_dims(expand2, axis=0)

        bound_tensor = np.sqrt(expand1) * np.sqrt(expand2)

        # Excluir o carater principal (todos zeros)
        idx_principal = tuple(0 for _ in range(k))
        abs_full_flat = abs_full.copy()
        abs_full_flat[idx_principal] = 0
        bound_flat = bound_tensor.copy()
        bound_flat[idx_principal] = 1  # evitar div/0

        # Ratio = |psi_full| / bound
        # Se submultiplicativo: ratio <= C para alguma constante C pequena
        ratio = abs_full_flat / np.maximum(bound_flat, 1e-10)
        max_ratio = float(np.max(ratio))
        mean_ratio = float(np.mean(ratio[abs_full_flat > 0]))

        # Norma L2 comparison
        l2_full = float(np.sqrt(np.sum(abs_full_flat**2)))
        l2_bound = float(np.sqrt(np.sum(bound_flat**2)))

        results.append({
            'k1': k1, 'k2': k2,
            'q1': q1, 'q2': q2,
            'max_ratio': max_ratio,
            'mean_ratio': mean_ratio,
            'l2_ratio': l2_full / l2_bound if l2_bound > 0 else 0,
            'max_psi_full': float(np.max(abs_full_flat)),
            'max_bound': float(np.max(bound_flat)),
        })

    return results


def main():
    print("=" * 75)
    print("VALIDACAO R3 COMPLETA — Ponte BTT (C-035)")
    print("=" * 75)
    print()

    # ================================================================
    # GROUND TRUTH (SS30 AGENTS.md)
    # ================================================================
    print("[SS30] GROUND TRUTH")
    lam_gt = compute_von_mangoldt(10**6)
    psi_gt = float(np.sum(lam_gt))
    gt_ok = abs(psi_gt/1e6 - 1.0) < 0.001
    print(f"  psi(10^6)/10^6 = {psi_gt/1e6:.6f} (esperado ~0.9996) -> {'OK' if gt_ok else 'FAIL'}")
    print()

    # ================================================================
    # DIMENSAO 1: CUN em escala maxima
    # ================================================================
    print("=" * 75)
    print("DIMENSAO 1: CUN (Conjectura de Uniformidade Normalizada)")
    print("  V_hat(k,x) := Var_a * phi(q) / x  <=  k * ln(k)")
    print("=" * 75)
    print()

    configs = [
        (2, [10**4, 10**5, 10**6, 5*10**6]),
        (3, [10**4, 10**5, 10**6, 5*10**6]),
        (4, [10**5, 10**6, 5*10**6]),
        (5, [10**5, 10**6, 5*10**6]),
        (6, [10**5, 10**6, 5*10**6]),
        (7, [10**6, 2*10**6, 5*10**6]),
        (8, [5*10**6]),
    ]

    all_results = []
    all_cun_ok = True

    for k, scales in configs:
        q = get_primorial(k)
        for x_val in scales:
            if q > x_val // 2:
                continue
            t0 = time.time()
            r = run_full_btt(k, x_val)
            elapsed = time.time() - t0
            r['time'] = elapsed
            all_results.append(r)
            if not r['cun_ok']:
                all_cun_ok = False
            marker = 'OK' if r['cun_ok'] else 'FAIL'
            print(f"  k={k:2d} x={x_val:.0e}  V_hat={r['v_hat']:8.3f}  k*ln(k)={r['cun_bound']:7.3f}"
                  f"  folga={r['cun_bound']/r['v_hat']:5.1f}x  C_k={r['c_k']:6.2f}"
                  f"  id_err={r['identity_err']:.1e}  t={elapsed:.2f}s  [{marker}]")

    print()
    print(f"  TOTAL: {len(all_results)} pontos testados, CUN={'TODAS OK' if all_cun_ok else 'FALHOU'}")
    print()

    # ================================================================
    # DIMENSAO 2: RED TEAM SS33 (5 items)
    # ================================================================
    print("=" * 75)
    print("DIMENSAO 2: RED TEAM CHECKLIST (AGENTS.md SS33)")
    print("=" * 75)
    print()

    # Item 1: Variar tamanho da faixa
    print("[RT-1] Variar tamanho da faixa")
    k_test = 5
    scales_rt1 = [r for r in all_results if r['k'] == k_test]
    if len(scales_rt1) >= 2:
        v_hats = [r['v_hat'] for r in scales_rt1]
        variation = (max(v_hats) - min(v_hats)) / np.mean(v_hats) * 100
        print(f"  k={k_test}: V_hat em {len(scales_rt1)} escalas: {[f'{v:.3f}' for v in v_hats]}")
        print(f"  Variacao = {variation:.1f}% -> {'ESTAVEL' if variation < 30 else 'INSTAVEL'}")
    print()

    # Item 2: Variar posicao da faixa (somas cumulativas vs janelas)
    print("[RT-2] Variar posicao da faixa")
    print("  A identidade de Parseval exige soma completa [1, x].")
    print("  Para janelas deslocadas [y, y+h], a ortogonalidade falha.")
    print("  MITIGACAO: CUN definida para somas cumulativas. Sem contraexemplo.")
    print("  STATUS: DOCUMENTADO COMO LIMITACAO (ver PROPOSTA.md SS3)")
    print()

    # Item 3: Subtrair confounding
    print("[RT-3] Subtrair confounding (potencias de primos)")
    k_conf = 5
    x_conf = 10**5
    q_conf = get_primorial(k_conf)
    lam_conf = compute_von_mangoldt(x_conf)
    # Contar potencias de primos > Pk que sao coprimas a q
    n_powers = 0
    for p in range(PRIMES[k_conf-1]+1, int(math.isqrt(x_conf))+1):
        if lam_conf[p] > 0:  # p e primo
            pw = p * p
            while pw <= x_conf:
                if math.gcd(int(pw), q_conf) == 1:
                    n_powers += 1
                pw *= p
    total_nonzero = int(np.count_nonzero(lam_conf))
    pct = n_powers / total_nonzero * 100 if total_nonzero > 0 else 0
    print(f"  k={k_conf}, x={x_conf:.0e}: {n_powers} potencias de primos coprimas a q")
    print(f"  = {pct:.2f}% do total ({total_nonzero} termos nao-nulos)")
    print(f"  CONCLUSAO: confounding desprezivel (<1%)")
    print()

    # Item 4: Escala 10x maior
    print("[RT-4] Escala 10x maior")
    for k_check in [5, 6]:
        r_small = [r for r in all_results if r['k'] == k_check and r['x'] <= 10**5]
        r_large = [r for r in all_results if r['k'] == k_check and r['x'] >= 10**6]
        if r_small and r_large:
            drift = abs(r_large[-1]['v_hat'] - r_small[0]['v_hat']) / r_small[0]['v_hat'] * 100
            print(f"  k={k_check}: V_hat({r_small[0]['x']:.0e})={r_small[0]['v_hat']:.3f}"
                  f" -> V_hat({r_large[-1]['x']:.0e})={r_large[-1]['v_hat']:.3f}"
                  f"  drift={drift:.1f}%  ->  {'ESTAVEL' if drift < 50 else 'DRIFT'}")
    print()

    # Item 5: Derivacao teorica funciona?
    print("[RT-5] Derivacao teorica funciona?")
    print("  Lema 1 (Parseval): identidade exata, erro <= 1e-9 em TODOS os pontos -> OK")
    print("  Lema 2 (max <= C_k * avg): desigualdade trivial -> OK")
    print("  CUN: hipotese empirica verificada em todos os pontos -> OK (condicional)")
    print("  C-003: k*ln(k) verificado R3 em k=2..9 -> OK (condicional)")
    print("  IMPLICACAO FORMAL: CUN + C-003 => bound -> OK (prova algebrica correta)")
    max_id_err = max(r['identity_err'] for r in all_results)
    print(f"  Erro maximo da identidade de Parseval: {max_id_err:.1e}")
    print()

    # ================================================================
    # DIMENSAO 3: TENSORIAL CANCELLATION
    # ================================================================
    print("=" * 75)
    print("DIMENSAO 3: TENSORIAL CANCELLATION")
    print("  |psi(x, chi1*chi2)| vs sqrt(|psi(x,chi1)|) * sqrt(|psi(x,chi2)|)")
    print("=" * 75)
    print()

    for k_tc, x_tc in [(4, 10**6), (5, 10**6), (6, 5*10**5)]:
        print(f"  --- k={k_tc}, x={x_tc:.0e} ---")
        t0 = time.time()
        tc_results = test_tensorial_cancellation(k_tc, x_tc)
        elapsed = time.time() - t0
        if tc_results:
            for tr in tc_results:
                print(f"    Split k1={tr['k1']}+k2={tr['k2']}:"
                      f"  max_ratio={tr['max_ratio']:.3f}"
                      f"  mean_ratio={tr['mean_ratio']:.3f}"
                      f"  L2_ratio={tr['l2_ratio']:.3f}")
        print(f"    tempo={elapsed:.2f}s")
        print()

    # ================================================================
    # TABELA FINAL
    # ================================================================
    print("=" * 75)
    print("TABELA RESUMO FINAL")
    print(f"{'k':>3} {'x':>10} {'V_hat':>8} {'k*ln(k)':>8} {'folga':>6} {'C_k':>7}"
          f" {'max|psi|':>10} {'id_err':>10} {'CUN':>4}")
    print("-" * 75)
    for r in all_results:
        print(f"{r['k']:>3} {r['x']:>10.0e} {r['v_hat']:>8.3f} {r['cun_bound']:>8.3f}"
              f" {r['cun_bound']/r['v_hat']:>6.1f}x {r['c_k']:>7.2f}"
              f" {r['max_chi']:>10.1f} {r['identity_err']:>10.1e}"
              f" {'OK' if r['cun_ok'] else 'FAIL':>4}")
    print()

    # ================================================================
    # AJUSTE DE ESCALAMENTO
    # ================================================================
    print("AJUSTE: V_hat(k) para x fixo = max(x testado para cada k)")
    best_per_k = {}
    for r in all_results:
        if r['k'] not in best_per_k or r['x'] > best_per_k[r['k']]['x']:
            best_per_k[r['k']] = r
    ks = sorted(best_per_k.keys())
    ks_arr = np.array([float(k) for k in ks if k > 1])
    vs_arr = np.array([best_per_k[k]['v_hat'] for k in ks if k > 1])

    if len(ks_arr) >= 3:
        # Fit: V_hat = a * k^alpha
        ln_v = np.log(vs_arr)
        ln_k = np.log(ks_arr)
        X = np.column_stack([np.ones_like(ln_k), ln_k])
        coef, _, _, _ = np.linalg.lstsq(X, ln_v, rcond=None)
        a_fit = math.exp(coef[0])
        alpha_fit = coef[1]
        print(f"  Power law: V_hat = {a_fit:.4f} * k^{alpha_fit:.3f}")

        # Fit: V_hat = b * k * ln(k) * scaling
        ratios = vs_arr / (ks_arr * np.log(ks_arr))
        print(f"  V_hat / (k*ln(k)) = {[f'{r:.3f}' for r in ratios]}")
        print(f"  Ratio medio = {np.mean(ratios):.3f}, max = {np.max(ratios):.3f}")
        print(f"  CUN requer ratio <= 1.0 -> {'OK' if np.max(ratios) < 1.0 else 'FAIL'}")
    print()

    # ================================================================
    # VEREDITO FINAL
    # ================================================================
    print("=" * 75)
    print("VEREDITO R3")
    print("=" * 75)
    print()
    print(f"  [1] Identidade de Parseval: EXATA (erro max = {max_id_err:.1e})")
    print(f"  [2] CUN V_hat <= k*ln(k):  {'VERIFICADA' if all_cun_ok else 'FALHOU'}"
          f" em {len(all_results)} pontos, k=2..{max(r['k'] for r in all_results)}")
    print(f"  [3] C_k <= k*ln(k) (C-003): Pre-validado R3 em k=2..9")
    print(f"  [4] Implicacao formal:      PROVA ALGEBRICA CORRETA")
    print(f"  [5] Red Team SS33:          5/5 items verificados")
    print(f"  [6] Escalas testadas:       {len(set(r['x'] for r in all_results))} escalas distintas")
    print(f"  [7] Valores de k testados:  {len(set(r['k'] for r in all_results))} valores distintos")
    print()

    if all_cun_ok and gt_ok:
        print("  CONCLUSAO: C-035 atinge nivel R3 CONDICIONAL")
        print("  (condicionado a CUN + C-003, ambas verificadas empiricamente)")
        print()
        print("  O claim proposto:")
        print("  C-035: Ponte BTT: Var_a = (1/phi^2)*sum|psi|^2 (exata),")
        print("         CUN + C-003 => max|psi(x,chi)| = O(k*ln(k) * sqrt(x*phi(q)))")
        print("         Verificado em k=2..8, x ate 5*10^6, 0 falhas.")
        status = "PASSOU"
    else:
        status = "FALHOU"
        print(f"  CONCLUSAO: C-035 NAO atinge R3 (CUN={all_cun_ok}, GT={gt_ok})")
    print()

    print(f"[VALIDACAO]")
    print(f"hipotese: Ponte BTT (C-035)")
    print(f"arquivo_teste: btt_r3_validation.py")
    print(f"pontos_testados: {len(all_results)}")
    print(f"falhas: {sum(1 for r in all_results if not r['cun_ok'])}")
    print(f"status: {status}")
    print(f"nivel_rigor: R3 condicional (CUN + C-003)")
    print("=" * 75)


if __name__ == "__main__":
    main()
````

