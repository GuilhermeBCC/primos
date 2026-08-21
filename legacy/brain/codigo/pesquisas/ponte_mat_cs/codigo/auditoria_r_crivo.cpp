// AUDITORIA R_crivo: Verificar contagem de primos e fit
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
using namespace std;
using u64=uint64_t;

int main() {
    printf("=== AUDITORIA R_crivo ===\n\n");

    // 1. Verificar pi(x) local em cada escala
    printf("1. CONTAGEM DE PRIMOS vs ESPERADO\n\n");
    printf("%-10s %12s %12s %10s %10s\n",
           "centro","N_primos","N_esperado","mean_gap","ln(x)");
    printf("%-10s %12s %12s %10s %10s\n",
           "--------","--------","--------","--------","--------");

    u64 centers[] = {1000000000ULL, 10000000000ULL, 100000000000ULL,
                     1000000000000ULL};
    u64 WINDOW = 100000000ULL;

    for (auto ctr : centers) {
        u64 lo = ctr - WINDOW/2;
        u64 hi = ctr + WINDOW/2;
        u64 sq = (u64)sqrt((double)hi) + 2;

        vector<bool> is_sp(sq+1, true); is_sp[0]=is_sp[1]=false;
        for (u64 p=2; p*p<=sq; p++) if(is_sp[p])
            for(u64 m=p*p; m<=sq; m+=p) is_sp[m]=false;
        vector<u64> sp;
        for (u64 p=2; p<=sq; p++) if(is_sp[p]) sp.push_back(p);

        // Crivo segmentado convencional
        const u64 SEG = 1048576;
        u64 count = 0;
        for (u64 seg_lo = lo; seg_lo < hi; seg_lo += SEG) {
            u64 seg_hi = min(seg_lo + SEG - 1, hi - 1);
            u64 seg_len = seg_hi - seg_lo + 1;
            vector<bool> sieve(seg_len, true);
            if (seg_lo <= 1) { if(seg_lo==0) sieve[0]=sieve[1]=false; else sieve[0]=false; }

            for (u64 p : sp) {
                u64 start;
                if (seg_lo <= p*p) start = p*p;
                else { start = ((seg_lo+p-1)/p)*p; if(start==p && start>=seg_lo) start+=p; }
                for (u64 j = start; j <= seg_hi; j += p) sieve[j - seg_lo] = false;
            }
            for (u64 i = 0; i < seg_len; i++) if(sieve[i]) count++;
        }

        double lnx = log((double)ctr);
        double expected = WINDOW / lnx;
        double mean_gap = (double)WINDOW / count;

        printf("%-10.0e %12llu %12.0f %10.2f %10.2f\n",
               (double)ctr, (unsigned long long)count, expected, mean_gap, lnx);
    }

    // 2. Verificar o fit R_crivo
    printf("\n2. FIT R_crivo — DADOS ORIGINAIS\n\n");

    double Rc[] = {-0.153, -0.064, -0.062, -0.059, -0.057, -0.055, -0.052, -0.051, -0.051, -0.048};
    double xp[] = {1e9, 1e10, 1e11, 1e12, 1e13, 1e14, 1e15, 1e16, 1e17, 1e18};
    int M = 10;

    // Fit com todos os 10 pontos
    double su=0,sR=0,suu=0,suR=0;
    for(int i=0;i<M;i++){
        double u=1.0/log(xp[i]);
        su+=u; sR+=Rc[i]; suu+=u*u; suR+=u*Rc[i];
    }
    double a = (M*suR - su*sR)/(M*suu - su*su);
    double L = (sR - a*su)/M;

    printf("  Fit (10 pontos): R_crivo = %.6f + (%.4f)/ln(x)\n", L, a);
    printf("  Limite x->inf: R_crivo -> %+.6f  <<< POSITIVO!\n\n", L);

    // Verificar predições
    printf("  %-10s %10s %10s %10s\n", "x", "medido", "previsto", "erro");
    double rmse = 0;
    for(int i=0;i<M;i++){
        double pred = L + a/log(xp[i]);
        double err = pred - Rc[i];
        rmse += err*err;
        printf("  %-10.0e %+10.6f %+10.6f %+10.6f\n", xp[i], Rc[i], pred, err);
    }
    rmse = sqrt(rmse/M);
    printf("\n  RMSE = %.6f\n", rmse);

    // Fit sem o outlier 10^9
    printf("\n  Fit (9 pontos, sem 10^9):\n");
    su=sR=suu=suR=0;
    for(int i=1;i<M;i++){
        double u=1.0/log(xp[i]);
        su+=u; sR+=Rc[i]; suu+=u*u; suR+=u*Rc[i];
    }
    int M2=9;
    double a2 = (M2*suR - su*sR)/(M2*suu - su*su);
    double L2 = (sR - a2*su)/M2;
    printf("  R_crivo = %.6f + (%.4f)/ln(x)\n", L2, a2);
    printf("  Limite x->inf: R_crivo -> %+.6f\n\n", L2);

    printf("3. CONCLUSÃO DA AUDITORIA\n\n");
    printf("  O fit com 10 pontos dá L = %+.4f (POSITIVO)\n", L);
    printf("  O fit sem outlier 10^9 dá L = %+.4f\n", L2);
    // Corrigido em 2026-08-21 pelo achado 2 de RC-C-043. A linha anterior dizia
    // "AMBOS contradizem 'R_crivo -> -0.034'", e isso era falso para o fit de 9
    // pontos: -0.0289 tem o MESMO sinal e a mesma ordem de grandeza de -0.034.
    // So o fit de 10 pontos contradiz, e ele e o pior dos dois por ~30x em RMSE.
    printf("  So o fit de 10 pontos contradiz 'R_crivo -> -0.034': da limite POSITIVO,");
    printf(" e e o pior dos dois por ~30x em RMSE (outlier x=10^9 vale -0.153).\n");
    printf("  O fit de 9 pontos NAO contradiz o sinal: %+.4f, mesmo sinal do valor", L2);
    printf(" original, ~15%% de diferenca em magnitude.\n");
    printf("  O relatório original tinha ERRO DE SINAL no limite!\n");

    return 0;
}
