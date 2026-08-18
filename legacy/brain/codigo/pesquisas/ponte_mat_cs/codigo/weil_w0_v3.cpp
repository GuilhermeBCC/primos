// W₀ v3: CALIBRAÇÃO — descobrir a fórmula correta
//
// W₀_emp é confiável (100K zeros + ψ(x) verificada a 0.00%)
// W₀_anal = 2h(i/2) + c·I_Φ  — descobrir c
//
// Hipóteses para a fórmula:
// (A) Σ_ρ h(γ) = 2h(i/2) + (1/π)∫₀^∞ h(r)·Φ(r)dr - Σ Λ/√n·g  [IK bilateral]
// (B) Σ_ρ h(γ) = h(i/2)  + (1/2π)∫₀^∞ h(r)·Φ(r)dr - Σ Λ/√n·g [IK unilateral]
// (C) Σ_ρ h(γ) = 2h(i/2) + (1/2π)∫₀^∞ h(r)·Φ(r)dr - Σ Λ/√n·g [hybrid]
// 
// Testar todas e ver qual bate com W₀_emp
//
// g++ -O3 -march=native -std=c++17 weil_w0_v3.cpp -o weil_w0_v3.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <functional>
using namespace std;

double digamma_re(double a,double b){
    double res=0;double ca=a,cb=b;
    while(ca<20){double d=ca*ca+cb*cb;res-=ca/d;ca+=1;}
    double m2=ca*ca+cb*cb;res+=0.5*log(m2)-ca/(2*m2);
    double z2r=ca*ca-cb*cb,z2i=2*ca*cb,pw_r=z2r,pw_i=z2i,pw_m,t_r,t_i;
    pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(12*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(120*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(252*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(240*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=5*pw_r/(660*pw_m);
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
    printf("  W₀ CALIBRAÇÃO: Descobrir fórmula correta\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double>gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}

    const int PLIM=10000000;
    vector<double>Lambda(PLIM+1,0);
    {vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    for(int p=2;p<=PLIM;p++){if(!is_p[p])continue;double lnp=log((double)p);long long pk=p;while(pk<=PLIM){Lambda[pk]=lnp;if(pk>PLIM/p)break;pk*=p;}}}

    // Usar Gaussianas com α grande o suficiente para que h(γ_max)≈0
    // Para α=0.01: h(74920) = exp(-0.01·5.6e9) = 0 → todos os zeros capturados
    // Para α=0.005: h(74920) = exp(-0.005·5.6e9) = 0 → ok
    // Para α=0.001: h(74920) = exp(-0.001·5.6e9) = 0 → ok (5.6M no expoente)
    // Todos decaem completamente antes de γ_max. Então tail=0 é correto.
    // O problema DEVE ser a fórmula.

    double alphas[]={0.001, 0.003, 0.01, 0.03};
    double half_ln_pi=0.5*log(M_PI);

    printf("  %-10s %10s %10s | ","α","Σ_bilat","P_orb");
    printf("%10s %10s %10s %10s\n","W₀_emp","Form_A","Form_B","Form_C");

    for(double a:alphas){
        auto h=[&](double r)->double{return exp(-a*r*r);};
        auto g=[&](double u)->double{return sqrt(M_PI/a)*exp(-u*u/(4*a));};
        double h_half=exp(a/4);

        double S=0;for(double gam:gamma)S+=h(gam);
        double S_bilat=2*S;

        double P=0;for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P-=Lambda[n]/sqrt((double)n)*g(log((double)n));}

        double W0_emp=S_bilat-P;

        // I_Φ integral: ∫₀^∞ h(r)·Φ(r)·dr onde Φ=Re[ψ(1/4+ir/2)]-½lnπ
        auto integ=[&](double r)->double{return h(r)*(digamma_re(0.25,r/2)-half_ln_pi);};
        double R_max=sqrt(50.0/a);
        double I_raw=0;
        double seg=min(R_max/40.0,100.0);
        for(double lo=0;lo<R_max;lo+=seg){
            double hi=min(lo+seg,R_max);
            I_raw+=adapt_simp(integ,lo,hi,1e-12,25);
        }

        // Fórmula A: bilateral, (1/π)∫
        double W0_A = 2*h_half + I_raw/M_PI;
        // Fórmula B: ½ tudo
        double W0_B = h_half + I_raw/(2*M_PI);
        // Fórmula C: (1/2π)∫ (bilateral integral = ∫_{-∞}^∞ / (2π) = ∫₀^∞/π para par)
        double W0_C = 2*h_half + I_raw/(2*M_PI);

        printf("  %-10.4f %10.4f %10.6f | %10.4f %10.4f %10.4f %10.4f\n",
               a,S_bilat,P,W0_emp,W0_A,W0_B,W0_C);
    }

    // Agora testar com a fórmula CORRETA de ψ(x):
    // ψ(x) = x - Σ x^ρ/ρ - ln(2π) - ½ln(1-x⁻²)
    // Essa é Σ_ρ 1 · (x^ρ/ρ) onde h(γ) → x^{1/2+iγ}/(1/2+iγ)
    // O "W₀" nesse caso é x + ln(2π) + ½ln(1-x⁻²)
    // Podemos verificar: W₀(step) = x - ψ(x) + Σ x^ρ/ρ
    // = x - ψ(x) + (o que calculamos)

    printf("\n  ══ Verificação com ψ(x) — W₀ é ln(2π) ══\n\n");
    {
        // Para a step function de ψ(x):
        // W₀ = ln(2π) ≈ 1.8379 (mais termos pequenos)
        printf("  ln(2π) = %.6f\n\n",log(2*M_PI));

        // A "fórmula" análoga diz W₀ = ?
        // Para h_step não é suave, então a integral I_Φ não se aplica diretamente.
        // Mas isso confirma que W₀ é tipicamente O(1), não O(10).
    }

    // Testar: qual FATOR na frente de I_raw dá W₀_emp?
    printf("  ══ Calibração: W₀_emp = 2h(i/2) + c · I_raw ══\n\n");
    printf("  %-10s %10s %10s %10s\n","α","I_raw","c=(W₀-2h)/I","1/π=%.6f",1/M_PI);

    for(double a:alphas){
        auto h=[&](double r)->double{return exp(-a*r*r);};
        auto g=[&](double u)->double{return sqrt(M_PI/a)*exp(-u*u/(4*a));};
        double h_half=exp(a/4);

        double S=0;for(double gam:gamma)S+=h(gam);
        double P=0;for(int n=2;n<=PLIM;n++){if(Lambda[n]==0)continue;P-=Lambda[n]/sqrt((double)n)*g(log((double)n));}
        double W0_emp=2*S-P;

        auto integ=[&](double r)->double{return h(r)*(digamma_re(0.25,r/2)-half_ln_pi);};
        double R_max=sqrt(50.0/a);
        double I_raw=0;double seg=min(R_max/40.0,100.0);
        for(double lo=0;lo<R_max;lo+=seg){double hi=min(lo+seg,R_max);I_raw+=adapt_simp(integ,lo,hi,1e-12,25);}

        double c=(W0_emp-2*h_half)/I_raw;
        printf("  %-10.4f %10.4f %10.6f\n",a,I_raw,c);
    }

    printf("\n  Se c converge para um valor constante, essa é a normalização correta.\n");
    printf("  1/π = %.6f, 1/(2π) = %.6f\n",1/M_PI,1/(2*M_PI));
    return 0;
}
