// CORRIDA DE PRIMOS — Chebyshev Bias
// Mede π(x;q,a) para múltiplos moduli, encontra crossovers,
// e quantifica o viés de Chebyshev em 7 corridas diferentes.
//
// g++ -O3 -march=native -std=c++17 corrida_primos.cpp -o corrida_primos.exe
//
// Fato: Chebyshev observou que há mais primos ≡ 3 (mod 4) que ≡ 1 (mod 4).
// Littlewood provou que a liderança troca infinitas vezes.
// Rubinstein-Sarnak (1994) quantificaram: π(x;4,3) > π(x;4,1) em ~99.59% dos x.

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u32=uint32_t; using u64=uint64_t;

// Corrida: rastreia contagens por resíduo mod q
struct Race {
    int q;
    vector<int> residues;       // resíduos coprimos a q
    vector<u64> counts;         // π(x; q, a) acumulados
    int nr_leader;              // resíduo "não-quadrático" que lidera (bias)
    int qr_leader;              // resíduo quadrático
    u64 crossovers;             // trocas de liderança
    u64 nr_leads;               // amostras onde NR lidera
    u64 samples;                // total de amostras
    double max_delta;           // max |π(x;q,nr) - π(x;q,qr)|
    u64 max_delta_x;
    u64 first_crossover;
};

