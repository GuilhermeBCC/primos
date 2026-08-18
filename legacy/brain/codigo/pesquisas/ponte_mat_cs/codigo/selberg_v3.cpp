// SELBERG v3: Duplicação Espectral com W₀ COMPLETO
//
// A fórmula de Weil completa é:
//   Σ_ρ h(γ) = W₀(h) - Σ_{p,k} (ln p/p^{k/2}) [g(k ln p) + g(-k ln p)]
//
// onde W₀(h) contém:
//   W₀ = h(i/2) + h(-i/2)                           (polo de ζ em s=1)
//       - (ln π) · g(0)                               (fator Γ)
//       - 2 ∫₀^∞ [g(0) - g(u)] / (e^u - 1) · e^{u/2} du   (integral Γ'/Γ)
//
// Ou equivalentemente (forma de Barner/Conrey):
//   W₀ = g(0)[ln π + γ_Euler] + (1/2π)∫_{-∞}^{∞} h(r)·Re[Γ'/Γ(1/4+ir/2)] dr
//       + h(i/2) + h(-i/2) - g(0)·ln π
//
// Forma prática para funções pares (Patterson):
//   W₀ = 2h(0) - g(0)·ln π + (1/π)∫₀^∞ h(r)·Re[ψ(1/4+ir/2)] dr
// onde ψ = Γ'/Γ é a função digamma
//
// Para GAUSSIANA h(r) = exp(-αr²):
//   h(i/2) = exp(-α(-1/4)) = exp(α/4)
//   g(0) = √(π/α)
//   ∫ e integral numérica
//
// Para LORENTZIANA h(r) = β²/(β²+r²):
//   h(i/2) = β²/(β²-1/4) (precisa β > 1/2)
//   g(0) = π/β · 1 = π/β · exp(0) = π/β
//
// g++ -O3 -march=native -std=c++17 selberg_v3.cpp -o selberg_v3.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <chrono>
using namespace std;

// Digamma via série assintótica (Stirling) para Re(z) grande
// ψ(z) ≈ ln(z) - 1/(2z) - 1/(12z²) + 1/(120z⁴) - ...
// Para z complexo, usamos recorrência ψ(z+1) = ψ(z) + 1/z
// para trazer z para região assintótica
double digamma_real(double x) {
    // Recorrência para x > 10
    double result = 0;
    while (x < 10) { result -= 1.0/x; x += 1.0; }
    // Série assintótica
    double inv = 1.0/x;
    double inv2 = inv*inv;
    result += log(x) - 0.5*inv
             - inv2*(1.0/12 - inv2*(1.0/120 - inv2*(1.0/252
             - inv2*(1.0/240 - inv2/132.0))));
    return result;
}

