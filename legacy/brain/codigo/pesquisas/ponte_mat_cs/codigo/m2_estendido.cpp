// M₂ ESTENDIDO: Termômetro espectral até 10¹¹
//
// Hipótese: θ_eff = 0.493 ± 0.012 (medido em 10⁶-3×10⁹).
//   Extensão para 10¹¹ deve manter θ ∈ [0.48, 0.52] se RH vale.
// Critério de sucesso: M₂(0.5) estável em 5 décadas (10⁶ → 10¹¹).
// Critério de fracasso: M₂(0.5) diverge ou colapsa em 10¹⁰-10¹¹.
// Nível de rigor: R3 (refina resultado R3 anterior)
//
// g++ -O3 -march=native -std=c++17 m2_estendido.cpp -o m2_estendido.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  M₂ ESTENDIDO: Termômetro espectral até 10¹¹\n");
    printf("  Refina θ_eff = 0.493 ± 0.012\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    const u64 MAX_X = 100000000000ULL; // 10¹¹
    u64 sq = (u64)sqrt((double)MAX_X) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);
    printf("  Primos de crivo: %d (até %llu)\n\n", (int)sp.size(), (unsigned long long)sq);

    // Amostrar ψ(X) em 200 pontos de 10⁶ a 10¹¹ (5 décadas)
    int N_POINTS = 200;
    double min_exp = 6.0, max_exp = 11.0;

    struct Sample { double X; double noise; };
    vector<Sample> samples;

    printf("── Fase 1: Amostragem ψ(X) em %d pontos [10⁶, 10¹¹] ──\n\n", N_POINTS);

    for (int si = 0; si < N_POINTS; si++) {
        double exponent = min_exp + (max_exp - min_exp) * si / (N_POINTS - 1);
        u64 X = (u64)pow(10.0, exponent);
        if (X < 1000) X = 1000;
        if (X > MAX_X) X = MAX_X;

        double psi = 0;
        for (u32 p : sp) {
            if ((u64)p > X) break;
            double lnp = log((double)p);
            u64 pk = p;
            while (pk <= X) {
                psi += lnp;
                if (pk > X / p) break;
                pk *= p;
            }
        }

        u64 sieve_from = (u64)sp.back() + 1;
        if (sieve_from <= X) {
            const u64 SEG = 1048576;
            for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                u64 hi = min(lo + SEG - 1, X);
                u64 seg_len = hi - lo + 1;
                vector<bool> sieve(seg_len, true);
                for (u32 p : sp) {
                    if ((u64)p * p > hi) break;
                    u64 start = ((lo + p - 1) / p) * p;
                    if (start == (u64)p) start += p;
                    for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
                }
                for (u64 i = 0; i < seg_len; i++)
                    if (sieve[i]) psi += log((double)(lo + i));
            }
        }

        double noise = psi - (double)X;
        samples.push_back({(double)X, noise});

        if (si % 40 == 0) {
            auto tnow = chrono::high_resolution_clock::now();
            double dt = chrono::duration<double>(tnow-T0).count();
            printf("  [%d/%d] X=%.2e |N|/√X=%.3f (%.0fs)\n",
                   si, N_POINTS, (double)X, fabs(noise)/sqrt((double)X), dt);
        }
    }
    printf("  Amostras: %d\n\n", (int)samples.size());

    // ═══════════════════════════════════════
    // PARTE 2: M₂(θ) por janela de 1 década
    // ═══════════════════════════════════════
    printf("── Fase 2: M₂(θ) por década ──\n\n");

    double thetas[] = {0.40, 0.45, 0.50, 0.55, 0.60};
    int N_THETA = 5;

    struct Window { double lo, hi; const char* name; };
    Window wins[] = {
        {1e6, 1e7, "[10⁶, 10⁷]"},
        {1e7, 1e8, "[10⁷, 10⁸]"},
        {1e8, 1e9, "[10⁸, 10⁹]"},
        {1e9, 1e10, "[10⁹, 10¹⁰]"},
        {1e10, 1e11, "[10¹⁰, 10¹¹]"},
    };
    int N_WIN = 5;

    printf("  %-16s", "Janela");
    for (int ti = 0; ti < N_THETA; ti++) printf("   θ=%.2f  ", thetas[ti]);
    printf("  n\n");

    for (int wi = 0; wi < N_WIN; wi++) {
        double M2[5] = {};
        int count = 0;
        for (auto& s : samples) {
            if (s.X < wins[wi].lo || s.X > wins[wi].hi) continue;
            double N2 = s.noise * s.noise;
            for (int ti = 0; ti < N_THETA; ti++)
                M2[ti] += N2 / pow(s.X, 2.0 * thetas[ti]);
            count++;
        }
        printf("  %-16s", wins[wi].name);
        for (int ti = 0; ti < N_THETA; ti++) {
            if (count > 0) M2[ti] /= count;
            printf(" %9.4f ", M2[ti]);
        }
        printf(" %3d\n", count);
    }

    // ═══════════════════════════════════════
    // PARTE 3: θ_eff entre janelas adjacentes
    // ═══════════════════════════════════════
    printf("\n── Fase 3: θ_eff entre décadas adjacentes ──\n\n");

    for (int wi = 0; wi < N_WIN - 1; wi++) {
        double best_theta = 0, best_ratio = 1e30;
        for (int ti = 0; ti < 200; ti++) {
            double theta = 0.3 + 0.4 * ti / 199.0;
            double m1 = 0, m2 = 0;
            int c1 = 0, c2 = 0;
            for (auto& s : samples) {
                double val = s.noise * s.noise / pow(s.X, 2.0 * theta);
                if (s.X >= wins[wi].lo && s.X <= wins[wi].hi) { m1 += val; c1++; }
                if (s.X >= wins[wi+1].lo && s.X <= wins[wi+1].hi) { m2 += val; c2++; }
            }
            if (c1 > 0) m1 /= c1;
            if (c2 > 0) m2 /= c2;
            double r = (m1 > 0) ? fabs(m2/m1 - 1.0) : 1e30;
            if (r < best_ratio) { best_ratio = r; best_theta = theta; }
        }
        printf("  %s → %s: θ_eff = %.3f\n", wins[wi].name, wins[wi+1].name, best_theta);
    }

    // θ_eff global: 10⁶ → 10¹¹
    {
        double best_theta = 0, best_dev = 1e30;
        for (int ti = 0; ti < 1000; ti++) {
            double theta = 0.4 + 0.2 * ti / 999.0;
            // Compute M₂ in each window, measure total deviation from mean
            double m2_vals[5] = {};
            int counts[5] = {};
            for (auto& s : samples) {
                double val = s.noise * s.noise / pow(s.X, 2.0 * theta);
                for (int wi = 0; wi < N_WIN; wi++)
                    if (s.X >= wins[wi].lo && s.X <= wins[wi].hi)
                        { m2_vals[wi] += val; counts[wi]++; }
            }
            double mean_m2 = 0;
            for (int wi = 0; wi < N_WIN; wi++) {
                if (counts[wi] > 0) m2_vals[wi] /= counts[wi];
                mean_m2 += m2_vals[wi];
            }
            mean_m2 /= N_WIN;
            double dev = 0;
            for (int wi = 0; wi < N_WIN; wi++)
                dev += (m2_vals[wi] - mean_m2) * (m2_vals[wi] - mean_m2);
            dev = sqrt(dev / N_WIN) / mean_m2; // CV
            if (dev < best_dev) { best_dev = dev; best_theta = theta; }
        }
        printf("\n  θ_eff GLOBAL (min CV sobre 5 décadas): %.4f ± CV=%.4f\n", best_theta, best_dev);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.0f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
