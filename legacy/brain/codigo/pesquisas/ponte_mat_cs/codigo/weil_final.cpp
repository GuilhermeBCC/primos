// W₀ FINAL: Normalização correta da transformada de Fourier
//
// DUAS CONVENÇÕES:
// (A) ĝ(u) = ∫ h(r) e^{-iru} dr           (sem 1/2π — "physicist")
// (B) g(u) = (1/2π) ∫ h(r) e^{-iru} dr     (com 1/2π — "mathematician")
//
// A fórmula de Weil-Guinand (Montgomery-Vaughan, Davenport) usa (B):
//   Σ_{γ>0} h(γ) = h(i/2) + (1/2π)∫₀^∞ h(r)·Φ(r)dr
//                 - Σ_{n≥2} Λ(n)/√n · ĝ(ln n)    ← usa ĝ = 2π·g
//
// Ou equivalentemente com ĝ:
//   Σ_{γ>0} h(γ) = h(i/2) + (1/2π)∫₀^∞ h(r)·Φ(r)dr
//                 - (1/2π) Σ Λ(n)/√n · ĝ(ln n)
//
// Φ(r) = (1/2)[ψ(1/4+ir/2) + ψ(1/4-ir/2)] - ln π = Re[ψ(1/4+ir/2)] - ln π
//
// Note: ln π, NÃO (1/2)ln π!
//
// O fator na frente de Σ Λ(n)/√n depende de qual g:
//   Se uso ĝ(u) (sem 1/2π): o Σ orbital tem fator 1/(2π)
//   Se uso g(u) (com 1/2π): o Σ orbital não tem fator extra
//
// MINHA IMPLEMENTAÇÃO: g(u) = √(π/α)·exp(-u²/(4α)) = ĝ(u) (sem 1/2π)
// Então o orbital deveria ter fator 1/(2π):
//   P = -(1/2π) Σ Λ(n)/√n · ĝ(ln n)
//
// E Φ(r) = Re[ψ(1/4+ir/2)] - ln π  (NÃO ½ ln π!)
//
// g++ -O3 -march=native -std=c++17 weil_final.cpp -o weil_final.exe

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
    printf("  W₀ FINAL: Todas as combinações de normalização\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double>gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}

    const int PLIM=10000000;
    vector<double>Lambda(PLIM+1,0);
    {vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    for(int p=2;p<=PLIM;p++){if(!is_p[p])continue;double lnp=log((double)p);long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}}}

    // Teste com Gaussianas α = 0.001, 0.003, 0.01
    // Para essas, h(γ_max) ≈ 0 → todos os zeros capturados
    double alphas[]={0.001, 0.003, 0.01};

    // Testar 4 combinações:
    // (1) Φ = Re[ψ(1/4+ir/2)] - ½lnπ, P_coeff=1, integral_coeff=1/π
    // (2) Φ = Re[ψ(1/4+ir/2)] - lnπ,  P_coeff=1, integral_coeff=1/π
    // (3) Φ = Re[ψ(1/4+ir/2)] - ½lnπ, P_coeff=1/(2π), integral_coeff=1/π
    // (4) Φ = Re[ψ(1/4+ir/2)] - lnπ,  P_coeff=1/(2π), integral_coeff=1/(2π)

    for(double a:alphas){
        auto h=[&](double r)->double{return exp(-a*r*r);};
        // ĝ(u) = ∫h(r)e^{-iru}dr = √(π/α)·exp(-u²/(4α))
        auto g_hat=[&](double u)->double{return sqrt(M_PI/a)*exp(-u*u/(4*a));};
        double h_half=exp(a/4); // h(i/2)

        // Spectral (unilateral)
        double S=0;for(double gam:gamma)S+=h(gam);

        // Orbital: ĝ(ln n)
        double P_raw=0;
        for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P_raw+=Lambda[n]/sqrt((double)n)*g_hat(log((double)n));}

        // Integral com Φ₁ = Re[ψ(1/4+ir/2)] - ½lnπ
        double R_max=sqrt(50.0/a);
        double I_half=0,I_full=0;
        double seg=min(R_max/40.0,100.0);
        for(double lo=0;lo<R_max;lo+=seg){
            double hi=min(lo+seg,R_max);
            I_half+=adapt_simp([&](double r)->double{
                return h(r)*(real(psi_cx(cx(0.25,r/2)))-0.5*log(M_PI));
            },lo,hi,1e-12,25);
            I_full+=adapt_simp([&](double r)->double{
                return h(r)*(real(psi_cx(cx(0.25,r/2)))-log(M_PI));
            },lo,hi,1e-12,25);
        }

        printf("  α=%.4f: Σh(γ)=%.4f\n",a,S);

        // Test all combinations
        struct Combo{const char*desc;double val;};
        Combo combos[]={
            // S = h(i/2) + c_I·I + c_P·P
            {"h + I_half/π - P",        h_half + I_half/M_PI - P_raw},
            {"h + I_full/π - P",        h_half + I_full/M_PI - P_raw},
            {"h + I_half/(2π) - P",     h_half + I_half/(2*M_PI) - P_raw},
            {"h + I_full/(2π) - P",     h_half + I_full/(2*M_PI) - P_raw},
            {"h + I_half/π - P/(2π)",   h_half + I_half/M_PI - P_raw/(2*M_PI)},
            {"h + I_full/π - P/(2π)",   h_half + I_full/M_PI - P_raw/(2*M_PI)},
            {"h + I_half/(2π) - P/(2π)",h_half + I_half/(2*M_PI) - P_raw/(2*M_PI)},
            {"h + I_full/(2π) - P/(2π)",h_half + I_full/(2*M_PI) - P_raw/(2*M_PI)},
        };
        for(auto&c:combos){
            double err=100*fabs(S-c.val)/fabs(S);
            printf("    %-30s = %10.4f  err=%6.2f%% %s\n",c.desc,c.val,err,err<1?"✅":"");
        }
        printf("\n");
    }

    return 0;
}
