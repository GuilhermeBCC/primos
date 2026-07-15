// TESTE: Redundância CRT é ~1.46 para TODOS os gaps maximais?
//
// Crivo até 10⁹, coleta TODOS os gaps recordes progressivos,
// mede redundância CRT de cada um.
//
// Se R ≈ 1.46 para todos → constante universal dos gaps maximais
// Se R varia → depende do tamanho do gap
//
// g++ -O3 -march=native -std=c++17 redund_universal.cpp -o redund_universal.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    printf("════════════════════════════════════════════════════════════\n");
    printf("  TESTE: Redundância CRT Universal dos Gaps Maximais\n");
    printf("════════════════════════════════════════════════════════════\n\n");

    // Crivo até 10⁹
    const u64 LIMIT = 1000000000ULL;
    u64 sq = (u64)sqrt((double)LIMIT) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // Primos pequenos para cobertura
    vector<int> small_primes;
    for (int i = 0; i < (int)sp.size() && sp[i] < 100; i++)
        small_primes.push_back(sp[i]);

    printf("  Crivando até %llu...\n", (unsigned long long)LIMIT);

    // Crivo segmentado — coletar gaps recordes progressivos
    struct GapRec { u64 p; int g; };
    vector<GapRec> records;

    u64 prev_prime = 2;
    int max_gap = 0;
    u64 total_primes = 1;

    // Primos de crivo
    for (u32 p : sp) {
        if (p <= 2) continue;
        int g = (int)(p - prev_prime);
        if (g > max_gap) {
            max_gap = g;
            records.push_back({prev_prime, g});
        }
        prev_prime = p;
        total_primes++;
    }

    // Crivo segmentado
    const u64 SEG = 1048576;
    for (u64 lo = sq+1; lo <= LIMIT; lo += SEG) {
        u64 hi = min(lo + SEG - 1, LIMIT);
        u64 seg_len = hi - lo + 1;
        vector<bool> sieve(seg_len, true);
        for (u32 p : sp) {
            if ((u64)p*p > hi) break;
            u64 start = ((lo+p-1)/p)*p;
            if (start==(u64)p) start+=p;
            for (u64 j=start;j<=hi;j+=p) sieve[j-lo]=false;
        }
        for (u64 i=0;i<seg_len;i++) {
            if (!sieve[i]) continue;
            u64 p = lo+i;
            int g = (int)(p - prev_prime);
            if (g > max_gap) {
                max_gap = g;
                records.push_back({prev_prime, g});
            }
            prev_prime = p;
            total_primes++;
        }
    }

    printf("  Primos: %llu | Gaps recordes: %d\n\n", 
           (unsigned long long)total_primes, (int)records.size());

    // Para cada gap recorde: medir redundância
    printf("  %-4s %6s %18s %10s %8s %8s %10s %8s\n",
           "#", "Gap", "p", "(lnp)²", "G/(lnp)²", "Cob≤√g%%", "Redund.", "Fragil%%");
    printf("  %-4s %6s %18s %10s %8s %8s %10s %8s\n",
           "────", "──────", "──────────────────", "──────────", "────────", "────────", "──────────", "────────");

    double sum_redund = 0;
    int n_large = 0; // gaps >= 50

    for (int gi = 0; gi < (int)records.size(); gi++) {
        u64 p = records[gi].p;
        int g = records[gi].g;
        if (g < 4) continue; // skip trivial

        int Q_cut = (int)sqrt((double)g) + 1;
        
        // Cobertura com primos ≤ √g
        int covered_count = 0;
        int frag_1 = 0; // posições com exatamente 1 primo
        
        for (int k = 1; k < g; k++) {
            int hits = 0;
            for (int q : small_primes) {
                if (q > Q_cut) break;
                if ((p + k) % q == 0) hits++;
            }
            if (hits >= 1) covered_count++;
            if (hits == 1) frag_1++;
        }

        // Redundância: média de hits por posição (usando primos ≤ √g)
        double redund = 0;
        for (int k = 1; k < g; k++) {
            int hits = 0;
            for (int q : small_primes) {
                if (q > Q_cut) break;
                if ((p + k) % q == 0) hits++;
            }
            redund += hits;
        }
        redund /= (g - 1);

        double lnp = log((double)p);
        double lnp2 = lnp * lnp;
        double ratio = (double)g / lnp2;
        double cov_pct = 100.0 * covered_count / (g - 1);
        double frag_pct = 100.0 * frag_1 / (g - 1);

        printf("  %-4d %6d %18llu %10.1f %8.4f %8.1f%% %10.4f %8.1f%%\n",
               gi+1, g, (unsigned long long)p, lnp2, ratio, cov_pct, redund, frag_pct);

        if (g >= 50) {
            sum_redund += redund;
            n_large++;
        }
    }

    printf("\n  Média da redundância (gaps ≥ 50): %.4f (N=%d)\n", 
           sum_redund / n_large, n_large);

    // Agora comparar com gaps NÃO-recordes de mesmo tamanho
    printf("\n── Controle: Gaps NÃO-recordes do mesmo tamanho ──\n\n");
    
    // Recrivar uma janela e medir redundância de gaps comuns
    u64 win_lo = 999000000ULL, win_hi = 999100000ULL;
    vector<bool> sieve2(win_hi - win_lo, true);
    for (u32 p : sp) {
        u64 start = ((win_lo+p-1)/p)*p;
        if(start==(u64)p) start+=p;
        for(u64 j=start;j<win_hi;j+=p) sieve2[j-win_lo]=false;
    }
    vector<u64> win_primes;
    for (u64 i=0;i<win_hi-win_lo;i++) if(sieve2[i]) win_primes.push_back(win_lo+i);

    // Medir redundância de gaps de tamanho 20-40 (comuns nesta escala)
    printf("  %-8s %6s %10s %8s\n", "Gap size", "Count", "Avg Redund", "Avg Frag%%");
    
    for (int target_g = 20; target_g <= 60; target_g += 10) {
        double r_sum = 0, f_sum = 0;
        int count = 0;
        for (int i = 1; i < (int)win_primes.size(); i++) {
            int g = (int)(win_primes[i] - win_primes[i-1]);
            if (g < target_g - 2 || g > target_g + 2) continue;
            
            u64 pp = win_primes[i-1];
            int Q_cut = (int)sqrt((double)g) + 1;
            double redund = 0;
            int frag1 = 0;
            for (int k = 1; k < g; k++) {
                int hits = 0;
                for (int q : small_primes) {
                    if (q > Q_cut) break;
                    if ((pp + k) % q == 0) hits++;
                }
                redund += hits;
                if (hits == 1) frag1++;
            }
            redund /= (g - 1);
            r_sum += redund;
            f_sum += 100.0 * frag1 / (g - 1);
            count++;
        }
        if (count > 0)
            printf("  %-8d %6d %10.4f %8.1f%%\n", 
                   target_g, count, r_sum/count, f_sum/count);
    }

    printf("\n  Se redundância dos recordes ≈ redundância dos comuns → NÃO é especial\n");
    printf("  Se redundância dos recordes < redundância dos comuns → gaps recordes são 'mais magros'\n");

    return 0;
}
