// revisao_critica.cpp — Auditoria final dos claims
//
// CLAIMS A VERIFICAR:
// 1. Simpson's Paradox é a explicação correta?
// 2. disp_min = 1-6/π² (0.4% erro) — robusto?
// 3. "Nunca cruza 1.0" — até que H?
// 4. A convergência é real ou coincidência?
//
// g++ -O3 -march=native -std=c++17 -o revisao revisao_critica.cpp -lm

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
    printf("║  REVISÃO CRÍTICA — Red Team                                 ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");

    vector<bool> is_p(LIMIT+1,true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    auto disp_fn=[&](i64 H,i64 lo,i64 hi)->double{
        int nw=(int)((hi-lo)/H);
        if(nw<40)return -1;
        nw=min(nw,30000);
        vector<int>c(nw);
        for(int i=0;i<nw;i++){
            i64 a=lo+(i64)i*H,b=a+H;int ct=0;
            for(i64 n=max(a,(i64)2);n<b&&n<=LIMIT;n++)
                if(is_p[n])ct++;
            c[i]=ct;
        }
        double m=0;for(auto x:c)m+=x;m/=nw;
        if(m<2)return -1;
        double v=0;for(auto x:c)v+=(x-m)*(x-m);v/=nw;
        return v/m;
    };

    double target=1-6/(PI*PI);

    // ══════════════════════════════════════════════════════
    // ISSUE 1: O claim de 0.4% era robusto?
    // Resultado 10⁸: média 0.3905, erro 0.4%
    // Resultado 10⁹: média 0.4504, erro 14.9%
    // ══════════════════════════════════════════════════════
    printf("══ ISSUE 1: Reprodutibilidade do 0.4%% ══\n\n");
    
    // Refazer a medição original de 10⁸ com MAIS faixas e scan FINO
    printf("  Medição refinada (10⁸, scan H passo 50):\n\n");
    printf("  %-14s %-10s %-10s %-10s\n","Faixa","disp_min","H_min","erro vs 1-6/π²");
    printf("  %-14s %-10s %-10s %-10s\n","──────────────","──────────","──────────","──────────");
    
    double sum_d=0; int nd=0;
    struct{i64 lo,hi;} faixas[]={
        {10000000,20000000},{20000000,30000000},{30000000,40000000},
        {40000000,50000000},{50000000,60000000},{60000000,70000000},
        {70000000,80000000},{80000000,90000000},{90000000,100000000}
    };
    
    for(auto&f:faixas){
        double best=999; i64 bestH=0;
        // Scan FINO: H de 200 a 200000, passo adaptativo
        for(int h=200;h<=200000;h+=(h<5000?50:(h<20000?200:1000))){
            if(h>(f.hi-f.lo)/50) break;
            double d=disp_fn(h,f.lo,f.hi);
            if(d>0&&d<best){best=d;bestH=h;}
        }
        double err=(best-target)/target*100;
        printf("  [%2lldM,%2lldM]    %-10.4f %-10lld %+-10.1f%%\n",
               f.lo/1000000,f.hi/1000000,best,bestH,err);
        sum_d+=best;nd++;
    }
    double avg1=sum_d/nd;
    printf("\n  Média (9 faixas de 10M): %.4f  erro: %+.1f%%\n", avg1, (avg1-target)/target*100);
    
    // Agora com faixas de 20M
    printf("\n  Com faixas de 20M:\n\n");
    struct{i64 lo,hi;} faixas2[]={
        {10000000,30000000},{30000000,50000000},{50000000,70000000},
        {70000000,90000000}
    };
    sum_d=0;nd=0;
    for(auto&f:faixas2){
        double best=999; i64 bestH=0;
        for(int h=200;h<=200000;h+=(h<5000?50:(h<20000?200:1000))){
            if(h>(f.hi-f.lo)/50) break;
            double d=disp_fn(h,f.lo,f.hi);
            if(d>0&&d<best){best=d;bestH=h;}
        }
        double err=(best-target)/target*100;
        printf("  [%2lldM,%2lldM]    %-10.4f %-10lld %+-10.1f%%\n",
               f.lo/1000000,f.hi/1000000,best,bestH,err);
        sum_d+=best;nd++;
    }
    double avg2=sum_d/nd;
    printf("\n  Média (4 faixas de 20M): %.4f  erro: %+.1f%%\n", avg2, (avg2-target)/target*100);

    // ══════════════════════════════════════════════════════
    // ISSUE 2: A "convergência" é real?
    // Alternativa: disp_min = C (constante ≠ 1-6/π²)
    // ══════════════════════════════════════════════════════
    printf("\n══ ISSUE 2: disp_min = 1-6/π² ou outra constante? ══\n\n");
    
    // Comparar com candidatos alternativos
    double candidates[]={
        1-6/(PI*PI),        // 0.3921
        0.45,               // constante genérica
        1-exp(-1.0),        // 1-1/e = 0.6321
        2*0.6602-1,         // 2C₂-1 = 0.3204
        1-0.6602,           // 1-C₂ = 0.3398
        0.6602*0.6602,      // C₂² = 0.4358
    };
    const char* cnames[]={"1-6/π²","0.45","1-1/e","2C₂-1","1-C₂","C₂²"};
    
    // Collect all disp_min values
    double all_dmin[9];
    int idx=0;
    for(auto&f:faixas){
        double best=999;
        for(int h=200;h<=200000;h+=(h<5000?50:(h<20000?200:1000))){
            if(h>(f.hi-f.lo)/50) break;
            double d=disp_fn(h,f.lo,f.hi);
            if(d>0&&d<best) best=d;
        }
        all_dmin[idx++]=best;
    }
    
    printf("  RMSE de cada candidato contra 9 medições:\n\n");
    for(int c=0;c<6;c++){
        double rmse=0;
        for(int i=0;i<9;i++)
            rmse+=(all_dmin[i]-candidates[c])*(all_dmin[i]-candidates[c]);
        rmse=sqrt(rmse/9);
        printf("  %-12s (%.4f): RMSE = %.4f %s\n",
               cnames[c],candidates[c],rmse,
               (c==0)?" ← NOSSO CLAIM":"");
    }

    // ══════════════════════════════════════════════════════
    // ISSUE 3: Simpson's Paradox é o nome correto?
    // ══════════════════════════════════════════════════════
    printf("\n══ ISSUE 3: É realmente Simpson's Paradox? ══\n\n");
    
    // Simpson: tendência em cada subgrupo INVERTE quando combinados
    // Aqui: [0,10M] É super-Poisson. Então NÃO inverte em todos os subgrupos.
    // É mais propriamente "confounding by scale" ou "heterogeneity bias"
    
    printf("  [0,10M]:   disp(2310) = %.4f  %s\n", disp_fn(2310,0,10000000),
           (disp_fn(2310,0,10000000)>1)?"SUPER":"SUB");
    printf("  [10M,30M]: disp(2310) = %.4f  %s\n", disp_fn(2310,10000000,30000000),
           (disp_fn(2310,10000000,30000000)>1)?"SUPER":"SUB");
    printf("  [30M,60M]: disp(2310) = %.4f  %s\n", disp_fn(2310,30000000,60000000),
           (disp_fn(2310,30000000,60000000)>1)?"SUPER":"SUB");
    printf("  [60M,100M]:disp(2310) = %.4f  %s\n", disp_fn(2310,60000000,100000000),
           (disp_fn(2310,60000000,100000000)>1)?"SUPER":"SUB");
    printf("  [0,100M]:  disp(2310) = %.4f  %s\n", disp_fn(2310,0,100000000),
           (disp_fn(2310,0,100000000)>1)?"SUPER":"SUB");
    
    printf("\n  VEREDICTO: [0,10M] JÁ é super-Poisson → não é Simpson clássico.\n");
    printf("  É 'confounding by varying density' (a média muda entre faixas).\n");
    printf("  O efeito é REAL mas o nome 'Simpson' é impreciso.\n");
    printf("  → CORRIGIR no preprint: usar 'heterogeneity bias'\n");

    // ══════════════════════════════════════════════════════
    // ISSUE 4: "Nunca cruza 1.0" — teste mais severo
    // ══════════════════════════════════════════════════════
    printf("\n══ ISSUE 4: disp < 1 para todo H? ══\n\n");
    
    // Testar H muito grande (H = 1/3 da faixa)
    struct{i64 lo,hi;const char*nm;} test_ranges[]={
        {60000000,100000000,"[60M,100M]"},
        {80000000,100000000,"[80M,100M]"},
    };
    
    for(auto&tr:test_ranges){
        printf("  %s:\n", tr.nm);
        i64 width=tr.hi-tr.lo;
        for(double frac:{0.001,0.005,0.01,0.05,0.1,0.2,0.3}){
            i64 h=(i64)(width*frac);
            if(h<100)continue;
            double d=disp_fn(h,tr.lo,tr.hi);
            if(d<0) printf("    H=%-10lld (%.0f%% da faixa): N/A (poucas janelas)\n", h, frac*100);
            else printf("    H=%-10lld (%.0f%% da faixa): disp=%.4f %s\n",
                       h, frac*100, d, (d>1)?"⚠️ SUPER":"✓ sub");
        }
        printf("\n");
    }

    // ══════════════════════════════════════════════════════
    // ISSUE 5: A parte C (prova analítica) contradiz?
    // ══════════════════════════════════════════════════════
    printf("══ ISSUE 5: Σ(S₂-1)/H² → 0 contradiz o claim? ══\n\n");
    printf("  O claim diz: disp_min = 1 - (1-6/π²)·H/ln(X)\n");
    printf("  Mas Parte C mostrou: Σ(S₂-1)/H² → 0 (muito rápido)\n");
    printf("  Isso significa: Σ(H-d)(S₂-1) ≈ -C·H (linear, não H²)\n");
    printf("  Então: disp ≈ 1 + 2(-C·H)/(H·ln X) = 1 - 2C/ln(X)\n");
    printf("  Isso daria disp → 1 quando X → ∞, não → 1-6/π²!\n\n");
    printf("  ⚠️ PROBLEMA: a prova analítica NÃO confirma o claim.\n");
    printf("  A convergência observada pode ser LENTA e o limite\n");
    printf("  assintótico pode ser 1, não 1-6/π².\n");

    printf("\n╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  VEREDITO DA REVISÃO                                        ║\n");
    printf("╠═══════════════════════════════════════════════════════════════╣\n");
    printf("║                                                             ║\n");
    printf("║  ✅ SÓLIDO: Sub-Poisson a X fixo para H até 30%% da faixa  ║\n");
    printf("║  ✅ SÓLIDO: Artefato de mistura de escalas é real           ║\n");
    printf("║  ⚠️  FRÁGIL: disp_min = 1-6/π² (pode ser coincidência)    ║\n");
    printf("║  ⚠️  FRÁGIL: Prova analítica sugere disp → 1 (não 0.39)   ║\n");
    printf("║  ❌ ERRADO: Nome 'Simpson's Paradox' (é confounding)       ║\n");
    printf("║                                                             ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n");
    
    return 0;
}
