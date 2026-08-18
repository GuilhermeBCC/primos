// scaling_law.cpp — Derivar a lei de scaling do mínimo de dispersão
//
// Para cada faixa de X fixo:
//   1. Medir disp(H) para muitos H
//   2. Encontrar H_min(X) e disp_min(X)
//   3. Ajustar H_min(X) e disp_min(X) como funções de X
//
// g++ -O3 -march=native -std=c++17 -o scaling scaling_law.cpp -lm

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
    printf("║  LEI DE SCALING: H_min(X) e disp_min(X)                        ║\n");
    printf("║  Onde CRT e zeros se equilibram                                ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    // Crivo
    vector<bool> is_p(LIMIT+1,true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    auto disp_fn=[&](i64 H,i64 lo,i64 hi)->double{
        int nw=(int)((hi-lo)/H);
        if(nw<40)return -1;
        nw=min(nw,40000);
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

    // ── Medir o perfil disp(H) para múltiplas faixas de X ──
    struct FaixaResult{
        double X_mid, lnX;
        double H_min, disp_min;
        double H_min_over_X, primos_at_min;
    };
    vector<FaixaResult> faixas;

    struct {i64 lo,hi;} ranges[]={
        {2000000,4000000},
        {4000000,7000000},
        {7000000,12000000},
        {12000000,20000000},
        {20000000,35000000},
        {35000000,55000000},
        {55000000,75000000},
        {75000000,100000000},
    };

    printf("── Perfil completo disp(H) por faixa ──\n\n");

    for(auto&rng:ranges){
        double Xm=(rng.lo+rng.hi)/2.0;
        double lnX=log(Xm);
        i64 width=rng.hi-rng.lo;

        // Scan H em escala log
        double best_d=999; i64 best_h=0;
        
        printf("  X ≈ %.0eM  ln(X)=%.2f\n", Xm/1e6, lnX);
        printf("  %-8s %-10s\n","H","disp");

        // Gerar Hs em escala log de 50 até width/3
        vector<i64> Hs;
        for(double lh=log(50);lh<log((double)width/3);lh+=0.15){
            i64 h=(i64)exp(lh);
            if(h<50)h=50;
            // Arredondar para múltiplo de 10
            h=(h/10)*10; if(h<50)h=50;
            if(Hs.empty()||h!=Hs.back()) Hs.push_back(h);
        }

        for(i64 h:Hs){
            double d=disp_fn(h,rng.lo,rng.hi);
            if(d<0)continue;
            printf("  %-8lld %-10.4f", h, d);
            if(d<best_d){best_d=d;best_h=h;printf(" ◀");}
            printf("\n");
        }

        double primes_at_min=(double)best_h/lnX;
        printf("  → H_min = %lld, disp_min = %.4f, primos/H = %.1f\n\n",
               best_h, best_d, primes_at_min);

        faixas.push_back({Xm, lnX, (double)best_h, best_d,
                         (double)best_h/Xm, primes_at_min});
    }

    // ── Tabela resumo ──
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  TABELA RESUMO: H_min(X) e disp_min(X)                        ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n\n");
    printf("  %-10s %-8s %-10s %-10s %-12s %-10s\n",
           "X_mid","ln(X)","H_min","disp_min","H_min/X","prim/H_min");
    printf("  %-10s %-8s %-10s %-10s %-12s %-10s\n",
           "──────────","────────","──────────","──────────","────────────","──────────");

    for(auto&f:faixas){
        printf("  %-10.0e %-8.2f %-10.0f %-10.4f %-12.6f %-10.1f\n",
               f.X_mid, f.lnX, f.H_min, f.disp_min, f.H_min_over_X, f.primos_at_min);
    }

    // ── Fits ──
    printf("\n── FITTING: H_min(X) = ? ──\n\n");

    int n=(int)faixas.size();
    if(n<4){printf("  Dados insuficientes.\n");return 0;}

    // Fit 1: H_min = C · X^α (power law)
    {
        double sx=0,sy=0,sxy=0,sx2=0;
        for(auto&f:faixas){
            double lx=log(f.X_mid),ly=log(f.H_min);
            sx+=lx;sy+=ly;sxy+=lx*ly;sx2+=lx*lx;
        }
        double alpha=(n*sxy-sx*sy)/(n*sx2-sx*sx);
        double C=exp((sy-alpha*sx)/n);
        double my=sy/n,ss_tot=0,ss_res=0;
        for(auto&f:faixas){
            double lx=log(f.X_mid),ly=log(f.H_min);
            double pred=alpha*lx+log(C);
            ss_res+=(ly-pred)*(ly-pred);
            ss_tot+=(ly-my)*(ly-my);
        }
        printf("  Fit 1: H_min = %.4f × X^{%.4f}  (R² = %.4f)\n",
               C, alpha, 1-ss_res/ss_tot);
    }

    // Fit 2: H_min = C · ln²(X)
    {
        double sr=0;
        for(auto&f:faixas) sr+=f.H_min/(f.lnX*f.lnX);
        sr/=n;
        double ss_tot=0,ss_res=0,my=0;
        for(auto&f:faixas) my+=f.H_min;my/=n;
        for(auto&f:faixas){
            double pred=sr*f.lnX*f.lnX;
            ss_res+=(f.H_min-pred)*(f.H_min-pred);
            ss_tot+=(f.H_min-my)*(f.H_min-my);
        }
        printf("  Fit 2: H_min = %.2f × ln²(X)  (R² = %.4f)\n", sr, 1-ss_res/ss_tot);
    }

    // Fit 3: H_min = C · ln³(X)
    {
        double sr=0;
        for(auto&f:faixas) sr+=f.H_min/(f.lnX*f.lnX*f.lnX);
        sr/=n;
        double ss_tot=0,ss_res=0,my=0;
        for(auto&f:faixas) my+=f.H_min;my/=n;
        for(auto&f:faixas){
            double pred=sr*f.lnX*f.lnX*f.lnX;
            ss_res+=(f.H_min-pred)*(f.H_min-pred);
            ss_tot+=(f.H_min-my)*(f.H_min-my);
        }
        printf("  Fit 3: H_min = %.3f × ln³(X)  (R² = %.4f)\n", sr, 1-ss_res/ss_tot);
    }

    // Fit 4: H_min/X = C (constant ratio?)
    {
        double sr=0;
        for(auto&f:faixas) sr+=f.H_min_over_X;
        sr/=n;
        double ss_tot=0,ss_res=0;
        for(auto&f:faixas){
            ss_res+=(f.H_min_over_X-sr)*(f.H_min_over_X-sr);
            ss_tot+=(f.H_min_over_X-sr)*(f.H_min_over_X-sr);
        }
        printf("  Fit 4: H_min/X = %.6f (constant?)  CV=%.1f%%\n",
               sr, sqrt(ss_res/n)/sr*100);
    }

    // ── Fit disp_min(X) ──
    printf("\n── FITTING: disp_min(X) = ? ──\n\n");

    // Fit A: disp_min = C / ln(X)
    {
        double sr=0;
        for(auto&f:faixas) sr+=f.disp_min*f.lnX;
        sr/=n;
        double ss_tot=0,ss_res=0,my=0;
        for(auto&f:faixas) my+=f.disp_min;my/=n;
        for(auto&f:faixas){
            double pred=sr/f.lnX;
            ss_res+=(f.disp_min-pred)*(f.disp_min-pred);
            ss_tot+=(f.disp_min-my)*(f.disp_min-my);
        }
        printf("  Fit A: disp_min = %.3f / ln(X)  (R² = %.4f)\n", sr, 1-ss_res/ss_tot);
        printf("         → disp_min → 0 quando X → ∞  [consistente com RH!]\n");
    }

    // Fit B: disp_min = C (constant)
    {
        double sr=0;
        for(auto&f:faixas) sr+=f.disp_min;
        sr/=n;
        double ss_tot=0,ss_res=0;
        for(auto&f:faixas){
            ss_res+=(f.disp_min-sr)*(f.disp_min-sr);
            ss_tot+=(f.disp_min-sr)*(f.disp_min-sr);
        }
        printf("  Fit B: disp_min = %.4f (constant)  CV=%.1f%%\n",
               sr, sqrt(ss_res/n)/sr*100);
    }

    // Fit C: disp_min = a + b/ln(X)
    {
        double sx=0,sy=0,sxy=0,sx2=0;
        for(auto&f:faixas){
            double x=1.0/f.lnX;
            sx+=x;sy+=f.disp_min;sxy+=x*f.disp_min;sx2+=x*x;
        }
        double b=(n*sxy-sx*sy)/(n*sx2-sx*sx);
        double a=(sy-b*sx)/n;
        double my=sy/n,ss_tot=0,ss_res=0;
        for(auto&f:faixas){
            double pred=a+b/f.lnX;
            ss_res+=(f.disp_min-pred)*(f.disp_min-pred);
            ss_tot+=(f.disp_min-my)*(f.disp_min-my);
        }
        printf("  Fit C: disp_min = %.4f + %.3f/ln(X)  (R² = %.4f)\n", a, b, 1-ss_res/ss_tot);
        if(a > 0.01)
            printf("         → disp_min → %.4f quando X → ∞  [limite finito > 0]\n", a);
        else
            printf("         → disp_min → 0 quando X → ∞  [consistente com RH]\n");
    }

    // Fit D: disp_min = C · X^β (power law)
    {
        double sx=0,sy=0,sxy=0,sx2=0;
        for(auto&f:faixas){
            double lx=log(f.X_mid),ly=log(f.disp_min);
            sx+=lx;sy+=ly;sxy+=lx*ly;sx2+=lx*lx;
        }
        double beta=(n*sxy-sx*sy)/(n*sx2-sx*sx);
        double C=exp((sy-beta*sx)/n);
        double my=sy/n,ss_tot=0,ss_res=0;
        for(auto&f:faixas){
            double lx=log(f.X_mid),ly=log(f.disp_min);
            double pred=beta*lx+log(C);
            ss_res+=(ly-pred)*(ly-pred);
            ss_tot+=(ly-my)*(ly-my);
        }
        printf("  Fit D: disp_min = %.4f × X^{%.4f}  (R² = %.4f)\n",
               C, beta, 1-ss_res/ss_tot);
        if(beta < -0.01)
            printf("         → disp_min → 0 como X^{%.3f}  [DECAI!]\n", beta);
    }

    // ── Interpretação ──
    printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  INTERPRETAÇÃO                                                 ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                ║\n");
    printf("║  H_min(X) = escala onde CRT e zeros se equilibram              ║\n");
    printf("║  disp_min(X) = máxima regularidade alcançável em X             ║\n");
    printf("║                                                                ║\n");
    printf("║  Se disp_min → 0: os primos ficam cada vez mais regulares      ║\n");
    printf("║    → consistente com RH (zeros na reta ⟹ regularidade)       ║\n");
    printf("║                                                                ║\n");
    printf("║  Se disp_min → C > 0: existe um piso de irregularidade         ║\n");
    printf("║    → os zeros impõem flutuação irredutível                     ║\n");
    printf("║                                                                ║\n");
    printf("║  Se H_min ~ X^α com α < 1: o ponto de equilíbrio cresce       ║\n");
    printf("║    mais lento que X → CRT domina cada vez mais                 ║\n");
    printf("║                                                                ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");

    return 0;
}
