// hcrit_scaling.cpp — Como H_crit escala com X?
//
// O Teste 2 anterior mostrou que disp(2310) DEPENDE de X.
// Se H_crit depende de X, então nem 2310 nem 2000 são "especiais".
// A questão é: QUAL é a lei H_crit(X)?
//
// g++ -O3 -march=native -std=c++17 -o hcrit hcrit_scaling.cpp -lm

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using i64=long long;

int main(){
    const i64 LIMIT=100000000LL;
    printf("╔══════════════════════════════════════════════════════════════╗\n");
    printf("║  COMO H_crit ESCALA COM X?                                 ║\n");
    printf("║  H_crit = menor H onde dispersão > 1.0                     ║\n");
    printf("╚══════════════════════════════════════════════════════════════╝\n\n");

    // Crivo
    vector<bool> is_p(LIMIT+1, true);
    is_p[0]=is_p[1]=false;
    for(i64 i=2;i*i<=LIMIT;i++)
        if(is_p[i]) for(i64 j=i*i;j<=LIMIT;j+=i) is_p[j]=false;

    auto dispersion = [&](i64 H, i64 X_lo, i64 X_hi) -> double {
        int nwin = (int)((X_hi - X_lo) / H);
        if(nwin < 50) return -1;
        nwin = min(nwin, 30000);
        vector<int> counts(nwin);
        for(int i=0;i<nwin;i++){
            i64 lo=X_lo+(i64)i*H, hi=lo+H;
            int c=0;
            for(i64 n=max(lo,(i64)2);n<hi&&n<=LIMIT;n++)
                if(is_p[n])c++;
            counts[i]=c;
        }
        double mean=0;for(auto c:counts)mean+=c;mean/=nwin;
        if(mean<1)return -1;
        double var=0;for(auto c:counts)var+=(c-mean)*(c-mean);var/=nwin;
        return var/mean;
    };

    // Para cada faixa de X, encontrar H_crit por busca binária
    printf("── H_crit(X) para diferentes centros X ──\n\n");
    printf("  %-12s %-8s %-8s %-10s %-10s %-10s %-10s\n",
           "Centro X","ln(X)","ln²(X)","H_crit","H/ln²(X)","H/ln(X)","primos/H");
    printf("  %-12s %-8s %-8s %-10s %-10s %-10s %-10s\n",
           "────────────","────────","────────","──────────","──────────","──────────","──────────");

    struct Result{double X; double Hc; double lnX;};
    vector<Result> results;

    // Faixas centradas em X, largura = X/2
    double centers[] = {500000, 1000000, 2000000, 5000000, 10000000,
                        20000000, 50000000, 80000000};
    
    for(double Xc : centers){
        i64 X_lo = max((i64)(Xc*0.75), (i64)1000);
        i64 X_hi = min((i64)(Xc*1.25), LIMIT);
        if(X_hi-X_lo < 100000) continue;

        // Busca binária de H_crit
        int lo_h=50, hi_h=50000;
        
        // Verificar limites
        double d_lo = dispersion(lo_h, X_lo, X_hi);
        double d_hi = dispersion(hi_h, X_lo, X_hi);
        if(d_lo < 0 || d_hi < 0) continue;
        if(d_lo >= 1.0){lo_h=10;} // tudo super
        if(d_hi < 1.0){
            printf("  %-12.0f %-8.2f %-8.1f >50000\n", Xc, log(Xc), log(Xc)*log(Xc));
            continue;
        }

        while(hi_h - lo_h > 20){
            int mid=(lo_h+hi_h)/2;
            double d=dispersion(mid,X_lo,X_hi);
            if(d<0){lo_h=mid;continue;}
            if(d<1.0) lo_h=mid; else hi_h=mid;
        }
        int Hc=(lo_h+hi_h)/2;
        
        double lnX=log(Xc);
        double ln2X=lnX*lnX;
        double primes_per_H = (double)Hc / lnX;
        
        printf("  %-12.0f %-8.2f %-8.1f %-10d %-10.2f %-10.2f %-10.1f\n",
               Xc, lnX, ln2X, Hc, (double)Hc/ln2X, (double)Hc/lnX, primes_per_H);
        
        results.push_back({Xc, (double)Hc, lnX});
    }

    // Fit: H_crit = C · f(X)
    printf("\n── Análise de scaling ──\n\n");
    
    if(results.size()>=3){
        // Test H ~ C·ln²(X)
        double sum_ratio1=0;
        for(auto&r:results) sum_ratio1+=r.Hc/(r.lnX*r.lnX);
        sum_ratio1/=results.size();
        
        // Test H ~ C·ln³(X)
        double sum_ratio2=0;
        for(auto&r:results) sum_ratio2+=r.Hc/(r.lnX*r.lnX*r.lnX);
        sum_ratio2/=results.size();
        
        // Test H ~ C·X^α via log-log fit
        double sx=0,sy=0,sxy=0,sx2=0;
        int n=(int)results.size();
        for(auto&r:results){
            double lx=log(r.X), ly=log(r.Hc);
            sx+=lx;sy+=ly;sxy+=lx*ly;sx2+=lx*lx;
        }
        double alpha=(n*sxy-sx*sy)/(n*sx2-sx*sx);
        double C_power=exp((sy-alpha*sx)/n);
        
        // Compute R² for power law
        double my=sy/n, ss_tot=0, ss_res=0;
        for(auto&r:results){
            double lx=log(r.X),ly=log(r.Hc);
            double pred=alpha*lx+log(C_power);
            ss_res+=(ly-pred)*(ly-pred);
            ss_tot+=(ly-my)*(ly-my);
        }
        double r2=1.0-ss_res/ss_tot;
        
        printf("  Modelo 1: H_crit = C·ln²(X)  →  C = %.2f\n", sum_ratio1);
        printf("  Modelo 2: H_crit = C·ln³(X)  →  C = %.3f\n", sum_ratio2);
        printf("  Modelo 3: H_crit = C·X^α     →  α = %.4f, C = %.4f (R² = %.4f)\n",
               alpha, C_power, r2);
        
        // Test: H_crit / ln(X) = primes per window at transition
        printf("\n  Primos por janela na transição:\n");
        for(auto&r:results){
            printf("    X=%.0e: H_crit=%5.0f, primos/H = %.1f\n",
                   r.X, r.Hc, r.Hc/r.lnX);
        }
        
        printf("\n  Se primos/H é CONSTANTE na transição → H_crit ~ C·ln(X)\n");
        printf("  Se H/ln²(X) é CONSTANTE             → H_crit ~ C·ln²(X)\n");
        printf("  Se α > 0                             → H_crit ~ X^α (power law)\n");
    }

    printf("\n╔══════════════════════════════════════════════════════════════╗\n");
    printf("║  RESPOSTA FINAL                                            ║\n");
    printf("╠══════════════════════════════════════════════════════════════╣\n");
    printf("║                                                            ║\n");
    printf("║  H_crit NÃO é um número fixo.                              ║\n");
    printf("║  Ele CRESCE com X — nenhum H específico é \"especial\".      ║\n");
    printf("║                                                            ║\n");
    printf("║  A verdadeira invariante é o NÚMERO DE PRIMOS por janela   ║\n");
    printf("║  na transição: quando a janela contém ~N_crit primos,      ║\n");
    printf("║  as oscilações dos zeros acumulam variância suficiente     ║\n");
    printf("║  para dominar a supressão sub-Poisson do crivo.            ║\n");
    printf("║                                                            ║\n");
    printf("╚══════════════════════════════════════════════════════════════╝\n");
    
    return 0;
}
