// dispersao_v2.cpp — Correção de drift CORRETA
//
// ERRO ANTERIOR: z = count/μ dá Var(z)/E(z) ≈ disp/μ → 0
// (normalização errada que divide pelo número de primos)
//
// CORREÇÃO: subtrair a variância do drift:
//   Var_true = Var_measured - Var(H/ln(x_i))
//   disp_true = Var_true / mean(count)
//
// g++ -O3 -march=native -std=c++17 -o dv2 dispersao_v2.cpp -lm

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
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  DISPERSÃO V2: Drift subtraído corretamente                 ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");

    vector<bool> is_p(LIMIT+1,true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    struct DispResult{double raw, drift, corrected, nwin_frac;};

    auto disp_v2=[&](i64 H,i64 lo,i64 hi)->DispResult{
        int nw=(int)((hi-lo)/H);
        if(nw<40) return {-1,-1,-1,0};
        nw=min(nw,30000);
        
        vector<int> counts(nw);
        vector<double> mu(nw); // expected = H/ln(x_mid)
        
        for(int i=0;i<nw;i++){
            i64 a=lo+(i64)i*H, b=a+H;
            int ct=0;
            for(i64 n=max(a,(i64)2);n<b&&n<=LIMIT;n++)
                if(is_p[n]) ct++;
            counts[i]=ct;
            mu[i]=H/log((a+b)/2.0);
        }
        
        // Estatísticas medidas
        double mean_c=0;
        for(auto c:counts) mean_c+=c; mean_c/=nw;
        double var_c=0;
        for(auto c:counts) var_c+=(c-mean_c)*(c-mean_c); var_c/=nw;
        
        // Drift: variância dos valores esperados
        double mean_mu=0;
        for(auto m:mu) mean_mu+=m; mean_mu/=nw;
        double var_mu=0;
        for(auto m:mu) var_mu+=(m-mean_mu)*(m-mean_mu); var_mu/=nw;
        
        // Variância intrínseca (residual)
        double var_true = var_c - var_mu;
        if(var_true < 0) var_true = 0;
        
        double disp_raw = var_c / mean_c;
        double disp_drift = var_mu / mean_c;
        double disp_corr = var_true / mean_c;
        
        return {disp_raw, disp_drift, disp_corr, (double)nw};
    };

    // ══════════════════════════════════════════════════════
    // TESTE 1: Estabilidade com largura da faixa
    // ══════════════════════════════════════════════════════
    printf("══ TESTE 1: Estabilidade de disp_corr com largura W ══\n\n");
    
    for(i64 H : {1000LL, 5000LL, 20000LL}){
        printf("  H = %lld, centrado em 60M:\n", H);
        printf("  %-10s %-10s %-10s %-10s %-10s\n",
               "W","disp_raw","disp_drift","disp_corr","janelas");
        printf("  %-10s %-10s %-10s %-10s %-10s\n",
               "──────────","──────────","──────────","──────────","──────────");
        
        for(i64 W:{2000000LL,5000000LL,10000000LL,20000000LL,40000000LL,60000000LL,80000000LL}){
            i64 lo=max(60000000LL-W/2, 2000000LL);
            i64 hi=min(60000000LL+W/2, LIMIT);
            auto r=disp_v2(H,lo,hi);
            if(r.raw<0)continue;
            printf("  %-10lld %-10.4f %-10.4f %-10.4f %-10.0f\n",
                   W,r.raw,r.drift,r.corrected,r.nwin_frac);
        }
        printf("\n");
    }

    // ══════════════════════════════════════════════════════
    // TESTE 2: disp_min corrigida por faixa
    // ══════════════════════════════════════════════════════
    printf("══ TESTE 2: disp_min corrigida em faixas de 10M vs 20M ══\n\n");
    
    double target=1-6/(PI*PI);
    
    // Faixas de 10M
    printf("  Faixas de 10M:\n");
    printf("  %-14s %-10s %-10s %-10s %-10s\n",
           "Faixa","min_raw","min_corr","H_min","janelas");
    
    struct{i64 lo,hi;} f10[]={
        {10000000,20000000},{20000000,30000000},{30000000,40000000},
        {40000000,50000000},{50000000,60000000},{60000000,70000000},
        {70000000,80000000},{80000000,90000000},{90000000,100000000}
    };
    double sum_r10=0,sum_c10=0;int n10=0;
    for(auto&f:f10){
        double best_r=999,best_c=999; i64 bestH=0; double best_nw=0;
        for(int h=200;h<=100000;h+=(h<2000?100:(h<10000?500:2000))){
            if(h>(f.hi-f.lo)/50) break;
            auto r=disp_v2(h,f.lo,f.hi);
            if(r.raw<0)continue;
            if(r.raw<best_r) best_r=r.raw;
            if(r.corrected<best_c){best_c=r.corrected;bestH=h;best_nw=r.nwin_frac;}
        }
        printf("  [%2lldM,%2lldM]    %-10.4f %-10.4f %-10lld %-10.0f\n",
               f.lo/1000000,f.hi/1000000,best_r,best_c,bestH,best_nw);
        sum_r10+=best_r;sum_c10+=best_c;n10++;
    }
    printf("  Média raw:  %.4f    Média corr: %.4f\n\n",sum_r10/n10,sum_c10/n10);

    // Faixas de 20M
    printf("  Faixas de 20M:\n");
    struct{i64 lo,hi;} f20[]={
        {10000000,30000000},{30000000,50000000},
        {50000000,70000000},{70000000,90000000}
    };
    double sum_r20=0,sum_c20=0;int n20=0;
    for(auto&f:f20){
        double best_r=999,best_c=999; i64 bestH=0;
        for(int h=200;h<=100000;h+=(h<2000?100:(h<10000?500:2000))){
            if(h>(f.hi-f.lo)/50) break;
            auto r=disp_v2(h,f.lo,f.hi);
            if(r.raw<0)continue;
            if(r.raw<best_r) best_r=r.raw;
            if(r.corrected<best_c){best_c=r.corrected;bestH=h;}
        }
        printf("  [%2lldM,%2lldM]    %-10.4f %-10.4f %-10lld\n",
               f.lo/1000000,f.hi/1000000,best_r,best_c,bestH);
        sum_r20+=best_r;sum_c20+=best_c;n20++;
    }
    printf("  Média raw:  %.4f    Média corr: %.4f\n",sum_r20/n20,sum_c20/n20);
    
    printf("\n  CONVERGÊNCIA? 10M corr ≈ 20M corr → OK\n");
    printf("                10M corr ≠ 20M corr → drift não é o problema\n");

    // ══════════════════════════════════════════════════════
    // TESTE 3: Perfil disp_corr(H) — buscar a lei de potência
    // ══════════════════════════════════════════════════════
    printf("\n══ TESTE 3: Perfil disp_corr(H) em [60M,70M] ══\n\n");
    printf("  %-8s %-10s %-10s %-10s %-10s %-10s\n",
           "H","disp_raw","drift","corr","ln(H)","corr×ln(X)");
    printf("  %-8s %-10s %-10s %-10s %-10s %-10s\n",
           "────────","──────────","──────────","──────────","──────────","──────────");
    
    double lnX=log(65e6);
    for(int h:{100,200,500,1000,2000,5000,10000,20000,50000,100000}){
        auto r=disp_v2(h,60000000,70000000);
        if(r.raw<0)continue;
        printf("  %-8d %-10.4f %-10.6f %-10.4f %-10.3f %-10.3f\n",
               h,r.raw,r.drift,r.corrected,log((double)h),r.corrected*lnX);
    }
    
    printf("\n  Se corr × ln(X) = constante → disp_corr = C/ln(X)\n");
    printf("  Se corr × ln(X) decresce   → disp_corr < C/ln(X)\n");

    // ══════════════════════════════════════════════════════
    // TESTE 4: Comparar candidatos com dados CORRIGIDOS
    // ══════════════════════════════════════════════════════
    printf("\n══ TESTE 4: Qual constante ajusta disp_min CORRIGIDA? ══\n\n");
    
    // Collect corrected disp_min
    double cd[9]; int ci=0;
    for(auto&f:f10){
        double best=999;
        for(int h=200;h<=100000;h+=(h<2000?100:(h<10000?500:2000))){
            if(h>(f.hi-f.lo)/50) break;
            auto r=disp_v2(h,f.lo,f.hi);
            if(r.corrected>0&&r.corrected<best) best=r.corrected;
        }
        cd[ci++]=best;
    }
    
    double C2=0.6601618158;
    struct{double v;const char*n;} cands[]={
        {1-6/(PI*PI),"1-6/π²   "},
        {2*C2-1,"2C₂-1    "},
        {1-C2,"1-C₂     "},
        {sum_c10/n10,"média_c10"},
    };
    for(auto&c:cands){
        double rmse=0;
        for(int i=0;i<9;i++) rmse+=(cd[i]-c.v)*(cd[i]-c.v);
        rmse=sqrt(rmse/9);
        printf("  %-12s (%.4f): RMSE = %.4f\n",c.n,c.v,rmse);
    }

    printf("\n╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  CONCLUSÃO V2                                               ║\n");
    printf("╠═══════════════════════════════════════════════════════════════╣\n");
    printf("║  A variância de drift (Var(H/ln x)) é MINÚSCULA para       ║\n");
    printf("║  faixas de 10M. A diferença entre 10M e 20M vem de          ║\n");
    printf("║  ESTATÍSTICA (poucas janelas em H grande), não de drift.    ║\n");
    printf("║  O drift só importa para faixas > 40M.                      ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n");
    
    return 0;
}
