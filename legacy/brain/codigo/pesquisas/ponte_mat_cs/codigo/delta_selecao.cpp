// δ_SELEÇÃO: cresce, decresce ou estabiliza?
// Se δ → 0 com g → gaps marginais → suporta Cramér forte
// Se δ → constante → gaps confortáveis → Cramér pode ser melhorado
// Se δ cresce → gaps ficam mais robustos → contradiz Cramér
//
// Também: medir δ para gaps NÃO-recordes para controle
//
// g++ -O3 -march=native -std=c++17 delta_selecao.cpp -o delta_selecao.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  δ_SELEÇÃO: Evolução do Viés com Escala\n");
    printf("  Pode a redundância CRT prever o bound de Cramér?\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Primos
    vector<int> primes;
    { vector<bool> s(100000,true); s[0]=s[1]=false;
      for(int i=2;i*i<100000;i++) if(s[i]) for(int j=i*i;j<100000;j+=i) s[j]=false;
      for(int i=2;i<100000;i++) if(s[i]) primes.push_back(i);
    }

    // Crivo segmentado até 10⁹
    const u64 LIMIT = 1000000000ULL;
    u64 sq = (u64)sqrt((double)LIMIT)+2;
    vector<bool> is_p(sq+1,true); is_p[0]=is_p[1]=false;
    for(u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for(u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);

    // Coletar TODOS os gaps (não só recordes) em janelas
    // Janela 1: [10⁶, 2×10⁶]  — escala 10⁶
    // Janela 2: [10⁷, 2×10⁷]  — escala 10⁷
    // Janela 3: [10⁸, 2×10⁸]  — escala 10⁸
    // Janela 4: [5×10⁸, 6×10⁸] — escala ~10⁹

    struct Window { u64 lo, hi; const char* name; };
    Window windows[] = {
        {1000000, 2000000, "10^6"},
        {10000000, 20000000, "10^7"},
        {100000000, 200000000, "10^8"},
        {500000000, 600000000, "~10^9"},
    };

    printf("── PARTE 1: δ por escala e tamanho de gap ──\n\n");

    for (int wi = 0; wi < 4; wi++) {
        auto& W = windows[wi];
        printf("  Escala %s [%llu, %llu]\n", W.name,
               (unsigned long long)W.lo, (unsigned long long)W.hi);

        // Crivo
        u64 seg_len = W.hi - W.lo;
        vector<bool> sieve(seg_len, true);
        for (u32 p : sp) {
            u64 start = ((W.lo+p-1)/p)*p;
            if(start==(u64)p) start+=p;
            for(u64 j=start;j<W.hi;j+=p) sieve[j-W.lo]=false;
        }
        vector<u64> win_primes;
        for (u64 i=0;i<seg_len;i++) if(sieve[i]) win_primes.push_back(W.lo+i);

        // Medir gaps
        struct GapInfo { u64 p; int g; double delta; };

        // Categorias de gaps
        int buckets[] = {2, 6, 12, 20, 30, 50, 80, 120, 200, 999};
        int n_buckets = 10;
        double delta_sum[10] = {}, delta_min[10], delta_max[10];
        int delta_count[10] = {};
        int delta_positive[10] = {};
        for (int i = 0; i < n_buckets; i++) { delta_min[i]=1e9; delta_max[i]=-1e9; }

        for (int i = 1; i < (int)win_primes.size(); i++) {
            int g = (int)(win_primes[i] - win_primes[i-1]);
            if (g < 2) continue;
            u64 p = win_primes[i-1];

            int Q_cut = (int)sqrt((double)g) + 1;
            if (Q_cut < 2) Q_cut = 2;

            // R_medido
            double R_meas = 0;
            for (int k = 1; k < g; k++) {
                for (int q : primes) {
                    if (q > Q_cut) break;
                    if ((p + k) % q == 0) R_meas++;
                }
            }
            R_meas /= (g - 1);

            // Σ(1/q)
            double sigma = 0;
            for (int q : primes) {
                if (q > Q_cut) break;
                sigma += 1.0 / q;
            }

            double delta = R_meas - sigma;

            // Bucket
            int bi = 0;
            for (bi = 0; bi < n_buckets-1; bi++)
                if (g <= buckets[bi]) break;

            delta_sum[bi] += delta;
            delta_count[bi]++;
            if (delta > 0) delta_positive[bi]++;
            if (delta < delta_min[bi]) delta_min[bi] = delta;
            if (delta > delta_max[bi]) delta_max[bi] = delta;
        }

        printf("  %-12s %8s %10s %10s %10s %8s\n",
               "Gap range", "Count", "δ médio", "δ min", "δ max", "δ>0 %%");
        for (int bi = 0; bi < n_buckets; bi++) {
            if (delta_count[bi] == 0) continue;
            double avg = delta_sum[bi] / delta_count[bi];
            int prev = bi > 0 ? buckets[bi-1]+1 : 2;
            char label[32];
            sprintf(label, "[%d,%d]", prev, buckets[bi]);
            printf("  %-12s %8d %+10.5f %+10.5f %+10.5f %8.1f%%\n",
                   label, delta_count[bi], avg, delta_min[bi], delta_max[bi],
                   100.0 * delta_positive[bi] / delta_count[bi]);
        }

        // Gap maximal desta janela
        int max_g = 0;
        u64 max_p = 0;
        for (int i = 1; i < (int)win_primes.size(); i++) {
            int g = (int)(win_primes[i] - win_primes[i-1]);
            if (g > max_g) { max_g = g; max_p = win_primes[i-1]; }
        }
        // δ do gap maximal
        int Q_cut = (int)sqrt((double)max_g)+1;
        double R_max = 0;
        for (int k=1;k<max_g;k++)
            for(int q:primes){if(q>Q_cut)break;if((max_p+k)%q==0)R_max++;}
        R_max /= (max_g-1);
        double sigma_max = 0;
        for(int q:primes){if(q>Q_cut)break;sigma_max+=1.0/q;}
        double delta_max_gap = R_max - sigma_max;

        printf("  → Gap MÁXIMO: %d (p=%llu) δ=%+.5f G/(lnp)²=%.4f\n\n",
               max_g, (unsigned long long)max_p, delta_max_gap,
               (double)max_g / (log((double)max_p)*log((double)max_p)));
    }

    // ══════════════════════════════════════════════
    // PARTE 2: δ vs G/(ln p)² — correlação?
    // ══════════════════════════════════════════════
    printf("── PARTE 2: δ vs G/(ln p)² — Existe Correlação? ──\n\n");

    // Usar gaps recordes + gaps de 10¹¹
    struct GapD { u64 p; int g; };
    GapD test_gaps[] = {
        {887,20},{1327,34},{9551,36},{19609,52},{31397,72},
        {155921,86},{360653,96},{370261,112},{492113,114},
        {1349533,118},{1357201,132},{2010733,148},{4652353,154},
        {17051707,180},{20831323,210},{47326693,220},
        {122164747,222},{189695659,234},{191912783,248},
        {387096133,250},{436273009,282},
        {4302407359ULL,354},{10726904659ULL,382},
        {20678048297ULL,384},{22367084959ULL,394},
        {25056082087ULL,456},{42652618343ULL,464},
    };

    printf("  %-6s %8s %10s %10s %10s\n",
           "Gap", "G/(lnp)²", "δ", "R_meas", "Σ(1/q)");

    double sum_xy=0, sum_x=0, sum_y=0, sum_x2=0, sum_y2=0;
    int nn = 0;

    for (auto& tg : test_gaps) {
        u64 p = tg.p; int g = tg.g;
        int Q_cut = (int)sqrt((double)g)+1;
        double R_m=0;
        for(int k=1;k<g;k++)
            for(int q:primes){if(q>Q_cut)break;if((p+k)%q==0)R_m++;}
        R_m /= (g-1);
        double sigma=0;
        for(int q:primes){if(q>Q_cut)break;sigma+=1.0/q;}
        double delta = R_m - sigma;
        double lnp = log((double)p);
        double cramer = (double)g / (lnp*lnp);

        printf("  %-6d %8.4f %+10.5f %10.4f %10.4f\n",
               g, cramer, delta, R_m, sigma);

        sum_xy += cramer*delta;
        sum_x += cramer; sum_y += delta;
        sum_x2 += cramer*cramer; sum_y2 += delta*delta;
        nn++;
    }

    double pearson = (nn*sum_xy - sum_x*sum_y) /
        (sqrt(nn*sum_x2-sum_x*sum_x) * sqrt(nn*sum_y2-sum_y*sum_y));

    printf("\n  Pearson(G/(lnp)², δ) = %+.4f\n", pearson);
    printf("  %s\n",
           fabs(pearson) < 0.2 ? "FRACA: δ e Cramér ratio são independentes" :
           pearson > 0 ? "POSITIVA: gaps mais extremos são mais redundantes" :
           "NEGATIVA: gaps mais extremos são mais magros");

    // ══════════════════════════════════════════════
    // PARTE 3: Pode δ prever se gap é recorde?
    // ══════════════════════════════════════════════
    printf("\n── PARTE 3: δ Médio — Recordes vs Comuns ──\n\n");

    // Na escala 10⁸, medir δ de gaps 50-80 que são recordes vs não-recordes
    u64 wlo = 100000000, whi = 200000000;
    u64 wlen = whi - wlo;
    vector<bool> sv(wlen, true);
    for(u32 p:sp){u64 start=((wlo+p-1)/p)*p;if(start==(u64)p)start+=p;
        for(u64 j=start;j<whi;j+=p)sv[j-wlo]=false;}
    vector<u64> wp;
    for(u64 i=0;i<wlen;i++) if(sv[i]) wp.push_back(wlo+i);

    // Todos os gaps 60-120
    double sum_delta_big = 0, sum_delta_med = 0, sum_delta_small = 0;
    int cnt_big=0, cnt_med=0, cnt_small=0;

    for (int i=1;i<(int)wp.size();i++) {
        int g = (int)(wp[i]-wp[i-1]);
        if (g < 10) continue;
        u64 p = wp[i-1];
        int Q_cut = (int)sqrt((double)g)+1;
        double R_m=0;
        for(int k=1;k<g;k++)
            for(int q:primes){if(q>Q_cut)break;if((p+k)%q==0)R_m++;}
        R_m /= (g-1);
        double sigma=0;
        for(int q:primes){if(q>Q_cut)break;sigma+=1.0/q;}
        double delta = R_m - sigma;

        if (g >= 80) { sum_delta_big += delta; cnt_big++; }
        else if (g >= 40) { sum_delta_med += delta; cnt_med++; }
        else { sum_delta_small += delta; cnt_small++; }
    }

    printf("  %-16s %8s %10s\n", "Categoria", "Count", "δ médio");
    printf("  %-16s %8d %+10.5f\n", "Gaps grandes 80+", cnt_big, cnt_big?sum_delta_big/cnt_big:0);
    printf("  %-16s %8d %+10.5f\n", "Gaps médios 40-79", cnt_med, cnt_med?sum_delta_med/cnt_med:0);
    printf("  %-16s %8d %+10.5f\n", "Gaps pequenos <40", cnt_small, cnt_small?sum_delta_small/cnt_small:0);

    printf("\n  Se δ(grandes) > δ(pequenos): gaps grandes são sistematicamente mais redundantes\n");
    printf("  Isso confirmaria que a seleção de sobrevivência CRESCE com g\n");

    return 0;
}
