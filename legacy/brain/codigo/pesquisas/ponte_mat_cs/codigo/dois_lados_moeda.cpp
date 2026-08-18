// dois_lados_moeda.cpp — Os zeros de ζ(s) e o CRT são o MESMO fenômeno?
//
// TESE: A fórmula de Goldston-Montgomery (1987, via zeros) prediz:
//   disp(H, X) = Var/Mean = log(X/H) / log(X) = 1 - log(H)/log(X)
// Se verdade: dispersão é SEMPRE sub-Poisson a X fixo, para todo H.
//
// A estrutura CRT (primorial) também produz sub-Poisson.
// Se os dados CONCORDAM com a fórmula de GM, então:
//   CRT = zeros de ζ(s) (dois lados da mesma moeda)
//
// PREVISÃO FORTE: disp(H) = 1 - ln(H)/ln(X) [monotonicamente decrescente]
//
// g++ -O3 -march=native -std=c++17 -o moeda dois_lados_moeda.cpp -lm

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using i64=long long;

int main(){
    const i64 LIMIT=100000000LL;
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  DOIS LADOS DA MESMA MOEDA                                     ║\n");
    printf("║  Zeros de ζ(s) × Estrutura CRT → São equivalentes?             ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    // Crivo
    vector<bool> is_p(LIMIT+1, true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    auto dispersion = [&](i64 H, i64 X_lo, i64 X_hi) -> double {
        int nwin = (int)((X_hi - X_lo) / H);
        if(nwin < 30) return -1;
        nwin = min(nwin, 40000);
        vector<int> counts(nwin);
        for(int i=0;i<nwin;i++){
            i64 lo=X_lo+(i64)i*H, hi=lo+H;
            int c=0;
            for(i64 n=max(lo,(i64)2);n<hi&&n<=LIMIT;n++)
                if(is_p[n]) c++;
            counts[i]=c;
        }
        double mean=0; for(auto c:counts)mean+=c; mean/=nwin;
        if(mean<1) return -1;
        double var=0; for(auto c:counts) var+=(c-mean)*(c-mean); var/=nwin;
        return var/mean;
    };

    // ══════════════════════════════════════════════════════════════
    // PARTE 1: disp(H) a X fixo — comparar com Goldston-Montgomery
    // ══════════════════════════════════════════════════════════════
    
    struct {i64 lo,hi; const char* name; double lnX;} faixas[] = {
        {50000000, 70000000, "[50M,70M]", log(60e6)},
        {70000000, 90000000, "[70M,90M]", log(80e6)},
        {30000000, 50000000, "[30M,50M]", log(40e6)},
        {10000000, 30000000, "[10M,30M]", log(20e6)},
    };

    for(auto& fx : faixas){
        printf("── Faixa %s (ln X = %.2f) ──\n\n", fx.name, fx.lnX);
        printf("  %-8s %-10s %-12s %-10s %-10s\n",
               "H", "disp_med", "GM_previsto", "erro", "nota");
        printf("  %-8s %-10s %-12s %-10s %-10s\n",
               "────────","──────────","────────────","──────────","──────────");
        
        int Hs[] = {30, 100, 210, 500, 1000, 2310, 5000, 10000, 
                    30000, 50000, 100000, 200000, 500000, 1000000};
        
        double sum_err2 = 0;
        int n_pts = 0;
        
        for(int h : Hs){
            double d = dispersion(h, fx.lo, fx.hi);
            if(d < 0) continue;
            
            // Goldston-Montgomery prediction: disp = log(X/H)/log(X)
            double X_mid = (fx.lo + fx.hi) / 2.0;
            double gm = log(X_mid / h) / log(X_mid);
            double err = (d - gm) / gm * 100;
            
            const char* nota = "";
            if(h == 210) nota = "P₇#";
            else if(h == 2310) nota = "P₁₁#";
            else if(h == 30030) nota = "P₁₃#";
            
            printf("  %-8d %-10.4f %-12.4f %-+10.1f%% %s\n",
                   h, d, gm, err, nota);
            
            sum_err2 += err*err;
            n_pts++;
        }
        double rmse = sqrt(sum_err2/n_pts);
        printf("\n  RMSE = %.1f%%\n\n", rmse);
    }

    // ══════════════════════════════════════════════════════════════
    // PARTE 2: Buscar a fórmula EXATA (fit empírico)
    // ══════════════════════════════════════════════════════════════
    printf("── PARTE 2: Fit empírico de disp(H, X) ──\n\n");
    
    // Collect all data points
    struct DataPt {double lnH; double lnX; double disp;};
    vector<DataPt> pts;
    
    for(auto& fx : faixas){
        int Hs[] = {100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000};
        double X_mid = (fx.lo + fx.hi) / 2.0;
        for(int h : Hs){
            double d = dispersion(h, fx.lo, fx.hi);
            if(d < 0) continue;
            pts.push_back({log((double)h), log(X_mid), d});
        }
    }
    
    // Fit: disp = a + b·ln(H)/ln(X) + c·ln(H)²/ln(X)²
    // Try simple: disp = A - B·ln(H)/ln(X)
    if(!pts.empty()){
        double sx=0,sy=0,sxy=0,sx2=0;
        int n=(int)pts.size();
        for(auto&p:pts){
            double x=p.lnH/p.lnX;
            sx+=x; sy+=p.disp; sxy+=x*p.disp; sx2+=x*x;
        }
        double B = (n*sxy-sx*sy)/(n*sx2-sx*sx);
        double A = (sy-B*sx)/n;
        
        // R²
        double my=sy/n, ss_tot=0, ss_res=0;
        for(auto&p:pts){
            double x=p.lnH/p.lnX;
            double pred=A+B*x;
            ss_res+=(p.disp-pred)*(p.disp-pred);
            ss_tot+=(p.disp-my)*(p.disp-my);
        }
        double r2=1.0-ss_res/ss_tot;
        
        printf("  Fit linear: disp = %.4f + (%.4f) × ln(H)/ln(X)\n", A, B);
        printf("  R² = %.6f\n", r2);
        printf("  Goldston-Montgomery prediz: disp = 1 + (-1) × ln(H)/ln(X)\n");
        printf("  Diferença: intercepto %.4f vs 1.0, slope %.4f vs -1.0\n\n", A, B);
        
        if(fabs(B+1.0) < 0.15 && fabs(A-1.0) < 0.15)
            printf("  ✅ CONCORDÂNCIA com Goldston-Montgomery!\n");
        else
            printf("  ⚠️ Desvio significativo — a fórmula precisa de correção.\n");
        
        // Try with correction: disp = A + B·r + C·r² where r = ln(H)/ln(X)
        // (Quadratic fit)
        double s1=0,s2=0,s3=0,s4=0,sy1=0,sy2=0;
        for(auto&p:pts){
            double r=p.lnH/p.lnX;
            s1+=r;s2+=r*r;s3+=r*r*r;s4+=r*r*r*r;
            sy1+=p.disp*r;sy2+=p.disp*r*r;
        }
        // Solve 3x3 system... just use simple iteration
        // Actually let me try: disp = A·(1 - (ln H / ln X)^α)
        // Power law fit
        printf("\n  Fit alternativo: disp = A·(ln(X/H)/ln(X))^α\n");
        // For each point: disp/A = (1 - lnH/lnX)^α
        // log(disp) = log(A) + α·log(1 - lnH/lnX)
        double sx3=0,sy3=0,sxy3=0,sx23=0;
        int n3=0;
        for(auto&p:pts){
            double ratio = 1.0 - p.lnH/p.lnX;
            if(ratio <= 0.01) continue;
            double lx=log(ratio), ly=log(p.disp);
            sx3+=lx;sy3+=ly;sxy3+=lx*ly;sx23+=lx*lx;
            n3++;
        }
        if(n3>3){
            double alpha3=(n3*sxy3-sx3*sy3)/(n3*sx23-sx3*sx3);
            double A3=exp((sy3-alpha3*sx3)/n3);
            printf("  → disp = %.4f × (ln(X/H)/ln(X))^{%.4f}\n", A3, alpha3);
            printf("  GM puro: A=1, α=1. Medido: A=%.3f, α=%.3f\n", A3, alpha3);
        }
    }

    // ══════════════════════════════════════════════════════════════
    // PARTE 3: disp(H) é MONOTONICAMENTE DECRESCENTE a X fixo?
    // ══════════════════════════════════════════════════════════════
    printf("\n── PARTE 3: Monotonicidade de disp(H) a X fixo ──\n\n");
    
    // [50M, 70M] only — very clean
    printf("  X ∈ [50M, 70M], ln(X) = 17.91\n\n");
    printf("  %-8s %-10s %-10s %-12s\n", "H", "disp", "Δdisp", "monotônico?");
    printf("  %-8s %-10s %-10s %-12s\n", "────────","──────────","──────────","────────────");
    
    double prev_d = 999;
    bool all_mono = true;
    int Hseq[] = {50,100,200,300,500,700,1000,1500,2000,2310,3000,5000,
                  7000,10000,15000,20000,30000,50000,70000,100000,150000,
                  200000,300000,500000,700000,1000000};
    for(int h : Hseq){
        double d = dispersion(h, 50000000, 70000000);
        if(d < 0) continue;
        double delta = d - prev_d;
        bool mono = (d <= prev_d + 0.001);
        if(!mono && prev_d < 900) all_mono = false;
        
        printf("  %-8d %-10.4f %-+10.4f %s\n",
               h, d, (prev_d<900)?delta:0.0,
               (prev_d<900)?(mono?"  ✓":"  ✗ NÃO-MONO"):"");
        prev_d = d;
    }
    printf("\n  Conclusão: %s\n",
           all_mono ? "✅ MONOTONICAMENTE DECRESCENTE — confirma GM" :
                      "⚠️ Não-monotônico — desvio de GM");

    // ══════════════════════════════════════════════════════════════
    // PARTE 4: O diagnóstico final
    // ══════════════════════════════════════════════════════════════
    printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║                 DIAGNÓSTICO: DOIS LADOS                        ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                ║\n");
    printf("║  LADO ESPECTRAL (zeros):                                       ║\n");
    printf("║    Goldston-Montgomery: disp = ln(X/H)/ln(X)                   ║\n");
    printf("║    Deduzida dos ZEROS de ζ(s) + pair correlation               ║\n");
    printf("║    Resultado: sub-Poisson para TODO H < X                      ║\n");
    printf("║                                                                ║\n");
    printf("║  LADO ALGÉBRICO (CRT):                                        ║\n");
    printf("║    Hiperplanos primoriais: compostos = ∪ H_p                   ║\n");
    printf("║    Decorrelação CRT: somas de caracteres Gaussianas            ║\n");
    printf("║    Resultado: sub-Poisson medido computacionalmente            ║\n");
    printf("║                                                                ║\n");
    printf("║  SE os dois lados CONCORDAM quantitativamente,                 ║\n");
    printf("║  então a estrutura CRT e os zeros de ζ(s) são                  ║\n");
    printf("║  manifestações EQUIVALENTES da mesma realidade.                ║\n");
    printf("║                                                                ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");
    
    return 0;
}
