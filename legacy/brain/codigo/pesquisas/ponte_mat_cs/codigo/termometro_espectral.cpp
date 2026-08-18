// TERMÔMETRO ESPECTRAL: Medir θ via SNR da fita
//
// Teoria (rh_termometro_espectral.md):
//   SNR(X) = X / |N(X)| onde N(X) = ψ(X) - X (ruído)
//   θ = 1 - lim[ln(SNR(X²)/SNR(X))/ln(X)]
//   Se RH: θ = 0.5, expoente = 0.5
//
// Implementação:
//   1. Crivo segmentado para ψ(X) = Σ Λ(n) até X
//   2. N(X) = ψ(X) - X
//   3. SNR(X) = X / |N(X)|
//   4. Ratio = SNR(X²) / SNR(X)
//   5. Expoente = ln(Ratio) / ln(X)
//   6. Segundo momento M₂ para eliminar fases
//
// g++ -O3 -march=native -std=c++17 termometro_espectral.cpp -o termometro_espectral.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

// Compute ψ(X) = Σ_{p^k ≤ X} ln(p) via sieve
double psi_sieve(u64 X, const vector<u32>& small_primes) {
    if (X < 2) return 0;
    u64 sq = (u64)sqrt((double)X) + 2;

    // Segmented sieve
    double psi = 0;

    // First: add prime powers p^k ≤ X
    for (u32 p : small_primes) {
        if ((u64)p > X) break;
        double lnp = log((double)p);
        // Add ln(p) for each p^k ≤ X
        u64 pk = p;
        while (pk <= X) {
            psi += lnp;
            if (pk > X / p) break; // overflow protection
            pk *= p;
        }
    }

    // For primes > sqrt(X), they only appear once (k=1)
    // Segmented sieve to find them
    const u64 SEG = 1048576;
    for (u64 lo = sq + 1; lo <= X; lo += SEG) {
        u64 hi = min(lo + SEG - 1, X);
        u64 seg_len = hi - lo + 1;
        vector<bool> sieve(seg_len, true);
        for (u32 p : small_primes) {
            if ((u64)p * p > hi) break;
            u64 start = ((lo + p - 1) / p) * p;
            if (start == (u64)p) start += p;
            for (u64 j = start; j <= hi; j += p)
                sieve[j - lo] = false;
        }
        for (u64 i = 0; i < seg_len; i++) {
            if (sieve[i]) {
                u64 n = lo + i;
                psi += log((double)n);
            }
        }
    }

    return psi;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();

    printf("════════════════════════════════════════════════════════════════\n");
    printf("  TERMÔMETRO ESPECTRAL: Medindo θ via SNR da Fita\n");
    printf("  Teoria: rh_termometro_espectral.md (nunca testado na fita)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos pequenos para crivo
    u64 MAX_X = 100000000000ULL; // 10^11
    u64 sq = (u64)sqrt((double)MAX_X) + 2;
    vector<bool> is_p(sq + 1, true); is_p[0] = is_p[1] = false;
    for (u64 p = 2; p * p <= sq; p++)
        if (is_p[p]) for (u64 m = p * p; m <= sq; m += p) is_p[m] = false;
    vector<u32> sp;
    for (u64 p = 2; p <= sq; p++) if (is_p[p]) sp.push_back((u32)p);
    printf("  Primos de crivo: %d (até √10¹¹ = %llu)\n\n", (int)sp.size(), (unsigned long long)sq);

    // ════════════════════════════════════════════
    // PARTE 1: ψ(X), N(X), SNR(X) em várias escalas
    // ════════════════════════════════════════════
    printf("── PARTE 1: Medição de ψ(X) e SNR(X) ──\n\n");

    u64 targets[] = {
        1000ULL,         // 10³
        10000ULL,        // 10⁴
        100000ULL,       // 10⁵
        1000000ULL,      // 10⁶
        10000000ULL,     // 10⁷
        100000000ULL,    // 10⁸
        1000000000ULL,   // 10⁹
        10000000000ULL,  // 10¹⁰
    };
    int N_TARGETS = 8;

    struct Measurement {
        u64 X;
        double psi, noise, snr;
    };
    vector<Measurement> meas;

    printf("  %-12s %15s %15s %12s %12s\n",
           "X", "ψ(X)", "N(X)=ψ-X", "|N|/√X", "SNR=X/|N|");
    printf("  %-12s %15s %15s %12s %12s\n",
           "────────────", "───────────────", "───────────────", "────────────", "────────────");

    for (int ti = 0; ti < N_TARGETS; ti++) {
        u64 X = targets[ti];
        double psi = psi_sieve(X, sp);
        double noise = psi - (double)X;
        double snr = (double)X / fabs(noise);
        double norm_noise = fabs(noise) / sqrt((double)X);

        printf("  %-12llu %15.2f %+15.2f %12.4f %12.2f\n",
               (unsigned long long)X, psi, noise, norm_noise, snr);

        meas.push_back({X, psi, noise, snr});
    }

    // ════════════════════════════════════════════
    // PARTE 2: Expoente de amplificação θ
    // ════════════════════════════════════════════
    printf("\n── PARTE 2: Expoente de Amplificação θ ──\n\n");
    printf("  θ = 1 - ln(SNR(X²)/SNR(X))/ln(X)\n");
    printf("  RH prevê: θ = 0.500\n\n");

    printf("  %-12s %-12s %12s %12s %12s\n",
           "X", "X²", "SNR ratio", "Expoente", "θ medido");

    // Para pares (X, X²) onde ambos foram medidos
    // 10³→10⁶, 10⁴→10⁸, 10⁵→10¹⁰
    int pairs[][2] = {{0,3}, {1,4}, {2,5}, {3,6}, {4,7}};
    int n_pairs = 5;

    for (int pi = 0; pi < n_pairs; pi++) {
        int i1 = pairs[pi][0], i2 = pairs[pi][1];
        // X² of targets[i1] should equal targets[i2]?
        // Actually: we need X and X² where X² = targets[i2]
        // Check: targets[i1]² = targets[i2]? Not necessarily.
        // Actually the chain is: X → X² means squaring.
        // 10³ → 10⁶ ✓ (1000² = 10⁶)
        // 10⁴ → 10⁸ ✓
        // 10⁵ → 10¹⁰ ✓
        
        u64 X = meas[i1].X;
        u64 X2 = meas[i2].X;
        
        // Verify X² = X2
        if (X * X != X2) continue;

        double ratio = meas[i2].snr / meas[i1].snr;
        double exponent = log(ratio) / log((double)X);
        double theta = 1.0 - exponent;

        printf("  %-12llu %-12llu %12.4f %12.4f %12.4f\n",
               (unsigned long long)X, (unsigned long long)X2,
               ratio, exponent, theta);
    }

    // ════════════════════════════════════════════
    // PARTE 3: Cadeia de elevação X → X² → X⁴ → X⁸
    // ════════════════════════════════════════════
    printf("\n── PARTE 3: Cadeia de Elevação X₀ → X₀² → X₀⁴ ──\n\n");

    // X₀ = 10, X₀² = 100, X₀⁴ = 10⁴, X₀⁸ = 10⁸
    u64 chain[] = {10, 100, 10000, 100000000};
    printf("  %-12s %15s %+15s %12s\n", "X", "ψ(X)", "N(X)", "SNR");
    for (int ci = 0; ci < 4; ci++) {
        u64 X = chain[ci];
        double psi = psi_sieve(X, sp);
        double noise = psi - (double)X;
        double snr = (double)X / fabs(noise);
        printf("  %-12llu %15.4f %+15.4f %12.4f\n",
               (unsigned long long)X, psi, noise, snr);
    }

    // X₀ = 100, chain: 100 → 10⁴ → 10⁸
    printf("\n  Cadeia X₀=100:\n");
    u64 chain2[] = {100, 10000, 100000000};
    double prev_snr = 0;
    for (int ci = 0; ci < 3; ci++) {
        u64 X = chain2[ci];
        double psi = psi_sieve(X, sp);
        double noise = psi - (double)X;
        double snr = (double)X / fabs(noise);
        if (ci > 0 && prev_snr > 0) {
            double ratio = snr / prev_snr;
            u64 prev_X = chain2[ci-1];
            double exp = log(ratio) / log((double)prev_X);
            double theta = 1.0 - exp;
            printf("  SNR(%llu)/SNR(%llu) = %.4f → expoente = %.4f → θ = %.4f\n",
                   (unsigned long long)X, (unsigned long long)prev_X,
                   ratio, exp, theta);
        }
        prev_snr = snr;
    }

    // ════════════════════════════════════════════
    // PARTE 4: Segundo Momento (M₂) — elimina fases
    // ════════════════════════════════════════════
    printf("\n── PARTE 4: Segundo Momento M₂ — Eliminação de Fases ──\n\n");

    // M₂ = (1/T) ∫₁ᵀ |ψ(eᵗ) - eᵗ|² e^{-2θt} dt
    // Discretizado: M₂ ≈ (1/N) Σ |ψ(Xᵢ) - Xᵢ|² / Xᵢ^{2θ}
    // Para θ=0.5: M₂ = Σ |N(X)|²/X

    printf("  M₂(θ) = (1/N) Σ |N(Xᵢ)|² / Xᵢ^{2θ}\n");
    printf("  Se θ correto: M₂ → constante\n");
    printf("  Se θ errado: M₂ diverge ou → 0\n\n");

    // Sample ψ at many points
    int n_samples = 100;
    double M2_05 = 0, M2_04 = 0, M2_06 = 0;
    int n_valid = 0;

    for (int si = 0; si < n_samples; si++) {
        u64 X = 1000 + (u64)(exp(si * log(1e8) / n_samples));
        if (X > 100000000) break;
        double psi = psi_sieve(X, sp);
        double noise = psi - (double)X;
        double N2 = noise * noise;

        M2_05 += N2 / pow((double)X, 1.0);  // θ=0.5: 2θ=1.0
        M2_04 += N2 / pow((double)X, 0.8);  // θ=0.4: 2θ=0.8
        M2_06 += N2 / pow((double)X, 1.2);  // θ=0.6: 2θ=1.2
        n_valid++;
    }

    M2_05 /= n_valid;
    M2_04 /= n_valid;
    M2_06 /= n_valid;

    printf("  %-8s %15s %15s %15s\n", "Metric", "θ=0.4", "θ=0.5 (RH)", "θ=0.6");
    printf("  %-8s %15.4f %15.4f %15.4f\n", "M₂", M2_04, M2_05, M2_06);
    printf("\n  Se θ=0.5 é correto, M₂(0.5) deveria ser ESTÁVEL (não crescer com X_max)\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