// Resíduos quadráticos mod q
bool is_qr(int a, int q) {
    for (int x = 0; x < q; x++) if ((x*x) % q == a % q) return true;
    return false;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("################################################################\n");
    printf("#  CORRIDA DE PRIMOS — Chebyshev Bias                          #\n");
    printf("################################################################\n\n");

    // Definir corridas
    struct RaceDef { int q; int nr; int qr; const char* name; };
    RaceDef defs[] = {
        {4,  3, 1, "mod 4:  3 vs 1"},
        {3,  2, 1, "mod 3:  2 vs 1"},
        {8,  3, 1, "mod 8:  3 vs 1"},      // NR vs QR
        {8,  5, 1, "mod 8:  5 vs 1"},
        {8,  7, 1, "mod 8:  7 vs 1"},
        {12, 11,1, "mod 12: 11 vs 1"},
        {24, 11,1, "mod 24: 11 vs 1"},
    };
    int NRACES = 7;

    // Estado das corridas
    u64 cnt[7][2] = {};         // [race][0=nr, 1=qr]
    u64 crossovers[7] = {};
    u64 nr_leads[7] = {};
    u64 samples[7] = {};
    double max_delta[7] = {};
    u64 max_delta_x[7] = {};
    u64 first_cross[7] = {};
    bool had_cross[7] = {};
    int prev_leader[7] = {};    // 0=nr, 1=qr, -1=tie

    for (int i = 0; i < NRACES; i++) prev_leader[i] = -1;

    // Crivo segmentado até 10^11
    const u64 LIMIT = 100000000000ULL;  // 10^11
    const u64 SEG = 1048576;
    u64 sq = (u64)sqrt((double)LIMIT) + 2;

    printf("  Gerando primos de crivo ate %llu...\n", (unsigned long long)sq);
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p*p <= sq; p++) if(is_p[p])
        for (u64 m = p*p; m <= sq; m += p) is_p[m] = false;
    vector<u32> sprimes;
    for (u64 p = 2; p <= sq; p++) if(is_p[p]) sprimes.push_back((u32)p);
    printf("  %u primos de crivo.\n\n", (unsigned)sprimes.size());

    // Checkpoints para log
    u64 checkpoints[] = {
        1000000ULL, 10000000ULL, 100000000ULL, 1000000000ULL,
        10000000000ULL, 50000000000ULL, 100000000000ULL
    };
    int cp_idx = 0;

    // Amostragem para crossovers: registrar a cada 10^5
    const u64 SAMPLE_INTERVAL = 100000;
    u64 next_sample = SAMPLE_INTERVAL;

    // Header
    printf("  %-22s %14s %14s %10s %10s %10s\n",
           "Corrida", "pi(x;q,nr)", "pi(x;q,qr)", "delta", "NR_lead%", "crosses");
    printf("  %-22s %14s %14s %10s %10s %10s\n",
           "─────────────────────", "──────────────", "──────────────",
           "──────────", "──────────", "──────────");

    // Processar primos pequenos (2, 3, 5 manualmente)
    auto process_prime = [&](u64 p) {
        for (int r = 0; r < NRACES; r++) {
            int q = defs[r].q;
            if (p < (u64)q && p != 2 && p != 3 && p != 5) continue;
            int res = (int)(p % q);
            if (res == defs[r].nr) cnt[r][0]++;
            else if (res == defs[r].qr) cnt[r][1]++;
        }
    };

    // Primos 2, 3, 5
    process_prime(2); process_prime(3); process_prime(5);

    // Crivo segmentado
    u64 total_primes = 3; // 2,3,5
    for (u64 lo = 6; lo <= LIMIT; lo += SEG) {
        u64 hi = min(lo + SEG - 1, LIMIT);
        u64 seg_len = hi - lo + 1;
        vector<bool> sieve(seg_len, true);

        for (u32 p : sprimes) {
            if ((u64)p * p > hi) break;
            u64 start = ((lo + p - 1) / p) * p;
            if (start == (u64)p) start += p;
            for (u64 j = start; j <= hi; j += p) sieve[j - lo] = false;
        }

        for (u64 i = 0; i < seg_len; i++) {
            if (!sieve[i]) continue;
            u64 p = lo + i;
            total_primes++;
            process_prime(p);

            // Amostragem
            if (p >= next_sample) {
                for (int r = 0; r < NRACES; r++) {
                    samples[r]++;
                    int leader = (cnt[r][0] > cnt[r][1]) ? 0 :
                                 (cnt[r][1] > cnt[r][0]) ? 1 : -1;
                    if (leader == 0) nr_leads[r]++;

                    // Crossover
                    if (prev_leader[r] >= 0 && leader >= 0 && leader != prev_leader[r]) {
                        crossovers[r]++;
                        if (!had_cross[r]) { first_cross[r] = p; had_cross[r] = true; }
                    }
                    if (leader >= 0) prev_leader[r] = leader;

                    // Max delta
                    double d = fabs((double)cnt[r][0] - (double)cnt[r][1]);
                    if (d > max_delta[r]) { max_delta[r] = d; max_delta_x[r] = p; }
                }
                next_sample += SAMPLE_INTERVAL;
            }
        }

        // Checkpoint
        if (cp_idx < 7 && hi >= checkpoints[cp_idx]) {
            printf("\n  === x = %.0e | π(x) = %llu ===\n",
                   (double)checkpoints[cp_idx], (unsigned long long)total_primes);
            for (int r = 0; r < NRACES; r++) {
                double pct = samples[r] > 0 ? 100.0 * nr_leads[r] / samples[r] : 0;
                printf("  %-22s %14llu %14llu %+10.0f %9.2f%% %10llu\n",
                       defs[r].name,
                       (unsigned long long)cnt[r][0],
                       (unsigned long long)cnt[r][1],
                       (double)cnt[r][0] - (double)cnt[r][1],
                       pct,
                       (unsigned long long)crossovers[r]);
            }
            cp_idx++;
        }
    }

    // Resultados finais
    auto T1 = chrono::high_resolution_clock::now();
    double elapsed = chrono::duration<double>(T1 - T0).count();

    printf("\n################################################################\n");
    printf("#  RESULTADOS FINAIS — x = 10^11                               #\n");
    printf("################################################################\n\n");

    printf("  Total de primos: %llu\n\n", (unsigned long long)total_primes);

    printf("  %-22s %12s %12s %10s %8s %8s %12s\n",
           "Corrida", "π(q,nr)", "π(q,qr)", "delta", "NR%", "crosses", "1st_cross");
    printf("  %-22s %12s %12s %10s %8s %8s %12s\n",
           "─────────────────────", "────────────", "────────────",
           "──────────", "────────", "────────", "────────────");

    for (int r = 0; r < NRACES; r++) {
        double pct = samples[r] > 0 ? 100.0 * nr_leads[r] / samples[r] : 0;
        printf("  %-22s %12llu %12llu %+10lld %7.2f%% %8llu %12llu\n",
               defs[r].name,
               (unsigned long long)cnt[r][0],
               (unsigned long long)cnt[r][1],
               (long long)(cnt[r][0] - cnt[r][1]),
               pct,
               (unsigned long long)crossovers[r],
               (unsigned long long)first_cross[r]);
    }

    // Análise do viés
    printf("\n  === ANALISE DO VIES ===\n\n");
    for (int r = 0; r < NRACES; r++) {
        double pct = samples[r] > 0 ? 100.0 * nr_leads[r] / samples[r] : 0;
        double delta_norm = (double)(cnt[r][0] - cnt[r][1]) /
                            sqrt((double)max(cnt[r][0], cnt[r][1]));
        printf("  %s:\n", defs[r].name);
        printf("    NR lidera em %.2f%% das amostras\n", pct);
        printf("    delta/sqrt(pi) = %.4f (normalizado)\n", delta_norm);
        printf("    %llu crossovers (1o em x=%llu)\n",
               (unsigned long long)crossovers[r],
               (unsigned long long)first_cross[r]);
        printf("    max |delta| = %.0f em x=%llu\n\n",
               max_delta[r], (unsigned long long)max_delta_x[r]);
    }

    // Comparação com Rubinstein-Sarnak
    printf("  === COMPARACAO COM TEORIA (Rubinstein-Sarnak 1994) ===\n\n");
    printf("  Corrida          Medido     Previsto (R-S)\n");
    printf("  mod 4: 3>1       ");
    double pct4 = samples[0]>0 ? 100.0*nr_leads[0]/samples[0] : 0;
    printf("%.2f%%      99.59%%\n", pct4);
    printf("  mod 3: 2>1       ");
    double pct3 = samples[1]>0 ? 100.0*nr_leads[1]/samples[1] : 0;
    printf("%.2f%%      99.90%%\n", pct3);

    printf("\n  Tempo total: %.1f s\n", elapsed);
    return 0;
}
