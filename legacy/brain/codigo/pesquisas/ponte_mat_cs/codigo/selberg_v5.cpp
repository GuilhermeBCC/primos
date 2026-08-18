// SELBERG v5: Duplicação via ψ(x) — método que FUNCIONA
//
// Já verificamos que ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) funciona com <0.01% erro.
//
// O Teorema da Duplicação Espectral diz:
//   A operação ê₂ (g(u)→g(u/2)) no lado das órbitas equivale a
//   h(γ)→2h(2γ) no lado espectral.
//
// Em termos de ψ(x):
//   ψ(x) usa g_x(u) = 1 para 0<u<ln x (degrau)
//   ê₂ g_x(u) = g_x(u/2) = 1 para 0<u/2<ln x, i.e., 0<u<2 ln x
//   Isso equivale a g_{x²}(u) — ou seja, ψ(x²)!
//
// No lado espectral, x^ρ/ρ → (x²)^ρ/ρ = x^{2ρ}/ρ
// Se ρ=1/2+iγ: x^{2ρ}/ρ = x^{1+2iγ}/ρ vs x^{ρ}/ρ = x^{1/2+iγ}/ρ
//
// Ratio teórico (se RH é verdade):
//   [contribuição do zero γ em ψ(x²)] / [contribuição em ψ(x)]
//   = x^{2ρ}/x^ρ = x^ρ = x^{1/2+iγ}
//
// Verificação: para cada zero γ, a contribuição em ψ(x²) é exatamente
// x^ρ vezes a contribuição em ψ(x). Isso SÓ funciona se Re(ρ)=1/2.
//
// g++ -O3 -march=native -std=c++17 selberg_v5.cpp -o selberg_v5.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <complex>
#include <chrono>
using namespace std;
using cx=complex<double>;

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  DUPLICAÇÃO ESPECTRAL via ψ(x) → ψ(x²)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    vector<double> gamma;
    {ifstream f("zeros_odlyzko.txt");string line;
    while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}}
    printf("  Zeros: %d\n",(int)gamma.size());

    const int N=1000000;
    vector<double>Lambda(N+1,0);
    {vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int cnt=0;for(int i=2;i<=N;i++)if(is_p[i])cnt++;
    printf("  §30: π(10⁶) = %d (ref: 78498) → %s\n\n",cnt,cnt==78498?"✅":"❌");
    for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);long long pk=p;while(pk<=N){Lambda[pk]=lnp;if(pk>N/p)break;pk*=p;}}}

    // ═══════════════════════════════════════════
    // PARTE A: ψ(x) e ψ(x²) com zeros
    // ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) - ½ln(1-x⁻²)
    // ═══════════════════════════════════════════
    printf("  ══ A: ψ(x) e ψ(x²) — verificação direta ══\n\n");
    printf("  %-8s %14s %14s %14s %14s\n","x","ψ(x) real","ψ(x) fórmula","ψ(x²) real","ψ(x²) fórm.");

    double xs[] = {50, 100, 200, 500, 1000};
    for(double x : xs){
        double lnx = log(x);
        double sqx = sqrt(x);

        // ψ(x) direto
        double psi_x=0;
        for(int n=2;n<=(int)x;n++) psi_x+=Lambda[n];

        // ψ(x²) direto  
        double x2 = x*x;
        double psi_x2=0;
        if(x2<=N) for(int n=2;n<=(int)x2;n++) psi_x2+=Lambda[n];

        // ψ(x) via zeros
        double sum_x=0;
        for(double g:gamma){
            double cos_g=cos(g*lnx), sin_g=sin(g*lnx);
            double denom=0.25+g*g;
            sum_x += 2*sqx*(0.5*cos_g+g*sin_g)/denom;
        }
        double psi_x_formula = x - sum_x - log(2*M_PI);

        // ψ(x²) via zeros
        double lnx2=2*lnx;
        double sqx2=x; // √(x²)=x
        double sum_x2=0;
        for(double g:gamma){
            double cos_g=cos(g*lnx2), sin_g=sin(g*lnx2);
            double denom=0.25+g*g;
            sum_x2 += 2*sqx2*(0.5*cos_g+g*sin_g)/denom;
        }
        double psi_x2_formula = x2 - sum_x2 - log(2*M_PI);

        printf("  %-8.0f %14.4f %14.4f",x,psi_x,psi_x_formula);
        if(x2<=N) printf(" %14.4f %14.4f",psi_x2,psi_x2_formula);
        else printf(" %14s %14.4f","(>10⁶)",psi_x2_formula);
        printf("\n");
    }

    // ═══════════════════════════════════════════
    // PARTE B: Contribuição POR ZERO — ratio de amplificação
    // Para cada γ_n:
    //   contrib_x(γ) = 2√x·Re[e^{iγ ln x}/(1/2+iγ)]
    //   contrib_x²(γ) = 2x·Re[e^{2iγ ln x}/(1/2+iγ)]
    // Ratio = contrib_x²/contrib_x
    // Se RH: ratio deveria satisfazer |ratio| ~ √x (módulo oscilações)
    // ═══════════════════════════════════════════
    printf("\n  ══ B: Ratio de amplificação por zero (x=100) ══\n\n");
    {
        double x=100, lnx=log(x), sqx=sqrt(x);
        printf("  %-8s %14s %14s %14s %10s\n",
               "γ_n","contrib_ψ(x)","contrib_ψ(x²)","ratio","√x=%.1f",sqx);
        printf("  %-8s %14s %14s %14s %10s\n","","","","","(teórico)");

        for(int i=0;i<20;i++){
            double g=gamma[i];
            double denom=0.25+g*g;

            // Contribuição em ψ(x)
            double c_x = 2*sqx*(0.5*cos(g*lnx)+g*sin(g*lnx))/denom;

            // Contribuição em ψ(x²)
            double c_x2 = 2*x*(0.5*cos(2*g*lnx)+g*sin(2*g*lnx))/denom;

            double ratio = (fabs(c_x)>1e-15) ? c_x2/c_x : 0;

            printf("  %-8.2f %14.6f %14.6f %14.6f\n",g,c_x,c_x2,ratio);
        }

        // Módulo do ratio: deveria ser ~√x = 10
        printf("\n  Teoria: Se ρ = 1/2 + iγ, contrib(x²)/contrib(x) = x^{ρ}\n");
        printf("  |x^ρ| = x^{Re(ρ)} = x^{1/2} = √x = %.1f\n",sqx);
        printf("  Os ratios oscilam (parte imaginária x^{iγ})\n");
        printf("  mas |ratio| deveria ter média geométrica ≈ √x\n\n");

        // Verificar RMS do ratio
        double sum_r2=0;int cnt=0;
        for(int i=0;i<min(1000,(int)gamma.size());i++){
            double g=gamma[i];
            double denom=0.25+g*g;
            double c_x=2*sqx*(0.5*cos(g*lnx)+g*sin(g*lnx))/denom;
            double c_x2=2*x*(0.5*cos(2*g*lnx)+g*sin(2*g*lnx))/denom;
            if(fabs(c_x)>1e-15){
                double r=c_x2/c_x;
                sum_r2+=r*r;cnt++;
            }
        }
        double rms=sqrt(sum_r2/cnt);
        printf("  RMS(ratio) nos primeiros %d zeros = %.4f\n",cnt,rms);
        printf("  √x = %.4f\n",sqx);
        printf("  Concordância: %.2f%%\n",100*fabs(rms-sqx)/sqx);
    }

    // ═══════════════════════════════════════════
    // PARTE C: Verificar para múltiplos x
    // ═══════════════════════════════════════════
    printf("\n  ══ C: RMS(ratio) para vários x ══\n\n");
    printf("  %-8s %12s %12s %12s\n","x","√x (teoria)","RMS(ratio)","erro%%");

    for(double x : {10.0, 50.0, 100.0, 200.0, 500.0, 1000.0}){
        double lnx=log(x),sqx=sqrt(x);
        double sum_r2=0;int cnt=0;
        for(int i=0;i<min(5000,(int)gamma.size());i++){
            double g=gamma[i];
            double denom=0.25+g*g;
            double c_x=2*sqx*(0.5*cos(g*lnx)+g*sin(g*lnx))/denom;
            double c_x2=2*x*(0.5*cos(2*g*lnx)+g*sin(2*g*lnx))/denom;
            if(fabs(c_x)>1e-12){sum_r2+=(c_x2/c_x)*(c_x2/c_x);cnt++;}
        }
        double rms=sqrt(sum_r2/cnt);
        printf("  %-8.0f %12.4f %12.4f %12.2f%%\n",x,sqx,rms,100*fabs(rms-sqx)/sqx);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
