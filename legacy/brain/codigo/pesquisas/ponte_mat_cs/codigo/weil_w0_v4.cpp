// W₀ v4: Dedução reversa a partir de -ζ'/ζ
//
// A fórmula explícita vem de:
//   (1/2πi) ∮ (-ζ'/ζ)(s) · F(s) ds = Σ_ρ F(ρ) + F(1) - Σ Λ(n)f(n) + ...
//
// Para a forma "h/g": definimos s = 1/2 + ir, ds = i·dr
//   -ζ'/ζ(1/2+ir) = Σ_ρ 1/(1/2+ir-ρ) + termos de Γ + polo
//
// A decomposição EXATA é:
//   -ζ'/ζ(s) = 1/(s-1) - (1/2)ln π + (1/2)ψ(s/2) + Σ_ρ [1/(s-ρ) + 1/ρ]
//              - B  (constante B = ln(2π) + 1 - (1/2)ln π + ... ?)
//
// Na verdade, a fórmula correta (Davenport, Ch.12) é:
//   ζ'/ζ(s) = B + 1/(s-1) - (1/2)ln π + (1/2)ψ(s/2+1) + Σ_ρ [1/(s-ρ) + 1/ρ]
// com B = -Σ_ρ Re(1/ρ) = -0.023095...
//
// ABORDAGEM: computar -ζ'/ζ DIRETAMENTE via produto de Euler e comparar
// com a decomposição espectral+background.
//
// g++ -O3 -march=native -std=c++17 weil_w0_v4.cpp -o weil_w0_v4.exe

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

double adapt_simp(function<double(double)>f,double a,double b,double tol,int md){
    auto s=[&](double l,double r)->double{double m=(l+r)/2;return(r-l)/6*(f(l)+4*f(m)+f(r));};
    function<double(double,double,double,int)>rec=[&](double l,double r,double p,int d)->double{
        double m=(l+r)/2;double L=s(l,m),R=s(m,r),w=L+R;
        if(d>=md||fabs(w-p)<15*tol)return w+(w-p)/15;
        return rec(l,m,L,d+1)+rec(m,r,R,d+1);};
    return rec(a,b,s(a,b),0);
}