// Re[ψ(a + ib)] para a,b reais
// ψ(z) onde z = a + ib
// Usamos recorrência e série assintótica
double digamma_re(double a, double b) {
    double result_re = 0;
    // Recorrência: ψ(z+1) = ψ(z) + 1/z → ψ(z) = ψ(z+n) - Σ 1/(z+k)
    double cur_a = a, cur_b = b;
    while (cur_a < 10) {
        double denom = cur_a*cur_a + cur_b*cur_b;
        result_re -= cur_a / denom;
        cur_a += 1.0;
    }
    // Assintótico para |z| grande: ψ(z) ≈ ln(z) - 1/(2z) - 1/(12z²) + ...
    // ln(z) = ln|z| + i·arg(z) → Re[ln(z)] = 0.5·ln(a²+b²)
    double mod2 = cur_a*cur_a + cur_b*cur_b;
    result_re += 0.5 * log(mod2); // Re[ln(z)]
    // -1/(2z) → Re[-1/(2z)] = -a/(2(a²+b²))
    result_re -= cur_a / (2*mod2);
    // -1/(12z²) → Re[-1/(12z²)], z² = a²-b²+2iab
    double z2_re = cur_a*cur_a - cur_b*cur_b;
    double z2_im = 2*cur_a*cur_b;
    double z2_mod2 = z2_re*z2_re + z2_im*z2_im;
    result_re -= z2_re / (12*z2_mod2);
    // +1/(120z⁴)
    double z4_re = z2_re*z2_re - z2_im*z2_im;
    double z4_im = 2*z2_re*z2_im;
    double z4_mod2 = z4_re*z4_re + z4_im*z4_im;
    result_re += z4_re / (120*z4_mod2);

    return result_re;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  SELBERG v3: W₀ COMPLETO + Duplicação Espectral\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Zeros
    vector<double> gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n",(int)gamma.size());

    // Primos
    const int PLIM=10000000;
    vector<bool>is_p(PLIM+1,true);is_p[0]=is_p[1]=false;
    for(int p=2;(long long)p*p<=PLIM;p++)if(is_p[p])for(int m=p*p;m<=PLIM;m+=p)is_p[m]=false;
    vector<int>primes;for(int p=2;p<=PLIM;p++)if(is_p[p])primes.push_back(p);
    printf("  Primos: %d (até %d)\n",(int)primes.size(),PLIM);
    printf("  §30: π(10⁷) = %d (ref: 664579) → %s\n\n",
           (int)primes.size(),(int)primes.size()==664579?"✅":"❌");

    // ═══════════════════════════════════════════
    // PARTE 1: Verificar Weil COM W₀ analítico
    // ═══════════════════════════════════════════
    //
    // Fórmula (Conrey/Iwaniec):
    //   Σ_{γ>0} [h(γ)+h(-γ)] = W₀ + P
    // onde:
    //   P = -Σ_{p,k} (ln p/p^{k/2}) [g(k ln p)+g(-k ln p)]
    //   W₀ = [h(i/2)+h(-i/2)]/1 + integral_part
    //   integral_part = (1/π)∫₀^∞ h(r)·Re[ψ(1/4+ir/2)]dr - g(0)·ln(π) + ...
    //
    // Forma simplificada (Rubinstein, lcalc):
    //   Σ_γ h(γ) = -Σ_n Λ(n)/√n · ĝ(ln n) + h(i/2) + h(-i/2)
    //              + (1/2π)∫ h(r)·[-ln π + Re(Γ'/Γ)(1/4+ir/2)]dr
    // onde ĝ(u) = g(u)+g(-u) para funções pares = 2g(u)
    //
    // Para h pares: h(γ) = h(-γ), h(i/2) = h(-i/2)
    //   Σ_γ 2h(γ) = 2h(i/2) + I_Γ + P
    //   onde I_Γ = (1/π)∫₀^∞ h(r)·Re[ψ(1/4+ir/2) - (1/2)ln π]dr

    const double EULER_GAMMA = 0.5772156649015329;

    printf("  ══ PARTE 1: Weil completo para 6 funções de teste ══\n\n");
    printf("  %-20s %10s %10s %10s %10s %8s\n",
           "Função","Σ2h(γ)","W₀","P_orbital","W₀+P","erro%%");

    struct Test {
        const char* name;
        double param;
        int type; // 0=gauss, 1=lorentz
    };
    Test tests[] = {
        {"Gauss α=0.0001",0.0001,0},
        {"Gauss α=0.001",0.001,0},
        {"Gauss α=0.005",0.005,0},
        {"Lorentz β=1",1.0,1},
        {"Lorentz β=3",3.0,1},
        {"Lorentz β=10",10.0,1},
    };

    for(auto& t : tests){
        double alpha = t.param;

        // h, g para cada tipo
        auto h = [&](double r) -> double {
            if(t.type==0) return exp(-alpha*r*r);
            else return alpha*alpha/(alpha*alpha+r*r);
        };
        auto g = [&](double u) -> double {
            if(t.type==0) return sqrt(M_PI/alpha)*exp(-u*u/(4*alpha));
            else return (M_PI/alpha)*exp(-alpha*fabs(u));
        };
        // h(i/2): substituir r = i/2 → r² = -1/4
        double h_half;
        if(t.type==0) h_half = exp(-alpha*(-0.25)); // = exp(α/4)
        else h_half = alpha*alpha/(alpha*alpha-0.25); // β²/(β²-1/4)

        // 1. Lado espectral: Σ_{γ>0} 2·h(γ)
        double spectral = 0;
        for(double gam : gamma) spectral += 2.0 * h(gam);

        // 2. W₀ = 2·h(i/2) + I_Γ
        // I_Γ = (1/π)∫₀^∞ h(r)·[Re ψ(1/4+ir/2) - (1/2)ln π] dr
        // Integração numérica (trapézio, r de 0 a R_max)
        double I_gamma = 0;
        {
            double half_ln_pi = 0.5*log(M_PI);
            double dr = 0.05;
            double R_max = 300; // suficiente para ambas as funções
            if(t.type==0 && alpha > 0.001) R_max = 100;
            for(double r=0; r<=R_max; r+=dr){
                double psi_re = digamma_re(0.25, r/2.0);
                double integrand = h(r) * (psi_re - half_ln_pi);
                double w = (r==0 || r>=R_max) ? 0.5 : 1.0;
                I_gamma += w * integrand * dr;
            }
            I_gamma /= M_PI;
        }
        double W0 = 2.0*h_half + I_gamma;

        // 3. Lado orbital: P = -Σ (ln p / p^{k/2})·[g(k ln p)+g(-k ln p)]
        double P_orb = 0;
        for(int p : primes){
            double lnp = log((double)p);
            double pk_half = sqrt((double)p);
            for(int k=1;;k++){
                double u = k*lnp;
                double gv = g(u) + g(-u); // g é par para Gauss, g(-u)=g(u); para Lorentz g(u)=g(-u) se u>0
                double term = lnp / pk_half * gv;
                if(fabs(term) < 1e-15) break;
                P_orb -= term;
                pk_half *= sqrt((double)p);
            }
        }

        double rhs = W0 + P_orb;
        double err_pct = (fabs(spectral)>1e-10) ? 100.0*fabs(spectral-rhs)/fabs(spectral) : 0;

        printf("  %-20s %10.4f %10.4f %10.4f %10.4f %8.3f%%\n",
               t.name, spectral, W0, P_orb, rhs, err_pct);
    }

    // ═══════════════════════════════════════════
    // PARTE 2: Duplicação Espectral com W₀
    // Se ê₂h(r) = 2h(2r), então:
    //   Σ 2·ê₂h(γ) = W₀(ê₂h) + P(ê₂g)
    // e W₀(ê₂h), P(ê₂g) devem ser computados com as funções transformadas
    // ═══════════════════════════════════════════
    printf("\n  ══ PARTE 2: Duplicação ê₂ com W₀ completo ══\n\n");
    printf("  %-20s %10s %10s %10s %10s %8s\n",
           "Função","Σ_orig","Σ_dilat","W₀+P_dil","ratio_e","err%%");

    for(auto& t : tests){
        double alpha = t.param;

        auto h = [&](double r) -> double {
            if(t.type==0) return exp(-alpha*r*r);
            else return alpha*alpha/(alpha*alpha+r*r);
        };
        auto g = [&](double u) -> double {
            if(t.type==0) return sqrt(M_PI/alpha)*exp(-u*u/(4*alpha));
            else return (M_PI/alpha)*exp(-alpha*fabs(u));
        };

        // ê₂h(r) = 2h(2r)
        auto h2 = [&](double r) -> double { return 2.0*h(2.0*r); };
        // ê₂g(u) = g(u/2)
        auto g2 = [&](double u) -> double { return g(u/2.0); };

        // Original spectral
        double S_orig = 0;
        for(double gam : gamma) S_orig += 2.0*h(gam);

        // Dilatado spectral
        double S_dilat = 0;
        for(double gam : gamma) S_dilat += 2.0*h2(gam);

        // ê₂h(i/2) = 2h(2·i/2) = 2h(i)
        // Para Gauss: 2·exp(-α·(-1)) = 2·exp(α)
        // Para Lorentz: 2·α²/(α²-1) (precisa α>1)
        double h2_half;
        if(t.type==0) h2_half = 2.0*exp(alpha);
        else {
            if(alpha*alpha > 1.0) h2_half = 2.0*alpha*alpha/(alpha*alpha-1.0);
            else h2_half = 1e10; // singularidade
        }

        // W₀(ê₂h) = 2·ê₂h(i/2) + I_Γ(ê₂h)
        double I_gamma2 = 0;
        {
            double half_ln_pi = 0.5*log(M_PI);
            double dr = 0.05;
            double R_max = 300;
            for(double r=0;r<=R_max;r+=dr){
                double psi_re = digamma_re(0.25, r/2.0);
                double integrand = h2(r) * (psi_re - half_ln_pi);
                double w = (r==0||r>=R_max) ? 0.5 : 1.0;
                I_gamma2 += w*integrand*dr;
            }
            I_gamma2 /= M_PI;
        }
        double W0_dilat = 2.0*h2_half + I_gamma2;

        // P(ê₂g) = -Σ (ln p/p^{k/2})·[ê₂g(k ln p)+ê₂g(-k ln p)]
        double P_dilat = 0;
        for(int p : primes){
            double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){
                double u=k*lnp;
                double gv=g2(u)+g2(-u);
                double term=lnp/pk*gv;
                if(fabs(term)<1e-15)break;
                P_dilat-=term;pk*=sqrt((double)p);
            }
        }

        double rhs_dilat = W0_dilat + P_dilat;
        double err = (fabs(S_dilat)>1e-10) ? 100*fabs(S_dilat-rhs_dilat)/fabs(S_dilat) : 0;
        double ratio = (S_orig>1e-10) ? S_dilat/S_orig : 0;

        printf("  %-20s %10.4f %10.4f %10.4f %10.6f %8.3f%%\n",
               t.name, S_orig, S_dilat, rhs_dilat, ratio, err);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
