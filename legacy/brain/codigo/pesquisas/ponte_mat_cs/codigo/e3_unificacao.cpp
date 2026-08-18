// E3: UNIFICAÇÃO — Dispersão por nível de roda
// Verifica se var/mean² dos GAPS = var/mean² dos PRIMOS/GIRO
// para cada roda W ∈ {1, 2, 6, 30, 210, 2310}
//
// Se são iguais → fenômeno é DUAL (gaps ↔ hits são o mesmo)
// Se diferem → há informação extra numa das vistas
//
// Conecta: Ponte (R_crivo) + Contadores (C11 Poisson) + Relação (6/π²)
//
// g++ -O3 -march=native -std=c++17 e3_unificacao.cpp -o e3_unificacao.exe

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

struct Wheel {
    int mod; const char* name;
    vector<int> res;  // resíduos coprimos
    int phi() const { return (int)res.size(); }
};

int main() {
    auto T0 = chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  E3: UNIFICAÇÃO — Dispersão Gap vs Primos/Giro por Roda\n");
    printf("  Ponte Mat↔CS × Contadores Primoriais × Relação Quadrado\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // 6 rodas
    Wheel wheels[] = {
        {1,   "mod 1 (nenhuma)", {0}},
        {2,   "mod 2 (1 spoke)", {1}},
        {6,   "mod 6 (2 spokes)", {1,5}},
        {30,  "mod 30 (8 spokes)", {1,7,11,13,17,19,23,29}},
        {210, "mod 210 (48 spokes)", {}},
        {2310,"mod 2310 (480 spokes)", {}},
    };

    // Gerar resíduos para mod 210 e 2310
    for (int w = 4; w <= 5; w++) {
        for (int r = 1; r < wheels[w].mod; r++) {
            bool cop = true;
            for (int p : {2,3,5,7}) { if (wheels[w].mod >= p*2 && r % p == 0) {cop=false;break;} }
            if (w == 5) for (int p : {11}) { if (r % p == 0) {cop=false;break;} }
            if (cop) wheels[w].res.push_back(r);
        }
    }

    // Crivo até 10⁹
    const u64 LIMIT = 1000000000ULL;
    const u64 WINDOW = 10000000ULL;  // janela de 10⁷ em torno de 10⁹
    u64 lo = LIMIT - WINDOW/2;
    u64 hi = lo + WINDOW;

    u64 sq = (u64)sqrt((double)LIMIT) + 2;
    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for (u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // Encontrar primos na janela
    u64 seg_len = hi - lo;
    vector<bool> sieve(seg_len, true);
    for (u32 p : sp) {
        u64 start = ((lo+p-1)/p)*p;
        if (start==(u64)p) start+=p;
        for (u64 j=start;j<hi;j+=p) sieve[j-lo]=false;
    }
    vector<u64> primes;
    for (u64 i=0;i<seg_len;i++) if(sieve[i]) primes.push_back(lo+i);
    printf("  Janela: [%.0e - 5M, %.0e + 5M]\n", (double)LIMIT, (double)LIMIT);
    printf("  Primos na janela: %llu\n\n", (unsigned long long)primes.size());

    // Para cada roda: medir DUAS dispersões
    printf("  %-26s %10s %10s %10s %10s %8s\n",
           "Roda", "V/M²_gaps", "V/M²_giro", "DIFF", "R_crivo", "φ(W)");
    printf("  %-26s %10s %10s %10s %10s %8s\n",
           "─────────────────────────", "─────────", "─────────", "─────────", "─────────", "────────");

    for (int w = 0; w < 6; w++) {
        auto& W = wheels[w];

        // VISTA 1: var/mean² dos GAPS entre primos consecutivos (= Ponte)
        double gsum = 0, gsum2 = 0;
        u64 ngaps = primes.size() - 1;
        for (u64 i = 1; i < primes.size(); i++) {
            double g = (double)(primes[i] - primes[i-1]);
            gsum += g; gsum2 += g*g;
        }
        double gmean = gsum / ngaps;
        double gvar = gsum2 / ngaps - gmean * gmean;
        double vm_gaps = gvar / (gmean * gmean);

        // VISTA 2: var/mean² dos primos/GIRO (= Contadores)
        // Para cada "giro" (bloco de W.mod inteiros), contar primos
        u64 n_giros = WINDOW / W.mod;
        vector<int> primes_per_giro(n_giros, 0);
        for (u64 p : primes) {
            u64 giro = (p - lo) / W.mod;
            if (giro < n_giros) primes_per_giro[giro]++;
        }

        double hsum = 0, hsum2 = 0;
        for (u64 g = 0; g < n_giros; g++) {
            hsum += primes_per_giro[g];
            hsum2 += (double)primes_per_giro[g] * primes_per_giro[g];
        }
        double hmean = hsum / n_giros;
        double hvar = hsum2 / n_giros - hmean * hmean;
        double vm_giro = hvar / (hmean * hmean);

        // R_crivo (da Ponte): comparar com pseudo
        // Para pseudo: gerar Poisson na roda
        // Aproximação teórica: R_pseudo de Poisson puro na roda = 1
        // (pontos aleatórios nos spokes)
        double R_crivo = vm_gaps - 1.0; // vs Poisson

        double diff = vm_gaps - vm_giro;

        printf("  %-26s %10.6f %10.6f %+10.6f %+10.6f %8d\n",
               W.name, vm_gaps, vm_giro, diff, R_crivo, W.phi());
    }

    // ════════════════════════════════════════════════════
    // PARTE 2: Dispersão sqfree nos gaps (Relação Quadrado)
    // ════════════════════════════════════════════════════
    printf("\n── PARTE 2: Sqfree dentro dos gaps (P9 × escala) ──\n\n");

    // Para os primeiros 100K primos na janela, medir sqfree entre eles
    // Crivo de sqfree: marcar múltiplos de p²
    vector<bool> is_sqfree(seg_len, true);
    for (u32 p : sp) {
        u64 p2 = (u64)p * p;
        if (p2 > hi) break;
        u64 start = ((lo + p2 - 1) / p2) * p2;
        for (u64 j = start; j < hi; j += p2) is_sqfree[j - lo] = false;
    }

    // Contar sqfree global
    u64 total_sqfree = 0;
    for (u64 i = 0; i < seg_len; i++) if (is_sqfree[i]) total_sqfree++;
    double global_sqfree_density = (double)total_sqfree / seg_len;
    printf("  Densidade sqfree global na janela: %.6f (teórico 6/π² = %.6f)\n\n",
           global_sqfree_density, 6.0 / (M_PI * M_PI));

    // Medir sqfree por tamanho de gap
    printf("  %-6s %10s %10s %10s %10s\n",
           "Gap", "N_gaps", "Sqfree%", "Teórico%", "Ratio");
    printf("  %-6s %10s %10s %10s %10s\n",
           "──────", "──────────", "──────────", "──────────", "──────────");

    const double density_6pi2 = 6.0 / (M_PI * M_PI);

    for (int target_g = 2; target_g <= 40; target_g += 2) {
        u64 count = 0, sq_count = 0, total_interior = 0;
        for (u64 i = 1; i < primes.size(); i++) {
            int g = (int)(primes[i] - primes[i-1]);
            if (g != target_g) continue;
            count++;
            for (u64 n = primes[i-1]+1; n < primes[i]; n++) {
                total_interior++;
                if (is_sqfree[n - lo]) sq_count++;
            }
        }
        if (count < 100) continue;

        double sq_dens = (double)sq_count / total_interior;

        // Modelo teórico (P9): para cada primo q, endpoint constraints
        double correction = 1.0;
        int base_primes[] = {2,3,5,7,11,13};
        for (int q : base_primes) {
            // Resíduos proibidos para p: 0 e (-g mod q)
            int forbidden1 = 0;
            int forbidden2 = ((q - target_g % q) % q);
            int n_allowed = q - (forbidden1 == forbidden2 ? 1 : 2);
            if (n_allowed <= 0) { correction = 0; break; }

            double frac_zero = 0;
            for (int k = 1; k < target_g; k++) {
                int zc = 0;
                for (int r = 0; r < q; r++) {
                    if (r == forbidden1 || r == forbidden2) continue;
                    if ((r + k) % q == 0) zc++;
                }
                frac_zero += (double)zc / n_allowed;
            }
            frac_zero /= (target_g - 1);

            double cond = 1.0 - frac_zero / q;
            double uncond = 1.0 - 1.0 / ((double)q * q);
            correction *= cond / uncond;
        }
        double theoretical = density_6pi2 * correction;
        double ratio = sq_dens / theoretical;

        printf("  %-6d %10llu %10.6f %10.6f %10.6f\n",
               target_g, (unsigned long long)count, sq_dens, theoretical, ratio);
    }

    // ════════════════════════════════════════════════════
    // PARTE 3: A ponte — hiperplanos × sqfree × gaps
    // ════════════════════════════════════════════════════
    printf("\n── PARTE 3: Síntese — As 3 Frentes ──\n\n");

    // Os hiperplanos dos Contadores (primos q > 5 eliminando spokes)
    // criam a mesma estrutura que:
    // - a sub-dispersão Poisson (Ponte)
    // - a contaminação quadrática (Relação Quadrado)

    // Medir: autocorrelação gap-sqfree
    // Para cada primo p_i, calcular:
    //   g_i = p_{i+1} - p_i (gap)
    //   s_i = sqfree density in (p_i, p_{i+1})
    // Pearson(g, s)?

    double gs_sum_g = 0, gs_sum_s = 0, gs_sum_gs = 0;
    double gs_sum_g2 = 0, gs_sum_s2 = 0;
    u64 gs_n = 0;

    for (u64 i = 1; i < primes.size(); i++) {
        int g = (int)(primes[i] - primes[i-1]);
        if (g < 2 || g > 100) continue;
        int sq = 0;
        for (u64 n = primes[i-1]+1; n < primes[i]; n++)
            if (is_sqfree[n - lo]) sq++;
        double s = (double)sq / (g - 1);

        gs_sum_g += g; gs_sum_s += s;
        gs_sum_gs += g * s;
        gs_sum_g2 += g * g; gs_sum_s2 += s * s;
        gs_n++;
    }

    double mg = gs_sum_g / gs_n, ms = gs_sum_s / gs_n;
    double cov = gs_sum_gs / gs_n - mg * ms;
    double sg = sqrt(gs_sum_g2 / gs_n - mg * mg);
    double ss = sqrt(gs_sum_s2 / gs_n - ms * ms);
    double pearson = cov / (sg * ss);

    printf("  Pearson(gap, sqfree_density) = %+.6f\n", pearson);
    printf("  Interpretação: %s\n",
           pearson > 0.1 ? "gaps maiores → MAIS sqfree (P9 confirmado em escala)" :
           pearson < -0.1 ? "gaps maiores → MENOS sqfree (?)" :
           "correlação fraca ou nula");

    printf("\n  ═══════════════════════════════════════\n");
    printf("  VEREDICTO DE UNIFICAÇÃO:\n");
    printf("  ═══════════════════════════════════════\n\n");
    printf("  1. var/mean² dos gaps ≈ var/mean² dos primos/giro?\n");
    printf("     → Se sim: são DUAIS (mesma informação)\n\n");
    printf("  2. P9 (gap↔sqfree) vale em 10⁹?\n");
    printf("     → Se ratio ≈ 1.00: modelo teórico é universal\n\n");
    printf("  3. Decomposição por roda = cascata congelada?\n");
    printf("     → Se ΔR decresce com φ(W): confirmado\n");

    auto T1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
    return 0;
}
