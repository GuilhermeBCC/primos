// CRAMÉR × CRT PROFUNDO: Semiprimos que Fecham os Gaps
//
// 1. Encontrar as posições EXATAS não cobertas por primos pequenos
// 2. Fatorar os semiprimos que fecham o gap
// 3. Medir redundância CRT (métrica das Bacias)
// 4. Comparar gaps recordes vs gaps ALEATÓRIOS do mesmo tamanho
//
// g++ -O3 -march=native -std=c++17 cramer_crt_deep.cpp -o cramer_crt_deep.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
#include <chrono>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

// Trial division factorization
vector<u64> factor(u64 n) {
    vector<u64> f;
    for (u64 d = 2; d * d <= n; d++) {
        while (n % d == 0) { f.push_back(d); n /= d; }
    }
    if (n > 1) f.push_back(n);
    return f;
}

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  CRAMÉR × CRT PROFUNDO: Os Semiprimos que Fecham os Gaps\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos pequenos
    vector<int> small_p;
    { vector<bool> s(100000,true); s[0]=s[1]=false;
      for(int i=2;i*i<100000;i++) if(s[i]) for(int j=i*i;j<100000;j+=i) s[j]=false;
      for(int i=2;i<100000;i++) if(s[i]) small_p.push_back(i);
    }

    // Top 10 gaps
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
        {436273009ULL,   282},
        {20831323ULL,    210},
    };
    int N_GAPS = 10;

    // ════════════════════════════════════════════
    // PARTE 1: Semiprimos em cada gap recorde
    // ════════════════════════════════════════════
    printf("── PARTE 1: Pontos Duros — Os Semiprimos que Fecham Cada Gap ──\n\n");

    for (int gi = 0; gi < N_GAPS; gi++) {
        u64 p = gaps[gi].p;
        int g = gaps[gi].g;

        printf("  Gap #%d: %d (p=%llu)\n", gi+1, g, (unsigned long long)p);

        // Cobertura com primos até sqrt(g)
        int Q_cut = (int)sqrt((double)g) + 1;
        vector<bool> covered(g, false);
        covered[0] = true;

        for (int q : small_p) {
            if (q > Q_cut) break;
            int r = (int)(p % q);
            int k0 = (q - r%q) % q; if(k0==0) k0=q;
            for (int k=k0; k<g; k+=q) covered[k]=true;
        }

        // Encontrar posições não cobertas por primos ≤ √g
        vector<int> uncovered;
        for (int k=1; k<g; k++) if(!covered[k]) uncovered.push_back(k);

        printf("    Primos ≤ %d: cobrem %d/%d posições\n", Q_cut, g-1-(int)uncovered.size(), g-1);
        printf("    Posições não cobertas (≤ √gap): %d\n", (int)uncovered.size());

        // Fatorar os compostos nas posições não cobertas
        if (uncovered.size() <= 30) {
            printf("    %-6s %18s %8s  Fatores\n", "Pos.", "N = p+k", "Tipo");
            for (int k : uncovered) {
                u64 n = p + k;
                auto f = factor(n);
                const char* tipo;
                if (f.size() == 2) tipo = "SEMI";
                else if (f.size() == 1) tipo = "PRIMO?!";
                else tipo = "3+fat";

                printf("    %-6d %18llu %8s  ", k, (unsigned long long)n, tipo);
                for (u64 fv : f) printf("%llu ", (unsigned long long)fv);
                printf("\n");
            }
        } else {
            // Só mostrar estatísticas
            int n_semi = 0, n_3plus = 0;
            u64 min_factor = UINT64_MAX, max_factor = 0;
            for (int k : uncovered) {
                auto f = factor(p + k);
                if (f.size() == 2) n_semi++;
                else n_3plus++;
                if (f[0] < min_factor) min_factor = f[0];
                u64 mf = *max_element(f.begin(), f.end());
                if (mf > max_factor) max_factor = mf;
            }
            printf("    Semiprimos: %d | 3+ fatores: %d\n", n_semi, n_3plus);
            printf("    Menor fator: %llu | Maior fator: %llu\n",
                   (unsigned long long)min_factor, (unsigned long long)max_factor);
        }

        // Redundância CRT (métrica das Bacias)
        // R_K = (1/g) Σ_{k=0}^{g-1} (# primos q ≤ Q_cut que cobrem k)
        double redundancy = 0;
        for (int k = 1; k < g; k++) {
            int hits = 0;
            for (int q : small_p) {
                if (q > Q_cut) break;
                int r = (int)(p % q);
                if ((p + k) % q == 0) hits++;
            }
            redundancy += hits;
        }
        redundancy /= (g - 1);
        printf("    Redundância CRT (primos ≤ √g): %.3f hits/posição\n\n", redundancy);
    }

    // ════════════════════════════════════════════
    // PARTE 2: Gap recorde vs gap ALEATÓRIO do mesmo tamanho
    // ════════════════════════════════════════════
    printf("── PARTE 2: Gaps Recordes vs Gaps Aleatórios ──\n\n");

    // Para o gap=464: comparar com outros intervalos de 464 em torno de p
    // Um intervalo aleatório de 464 inteiros: quantos compostos tem?
    printf("  Teste: gap=464 (p=42652618343) vs 20 intervalos aleatórios de 464\n\n");

    u64 p_test = 42652618343ULL;
    int g_test = 464;

    // Crivo rápido para verificar primos
    u64 sq_lim = (u64)sqrt((double)(p_test + g_test * 1000)) + 2;
    // Usar small_p (até 100000) como base de crivo

    printf("  %-20s %8s %8s %8s %10s\n",
           "Intervalo", "Primos", "Compost.", "%%comp", "Densidade");
    printf("  %-20s %8s %8s %8s %10s\n",
           "────────────────────", "────────", "────────", "────────", "──────────");

    // O gap recorde: 0 primos em [p+1, p+463]
    printf("  %-20s %8d %8d %8.1f%% %10s\n",
           "GAP RECORDE", 0, g_test-1, 100.0, "PERFEITO");

    // Intervalos aleatórios
    mt19937_64 rng(42);
    uniform_int_distribution<u64> dist(p_test - 10000000ULL, p_test + 10000000ULL);

    for (int t = 0; t < 20; t++) {
        u64 start = dist(rng);
        int n_primes = 0;
        for (u64 n = start; n < start + g_test; n++) {
            bool is_prime = true;
            for (int q : small_p) {
                if ((u64)q * q > n) break;
                if (n % q == 0) { is_prime = false; break; }
            }
            if (is_prime) n_primes++;
        }
        printf("  %-20llu %8d %8d %8.1f%%\n",
               (unsigned long long)start, n_primes, g_test-n_primes,
               100.0*(g_test-n_primes)/g_test);
    }

    // ════════════════════════════════════════════
    // PARTE 3: Perfil de cobertura — convergência por primo
    // ════════════════════════════════════════════
    printf("\n── PARTE 3: Convergência da Cobertura — Gap=464 vs Jacobsthal ──\n\n");

    // Para cada primo q: medir cobertura acumulada e comprar com g(P#)
    u64 p464 = 42652618343ULL;
    vector<bool> cov464(464, false); cov464[0]=true;
    int unc464 = 463;

    // Jacobsthal values (primorial, g(P#))
    int jacob_p[] = {2,3,5,7,11,13,17,19,23,29,31,37,41,43,47};
    int jacob_g[] = {3,5,7,11,13,23,29,31,37,0,0,0,0,0,0}; // known
    // After 23#, values are conjectured/computed

    printf("  %-6s %8s %8s %8s %10s %12s\n",
           "q", "Novos", "Coberto", "Restam", "%%coberto", "g(P#) Jacob");
    printf("  %-6s %8s %8s %8s %10s %12s\n",
           "──────", "────────", "────────", "────────", "──────────", "────────────");

    int jacob_idx = 0;
    for (int qi = 0; qi < (int)small_p.size() && unc464 > 0; qi++) {
        int q = small_p[qi];
        int r = (int)(p464 % q);
        int k0 = (q - r%q)%q; if(k0==0) k0=q;
        int newly = 0;
        for (int k=k0;k<464;k+=q) if(!cov464[k]){cov464[k]=true;unc464--;newly++;}

        double pct = 100.0*(463-unc464)/463.0;

        // Só imprimir para primos "importantes"
        if (qi < 25 || newly > 0 || unc464 == 0) {
            const char* jstr = "";
            char jbuf[32] = "";
            if (jacob_idx < 9 && q == jacob_p[jacob_idx]) {
                if (jacob_g[jacob_idx] > 0)
                    sprintf(jbuf, "g(%d#)=%d", q, jacob_g[jacob_idx]);
                jacob_idx++;
                jstr = jbuf;
            }
            if (qi < 25 || newly > 0)
                printf("  %-6d %8d %8d %8d %10.2f%% %12s\n",
                       q, newly, 463-unc464, unc464, pct, jstr);
        }
    }

    // ════════════════════════════════════════════
    // PARTE 4: Fragilidade (métrica das Bacias)
    // ════════════════════════════════════════════
    printf("\n── PARTE 4: Fragilidade Interna — Métrica das Bacias ──\n\n");

    // Fragilidade = fração de posições cobertas por EXATAMENTE 1 primo
    // Alta fragilidade = gap frágil (remover 1 primo destrói a cobertura)
    printf("  %-4s %6s %10s %10s %10s %10s\n",
           "#", "Gap", "1_primo", "2_primos", "3+primos", "Fragil%%");

    for (int gi = 0; gi < N_GAPS; gi++) {
        u64 p = gaps[gi].p;
        int g = gaps[gi].g;

        int count1=0, count2=0, count3=0;
        for (int k = 1; k < g; k++) {
            int hits = 0;
            for (int q : small_p) {
                if ((u64)q*q > p+k+1) break; // primos até √(p+k)
                if ((p+k) % q == 0) { hits++; if(hits>=3) break; }
            }
            if (hits == 1) count1++;
            else if (hits == 2) count2++;
            else count3++;
        }
        double fragility = 100.0 * count1 / (g-1);
        printf("  %-4d %6d %10d %10d %10d %10.1f%%\n",
               gi+1, g, count1, count2, count3, fragility);
    }

    printf("\n  Fragilidade alta = gap depende de muitos primos com cobertura única\n");
    printf("  Fragilidade baixa = gap é \"robusto\" (cada posição tem redundância)\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
