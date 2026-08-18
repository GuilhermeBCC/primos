// TERMÔMETRO M₂ JANELADO: Eliminar fases via segundo momento
//
// Problema anterior: θ oscila 0.37-0.84 por causa de fases e^{iγ·ln X}
// Solução (Cramér-Ingham): usar segundo momento médio
//
// M₂(θ, T) = (1/K) Σ_k |ψ(X_k) - X_k|² / X_k^{2θ}
//
// Se θ correto: M₂ → constante quando T → ∞
// Se θ errado: M₂ diverge (θ muito baixo) ou → 0 (θ muito alto)
//
// TESTE: Medir M₂(θ) para θ ∈ {0.3, 0.4, 0.45, 0.50, 0.55, 0.6, 0.7}
//        em janelas crescentes [10^a, 10^b]
//        Se M₂(0.5) estabiliza: forte evidência para RH
//
// g++ -O3 -march=native -std=c++17 termometro_m2.cpp -o termometro_m2.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  TERMÔMETRO M₂: Segundo Momento Janelado\n");
    printf("  Eliminação de fases via média sobre X\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos de crivo
    const u64 MAX_X = 10000000000ULL; // 10^10
    u64 sq = (u64)sqrt((double)MAX_X) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // ═══════════════════════════════════════════
    // Medir ψ(X) em pontos uniformes em log-espaço
    // ═══════════════════════════════════════════

    // Janelas: cada janela tem ~200 pontos
    struct Window {
        double lo_exp, hi_exp;
        const char* name;
    };
    Window windows[] = {
        {6, 7, "[10⁶, 10⁷]"},
        {7, 8, "[10⁷, 10⁸]"},
        {8, 9, "[10⁸, 10⁹]"},
        {6, 8, "[10⁶, 10⁸]"},
        {6, 9, "[10⁶, 10⁹]"},
    };
    int N_WIN = 5;

    double thetas[] = {0.30, 0.40, 0.45, 0.50, 0.55, 0.60, 0.70};
    int N_THETA = 7;

    // Computar ψ(X) via crivo segmentado para cada ponto
    // ψ(X) = Σ_{n≤X} Λ(n) = Σ_{p^k ≤ X} ln(p)

    printf("── Fase 1: Amostragem de ψ(X) em 500 pontos log-espaçados ──\n\n");

    int N_POINTS = 500;
    double min_exp = 6.0, max_exp = 9.5; // 10⁶ a ~3×10⁹

    struct Sample { double X; double psi; double noise; };
    vector<Sample> samples;

    for (int si = 0; si < N_POINTS; si++) {
        double exponent = min_exp + (max_exp - min_exp) * si / (N_POINTS - 1);
        u64 X = (u64)pow(10.0, exponent);
        if (X < 100) X = 100;
        if (X > MAX_X) X = MAX_X;

        // ψ(X) = Σ_{p^k ≤ X} ln(p)
        // Primes up to sqrt(X) contribute prime powers
        double psi = 0;

        // Prime powers from small primes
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

        // Wait - this counts ALL primes ≤ X via small_primes up to √(10^10)
        // But sp only goes up to ~316K, and X goes up to 10^9.5
        // For primes > 316K: they can't be in sp. Need segmented sieve.

        // Actually the issue is: sp has primes up to √(10^10) ≈ 316K.
        // For X up to 3×10⁹, primes between 316K and X are NOT in sp.
        // We need segmented sieve for those.

        // Segmented sieve for primes in (sqrt_limit, X]
        u64 sieve_from = (u64)sp.back() + 1;
        if (sieve_from < X) {
            const u64 SEG = 1048576;
            for (u64 lo = sieve_from; lo <= X; lo += SEG) {
                u64 hi = min(lo + SEG - 1, X);
                u64 seg_len = hi - lo + 1;
                vector<bool> sieve(seg_len, true);
                for (u32 p : sp) {
                    u64 start = ((lo + p - 1) / p) * p;
                    if (start == (u64)p) start += p;
                    for (u64 j = start; j <= hi; j += p)
                        sieve[j - lo] = false;
                }
                for (u64 i = 0; i < seg_len; i++)
                    if (sieve[i]) psi += log((double)(lo + i));
            }
        }

        double noise = psi - (double)X;
        samples.push_back({(double)X, psi, noise});

        if (si % 100 == 0)
            printf("  [%d/%d] X=%.2e ψ=%.2f N=%.2f |N|/√X=%.3f\n",
                   si, N_POINTS, (double)X, psi, noise,
                   fabs(noise)/sqrt((double)X));
    }

    printf("  Amostras coletadas: %d\n\n", (int)samples.size());

    // ═══════════════════════════════════════════
    // PARTE 2: M₂(θ) por janela
    // ═══════════════════════════════════════════
    printf("── Fase 2: M₂(θ) por janela ──\n\n");

    printf("  %-16s", "Janela");
    for (int ti = 0; ti < N_THETA; ti++)
        printf(" θ=%.2f   ", thetas[ti]);
    printf("\n");
    printf("  %-16s", "────────────────");
    for (int ti = 0; ti < N_THETA; ti++)
        printf(" ──────── ");
    printf("\n");

    for (int wi = 0; wi < N_WIN; wi++) {
        double lo = pow(10.0, windows[wi].lo_exp);
        double hi = pow(10.0, windows[wi].hi_exp);

        double M2[7] = {};
        int count = 0;
        for (auto& s : samples) {
            if (s.X < lo || s.X > hi) continue;
            double N2 = s.noise * s.noise;
            for (int ti = 0; ti < N_THETA; ti++)
                M2[ti] += N2 / pow(s.X, 2.0 * thetas[ti]);
            count++;
        }

        printf("  %-16s", windows[wi].name);
        for (int ti = 0; ti < N_THETA; ti++) {
            if (count > 0) M2[ti] /= count;
            printf(" %8.3f ", M2[ti]);
        }
        printf(" (n=%d)\n", count);
    }

    // ═══════════════════════════════════════════
    // PARTE 3: M₂ cumulativo crescente
    // ═══════════════════════════════════════════
    printf("\n── Fase 3: M₂ cumulativo (cresce com X_max) ──\n\n");
    printf("  Se θ=0.5 correto: M₂ ESTABILIZA\n");
    printf("  Se θ≠0.5: M₂ diverge ou colapsa\n\n");

    printf("  %-12s", "X_max");
    for (int ti = 0; ti < N_THETA; ti++)
        printf(" θ=%.2f   ", thetas[ti]);
    printf("\n");

    double cum_M2[7] = {};
    int cum_count = 0;
    int checkpoints[] = {50, 100, 150, 200, 250, 300, 350, 400, 450, 499};
    int n_checks = 10;
    int ci = 0;

    for (int si = 0; si < (int)samples.size(); si++) {
        double N2 = samples[si].noise * samples[si].noise;
        for (int ti = 0; ti < N_THETA; ti++)
            cum_M2[ti] += N2 / pow(samples[si].X, 2.0 * thetas[ti]);
        cum_count++;

        if (ci < n_checks && si == checkpoints[ci]) {
            printf("  %-12.2e", samples[si].X);
            for (int ti = 0; ti < N_THETA; ti++)
                printf(" %8.3f ", cum_M2[ti] / cum_count);
            printf("\n");
            ci++;
        }
    }

    // ═══════════════════════════════════════════
    // PARTE 4: Expoente efetivo por janela
    // ═══════════════════════════════════════════
    printf("\n── Fase 4: Expoente efetivo θ_eff por janela ──\n\n");
    printf("  θ_eff = valor de θ que minimiza |dM₂/dX_max|\n\n");

    // Para cada par de janelas consecutivas, estimar θ_eff
    for (int wi = 0; wi < N_WIN - 2; wi++) {
        double lo1 = pow(10.0, windows[wi].lo_exp);
        double hi1 = pow(10.0, windows[wi].hi_exp);
        double lo2 = pow(10.0, windows[wi+1].lo_exp);
        double hi2 = pow(10.0, windows[wi+1].hi_exp);

        // M₂ em cada janela para θ denso
        double best_theta = 0, best_ratio = 1e30;
        for (int ti = 0; ti < 100; ti++) {
            double theta = 0.3 + 0.4 * ti / 99.0; // 0.3 a 0.7
            double m2_1 = 0, m2_2 = 0;
            int c1 = 0, c2 = 0;
            for (auto& s : samples) {
                double val = s.noise * s.noise / pow(s.X, 2.0 * theta);
                if (s.X >= lo1 && s.X <= hi1) { m2_1 += val; c1++; }
                if (s.X >= lo2 && s.X <= hi2) { m2_2 += val; c2++; }
            }
            if (c1 > 0) m2_1 /= c1;
            if (c2 > 0) m2_2 /= c2;
            double ratio = fabs(m2_2 / m2_1 - 1.0); // want ratio ≈ 1
            if (ratio < best_ratio) {
                best_ratio = ratio;
                best_theta = theta;
            }
        }

        printf("  %s → %s: θ_eff = %.3f (M₂ ratio = 1 ± %.4f)\n",
               windows[wi].name, windows[wi+1].name, best_theta, best_ratio);
    }

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
