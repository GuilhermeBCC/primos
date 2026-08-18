// conexao_teorica.cpp — disp_min = 1 - 6/π² ?
// 
// Hipótese: o piso de dispersão é a densidade NÃO-squarefree.
// 1 - 6/π² = 0.39207... vs disp_min medido ≈ 0.39
//
// Teste: computar S₂(d) e a dispersão predita pela pair correlation
// de Hardy-Littlewood, e verificar se o mínimo teórico é 1-6/π².
//
// g++ -O3 -march=native -std=c++17 -o conex conexao_teorica.cpp -lm

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using i64=long long;

const double PI=acos(-1.0);

int main(){
    const i64 LIMIT=100000000LL;
    printf("╔═══════════════════════════════════════════════════════════╗\n");
    printf("║  CONEXÃO TEÓRICA: disp_min = 1 - 6/π² ?                ║\n");
    printf("║  Piso de dispersão vs constantes da teoria dos números  ║\n");
    printf("╚═══════════════════════════════════════════════════════════╝\n\n");

    // Constantes candidatas
    double C2 = 0.6601618158; // Twin prime constant
    printf("  Constantes candidatas para disp_min ≈ 0.39:\n\n");
    printf("  1 - 6/π²         = %.6f  (dens. não-squarefree)\n", 1-6/(PI*PI));
    printf("  1 - 2C₂          = %.6f  (1 - 2×twin prime const)\n", 1-2*C2);
    printf("  2C₂ - 1          = %.6f  \n", 2*C2-1);
    printf("  1 - C₂           = %.6f  \n", 1-C2);
    printf("  6/π² - C₂        = %.6f  \n", 6/(PI*PI)-C2);
    printf("  C₂²              = %.6f  \n", C2*C2);
    printf("  1/e              = %.6f  \n", 1/exp(1.0));
    printf("  Medido (média)   ≈ 0.3864\n\n");

    // Crivo
    vector<bool> is_p(LIMIT+1,true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    // ── PARTE 1: Computar S₂(d) via Hardy-Littlewood ──
    printf("── PARTE 1: Singular Series S₂(d) ──\n\n");
    
    // S₂(d) = 0 se d ímpar
    // S₂(d) = 2C₂ × ∏_{p|d, p≥3} (p-1)/(p-2) se d par
    
    const int MAXD = 100000;
    vector<double> S2(MAXD+1, 0);
    
    // SPF para computar fatores
    vector<int> spf(MAXD+1, 0);
    for(int i=2;i<=MAXD;i++) if(!spf[i])
        for(int j=i;j<=MAXD;j+=i) if(!spf[j]) spf[j]=i;
    
    for(int d=2; d<=MAXD; d+=2){
        double prod = 2*C2;
        int dd = d;
        vector<int> factors;
        while(dd > 1){
            int p = spf[dd];
            if(p >= 3 && (factors.empty() || factors.back()!=p))
                factors.push_back(p);
            while(dd%p==0) dd/=p;
        }
        for(int p : factors)
            prod *= (double)(p-1)/(p-2);
        S2[d] = prod;
    }
    
    // Verificar média de S₂
    double avg_s2_even=0; int cnt_even=0;
    for(int d=2;d<=MAXD;d+=2){avg_s2_even+=S2[d];cnt_even++;}
    avg_s2_even/=cnt_even;
    printf("  〈S₂(d)〉_{d par} = %.6f (para d ≤ %d)\n", avg_s2_even, MAXD);
    printf("  Esperado ≈ 1 (pela simetria da série singular)\n\n");
    
    // Exemplos
    printf("  d    S₂(d)\n");
    int exs[]={2,4,6,8,10,12,14,16,18,20,24,30,60,210,2310};
    for(int d:exs) if(d<=MAXD)
        printf("  %-6d %.4f\n", d, S2[d]);
    
    // ── PARTE 2: Dispersão predita pela pair correlation ──
    printf("\n── PARTE 2: Dispersão teórica vs medida ──\n\n");
    
    // disp(H,X) = 1 + (2/(H·ln(X))) × Σ_{d=1}^{H-1} (H-d)(S₂(d)-1)
    auto disp_HL = [&](int H, double lnX) -> double {
        if(H > MAXD) return -1;
        double sum = 0;
        for(int d=1; d<H; d++)
            sum += (double)(H-d) * (S2[d] - 1.0);
        return 1.0 + 2.0 * sum / ((double)H * lnX);
    };
    
    auto disp_meas = [&](i64 H, i64 lo, i64 hi) -> double {
        int nw = min((int)((hi-lo)/H), 30000);
        if(nw<40) return -1;
        vector<int>c(nw);
        for(int i=0;i<nw;i++){
            i64 a=lo+(i64)i*H,b=a+H;int ct=0;
            for(i64 n=max(a,(i64)2);n<b&&n<=LIMIT;n++)if(is_p[n])ct++;
            c[i]=ct;
        }
        double m=0;for(auto x:c)m+=x;m/=nw;
        if(m<2)return -1;
        double v=0;for(auto x:c)v+=(x-m)*(x-m);v/=nw;
        return v/m;
    };
    
    // Comparar para X ∈ [50M, 70M]
    double lnX = log(60e6);
    printf("  X ≈ 60M, ln(X) = %.2f\n\n", lnX);
    printf("  %-8s %-12s %-12s %-10s\n", "H", "disp_HL", "disp_medida", "erro");
    printf("  %-8s %-12s %-12s %-10s\n","────────","────────────","────────────","──────────");
    
    int Hs[]={100,200,500,1000,2000,5000,10000,20000,50000};
    for(int h:Hs){
        double dhl = disp_HL(h, lnX);
        double dme = disp_meas(h, 50000000, 70000000);
        if(dhl<0||dme<0) continue;
        printf("  %-8d %-12.4f %-12.4f %-+10.1f%%\n",
               h, dhl, dme, (dme-dhl)/dhl*100);
    }
    
    // ── PARTE 3: Mínimo teórico da dispersão HL ──
    printf("\n── PARTE 3: Mínimo teórico de disp_HL(H) ──\n\n");
    
    for(double lx : {15.0, 16.0, 17.0, 18.0, 19.0, 20.0}){
        double best = 999; int best_h=0;
        for(int h=50; h<=MAXD && h<90000; h+=10){
            double d = disp_HL(h, lx);
            if(d>0 && d<best){best=d;best_h=h;}
        }
        printf("  ln(X)=%.1f: H_min=%5d, disp_min=%.4f", lx, best_h, best);
        printf("  (1-6/π²=%.4f, diff=%.4f)\n", 1-6/(PI*PI), best-1+6/(PI*PI));
    }
    
    // ── PARTE 4: Decomposição — contribuição par vs ímpar ──
    printf("\n── PARTE 4: Decomposição par/ímpar ──\n\n");
    
    int H = 10000;
    double sum_odd=0, sum_even=0;
    for(int d=1;d<H;d++){
        double contrib = (double)(H-d) * (S2[d]-1.0);
        if(d%2==0) sum_even += contrib;
        else sum_odd += contrib;
    }
    printf("  H = %d\n", H);
    printf("  Σ contribuição d ímpar:  %.1f (S₂=0, cada d dá -(H-d))\n", sum_odd);
    printf("  Σ contribuição d par:    %.1f (S₂>0, parcialmente cancela)\n", sum_even);
    printf("  Ratio |even/odd|:        %.4f\n", fabs(sum_even/sum_odd));
    printf("  Total:                   %.1f\n", sum_odd+sum_even);
    printf("  disp = 1 + 2×%.1f/(%.0f×%.2f) = %.4f\n",
           sum_odd+sum_even, (double)H, lnX,
           1.0 + 2*(sum_odd+sum_even)/(H*lnX));
    
    // Contribuição ímpar exata: Σ_{d odd,d<H} -(H-d) = -H×H/4 + H/4
    double exact_odd = 0;
    for(int d=1;d<H;d+=2) exact_odd += -(H-d);
    printf("\n  Σ ímpar exata = %.0f ≈ -H²/4 = %.0f\n", exact_odd, -(double)H*H/4);
    
    // ── PARTE 5: Teste direto da hipótese 1-6/π² ──
    printf("\n── PARTE 5: Teste direto — medição fina de disp_min ──\n\n");
    
    struct{i64 lo,hi;} ranges[]={
        {10000000,20000000},
        {20000000,40000000},
        {40000000,60000000},
        {60000000,80000000},
        {80000000,100000000},
    };
    
    double target = 1.0 - 6.0/(PI*PI);
    printf("  Alvo: 1 - 6/π² = %.6f\n\n", target);
    printf("  %-14s %-10s %-10s %-10s\n","Faixa","disp_min","alvo","erro");
    printf("  %-14s %-10s %-10s %-10s\n","──────────────","──────────","──────────","──────────");
    
    double sum_dmin=0; int ndmin=0;
    for(auto&rng:ranges){
        double best=999;
        for(int h=500;h<=80000;h+=(h<5000?100:500)){
            double d=disp_meas(h,rng.lo,rng.hi);
            if(d>0&&d<best) best=d;
        }
        printf("  [%lldM,%lldM] %*s%-10.4f %-10.4f %-+10.1f%%\n",
               rng.lo/1000000,rng.hi/1000000,(int)(12-6),"",
               best, target, (best-target)/target*100);
        sum_dmin+=best;ndmin++;
    }
    double avg_dmin=sum_dmin/ndmin;
    
    printf("\n  Média medida:  %.4f\n", avg_dmin);
    printf("  1 - 6/π²:     %.4f\n", target);
    printf("  Erro:          %.1f%%\n", (avg_dmin-target)/target*100);
    
    if(fabs(avg_dmin-target)/target < 0.05)
        printf("\n  ✅ CONCORDÂNCIA < 5%%: disp_min ≈ 1 - 6/π²!\n");
    else if(fabs(avg_dmin-target)/target < 0.15)
        printf("\n  ⚠️ Próximo mas não exato (5-15%%). Pode ser coincidência.\n");
    else
        printf("\n  ❌ Descartado: erro > 15%%.\n");
    
    printf("\n  SIGNIFICADO se verdadeiro:\n");
    printf("  6/π² = densidade squarefree = ∏(1-1/p²)\n");
    printf("  1-6/π² = fração de números com fator quadrado\n");
    printf("  → O piso de flutuação dos primos viria da\n");
    printf("    'contaminação' pelos compostos não-squarefree.\n");
    printf("  → Conexão com dominios_primoriais_amplos:\n");
    printf("    residual = gaps + hiperplanos + carries + p²\n");
    
    return 0;
}
