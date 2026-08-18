// SELBERG v4: W₀ EXATO via Fórmula de Guinand-Weil
//
// A forma EXATA (Iwaniec-Kowalski, Thm 5.12) para ζ de Riemann é:
//
//   Σ_γ h(γ) = ĥ(1) - Σ_{n≥2} Λ(n)/√n · ĥ(n) + I(h)
//
// onde ĥ(x) = (1/2π)∫_{-∞}^{∞} h(r) x^{-ir} dr = (1/2π)∫ h(r)e^{-ir ln x}dr
//            = g(ln x)  (a transformada de Fourier avaliada em ln x)
//
// e I(h) é o "termo integral de Weil":
//   I(h) = (1/2π) ∫_{-∞}^{∞} h(r) · Φ(r) dr
// com
//   Φ(r) = (Γ'/Γ)(1/4 + ir/2) / 2 + (Γ'/Γ)(1/4 - ir/2) / 2
//         - ln π / 2 - ln π / 2
//  Ou seja: Φ(r) = Re[ψ(1/4+ir/2)] - ln π
//  (onde ψ = Γ'/Γ é a digamma)
//
// FORMA MAIS LIMPA (Rubinstein, "Computational Methods"):
//   Σ_γ h(γ) = g(0)·(2 - ln 4π - 2γ_E)/2  ← isto é W₀ para o caso ξ
//              + ∫₀^∞ [g(0)-g(x)]·[(e^{x/2}+e^{-x/2})/4 · 1/(sinh(x/2)²)] dx
//              ... (complicado)
//
// ABORDAGEM PRAGMÁTICA: Usar a fórmula ψ(x) e verificar DIRETAMENTE.
//
// A fórmula explícita para ψ(x) é:
//   ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) - (1/2)ln(1-1/x²)
//
// Se RH: ρ = 1/2 ± iγ, e x^ρ/ρ = x^{1/2}·(e^{iγ ln x}/(1/2+iγ) + conj)
//
// Vamos computar AMBOS os lados para x concreto e verificar.
//
// g++ -O3 -march=native -std=c++17 selberg_v4.cpp -o selberg_v4.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <complex>
#include <chrono>
using namespace std;
using cx = complex<double>;

