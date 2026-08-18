// SELBERG CORRIGIDO: α muito menor para capturar zeros
//
// Problema anterior: α=0.01-0.5 faz h(γ)=exp(-αγ²) → 0 porque γ₁=14.13
// Para α=0.01: h(14.13)=exp(-0.01·200)=exp(-2)=0.14 → OK
// Para α=0.05: h(14.13)=exp(-10)≈0 → mata tudo
//
// Solução: usar α = 0.0001, 0.0005, 0.001, 0.005, 0.01
// E usar Lorentzianas h(r)=1/(1+αr²) que decaem mais lento
//
// g++ -O3 -march=native -std=c++17 selberg_v2.cpp -o selberg_v2.exe

#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <fstream>
#include <string>
#include <chrono>
using namespace std;

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("════════════════════════════════════════════════════════════════\n");
    printf("  SELBERG v2: Duplicação Espectral (α corrigido)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Zeros
    vector<double> gamma;
    {
        ifstream f("zeros_odlyzko.txt");
        string line;
        while(getline(f,line)){if(line.empty()||line[0]=='#')continue;double g=stod(line);if(g>0)gamma.push_back(g);}
    }
    printf("  Zeros: %d (γ₁=%.4f, γ_max=%.4f)\n",(int)gamma.size(),gamma.front(),gamma.back());

    // Primos
    const int N=1000000;
    vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30: π(%d) = %d (ref: 78498) → %s\n\n",N,pi_N,pi_N==78498?"✅":"❌");

    // ══════════════════════════════════════════
    // PARTE A: Gaussianas com α pequeno
    // h(r) = exp(-αr²), g(u) = √(π/α)·exp(-u²/4α)
    // ê₂g(u) = g(u/2) = √(π/α)·exp(-u²/16α)
    // ê₂h(r) = 2h(2r) = 2exp(-4αr²)
    // ══════════════════════════════════════════
    printf("  ══ A: Gaussianas h(r)=exp(-αr²) ══\n\n");
    printf("  %-8s %12s %12s %12s %12s %12s\n",
           "α","Σh(γ)","Σ2h(2γ)","r_esp","r_orb","|Δr/r|");

    double gauss_alphas[] = {0.0001, 0.0003, 0.001, 0.003, 0.01};

    for(double alpha : gauss_alphas){
        double coeff = sqrt(M_PI/alpha);

        // Espectral
        double S1=0,S2d=0;
        for(double g:gamma){S1+=exp(-alpha*g*g);S2d+=2*exp(-4*alpha*g*g);}

        // Órbitas original
        double P1=0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){
                double u=k*lnp;
                double gv=coeff*exp(-u*u/(4*alpha));
                double t=lnp/pk*2*gv;
                if(fabs(t)<1e-15)break;
                P1+=t;pk*=sqrt((double)p);
            }
        }

        // Órbitas dilatada
        double P2=0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){
                double u=k*lnp;
                double gv=coeff*exp(-u*u/(16*alpha));
                double t=lnp/pk*2*gv;
                if(fabs(t)<1e-15)break;
                P2+=t;pk*=sqrt((double)p);
            }
        }

        double r_esp = (S1>1e-10) ? S2d/S1 : 0;
        double r_orb = (P1>1e-10) ? P2/P1 : 0;
        double rel_err = (r_esp>1e-10) ? fabs(r_esp-r_orb)/r_esp : 99;

        printf("  %-8.4f %12.4f %12.4f %12.6f %12.6f %12.4f%%\n",
               alpha,S1,S2d,r_esp,r_orb,rel_err*100);
    }

    // ══════════════════════════════════════════
    // PARTE B: Lorentzianas h(r) = α²/(α²+r²)
    // g(u) = πα·exp(-α|u|)
    // ê₂g(u) = g(u/2) = πα·exp(-α|u|/2)
    // ê₂h(r): FT de g(u/2) = 2πα·α/(α/2)²+r²) = 2α²/((α/2)²+r²)·(π/α)
    //   = 2·(2α)²/((2α)²+(2r)²)·... 
    // Mais simples: FT[g(u/2)] = ∫g(u/2)e^{iru}du = 2∫g(v)e^{2irv}dv = 2h(2r)
    // Logo ê₂h(r) = 2h(2r) = 2α²/(α²+4r²)
    // ══════════════════════════════════════════
    printf("\n  ══ B: Lorentzianas h(r) = α²/(α²+r²) ══\n\n");
    printf("  %-8s %12s %12s %12s %12s %12s\n",
           "α","Σh(γ)","Σ2h(2γ)","r_esp","r_orb","|Δr/r|");

    double lor_alphas[] = {1.0, 3.0, 10.0, 30.0, 100.0};

    for(double alpha : lor_alphas){
        // h(r) = α²/(α²+r²)
        // ê₂h(r) = 2h(2r) = 2α²/(α²+4r²)
        // g(u) = π·α·exp(-α|u|)
        // ê₂g(u) = g(u/2) = π·α·exp(-α|u|/2)

        double S1=0,S2d=0;
        for(double g:gamma){
            S1+=alpha*alpha/(alpha*alpha+g*g);
            S2d+=2*alpha*alpha/(alpha*alpha+4*g*g);
        }

        double P1=0,P2=0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){
                double u=k*lnp;
                double g1=M_PI*alpha*exp(-alpha*u);
                double g2=M_PI*alpha*exp(-alpha*u/2);
                double t1=lnp/pk*2*g1;
                double t2=lnp/pk*2*g2;
                if(fabs(t1)<1e-15&&fabs(t2)<1e-15)break;
                P1+=t1;P2+=t2;
                pk*=sqrt((double)p);
            }
        }

        double r_esp = (S1>1e-10) ? S2d/S1 : 0;
        double r_orb = (P1>1e-10) ? P2/P1 : 0;
        double rel_err = (r_esp>1e-10) ? fabs(r_esp-r_orb)/r_esp : 99;

        printf("  %-8.1f %12.4f %12.4f %12.6f %12.6f %12.4f%%\n",
               alpha,S1,S2d,r_esp,r_orb,rel_err*100);
    }

    // ══════════════════════════════════════════
    // PARTE C: Verificação direta de Weil (sanity)
    // Σh(γ) ≈ W₀ - P, onde W₀ contém termos de background
    // Computar residual = Σh(γ) - (-P) = Σh(γ) + P ≈ W₀
    // W₀ deve ser consistente entre funções
    // ══════════════════════════════════════════
    printf("\n  ══ C: Sanity — W₀ = Σh(γ) + P consistente? ══\n\n");
    printf("  %-8s %8s %12s %12s %12s\n","Tipo","param","Σh(γ)","P","W₀=Σh+P");

    for(double alpha : {0.001, 0.003, 0.01}){
        double coeff=sqrt(M_PI/alpha);
        double S=0;for(double g:gamma)S+=exp(-alpha*g*g);
        double P=0;
        for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){double u=k*lnp;double gv=coeff*exp(-u*u/(4*alpha));double t=lnp/pk*2*gv;if(fabs(t)<1e-15)break;P+=t;pk*=sqrt((double)p);}}
        printf("  %-8s %8.4f %12.4f %12.4f %12.4f\n","Gauss",alpha,S,P,S+P);
    }
    for(double alpha : {3.0, 10.0, 30.0}){
        double S=0;for(double g:gamma)S+=alpha*alpha/(alpha*alpha+g*g);
        double P=0;
        for(int p=2;p<=N;p++){if(!is_p[p])continue;double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){double u=k*lnp;double gv=M_PI*alpha*exp(-alpha*u);double t=lnp/pk*2*gv;if(fabs(t)<1e-15)break;P+=t;pk*=sqrt((double)p);}}
        printf("  %-8s %8.1f %12.4f %12.4f %12.4f\n","Lorentz",alpha,S,P,S+P);
    }

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
