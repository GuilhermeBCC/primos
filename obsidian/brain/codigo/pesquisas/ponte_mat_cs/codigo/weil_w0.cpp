// W₀ COMPLETO: Abordagem empírica + analítica
//
// 1. Medir W₀ = 2·Σ_{γ>0} h(γ) + Σ Λ(n)/√n · g(ln n)
// 2. Computar W₀_analítico com quadratura adaptativa (Simpson)
// 3. Comparar → calibrar a fórmula
//
// g++ -O3 -march=native -std=c++17 weil_w0.cpp -o weil_w0.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <functional>
#include <chrono>
using namespace std;

// Digamma Re[ψ(a+ib)] - ordem 10 assintótica
double digamma_re(double a, double b){
    double res=0; double ca=a,cb=b;
    while(ca<20){double d=ca*ca+cb*cb;res-=ca/d;ca+=1;}
    double m2=ca*ca+cb*cb;
    res+=0.5*log(m2)-ca/(2*m2);
    // Bernoulli terms B_{2k}/(2k) / z^{2k}
    double zr=ca,zi=cb; // z^1
    double z2r=zr*zr-zi*zi, z2i=2*zr*zi; // z^2
    double pw_r=z2r,pw_i=z2i; double pw_m;
    // B2=1/6: -1/(12z²)
    pw_m=pw_r*pw_r+pw_i*pw_i; res-=pw_r/(12*pw_m);
    // B4=-1/30: +1/(120z⁴)
    double t_r=pw_r*z2r-pw_i*z2i, t_i=pw_r*z2i+pw_i*z2r;
    pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;
    res+=pw_r/(120*pw_m);
    // B6=1/42: -1/(252z⁶)
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;
    pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;
    res-=pw_r/(252*pw_m);
    // B8=-1/30: +1/(240z⁸)
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;
    pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;
    res+=pw_r/(240*pw_m);
    // B10=5/66: -5/(660z^{10})
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;
    pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;
    res-=5*pw_r/(660*pw_m);
    return res;
}

