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
