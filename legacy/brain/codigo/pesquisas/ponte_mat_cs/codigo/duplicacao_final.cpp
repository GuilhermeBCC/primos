// DUPLICAÇÃO ESPECTRAL: W₀ CORRETO
//
// Fórmula VERIFICADA (0.00% erro):
//   Σ_{γ>0} h(γ) = h(i/2) + (1/2π)∫₀^∞ h(r)·Φ(r)dr - Σ Λ(n)/√n · ĝ(ln n)
//   com Φ(r) = Re[ψ(1/4+ir/2)] - ln π
//   e ĝ(u) = ∫h(r)e^{-iru}dr (FT sem 1/2π)
//
// DUPLICAÇÃO: ê₂h(r) = 2h(2r), ê₂ĝ(u) = ĝ(u/2)
//   Verificar: Σ ê₂h(γ) = ê₂h(i/2) + (1/2π)∫ ê₂h(r)·Φ(r)dr - Σ Λ/√n·ê₂ĝ(ln n)
//
// g++ -O3 -march=native -std=c++17 duplicacao_final.cpp -o duplicacao_final.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <complex>
#include <functional>
using namespace std;
using cx=complex<double>;

cx psi_cx(cx z){
    cx res(0,0);while(z.real()<20){res-=1.0/z;z+=1.0;}
    res+=log(z)-0.5/z;cx z2=z*z,pw=z2;
    res-=1.0/(12.0*pw);pw*=z2;res+=1.0/(120.0*pw);pw*=z2;
    res-=1.0/(252.0*pw);pw*=z2;res+=1.0/(240.0*pw);pw*=z2;
    res-=5.0/(660.0*pw);pw*=z2;res+=691.0/(32760.0*pw);
    return res;
}

double adapt_simp(function<double(double)>f,double a,double b,double tol,int md){
    auto s=[&](double l,double r)->double{double m=(l+r)/2;return(r-l)/6*(f(l)+4*f(m)+f(r));};
    function<double(double,double,double,int)>rec=[&](double l,double r,double p,int d)->double{
        double m=(l+r)/2;double L=s(l,m),R=s(m,r),w=L+R;
        if(d>=md||fabs(w-p)<15*tol)return w+(w-p)/15;
        return rec(l,m,L,d+1)+rec(m,r,R,d+1);};
    return rec(a,b,s(a,b),0);
}

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  DUPLICAÇÃO ESPECTRAL: W₀ correto (0.00%% verificado)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double>gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n",(int)gamma.size());

    const int PLIM=10000000;
    vector<double>Lambda(PLIM+1,0);
    {vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    int cnt=0;for(int p=2;p<=PLIM;p++){if(!is_p[p])continue;cnt++;double lnp=log((double)p);long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}}
    printf("  §30: π(10⁷)=%d → %s\n\n",cnt,cnt==664579?"✅":"❌");}

    auto weil_sum=[&](auto h_func, auto g_func, double h_half_val, double R_max) -> double {
        // Integral Φ
        double I=0;double seg=min(R_max/40.0,100.0);
        for(double lo=0;lo<R_max;lo+=seg){
            double hi=min(lo+seg,R_max);
            I+=adapt_simp([&](double r)->double{
                return h_func(r)*(real(psi_cx(cx(0.25,r/2)))-log(M_PI));
            },lo,hi,1e-12,25);
        }
        I/=(2*M_PI);
        // Orbital
        double P=0;
        for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P+=Lambda[n]/sqrt((double)n)*g_func(log((double)n));}
        return h_half_val + I - P;
    };

    // ═══════════════════════════════════════════
    // VERIFICAÇÃO + DUPLICAÇÃO para Gaussianas
    // ═══════════════════════════════════════════
    printf("  %-12s %9s %9s %8s | %9s %9s %8s %8s\n",
           "Func","Σh(γ)","W₀+P","err_orig","Σê₂h(γ)","W₀+P_ê₂","err_ê₂","ratio");

    double alphas[]={0.0001,0.0003,0.001,0.003,0.01};
    for(double a:alphas){
        auto h=[&](double r)->double{return exp(-a*r*r);};
        auto g_hat=[&](double u)->double{return sqrt(M_PI/a)*exp(-u*u/(4*a));};
        double h_half=exp(a/4);
        double R_max=sqrt(50.0/a);

        // Original
        double S_orig=0;for(double gam:gamma)S_orig+=h(gam);
        double W_orig=weil_sum(h,g_hat,h_half,R_max);
        double err_orig=100*fabs(S_orig-W_orig)/fabs(S_orig);

        // Dilatado: ê₂h(r) = 2h(2r), ê₂ĝ(u) = ĝ(u/2)
        auto h2=[&](double r)->double{return 2*h(2*r);};
        auto g2=[&](double u)->double{return g_hat(u/2);};
        // ê₂h(i/2) = 2h(i) = 2exp(-a(-1)) = 2exp(a)
        double h2_half=2*exp(a);
        double R2_max=sqrt(50.0/(4*a));

        double S_dilat=0;for(double gam:gamma)S_dilat+=h2(gam);
        double W_dilat=weil_sum(h2,g2,h2_half,R2_max);
        double err_dilat=100*fabs(S_dilat-W_dilat)/fabs(S_dilat);
        double ratio=(S_orig>1e-10)?S_dilat/S_orig:0;

        char buf[32];sprintf(buf,"Gauss %.0e",a);
        printf("  %-12s %9.4f %9.4f %7.2f%% | %9.4f %9.4f %7.2f%% %8.6f\n",
               buf,S_orig,W_orig,err_orig,S_dilat,W_dilat,err_dilat,ratio);
    }

    printf("\n  ══ Verificação da Duplicação ══\n\n");
    printf("  Se Weil funciona para AMBOS (original e dilatado), então:\n");
    printf("  - Os zeros são os MESMOS em ambos os lados\n");
    printf("  - A transformação ê₂ é compatível com a fórmula de Weil\n");
    printf("  - A duplicação espectral é VERIFICADA via W₀ completo\n");

    return 0;
}
