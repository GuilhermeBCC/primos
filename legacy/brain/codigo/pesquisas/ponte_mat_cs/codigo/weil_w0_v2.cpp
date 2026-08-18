// W₀ v2: Correção para zeros faltantes (γ > γ_max)
//
// Os 100K zeros cobrem γ ∈ [14.13, 74920.83].
// Para h(r) que não decai rápido o suficiente, os zeros com γ > 74920
// contribuem um "tail" que faz W₀_emp < W₀_anal.
//
// Estimativa do tail: N(T) ~ T/(2π)·ln(T/(2πe))
// dN/dT ~ (1/2π)·ln(T/(2πe))
// Tail ≈ ∫_{γ_max}^∞ h(r) · (1/2π)·ln(r/(2πe)) dr
//
// g++ -O3 -march=native -std=c++17 weil_w0_v2.cpp -o weil_w0_v2.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <functional>
using namespace std;

double digamma_re(double a, double b){
    double res=0;double ca=a,cb=b;
    while(ca<20){double d=ca*ca+cb*cb;res-=ca/d;ca+=1;}
    double m2=ca*ca+cb*cb;res+=0.5*log(m2)-ca/(2*m2);
    double z2r=ca*ca-cb*cb,z2i=2*ca*cb;
    double pw_r=z2r,pw_i=z2i,pw_m;
    pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(12*pw_m);
    double t_r,t_i;
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(120*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(252*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(240*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=5*pw_r/(660*pw_m);
    return res;
}

double adapt_simpson(function<double(double)>f,double a,double b,double tol,int md){
    auto simp=[&](double l,double r)->double{double m=(l+r)/2;return(r-l)/6*(f(l)+4*f(m)+f(r));};
    function<double(double,double,double,int)>rec=[&](double l,double r,double p,int d)->double{
        double m=(l+r)/2;double L=simp(l,m),R=simp(m,r),w=L+R;
        if(d>=md||fabs(w-p)<15*tol)return w+(w-p)/15;
        return rec(l,m,L,d+1)+rec(m,r,R,d+1);
    };
    return rec(a,b,simp(a,b),0);
}

int main(){
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  W₀: Empírico + Tail correction + Analítico\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double>gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    double gamma_max=gamma.back();
    printf("  Zeros: %d, γ_max=%.2f\n",(int)gamma.size(),gamma_max);

    const int PLIM=10000000;
    vector<double>Lambda(PLIM+1,0);
    {vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    int cnt=0;for(int p=2;p<=PLIM;p++){if(!is_p[p])continue;cnt++;double lnp=log((double)p);long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}}
    printf("  §30: π(10⁷)=%d → %s\n\n",cnt,cnt==664579?"✅":"❌");}

    struct TF{const char*name;double a;int t;};
    TF tests[]={
        {"Gauss 1e-4",0.0001,0},{"Gauss 3e-4",0.0003,0},
        {"Gauss 1e-3",0.001,0},{"Gauss 3e-3",0.003,0},{"Gauss 1e-2",0.01,0},
        {"Lorentz 10",10.0,1},{"Lorentz 30",30.0,1},{"Lorentz 100",100.0,1},
    };

    printf("  %-14s %10s %10s %10s %10s %8s\n",
           "Func","W₀_emp","tail","W₀_corr","W₀_anal","err%%");

    for(auto&tf:tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        auto g=[&](double u)->double{return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));};
        double h_half=tf.t==0?exp(a/4):a*a/(a*a-0.25);

        // Spectral bilateral (100K zeros)
        double S=0;for(double gam:gamma)S+=h(gam);
        // Orbital
        double P=0;
        for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P-=Lambda[n]/sqrt((double)n)*g(log((double)n));}
        double W0_emp=2*S-P;

        // Tail correction: Σ_{γ>γ_max} 2h(γ) ≈ 2∫_{γ_max}^∞ h(r)·dN/dr·dr
        // dN/dr ≈ (1/2π)·ln(r/(2πe))
        auto tail_integrand=[&](double r)->double{
            return 2*h(r)*(1/(2*M_PI))*log(r/(2*M_PI*M_E));
        };
        double tail=0;
        if(tf.t==0){
            double R_tail=sqrt(50.0/a);
            if(gamma_max<R_tail){
                double seg=min((R_tail-gamma_max)/20.0,1000.0);
                for(double lo=gamma_max;lo<R_tail;lo+=seg){
                    double hi=min(lo+seg,R_tail);
                    tail+=adapt_simpson(tail_integrand,lo,hi,1e-10,20);
                }
            }
        } else {
            // Lorentziana: decai como 1/r², tail converge
            double R_tail=gamma_max*100;
            double seg=min((R_tail-gamma_max)/20.0,10000.0);
            for(double lo=gamma_max;lo<R_tail;lo+=seg){
                double hi=min(lo+seg,R_tail);
                tail+=adapt_simpson(tail_integrand,lo,hi,1e-10,20);
            }
        }

        double W0_corr=W0_emp+tail;

        // Analytic W₀ = 2h(i/2) + I_Φ
        double half_ln_pi=0.5*log(M_PI);
        auto integ=[&](double r)->double{return h(r)*(digamma_re(0.25,r/2)-half_ln_pi);};
        double R_max=tf.t==0?sqrt(50.0/a):10000;
        double I_phi=0;
        double seg=min(R_max/20.0,500.0);
        for(double lo=0;lo<R_max;lo+=seg){
            double hi=min(lo+seg,R_max);
            I_phi+=adapt_simpson(integ,lo,hi,1e-10,20);
        }
        I_phi/=M_PI;
        double W0_anal=2*h_half+I_phi;

        double err=(fabs(W0_corr)>1e-8)?100*fabs(W0_corr-W0_anal)/fabs(W0_corr):0;
        printf("  %-14s %10.4f %10.4f %10.4f %10.4f %8.2f%%\n",
               tf.name,W0_emp,tail,W0_corr,W0_anal,err);
    }

    // ═══════════════════════════════════════════
    // DUPLICAÇÃO com W₀ corrigido
    // ═══════════════════════════════════════════
    printf("\n  ══ Duplicação ê₂ (W₀ corrigido + tail) ══\n\n");
    printf("  %-14s %10s %10s %10s %8s\n","Func","LHS_dil","RHS_dil","ratio","err%%");

    for(auto&tf:tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        auto g=[&](double u)->double{return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));};
        auto h2=[&](double r)->double{return 2*h(2*r);};
        auto g2=[&](double u)->double{return g(u/2);};

        double h2_half;
        if(tf.t==0)h2_half=2*exp(a);
        else{if(a>1)h2_half=2*a*a/(a*a-1);else continue;}

        double S_orig=0,S_dilat=0;
        for(double gam:gamma){S_orig+=h(gam);S_dilat+=h2(gam);}

        // Tail for dilated
        auto tail2_f=[&](double r)->double{return 2*h2(r)*(1/(2*M_PI))*log(r/(2*M_PI*M_E));};
        double tail_d=0;
        double R_tail=tf.t==0?sqrt(50.0/(4*a)):gamma_max*100;
        if(gamma_max<R_tail){
            double seg=min((R_tail-gamma_max)/20.0,10000.0);
            for(double lo=gamma_max;lo<R_tail;lo+=seg){
                double hi=min(lo+seg,R_tail);
                tail_d+=adapt_simpson(tail2_f,lo,hi,1e-10,20);
            }
        }
        double LHS=2*S_dilat+tail_d;

        // RHS: W₀(ê₂h)+P(ê₂g)
        double half_ln_pi=0.5*log(M_PI);
        auto integ2=[&](double r)->double{return h2(r)*(digamma_re(0.25,r/2)-half_ln_pi);};
        double R_max=tf.t==0?sqrt(50.0/(4*a)):10000;
        double I2=0;double seg=min(R_max/20.0,500.0);
        for(double lo=0;lo<R_max;lo+=seg){double hi=min(lo+seg,R_max);I2+=adapt_simpson(integ2,lo,hi,1e-10,20);}
        I2/=M_PI;

        double P2=0;
        for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P2-=Lambda[n]/sqrt((double)n)*g2(log((double)n));}

        double RHS=2*h2_half+I2+P2;
        double ratio=(S_orig>1e-10)?S_dilat/S_orig:0;
        double err=(fabs(LHS)>1e-8)?100*fabs(LHS-RHS)/fabs(LHS):0;

        printf("  %-14s %10.4f %10.4f %10.6f %8.2f%%\n",
               tf.name,LHS,RHS,ratio,err);
    }
    return 0;
}
