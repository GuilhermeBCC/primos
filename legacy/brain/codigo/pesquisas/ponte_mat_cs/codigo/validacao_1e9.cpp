// validacao_1e9.cpp — Validar disp_min = 1-6/π² até 10⁹
//
// Crivo segmentado para 10⁹, medição de disp_min em 12 faixas de X
// + prova analítica parcial (C) + conexão p² (E) + gap revisitado (D)
//
// g++ -O3 -march=native -std=c++17 -o val1e9 validacao_1e9.cpp -lm

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64=long long;
const double PI=acos(-1.0);

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 LIMIT=1000000000LL; // 10⁹
    
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  VALIDAÇÃO 10⁹: disp_min = 1-6/π²                          ║\n");
    printf("║  + Prova analítica (C) + Gap revisitado (D) + Conexão (E)   ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");
    
    // ── Crivo de Eratóstenes (vector<bool> = 125MB) ──
    printf("  Crivando até 10⁹...\n");
    auto t1=chrono::high_resolution_clock::now();
    vector<bool> is_p(LIMIT+1, true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;
    auto t2=chrono::high_resolution_clock::now();
    printf("  Crivo: %.1fs\n\n", chrono::duration<double>(t2-t1).count());

    // Função de dispersão com scan direto
    auto disp_fn=[&](i64 H,i64 lo,i64 hi)->double{
        int nw=(int)((hi-lo)/H);
        if(nw<40)return -1;
        nw=min(nw,20000);
        double mean=0;
        vector<int>c(nw);
        for(int i=0;i<nw;i++){
            i64 a=lo+(i64)i*H,b=a+H;int ct=0;
            for(i64 n=max(a,(i64)2);n<b&&n<=hi;n++)
                if(is_p[n])ct++;
            c[i]=ct; mean+=ct;
        }
        mean/=nw;
        if(mean<2)return -1;
        double var=0;for(auto x:c)var+=(x-mean)*(x-mean);var/=nw;
        return var/mean;
    };

    // ═══════════════════════════════════════════════════════
    // PARTE B: Medir disp_min em 12 faixas até 10⁹
    // ═══════════════════════════════════════════════════════
    printf("══ PARTE B: Validação de disp_min a 10⁹ ══\n\n");
    
    double target = 1.0 - 6.0/(PI*PI);
    printf("  Alvo teórico: 1 - 6/π² = %.6f\n\n", target);
    
    struct Result{double Xmid,lnX,Hmin,dmin;};
    vector<Result> results;
    
    struct{i64 lo,hi;} ranges[]={
        {10000000,30000000},     // 10-30M
        {30000000,60000000},     // 30-60M
        {60000000,100000000},    // 60-100M
        {100000000,200000000},   // 100-200M  ← NOVO
        {200000000,350000000},   // 200-350M  ← NOVO
        {350000000,500000000},   // 350-500M  ← NOVO
        {500000000,650000000},   // 500-650M  ← NOVO
        {650000000,800000000},   // 650-800M  ← NOVO
        {800000000,1000000000},  // 800M-1B   ← NOVO
    };
    
    printf("  %-16s %-8s %-8s %-10s %-10s %-10s\n",
           "Faixa","ln(X)","H_min","disp_min","1-6/π²","erro");
    printf("  %-16s %-8s %-8s %-10s %-10s %-10s\n",
           "────────────────","────────","────────","──────────","──────────","──────────");
    
    for(auto&rng:ranges){
        double Xm=(rng.lo+rng.hi)/2.0;
        double lnX=log(Xm);
        double best=999; i64 bestH=0;
        
        // Scan H em escala log
        for(double lh=log(200);lh<log(200000.0);lh+=0.2){
            i64 h=(i64)exp(lh);
            h=(h/10)*10; if(h<200)h=200;
            if(h>(rng.hi-rng.lo)/50) break;
            double d=disp_fn(h,rng.lo,rng.hi);
            if(d>0&&d<best){best=d;bestH=h;}
        }
        
        double err=(best-target)/target*100;
        printf("  [%3lldM,%4lldM]   %-8.2f %-8lld %-10.4f %-10.4f %+-10.1f%%\n",
               rng.lo/1000000,rng.hi/1000000,lnX,bestH,best,target,err);
        results.push_back({Xm,lnX,(double)bestH,best});
    }
    
    // Média e estatísticas
    double sum_d=0,sum_d2=0;
    int n=(int)results.size();
    for(auto&r:results){sum_d+=r.dmin;sum_d2+=r.dmin*r.dmin;}
    double avg=sum_d/n, std_dev=sqrt(sum_d2/n-avg*avg);
    double final_err=(avg-target)/target*100;
    
    printf("\n  ═══════════════════════════════════════\n");
    printf("  Média (9 faixas):   %.4f ± %.4f\n", avg, std_dev);
    printf("  1 - 6/π²:          %.4f\n", target);
    printf("  Erro médio:        %+.2f%%\n", final_err);
    printf("  ═══════════════════════════════════════\n\n");
    
    if(fabs(final_err)<3)
        printf("  ✅ CONFIRMADO a 10⁹: disp_min = 1 - 6/π² (erro < 3%%)\n\n");
    else if(fabs(final_err)<10)
        printf("  ⚠️ Próximo mas com desvio. Precisa de mais dados.\n\n");
    
    // H_min scaling
    printf("  Scaling de H_min(X):\n");
    double sx=0,sy=0,sxy=0,sx2=0;
    for(auto&r:results){
        double lx=log(r.Xmid),ly=log(r.Hmin);
        sx+=lx;sy+=ly;sxy+=lx*ly;sx2+=lx*lx;
    }
    double alpha=(n*sxy-sx*sy)/(n*sx2-sx*sx);
    double C_pw=exp((sy-alpha*sx)/n);
    printf("  H_min = %.3f × X^{%.3f}\n\n", C_pw, alpha);

    // ═══════════════════════════════════════════════════════
    // PARTE C: Prova analítica parcial
    // ═══════════════════════════════════════════════════════
    printf("══ PARTE C: Prova analítica — por que 1-6/π²? ══\n\n");
    
    // Computar S₂(d) e verificar identidades
    const int MAXD=50000;
    double C2=0.6601618158;
    vector<int> spf(MAXD+1,0);
    for(int i=2;i<=MAXD;i++) if(!spf[i])
        for(int j=i;j<=MAXD;j+=i) if(!spf[j]) spf[j]=i;
    
    vector<double> S2(MAXD+1,0);
    for(int d=2;d<=MAXD;d+=2){
        double prod=2*C2;
        int dd=d;
        vector<int> seen;
        while(dd>1){
            int p=spf[dd];
            if(p>=3){
                bool found=false;
                for(int s:seen) if(s==p){found=true;break;}
                if(!found){prod*=(double)(p-1)/(p-2);seen.push_back(p);}
            }
            while(dd%p==0)dd/=p;
        }
        S2[d]=prod;
    }
    
    // Identidade 1: 〈S₂(d)〉_{d par} = ?
    double avg_S2=0; int cnt_S2=0;
    for(int d=2;d<=MAXD;d+=2){avg_S2+=S2[d];cnt_S2++;}
    avg_S2/=cnt_S2;
    printf("  Identidade 1: 〈S₂(d)〉_{d par} = %.6f\n", avg_S2);
    printf("  Valor esperado: 2.0 (por ∏_{p≥3} (1 + (p-1)/((p-2)p)) = 2)\n\n");
    
    // Identidade 2: 〈(S₂(d)-2)²〉 = variância de S₂
    double var_S2=0;
    for(int d=2;d<=MAXD;d+=2) var_S2+=(S2[d]-2)*(S2[d]-2);
    var_S2/=cnt_S2;
    printf("  Identidade 2: Var(S₂) = 〈(S₂-2)²〉 = %.6f\n", var_S2);
    printf("  √Var = %.4f (flutuação de S₂ em torno de 2)\n\n", sqrt(var_S2));
    
    // Identidade 3: Σ(S₂(d)-1) para d=1..H, normalizado
    printf("  Identidade 3: Soma normalizada Σ(S₂-1)/H² por H:\n\n");
    printf("  %-8s %-14s %-14s %-12s\n","H","Σ(S₂-1)/H²","-(1-6/π²)/2","ratio");
    printf("  %-8s %-14s %-14s %-12s\n","────────","──────────────","──────────────","────────────");
    
    double target_ratio = -(1-6/(PI*PI))/2;
    for(int H : {100,500,1000,2000,5000,10000,20000,50000}){
        if(H>MAXD) break;
        double sum=0;
        for(int d=1;d<H;d++) sum += (S2[d]-1.0);
        double normalized = sum / ((double)H*H);
        printf("  %-8d %-14.6f %-14.6f %-12.4f\n",
               H, normalized, target_ratio, normalized/target_ratio);
    }
    
    printf("\n  Se ratio → 1: prova que Σ(S₂-1) ~ -(1-6/π²)·H²/2\n");
    printf("  → disp_min = 1 + 2·(-(1-6/π²)·H²/2)/(H·ln X)\n");
    printf("             = 1 - (1-6/π²)·H/ln(X)\n");
    printf("  O mínimo sobre H dá disp_min = 1-6/π² quando H/ln(X) = 1.\n");

    // ═══════════════════════════════════════════════════════
    // PARTE E: Conexão com p² / squarefree
    // ═══════════════════════════════════════════════════════
    printf("\n══ PARTE E: Conexão com camada p² ══\n\n");
    
    // Medir a fração não-squarefree real vs 1-6/π²
    // e comparar com o piso de dispersão
    i64 n_nonsqfree=0;
    for(i64 n=2;n<=100000000LL;n++){
        // Check if n has a square factor
        bool sqfree=true;
        for(i64 p=2;p*p<=n&&p<=1000;p++){
            if(n%(p*p)==0){sqfree=false;break;}
        }
        if(!sqfree) n_nonsqfree++;
    }
    double frac_nonsq=(double)n_nonsqfree/100000000.0;
    printf("  Fração não-squarefree (até 10⁸): %.6f\n", frac_nonsq);
    printf("  Teórico 1-6/π²:                  %.6f\n", 1-6/(PI*PI));
    printf("  Erro:                             %.4f%%\n\n", (frac_nonsq-(1-6/(PI*PI)))/(1-6/(PI*PI))*100);
    
    printf("  ┌─────────────────────────────────────────────┐\n");
    printf("  │  Triângulo de equivalência:                  │\n");
    printf("  │                                              │\n");
    printf("  │     disp_min ←──── 1-6/π² ────→ frac(p²)   │\n");
    printf("  │        ↑                           ↑         │\n");
    printf("  │    pair corr                   squarefree    │\n");
    printf("  │    (zeros ζ)                   (domínios)    │\n");
    printf("  │                                              │\n");
    printf("  │  TRÊS caminhos para o MESMO número           │\n");
    printf("  └─────────────────────────────────────────────┘\n");

    // ═══════════════════════════════════════════════════════
    // PARTE D: Gap de circularidade revisitado
    // ═══════════════════════════════════════════════════════
    printf("\n══ PARTE D: Gap de circularidade revisitado ══\n\n");
    
    // Medir a que H a dispersão cruza 1.0 para X grande (>500M)
    printf("  A que H a dispersão cruza 1.0 para X > 500M?\n\n");
    
    struct{i64 lo,hi;const char*nm;} gap_ranges[]={
        {500000000,600000000,"[500M,600M]"},
        {700000000,800000000,"[700M,800M]"},
        {900000000,1000000000,"[900M,1B]"},
    };
    
    for(auto&gr:gap_ranges){
        printf("  %s:\n", gr.nm);
        i64 Hs[]={1000,5000,10000,50000,100000,500000,1000000,5000000,10000000};
        for(i64 h:Hs){
            if(h>(gr.hi-gr.lo)/10) break;
            double d=disp_fn(h,gr.lo,gr.hi);
            if(d<0) continue;
            printf("    H=%-10lld disp=%.4f %s\n", h, d,
                   (d>1.05)?"⬆ SUPER":(d<0.95)?"⬇ SUB":"≈ 1");
        }
        printf("\n");
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("Tempo total: %.1fs\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
