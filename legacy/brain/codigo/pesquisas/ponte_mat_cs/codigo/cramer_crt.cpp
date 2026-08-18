// CRAMÉR × CRT: Anatomia dos Gaps Maximais
// 
// Para cada gap recorde, responde:
// 1. Quais primos q cobrem o intervalo [p+1, p+g-1]?
// 2. Quantos primos são suficientes para cobrir 100%?
// 3. A cobertura CRT prevê o gap?
// 4. Jacobsthal: o gap excede g(∏q)?
//
// g++ -O3 -march=native -std=c++17 cramer_crt.cpp -o cramer_crt.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <numeric>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  CRAMÉR × CRT: Anatomia dos Gaps Maximais\n");
    printf("  Conexão: primos_gaps (Bacias CRT) ↔ ponte_mat_cs (Cramér)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos pequenos (para cobertura CRT)
    vector<int> primes;
    {
        vector<bool> s(10000, true); s[0]=s[1]=false;
        for (int i=2;i*i<10000;i++) if(s[i]) for(int j=i*i;j<10000;j+=i) s[j]=false;
        for (int i=2;i<10000;i++) if(s[i]) primes.push_back(i);
    }

    // Os 20 gaps recordes até 10¹¹ (do cramer_gaps.cpp)
    struct Gap { u64 p; int g; };
    Gap gaps[] = {
        {42652618343ULL, 464},
        {25056082087ULL, 456},
        {22367084959ULL, 394},
        {20678048297ULL, 384},
        {10726904659ULL, 382},
        {4302407359ULL,  354},
        {3842610773ULL,  336},
        {2300942549ULL,  320},
        {1453168141ULL,  292},
        {1294268491ULL,  288},
        {436273009ULL,   282},
        {387096133ULL,   250},
        {191912783ULL,   248},
        {189695659ULL,   234},
        {122164747ULL,   222},
        {47326693ULL,    220},
        {20831323ULL,    210},
        {17051707ULL,    180},
        {4652353ULL,     154},
        {2010733ULL,     148},
    };
    int N_GAPS = 20;

    // ════════════════════════════════════════════
    // PARTE 1: Cobertura CRT de cada gap
    // ════════════════════════════════════════════
    printf("── PARTE 1: Cobertura CRT — Quais primos cobrem cada gap? ──\n\n");
    printf("  %-4s %8s %18s %8s %8s %8s %8s\n",
           "#", "Gap", "p", "Q_100%", "#q_100%", "Q_50%", "Q_90%");
    printf("  %-4s %8s %18s %8s %8s %8s %8s\n",
           "────", "────────", "──────────────────", "────────", "────────", "────────", "────────");

    for (int gi = 0; gi < N_GAPS; gi++) {
        u64 p = gaps[gi].p;
        int g = gaps[gi].g;

        // Para cada primo q, calcular resíduo de p mod q
        // Posições cobertas: k ∈ [1, g-1] tal que (p+k) ≡ 0 mod q
        // ↔ k ≡ -p mod q ↔ k = (-p mod q), (-p mod q)+q, (-p mod q)+2q, ...
        vector<bool> covered(g, false);
        covered[0] = true; // p é primo
        int total_uncovered = g - 1;
        int Q_50 = 0, Q_90 = 0, Q_100 = 0;
        int nq_100 = 0;

        for (int qi = 0; qi < (int)primes.size() && total_uncovered > 0; qi++) {
            int q = primes[qi];
            if (q > g) {
                // Primo maior que gap: pode cobrir no máximo 1 posição
            }

            int r = (int)(p % q);
            // k ≡ -r mod q, k ∈ [1, g-1]
            int k0 = (q - r % q) % q;
            if (k0 == 0) k0 = q;  // k > 0

            int newly_covered = 0;
            for (int k = k0; k < g; k += q) {
                if (!covered[k]) {
                    covered[k] = true;
                    total_uncovered--;
                    newly_covered++;
                }
            }

            double frac_covered = 1.0 - (double)total_uncovered / (g-1);
            if (Q_50 == 0 && frac_covered >= 0.50) Q_50 = q;
            if (Q_90 == 0 && frac_covered >= 0.90) Q_90 = q;
            if (total_uncovered == 0 && Q_100 == 0) {
                Q_100 = q;
                nq_100 = qi + 1;
            }
        }

        printf("  %-4d %8d %18llu %8d %8d %8d %8d\n",
               gi+1, g, (unsigned long long)p, Q_100, nq_100, Q_50, Q_90);
    }

    // ════════════════════════════════════════════
    // PARTE 2: Anatomia detalhada do gap=464
    // ════════════════════════════════════════════
    printf("\n── PARTE 2: Anatomia do Gap=464 (p=42652618343) ──\n\n");

    u64 p_big = 42652618343ULL;
    int g_big = 464;

    vector<bool> covered_big(g_big, false);
    covered_big[0] = true;
    int uncovered = g_big - 1;

    printf("  %-6s %8s %10s %12s %10s\n",
           "q", "r=p%%q", "Novos cob.", "Total cob.", "%%coberto");
    printf("  %-6s %8s %10s %12s %10s\n",
           "──────", "────────", "──────────", "────────────", "──────────");

    for (int qi = 0; qi < (int)primes.size() && uncovered > 0; qi++) {
        int q = primes[qi];
        int r = (int)(p_big % q);
        int k0 = (q - r % q) % q;
        if (k0 == 0) k0 = q;

        int newly = 0;
        for (int k = k0; k < g_big; k += q) {
            if (!covered_big[k]) { covered_big[k] = true; uncovered--; newly++; }
        }

        double pct = 100.0 * (1.0 - (double)uncovered / (g_big-1));
        if (qi < 30 || newly > 0) {
            printf("  %-6d %8d %10d %12d %10.2f%%\n",
                   q, r, newly, g_big - 1 - uncovered, pct);
        }
        if (uncovered == 0) {
            printf("\n  → Gap COMPLETAMENTE COBERTO com primos até q=%d (%d primos)\n", q, qi+1);
            break;
        }
    }

    // ════════════════════════════════════════════
    // PARTE 3: Jacobsthal — o gap excede g(P#)?
    // ════════════════════════════════════════════
    printf("\n── PARTE 3: Conexão Jacobsthal ──\n\n");

    // Jacobsthal g(n) = max gap em inteiros coprimos a n
    // Para n = primorial(k), g(P_k#) é o gap maximal teórico
    // Valores conhecidos:
    struct Jacob {
        const char* primorial;
        int g;
    };
    Jacob jacobsthal[] = {
        {"2#=2", 3},
        {"3#=6", 5},
        {"5#=30", 7},
        {"7#=210", 11},
        {"11#=2310", 13},
        {"13#=30030", 23},
        {"17#=510510", 29},
        {"19#=9699690", 31}, // conjectured
        {"23#", 37},
    };

    printf("  A função de Jacobsthal g(P_k#) dá o gap maximal entre coprimos de P_k#.\n");
    printf("  Se gap real G > g(P_k#), então G NÃO é explicável apenas por primos ≤ p_k.\n\n");

    printf("  %-20s %8s %8s %10s\n", "Primorial", "g(P#)", "Gap 464", "Excede?");
    for (int j = 0; j < 9; j++) {
        printf("  %-20s %8d %8d %10s\n",
               jacobsthal[j].primorial, jacobsthal[j].g, 464,
               464 > jacobsthal[j].g ? "SIM" : "NÃO");
    }

    // ════════════════════════════════════════════
    // PARTE 4: Relação G/(ln p)² × cobertura
    // ════════════════════════════════════════════
    printf("\n── PARTE 4: G/(ln p)² vs Q_100%% — Correlação ──\n\n");

    printf("  %-4s %8s %10s %8s %12s\n",
           "#", "Gap", "G/(lnp)²", "Q_100%%", "Q/Gap");

    for (int gi = 0; gi < N_GAPS; gi++) {
        u64 p = gaps[gi].p;
        int g = gaps[gi].g;

        vector<bool> cov(g, false); cov[0]=true;
        int unc = g-1;
        int Q100 = 0;
        for (int qi = 0; qi < (int)primes.size() && unc > 0; qi++) {
            int q = primes[qi];
            int r = (int)(p % q);
            int k0 = (q - r%q)%q; if(k0==0) k0=q;
            for (int k=k0;k<g;k+=q) if(!cov[k]){cov[k]=true;unc--;}
            if (unc==0) { Q100=q; break; }
        }

        double lnp = log((double)p);
        double ratio = (double)g / (lnp*lnp);
        printf("  %-4d %8d %10.6f %8d %12.4f\n",
               gi+1, g, ratio, Q100, (double)Q100/g);
    }

    printf("\n  Se Q/Gap → constante: gap é proporcional ao primo que o fecha.\n");
    printf("  Se Q/Gap → 0: gaps grandes são fechados por primos relativamente pequenos.\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