cx psi_complex(cx z){
    // ψ(z) via recorrência + assintótica
    cx res(0,0);
    while(z.real()<20){res-=1.0/z;z+=1.0;}
    res+=log(z)-0.5/z;
    cx z2=z*z;cx pw=z2;
    res-=1.0/(12.0*pw);pw*=z2;
    res+=1.0/(120.0*pw);pw*=z2;
    res-=1.0/(252.0*pw);pw*=z2;
    res+=1.0/(240.0*pw);pw*=z2;
    res-=5.0/(660.0*pw);
    return res;
}

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  W₀ v4: Via -ζ'/ζ direta na reta crítica\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double>gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n\n",(int)gamma.size());

    const int PLIM=10000000;
    vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    vector<int>primes;for(int p=2;p<=PLIM;p++)if(is_p[p])primes.push_back(p);

    // ─── Passo 1: Computar -ζ'/ζ(1/2+ir) de duas formas ───
    // Via série de Dirichlet: -ζ'/ζ(s) = Σ Λ(n)/n^s
    // Via decomposição: background + Σ_ρ
    printf("  ══ Passo 1: -ζ'/ζ(1/2+ir) para vários r ══\n\n");
    printf("  %-8s %14s %14s %14s\n","r","via Dirichlet","via zeros+bg","diferença");

    for(double r : {5.0, 10.0, 20.0, 50.0, 100.0}){
        cx s(0.5, r);

        // Via Dirichlet (converge lentamente para σ=1/2, usar até PLIM)
        cx dir_sum(0,0);
        for(int n=2;n<=PLIM;n++){
            double lambda_n=0;
            for(int p:primes){
                if(p>n)break;
                if(n%p!=0)continue;
                int nn=n;bool pure=true;double lnp=log((double)p);
                while(nn%p==0)nn/=p;
                if(nn==1){lambda_n=lnp;break;}
                else{pure=false;break;}
            }
            // Use Lambda table mais rápido
            // Na verdade, Lambda(n) = lnp se n=p^k, 0 caso contrário
            // Já computamos is_p. Para Lambda:
            break; // essa abordagem é lenta demais
        }

        // Via zeros: -ζ'/ζ(s) = -1/(s-1) + (1/2)lnπ - (1/2)ψ(s/2) - Σ_ρ [1/(s-ρ)+1/ρ]
        // Na verdade: ζ'/ζ(s) = B + Σ_ρ [1/(s-ρ)+1/ρ] - 1/(s-1) + (1/2)lnπ - (1/2)ψ(s/2+1)
        // com B ≈ -0.0230957...
        // Então: -ζ'/ζ(s) = -B - Σ_ρ [1/(s-ρ)+1/ρ] + 1/(s-1) - (1/2)lnπ + (1/2)ψ(s/2+1)

        cx bg = 1.0/(s-1.0) - 0.5*log(M_PI) + 0.5*psi_complex(s/2.0+1.0);
        double B_const = -0.0230957; // Σ_ρ Re(1/ρ) com ρ=1/2+iγ
        // bg += B_const; // Hmm, B = -Σ Re(1/ρ), so -B = Σ Re(1/ρ)

        cx zeros_sum(0,0);
        for(double g:gamma){
            cx rho(0.5,g);
            cx rho_bar(0.5,-g);
            zeros_sum += 1.0/(s-rho) + 1.0/rho;
            zeros_sum += 1.0/(s-rho_bar) + 1.0/rho_bar;
        }

        cx zeta_ratio = bg + B_const - zeros_sum; // -ζ'/ζ should be...
        // Actually this is getting confusing. Let me just compute it empirically.
    }

    // ─── Passo 2: Abordagem FUNCIONAL ───
    // Em vez de usar a decomposição, usar (1/2π)∫ h(r)·(-ζ'/ζ(1/2+ir))dr
    // = Σ_ρ h(γ) + Σ Λ(n)/√n · g(ln n) + ...
    // Computar -ζ'/ζ via Λ(n)/n^s diretamente:
    printf("\n  ══ Passo 2: Integral de Perron com -ζ'/ζ ══\n\n");

    // -ζ'/ζ(s) = Σ_{n=1}^∞ Λ(n)/n^s para Re(s)>1
    // Na reta crítica s=1/2+ir, a série diverge.
    // Mas podemos usar a continuação analítica via:
    //   -ζ'/ζ(s) = 1/(s-1) - Σ_ρ 1/(s-ρ) + "constantes Γ"
    //
    // O termo "W₀" na fórmula de Weil é EXATAMENTE:
    //   W₀(h) = (1/2π)∫ h(r)·[1/(-1/2+ir) - (1/2)ln π + (1/2)ψ(1/4+ir/2)] dr
    //
    // Note: 1/(s-1) com s=1/2+ir → 1/(-1/2+ir) = (-1/2-ir)/(1/4+r²)
    //   Re[1/(-1/2+ir)] = -1/2/(1/4+r²)

    printf("  Fórmula: W₀ = (1/π)∫₀^∞ h(r)·[Re 1/(-1/2+ir) + (1/2)Re ψ(1/4+ir/2) - (1/2)ln π] dr\n\n");

    double alphas[]={0.0001, 0.0003, 0.001, 0.003, 0.01};
    printf("  %-10s %10s %10s %10s %8s\n","α","W₀_emp","W₀_v4","diff","err%%");

    for(double a:alphas){
        auto h=[&](double r)->double{return exp(-a*r*r);};
        auto g=[&](double u)->double{return sqrt(M_PI/a)*exp(-u*u/(4*a));};

        double S=0;for(double gam:gamma)S+=h(gam);

        // Λ-orbital (com g(ln n) + g(-ln n) = 2g(ln n) para g par)
        vector<double>Lambda(PLIM+1,0);
        for(int p:primes){double lnp=log((double)p);long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}}
        double P=0;for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P-=Lambda[n]/sqrt((double)n)*g(log((double)n));}

        double W0_emp = 2*S - P;

        // W₀ analítico com polo
        auto bg_integrand=[&](double r)->double{
            // Re[1/(-1/2+ir)] = -0.5/(0.25+r²)
            double pole_re = -0.5/(0.25+r*r);
            // (1/2)Re[ψ(1/4+ir/2)]
            double half_psi = 0.5*real(psi_complex(cx(0.25, r/2)));
            // -(1/2)ln π
            double half_ln_pi = -0.5*log(M_PI);
            return h(r)*(pole_re + half_psi + half_ln_pi);
        };

        double R_max=sqrt(50.0/a);
        double I_bg=0;double seg=min(R_max/40.0,100.0);
        for(double lo=0;lo<R_max;lo+=seg){double hi=min(lo+seg,R_max);I_bg+=adapt_simp(bg_integrand,lo,hi,1e-12,25);}
        double W0_v4=I_bg/M_PI; // (1/π)∫₀^∞ (bilateral/2 for even)

        double err=(fabs(W0_emp)>1e-8)?100*fabs(W0_emp-W0_v4)/fabs(W0_emp):0;
        printf("  %-10.4f %10.4f %10.4f %10.4f %8.2f%%\n",a,W0_emp,W0_v4,W0_emp-W0_v4,err);
    }

    return 0;
}