// Re[ψ(a+ib)] via recorrência + assintótica
double digamma_re(double a, double b) {
    double result = 0;
    double ca = a, cb = b;
    while (ca < 15) {
        double d = ca*ca + cb*cb;
        result -= ca / d;
        ca += 1.0;
    }
    double mod2 = ca*ca + cb*cb;
    result += 0.5*log(mod2);
    result -= ca / (2*mod2);
    double z2r = ca*ca - cb*cb, z2i = 2*ca*cb;
    double z2m = z2r*z2r + z2i*z2i;
    result -= z2r / (12*z2m);
    double z4r = z2r*z2r - z2i*z2i, z4i = 2*z2r*z2i;
    double z4m = z4r*z4r + z4i*z4i;
    result += z4r / (120*z4m);
    double z6r = z4r*z2r - z4i*z2i, z6i = z4r*z2i + z4i*z2r;
    double z6m = z6r*z6r + z6i*z6i;
    result -= z6r / (252*z6m);
    return result;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  WEIL-SELBERG v4: Verificação DIRETA + Duplicação\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Zeros
    vector<double> gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n",(int)gamma.size());

    // Primos/Λ(n) até 10⁶
    const int N=1000000;
    vector<double> Lambda(N+1, 0);
    {
        vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
        for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
        int cnt=0;for(int i=2;i<=N;i++)if(is_p[i])cnt++;
        printf("  §30: π(%d) = %d (ref: 78498) → %s\n",N,cnt,cnt==78498?"✅":"❌");
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp=log((double)p);
            long long pk=p;
            while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}
        }
    }

    // ═══════════════════════════════════════════
    // ABORDAGEM 1: ψ(x) diretamente
    // ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) - (1/2)ln(1-x^{-2})
    // ═══════════════════════════════════════════
    printf("\n  ══ A: Verificação de ψ(x) com zeros ══\n\n");
    printf("  %-10s %14s %14s %14s %10s\n","x","ψ(x) real","ψ(x) fórmula","diff","|err/ψ|");

    double x_tests[] = {100, 1000, 10000, 100000, 500000};
    for(double x : x_tests){
        // ψ(x) direto
        double psi_real = 0;
        for(int n=2;n<=(int)x;n++) psi_real += Lambda[n];

        // ψ(x) via zeros
        double sqx = sqrt(x);
        double lnx = log(x);
        double sum_zeros = 0;
        for(double g : gamma){
            // ρ = 1/2 + iγ: x^ρ/ρ = x^{1/2}·e^{iγ ln x}/(1/2+iγ)
            // + conjugado: 2·Re[x^{1/2}·e^{iγ ln x}/(1/2+iγ)]
            double cos_g = cos(g * lnx);
            double sin_g = sin(g * lnx);
            double denom = 0.25 + g*g;
            // Re[e^{iγ ln x}/(1/2+iγ)] = (0.5·cos + γ·sin) / (0.25+γ²)
            double re_part = (0.5*cos_g + g*sin_g) / denom;
            sum_zeros += 2 * sqx * re_part;
        }

        double psi_formula = x - sum_zeros - log(2*M_PI);
        // O termo -1/2·ln(1-x^{-2}) é desprezível para x grande
        if(x > 2) psi_formula -= 0.5*log(1.0 - 1.0/(x*x));

        double diff = psi_real - psi_formula;
        double rel = fabs(diff)/fabs(psi_real)*100;

        printf("  %-10.0f %14.4f %14.4f %14.4f %10.2f%%\n",
               x, psi_real, psi_formula, diff, rel);
    }

    // ═══════════════════════════════════════════
    // ABORDAGEM 2: Fórmula de Weil-Guinand CORRETA
    // A forma do Conrey/Iwaniec é:
    //   Σ_γ h(γ) = ĝ(1) + I(h) - Σ_{n≥2} Λ(n)/√n · ĝ(n)
    // onde ĝ(n) = g(ln n) + g(-ln n) = 2g(ln n) para g par
    // e I(h) = (1/2π)∫ h(r)·[Re ψ(1/4+ir/2) - ln√π] dr
    //
    // Mas na verdade, a forma PADRÃO é (Montgomery-Vaughan, p.404):
    //   Σ_{γ} h(γ) = h(i/2) + h(-i/2) 
    //                + (1/2π)∫_{-∞}^{∞} h(r) Φ(r) dr
    //                - 2 Σ_{n=1}^{∞} Λ(n)/√n · g(ln n)
    // com Φ(r) = Re[ψ(1/4+ir/2)] - (1/2)ln π
    //
    // Para h par: Σ_γ h(γ) conta cada zero UMA vez (γ > 0)
    // Na soma bilateral: Σ_{γ>0} 2h(γ) = RHS
    // ═══════════════════════════════════════════
    printf("\n  ══ B: Weil-Guinand com W₀ analítico ══\n\n");

    struct TF{const char*name;double a;int t;};
    TF tests[]={
        {"Gauss 1e-4",0.0001,0},{"Gauss 1e-3",0.001,0},{"Gauss 5e-3",0.005,0},
        {"Lorentz 1",1.0,1},{"Lorentz 3",3.0,1},{"Lorentz 10",10.0,1},
    };

    printf("  %-14s %11s %11s %11s %11s %8s\n",
           "Func","Σh(γ)","h(i/2)","I_Φ","P_orb","err%%");

    for(auto& tf : tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        auto g=[&](double u)->double{return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));};

        // h(i/2): r=i/2, r²=-1/4
        double h_half = tf.t==0 ? exp(a/4) : a*a/(a*a-0.25);

        // Espectral: Σ_{γ>0} h(γ)  (cada zero contado uma vez)
        double spectral=0;
        for(double gam:gamma) spectral+=h(gam);

        // I_Φ = (1/2π)∫_{-∞}^{∞} h(r)·Φ(r)dr = (1/π)∫₀^∞ h(r)·Φ(r)dr (h par)
        // Φ(r) = Re[ψ(1/4+ir/2)] - (1/2)ln π
        double I_phi=0;
        {
            double half_ln_pi = 0.5*log(M_PI);
            double dr=0.01, R_max=500;
            // Adaptar R_max
            if(tf.t==0 && a>=0.005) R_max=100;
            if(tf.t==0 && a>=0.001 && a<0.005) R_max=200;
            for(double r=0;r<=R_max;r+=dr){
                double phi=digamma_re(0.25,r/2.0)-half_ln_pi;
                double integ=h(r)*phi;
                double w=(r==0||r>=R_max)?0.5:1.0;
                I_phi+=w*integ*dr;
            }
            I_phi/=M_PI;
        }

        // P_orb = -2·Σ_{n≥2} Λ(n)/√n · g(ln n)
        double P_orb=0;
        for(int n=2;n<=N;n++){
            if(Lambda[n]==0)continue;
            P_orb -= 2.0*Lambda[n]/sqrt((double)n)*g(log((double)n));
        }

        double rhs = h_half + I_phi + P_orb;
        double err = (fabs(spectral)>1e-8) ? 100*fabs(spectral-rhs)/fabs(spectral) : 0;

        printf("  %-14s %11.4f %11.4f %11.4f %11.4f %8.2f%%\n",
               tf.name,spectral,h_half,I_phi,P_orb,err);
    }

    // ═══════════════════════════════════════════
    // ABORDAGEM 3: DUPLICAÇÃO com Weil verificada
    // ê₂h(r) = 2h(2r), ê₂g(u) = g(u/2)
    // Verificar: Σ ê₂h(γ) = ê₂h(i/2) + I_Φ(ê₂h) + P(ê₂g)
    // ═══════════════════════════════════════════
    printf("\n  ══ C: Duplicação ê₂ com Weil verificada ══\n\n");
    printf("  %-14s %11s %11s %11s %11s %8s\n",
           "Func","Σh(γ)","Σê₂h(γ)","RHS(ê₂)","ratio","err_ê₂%%");

    for(auto& tf : tests){
        double a=tf.a;
        auto h=[&](double r)->double{return tf.t==0?exp(-a*r*r):a*a/(a*a+r*r);};
        auto g=[&](double u)->double{return tf.t==0?sqrt(M_PI/a)*exp(-u*u/(4*a)):(M_PI/a)*exp(-a*fabs(u));};

        auto h2=[&](double r)->double{return 2*h(2*r);};
        auto g2=[&](double u)->double{return g(u/2);};

        // ê₂h(i/2) = 2h(i) → r=i, r²=-1
        double h2_half;
        if(tf.t==0) h2_half=2*exp(a); // 2·exp(-a·(-1))
        else {
            if(a>1) h2_half=2*a*a/(a*a-1);
            else h2_half=1e15; // diverge
        }

        double S_orig=0,S_dilat=0;
        for(double gam:gamma){S_orig+=h(gam);S_dilat+=h2(gam);}

        // I_Φ(ê₂h)
        double I_phi2=0;
        {
            double half_ln_pi=0.5*log(M_PI);
            double dr=0.01,R_max=500;
            if(tf.t==0 && a>=0.001) R_max=200;
            for(double r=0;r<=R_max;r+=dr){
                double phi=digamma_re(0.25,r/2.0)-half_ln_pi;
                double integ=h2(r)*phi;
                double w=(r==0||r>=R_max)?0.5:1.0;
                I_phi2+=w*integ*dr;
            }
            I_phi2/=M_PI;
        }

        // P(ê₂g) = -2·Σ Λ(n)/√n · g₂(ln n)
        double P2=0;
        for(int n=2;n<=N;n++){
            if(Lambda[n]==0)continue;
            P2-=2*Lambda[n]/sqrt((double)n)*g2(log((double)n));
        }

        double rhs2=h2_half+I_phi2+P2;
        double ratio=(S_orig>1e-10)?S_dilat/S_orig:0;
        double err=(fabs(S_dilat)>1e-8)?100*fabs(S_dilat-rhs2)/fabs(S_dilat):0;

        printf("  %-14s %11.4f %11.4f %11.4f %11.6f %8.2f%%\n",
               tf.name,S_orig,S_dilat,rhs2,ratio,err);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
