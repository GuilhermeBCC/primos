// CRAMÉR — Gaps Maximais entre Primos
// Mede G(x)/(ln x)² em cada escala e testa Cramér vs Granville
//
// Cramér (1936): max gap ~ (ln p)²
// Granville (1995): max gap ~ 2e^{-γ}(ln p)² ≈ 1.1229(ln p)²
// Maier-Stewart: existem gaps > (ln p)² para infinitos p (sob conjecturas)
//
// g++ -O3 -march=native -std=c++17 cramer_gaps.cpp -o cramer_gaps.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u32=uint32_t; using u64=uint64_t;

const double EULER_GAMMA = 0.5772156649015328606;

struct GapRecord {
    u64 p;          // primo antes do gap
    u64 q;          // primo depois do gap
    int gap;        // q - p
    double ratio_c; // gap / (ln p)²  — Cramér
    double ratio_g; // gap / (2e^{-γ}(ln p)²)  — Granville
};

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("################################################################\n");
    printf("#  CRAMER — Gaps Maximais entre Primos ate 10^11               #\n");
    printf("################################################################\n\n");

    const u64 LIMIT = 100000000000ULL; // 10^11
    const u64 SEG = 1048576;
    const double GRANVILLE_C = 2.0 * exp(-EULER_GAMMA); // ≈ 1.1229

    u64 sq = (u64)sqrt((double)LIMIT) + 2;
    printf("  Gerando primos de crivo ate %llu...\n", (unsigned long long)sq);
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);
    printf("  %u primos de crivo.\n\n", (unsigned)sp.size());

    // Top 30 gaps
    vector<GapRecord> top30;
    int max_gap_ever = 0;

    // Estatísticas por década
    struct DecadeStats {
        u64 x_lo, x_hi;
        int max_gap;
        u64 max_gap_p;
        double max_ratio_c;
        u64 n_primes;
        double avg_gap;
    };
    vector<DecadeStats> decades;

    // Checkpoint para max gap por escala
    u64 checkpoints[] = {1000ULL,10000ULL,100000ULL,1000000ULL,10000000ULL,
                         100000000ULL,1000000000ULL,10000000000ULL,100000000000ULL};
    int cp_idx = 0;
    int max_gap_at_cp[9] = {};
    u64 max_gap_p_at_cp[9] = {};

    u64 prev_prime = 2;
    u64 total_primes = 1; // contando o 2
    int current_max = 0;
    u64 current_max_p = 0;

    // Distribuição de gaps
    const int GMAX = 2000;
    vector<u64> gap_hist(GMAX, 0);

    // Processar primos pequenos primeiro
    auto process = [&](u64 p) {
        total_primes++;
        int g = (int)(p - prev_prime);
        if (g < GMAX) gap_hist[g]++;

        if (g > current_max) {
            current_max = g;
            current_max_p = prev_prime;
        }

        if (g > max_gap_ever) {
            max_gap_ever = g;
            double lnp = log((double)prev_prime);
            double lnp2 = lnp * lnp;
            GapRecord rec = {prev_prime, p, g, g/lnp2, g/(GRANVILLE_C*lnp2)};
            top30.push_back(rec);
            sort(top30.begin(), top30.end(), [](auto& a, auto& b){return a.gap>b.gap;});
            if (top30.size() > 30) top30.resize(30);
        }

        // Checkpoints
        while (cp_idx < 9 && p >= checkpoints[cp_idx]) {
            max_gap_at_cp[cp_idx] = current_max;
            max_gap_p_at_cp[cp_idx] = current_max_p;
            cp_idx++;
        }

        prev_prime = p;
    };

    // Primos pequenos
    for (u32 p : sp) {
        if (p <= 2) continue;
        process((u64)p);
    }

    // Crivo segmentado para o resto
    for (u64 lo = sq+1; lo <= LIMIT; lo += SEG) {
        u64 hi = min(lo + SEG - 1, LIMIT);
        u64 seg_len = hi - lo + 1;
        vector<bool> sieve(seg_len, true);

        for (u32 p : sp) {
            if ((u64)p*p > hi) break;
            u64 start = ((lo+p-1)/p)*p;
            if (start == (u64)p) start += p;
            for (u64 j = start; j <= hi; j += p) sieve[j-lo] = false;
        }

        for (u64 i = 0; i < seg_len; i++) {
            if (!sieve[i]) continue;
            process(lo + i);
        }

        if (lo % 10000000000ULL < SEG)
            fprintf(stderr, "  %.0e... max_gap=%d\n", (double)lo, max_gap_ever);
    }

    // Finalizar checkpoints
    while (cp_idx < 9) {
        max_gap_at_cp[cp_idx] = current_max;
        max_gap_p_at_cp[cp_idx] = current_max_p;
        cp_idx++;
    }

    auto T1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration<double>(T1-T0).count();

    // ============================================================
    // RESULTADOS
    // ============================================================
    printf("  Total de primos: %llu | Tempo: %.1f s\n\n",
           (unsigned long long)total_primes, elapsed);

    // 1. Top 20 gaps
    printf("== TOP 20 GAPS MAXIMAIS ate 10^11 ==\n\n");
    printf("  %-4s %8s %18s %18s %10s %10s\n",
           "#","gap","p (antes)","q (depois)","G/(lnp)²","G/(G_gran)");
    printf("  %-4s %8s %18s %18s %10s %10s\n",
           "----","--------","------------------","------------------",
           "----------","----------");
    for (int i = 0; i < min(20,(int)top30.size()); i++) {
        auto& r = top30[i];
        printf("  %-4d %8d %18llu %18llu %10.6f %10.6f\n",
               i+1, r.gap,
               (unsigned long long)r.p, (unsigned long long)r.q,
               r.ratio_c, r.ratio_g);
    }

    // 2. Max gap por escala
    printf("\n== MAX GAP POR ESCALA ==\n\n");
    printf("  %-10s %8s %18s %10s %10s %10s\n",
           "x","max_gap","p","(lnp)²","G/(lnp)²","G/(Gran)");
    for (int i = 0; i < 9; i++) {
        double lnp = log((double)max_gap_p_at_cp[i]);
        double lnp2 = lnp * lnp;
        printf("  %-10.0e %8d %18llu %10.2f %10.6f %10.6f\n",
               (double)checkpoints[i], max_gap_at_cp[i],
               (unsigned long long)max_gap_p_at_cp[i],
               lnp2,
               max_gap_at_cp[i] / lnp2,
               max_gap_at_cp[i] / (GRANVILLE_C * lnp2));
    }

    // 3. Análise de convergência
    printf("\n== ANALISE: G/(ln p)² CONVERGE? ==\n\n");
    printf("  Cramer preve: G/(ln p)² → 1\n");
    printf("  Granville preve: G/(ln p)² → %.4f (= 2e^{-γ})\n\n", GRANVILLE_C);

    double max_ratio = 0;
    for (auto& r : top30) if (r.ratio_c > max_ratio) max_ratio = r.ratio_c;
    printf("  Ratio maximo observado: G/(ln p)² = %.6f\n", max_ratio);
    printf("  Isto e %.1f%% do bound de Cramer (1.0)\n", max_ratio*100);
    printf("  Isto e %.1f%% do bound de Granville (%.4f)\n",
           max_ratio/GRANVILLE_C*100, GRANVILLE_C);

    if (max_ratio < 1.0)
        printf("\n  >> NENHUM gap excede (ln p)² ate 10^11 — Cramer consistente <<\n");
    else
        printf("\n  >> GAPS EXCEDEM (ln p)² — evidencia contra Cramer! <<\n");

    if (max_ratio < GRANVILLE_C)
        printf("  >> NENHUM gap excede 2e^{-γ}(ln p)² — Granville consistente <<\n");

    // 4. Distribuição dos gaps
    printf("\n== DISTRIBUICAO DOS GAPS ==\n\n");
    printf("  Gap   Contagem    Frequencia\n");
    u64 total_gaps = total_primes - 1;
    for (int g = 2; g < GMAX && g <= 100; g += 2) {
        if (gap_hist[g] == 0) continue;
        printf("  %-6d %12llu    %.6f%%\n",
               g, (unsigned long long)gap_hist[g],
               100.0 * gap_hist[g] / total_gaps);
    }
    printf("  ...\n");
    // Gaps grandes
    for (int g = 100; g < GMAX; g += 2) {
        if (gap_hist[g] > 0 && g >= max_gap_ever - 50) {
            printf("  %-6d %12llu\n", g, (unsigned long long)gap_hist[g]);
        }
    }

    return 0;
}
