// AUDITORIA: O viés δ>0 é REAL ou artefato aritmético?
//
// HIPÓTESE NULA: δ>0 é apenas erro de discretização.
//   Para q=2 e p ímpar, g par:
//     count(k divisível por 2) = g/2  (em g-1 posições)
//     rate = g/(2(g-1)) = 1/2 + 1/(2(g-1))
//     → δ_2 = +1/(2(g-1)) > 0 SEMPRE!
//
// AUDITORIA:
//   1. Calcular R_exato (contagem floor exata, não 1/q)
//   2. δ_aritmético = R_exato - Σ(1/q) (previsível, sem "seleção")
//   3. δ_seleção_real = R_medido - R_exato (o que sobra após correção)
//   4. δ_seleção_real é positivo? Negativo? Zero?
//
// g++ -O3 -march=native -std=c++17 auditoria_delta.cpp -o auditoria_delta.exe

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using u64=uint64_t; using u32=uint32_t;

int main() {
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  AUDITORIA: δ>0 é seleção real ou artefato aritmético?\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<int> primes;
    { vector<bool> s(100000,true); s[0]=s[1]=false;
      for(int i=2;i*i<100000;i++) if(s[i]) for(int j=i*i;j<100000;j+=i) s[j]=false;
      for(int i=2;i<100000;i++) if(s[i]) primes.push_back(i);
    }

    // Gaps recordes
    struct GapD { u64 p; int g; };
    GapD test_gaps[] = {
        {7,4},{23,6},{89,8},{113,14},{523,18},{887,20},{1129,22},
        {1327,34},{9551,36},{15683,44},{19609,52},{31397,72},
        {155921,86},{360653,96},{370261,112},{492113,114},
        {1349533,118},{1357201,132},{2010733,148},{4652353,154},
        {17051707,180},{20831323,210},{47326693,220},
        {122164747,222},{189695659,234},{191912783,248},
        {387096133,250},{436273009,282},
        {4302407359ULL,354},{10726904659ULL,382},
        {20678048297ULL,384},{22367084959ULL,394},
        {25056082087ULL,456},{42652618343ULL,464},
    };
    int N = sizeof(test_gaps)/sizeof(test_gaps[0]);

    printf("── PARTE 1: Decomposição do δ ──\n\n");
    printf("  Para cada gap [p, p+g], a redundância tem 3 componentes:\n");
    printf("    R_medido = Σ(1/q) + δ_aritm + δ_seleção\n");
    printf("    onde δ_aritm = previsão EXATA pelo resíduo p mod q\n\n");

    printf("  %-6s %18s %10s %10s %10s %10s %10s\n",
           "Gap", "p", "R_medido", "Σ(1/q)", "R_exato", "δ_aritm", "δ_seleção");
    printf("  %-6s %18s %10s %10s %10s %10s %10s\n",
           "──────", "──────────────────", "──────────", "──────────", "──────────", "──────────", "──────────");

    int n_sel_pos = 0, n_sel_neg = 0, n_sel_zero = 0;

    for (int gi = 0; gi < N; gi++) {
        u64 p = test_gaps[gi].p;
        int g = test_gaps[gi].g;
        int Q_cut = (int)sqrt((double)g) + 1;

        // R_medido: contagem real
        double R_meas = 0;
        for (int k = 1; k < g; k++)
            for (int q : primes) {
                if (q > Q_cut) break;
                if ((p + k) % q == 0) R_meas++;
            }
        R_meas /= (g - 1);

        // Σ(1/q): modelo ingênuo
        double sigma = 0;
        for (int q : primes) { if (q > Q_cut) break; sigma += 1.0 / q; }

        // R_exato: previsão exata pelo resíduo p mod q
        // Para cada q, sabemos p mod q, então sabemos EXATAMENTE
        // quantos k ∈ [1, g-1] satisfazem q | (p+k)
        double R_exact = 0;
        for (int q : primes) {
            if (q > Q_cut) break;
            int r = (int)(p % q);
            int k0 = (q - r) % q;  // menor k ≥ 0 com q|(p+k)
            if (k0 == 0) k0 = q;   // k > 0 (excluir k=0 = p)
            // Contar k ∈ [k0, g-1] com step q
            int count = 0;
            if (k0 < g) count = (g - 1 - k0) / q + 1;
            R_exact += (double)count / (g - 1);
        }

        double delta_aritm = R_exact - sigma;   // artefato aritmético
        double delta_sel = R_meas - R_exact;     // seleção REAL

        // Sanity check: R_meas deveria = R_exact
        // (ambos são contagem exata, a diferença deveria ser ~0)

        if (fabs(delta_sel) < 1e-10) n_sel_zero++;
        else if (delta_sel > 0) n_sel_pos++;
        else n_sel_neg++;

        printf("  %-6d %18llu %10.6f %10.6f %10.6f %+10.6f %+10.6f\n",
               g, (unsigned long long)p, R_meas, sigma, R_exact, delta_aritm, delta_sel);
    }

    printf("\n  ═══════════════════════════════════════════\n");
    printf("  VEREDICTO:\n");
    printf("  ═══════════════════════════════════════════\n\n");
    printf("  δ_seleção > 0: %d gaps\n", n_sel_pos);
    printf("  δ_seleção = 0: %d gaps\n", n_sel_zero);
    printf("  δ_seleção < 0: %d gaps\n\n", n_sel_neg);

    if (n_sel_zero == N) {
        printf("  ★ RESULTADO: R_medido ≡ R_exato\n");
        printf("    O viés δ>0 anterior era 100%% ARTEFATO ARITMÉTICO.\n");
        printf("    Não há seleção real — apenas discretização.\n");
        printf("    O δ = Σ [floor()/g - 1/q] é puramente determinístico.\n\n");
        printf("  CONSEQUÊNCIA: A conjectura de recuperar Cramér via δ→0\n");
        printf("  NÃO tem conteúdo de 'seleção'. δ→0 é simplesmente o\n");
        printf("  fato de que floor(x)/N → x/N quando N→∞.\n");
    } else {
        printf("  ★ RESULTADO: Há resíduo δ_seleção ≠ 0 em %d gaps\n",
               n_sel_pos + n_sel_neg);
        printf("    O viés tem componente aritmética + componente real.\n");
    }

    // ════════════════════════════════════════════
    // PARTE 2: O que δ_aritm nos diz?
    // ════════════════════════════════════════════
    printf("\n── PARTE 2: Anatomia de δ_aritm ──\n\n");

    printf("  Para q=2 com p ímpar e g par:\n");
    printf("    count = g/2 (de g-1 posições)\n");
    printf("    rate = g/(2(g-1)) = 1/2 + 1/(2(g-1))\n");
    printf("    δ_2 = +1/(2(g-1))\n\n");

    printf("  %-6s %10s %10s %10s\n",
           "Gap", "δ_2 real", "1/(2(g-1))", "Match?");
    for (int gi = 0; gi < N; gi++) {
        int g = test_gaps[gi].g;
        u64 p = test_gaps[gi].p;
        // δ_2 para q=2
        int r = (int)(p % 2);
        int k0 = (2 - r) % 2; if(k0==0) k0=2;
        int count = (k0 < g) ? (g-1-k0)/2 + 1 : 0;
        double rate = (double)count / (g-1);
        double delta_2_real = rate - 0.5;
        double delta_2_pred = 1.0 / (2.0 * (g - 1));

        printf("  %-6d %+10.6f %+10.6f %10s\n",
               g, delta_2_real, delta_2_pred,
               fabs(delta_2_real - delta_2_pred) < 1e-10 ? "✓" : "✗");
    }

    printf("\n  Se todos ✓: δ para q=2 é completamente explicado pela fórmula.\n");
    printf("  O viés 'misterioso' é simplesmente aritmética de piso.\n");

    // ════════════════════════════════════════════
    // PARTE 3: δ_aritm para gaps ALEATÓRIOS
    // ════════════════════════════════════════════
    printf("\n── PARTE 3: δ_aritm médio para gaps comuns vs recordes ──\n\n");

    // Crivo janela [10⁸, 10⁸+10⁶]
    u64 wlo=100000000, whi=101000000;
    u64 sq_lim = (u64)sqrt((double)whi)+2;
    vector<bool> is_p(sq_lim+1,true); is_p[0]=is_p[1]=false;
    for(u64 pp=2;pp*pp<=sq_lim;pp++) if(is_p[pp]) for(u64 m=pp*pp;m<=sq_lim;m+=pp) is_p[m]=false;
    vector<u32> sp;
    for(u64 pp=2;pp<=sq_lim;pp++) if(is_p[pp]) sp.push_back((u32)pp);

    u64 wlen=whi-wlo;
    vector<bool> sieve(wlen,true);
    for(u32 pp:sp){u64 start=((wlo+pp-1)/pp)*pp;if(start==(u64)pp)start+=pp;
        for(u64 j=start;j<whi;j+=pp)sieve[j-wlo]=false;}
    vector<u64> wp;
    for(u64 i=0;i<wlen;i++) if(sieve[i]) wp.push_back(wlo+i);

    // Medir δ_aritm por bucket de gap
    int buckets[] = {6, 12, 20, 40, 80, 999};
    double da_sum[6]={}, da_sum_signed[6]={};
    int da_cnt[6]={}, da_pos[6]={};

    for (int i=1;i<(int)wp.size();i++) {
        int g = (int)(wp[i]-wp[i-1]);
        if (g < 2) continue;
        u64 p = wp[i-1];
        int Q_cut = (int)sqrt((double)g)+1;

        double sigma=0, R_exact=0;
        for (int q:primes) {
            if(q>Q_cut) break;
            sigma += 1.0/q;
            int r=(int)(p%q);int k0=(q-r)%q;if(k0==0)k0=q;
            int count=(k0<g)?(g-1-k0)/q+1:0;
            R_exact += (double)count/(g-1);
        }
        double da = R_exact - sigma;

        int bi=0;
        for(bi=0;bi<5;bi++) if(g<=buckets[bi]) break;
        da_sum[bi] += fabs(da);
        da_sum_signed[bi] += da;
        da_cnt[bi]++;
        if(da>0) da_pos[bi]++;
    }

    printf("  %-12s %8s %12s %12s %8s\n",
           "Gap range", "Count", "|δ_aritm|", "δ_aritm", "δ>0%%");
    for (int bi=0;bi<6;bi++) {
        if(da_cnt[bi]==0) continue;
        int lo = bi>0?buckets[bi-1]+1:2;
        char label[32]; sprintf(label,"[%d,%d]",lo,buckets[bi]);
        printf("  %-12s %8d %+12.6f %+12.6f %8.1f%%\n",
               label, da_cnt[bi], da_sum[bi]/da_cnt[bi],
               da_sum_signed[bi]/da_cnt[bi],
               100.0*da_pos[bi]/da_cnt[bi]);
    }

    printf("\n  Se δ_aritm>0 para gaps comuns ≈ mesma taxa que recordes:\n");
    printf("  → viés é UNIVERSAL (aritmético), não específico de recordes\n");

    return 0;
}