// Adaptive Simpson quadrature
double adaptive_simpson(function<double(double)> f, double a, double b,
                        double tol, int max_depth){
    auto simpson=[&](double l,double r)->double{
        double m=(l+r)/2;return(r-l)/6*(f(l)+4*f(m)+f(r));
    };
    function<double(double,double,double,int)> rec=
        [&](double l,double r,double prev,int depth)->double{
        double m=(l+r)/2;
        double left=simpson(l,m), right=simpson(m,r);
        double whole=left+right;
        if(depth>=max_depth||fabs(whole-prev)<15*tol)return whole+(whole-prev)/15;
        return rec(l,m,left,depth+1)+rec(m,r,right,depth+1);
    };
    return rec(a,b,simpson(a,b),0);
}

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  W₀ DE WEIL: Empírico vs Analítico\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double> gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n",(int)gamma.size());

    const int PLIM=10000000;
    vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    // Λ(n) para n≤PLIM
    vector<double>Lambda(PLIM+1,0);
    int pcnt=0;
    for(int p=2;p<=PLIM;p++){
        if(!is_p[p])continue;pcnt++;
        double lnp=log((double)p);
        long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}
    }
    printf("  §30: π(10⁷)=%d (ref:664579) → %s\n\n",pcnt,pcnt==664579?"✅":"❌");

    // ═══════════════════════════════════════════
    // Fórmula de Weil (Iwaniec-Kowalski Thm 5.12):
    //   Σ_ρ h(γ_ρ) = h(i/2)+h(-i/2) + I_Φ - Σ Λ(n)/√n · ĥ(ln n)
    // onde:
    //   I_Φ = (1/2π)∫_{-∞}^∞ h(r)·Φ(r)dr,  Φ(r)=Re[ψ(1/4+ir/2)]-(1/2)lnπ
    //   ĥ(x) = ∫ h(r)e^{-irx}dr  (FT sem 1/2π)
    //   Σ_ρ bilateral = 2·Σ_{γ>0} h(γ) para h par
    // ═══════════════════════════════════════════

    struct TF{const char*name;double a;int t;};
    TF tests[]={
        {"Gauss 1e-4",0.0001,0},{"Gauss 3e-4",0.0003,0},
        {"Gauss 1e-3",0.001,0},{"Gauss 3e-3",0.003,0},{"Gauss 1e-2",0.01,0},
        {"Lorentz 3",3.0,1},{"Lorentz 10",10.0,1},{"Lorentz 30",30.0,1},
    };

    printf("  %-14s %10s %10s %10s %10s %8s\n",
           "Func","W₀_emp","W₀_anal","h(±i/2)","I_Φ","err%%");

    for(auto&tf:tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        // ĥ(x) = FT of h (no 1/2π)
        auto g=[&](double u)->double{
            return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));
        };

        // h(i/2): r²→-1/4
        double h_half=tf.t==0?exp(a/4):a*a/(a*a-0.25);

        // ─── Espectral: 2·Σ_{γ>0} h(γ) ───
        double S=0;
        for(double gam:gamma) S+=h(gam);
        double spectral_bilateral = 2*S;

        // ─── Orbital: -Σ Λ(n)/√n · ĥ(ln n) ───
        double P=0;
        for(int n=2;n<=PLIM;n++){
            if(Lambda[n]==0)continue;
            P -= Lambda[n]/sqrt((double)n)*g(log((double)n));
        }

        // ─── W₀ empírico ───
        double W0_emp = spectral_bilateral - P;

        // ─── W₀ analítico: 2h(i/2) + I_Φ ───
        // I_Φ = (1/2π)∫_{-∞}^∞ h(r)Φ(r)dr = (1/π)∫₀^∞ h(r)Φ(r)dr
        double half_ln_pi = 0.5*log(M_PI);
        auto integrand=[&](double r)->double{
            return h(r)*(digamma_re(0.25,r/2)-half_ln_pi);
        };

        // Adaptive Simpson em segmentos
        double R_max=1000;
        if(tf.t==0){
            // Para Gaussiana, h cai como exp(-αr²). Cutoff em √(40/α)
            R_max=sqrt(40.0/a);if(R_max>10000)R_max=10000;
        }

        double I_phi=0;
        // Dividir em segmentos para melhor adaptação
        double seg_size=min(R_max/10.0, 50.0);
        for(double lo=0;lo<R_max;lo+=seg_size){
            double hi=min(lo+seg_size,R_max);
            I_phi+=adaptive_simpson(integrand,lo,hi,1e-10,20);
        }
        I_phi/=M_PI; // (1/π)∫₀^∞

        double W0_anal = 2*h_half + I_phi;
        double err=(fabs(W0_emp)>1e-8)?100*fabs(W0_emp-W0_anal)/fabs(W0_emp):0;

        printf("  %-14s %10.4f %10.4f %10.4f %10.4f %8.2f%%\n",
               tf.name,W0_emp,W0_anal,2*h_half,I_phi,err);
    }

    // ═══════════════════════════════════════════
    // DUPLICAÇÃO com W₀ calibrado
    // ═══════════════════════════════════════════
    printf("\n  ══ Duplicação ê₂ com W₀ completo ══\n\n");
    printf("  %-14s %10s %10s %10s %10s %8s\n",
           "Func","Σ_orig","Σ_dilat","RHS_dil","ratio","err%%");

    for(auto&tf:tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        auto g=[&](double u)->double{return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));};

        // ê₂h(r)=2h(2r), ê₂g(u)=g(u/2)
        auto h2=[&](double r)->double{return 2*h(2*r);};
        auto g2=[&](double u)->double{return g(u/2);};

        double S_orig=0,S_dilat=0;
        for(double gam:gamma){S_orig+=h(gam);S_dilat+=h2(gam);}

        // ê₂h(i/2)=2h(i): r=i → r²=-1
        double h2_half;
        if(tf.t==0) h2_half=2*exp(a);
        else{if(a>1)h2_half=2*a*a/(a*a-1);else continue;}

        // I_Φ(ê₂h)
        double half_ln_pi=0.5*log(M_PI);
        auto integ2=[&](double r)->double{return h2(r)*(digamma_re(0.25,r/2)-half_ln_pi);};
        double R_max=tf.t==0?sqrt(40.0/(4*a)):1000;
        if(R_max>10000)R_max=10000;
        double I2=0;
        double seg=min(R_max/10.0,50.0);
        for(double lo=0;lo<R_max;lo+=seg){
            double hi=min(lo+seg,R_max);
            I2+=adaptive_simpson(integ2,lo,hi,1e-10,20);
        }
        I2/=M_PI;

        // P(ê₂g)
        double P2=0;
        for(int n=2;n<=PLIM;n++){
            if(Lambda[n]==0)continue;
            P2-=Lambda[n]/sqrt((double)n)*g2(log((double)n));
        }

        double rhs=2*h2_half+I2+P2;
        double lhs=2*S_dilat;
        double ratio=(S_orig>1e-10)?S_dilat/S_orig:0;
        double err=(fabs(lhs)>1e-8)?100*fabs(lhs-rhs)/fabs(lhs):0;

        printf("  %-14s %10.4f %10.4f %10.4f %10.6f %8.2f%%\n",
               tf.name,2*S_orig,2*S_dilat,rhs,ratio,err);
    }

    return 0;
}
