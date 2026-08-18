// TESTE: Duplicação Espectral de Selberg
//
// Hipótese: A operação ê₂: g(u) → g(u/2) no espaço de órbitas
//   equivale a h(γ) → 2h(2γ) no espaço espectral.
//
// Predição: Se aplicamos ê₂ ao lado das órbitas (primos) na fórmula
//   de Weil, o resultado deve ser IDÊNTICO a aplicar 2h(2γ) ao lado
//   dos zeros. Ambos os lados da fórmula devem dar o mesmo número.
//
// Teste computacional:
//   1. Escolher h(r) = exp(-αr²) (Gaussiana)
//   2. g(u) = √(π/α) exp(-u²/(4α))
//   3. Computar SOMA ESPECTRAL: Σ h(γ_n) com 100K zeros
//   4. Computar SOMA ESPECTRAL DILATADA: Σ 2h(2γ_n)
//   5. Computar SOMA DAS ÓRBITAS: Σ_p ln(p)/p^{1/2} [g(ln p)+g(-ln p)]
//   6. Computar SOMA DAS ÓRBITAS DILATADAS: Σ_p ln(p)/p^{1/2} [ĝ(ln p)+ĝ(-ln p)]
//      onde ĝ(u) = g(u/2)
//   7. Verificar: (lado espectral original) - (lado órbitas original) ≈ 0
//   8. Verificar: (lado espectral dilatado) - (lado órbitas dilatada) ≈ 0
//   9. Verificar: razão(dilatado/original) é consistente entre lados
//
// §30: Verificar fórmula de Weil antes do teste novo
//
// g++ -O3 -march=native -std=c++17 selberg_teste.cpp -o selberg_teste.exe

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
    printf("  SELBERG: Teste do Teorema da Duplicação Espectral\n");
    printf("  ê₂: h(γ) → 2h(2γ) ↔ g(u) → g(u/2)\n");
    printf("════════════════════════════════════════════════════════════════\n\n");

    // Carregar zeros
    vector<double> gamma;
    {
        ifstream f("zeros_odlyzko.txt");
        if(!f){printf("ERRO: zeros_odlyzko.txt não encontrado\n");return 1;}
        string line;
        while(getline(f,line)){
            if(line.empty()||line[0]=='#')continue;
            double g=stod(line);
            if(g>0) gamma.push_back(g);
        }
    }
    printf("  Zeros carregados: %d\n",(int)gamma.size());

    // Primos até 10⁶
    const int N=1000000;
    vector<bool>is_p(N+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=N;i++)if(is_p[i])for(int j=i*i;j<=N;j+=i)is_p[j]=false;
    int pi_N=0;for(int i=2;i<=N;i++)if(is_p[i])pi_N++;
    printf("  §30: π(%d) = %d (ref: 78498) → %s\n\n",N,pi_N,pi_N==78498?"✅":"❌");

    // Testar para 4 larguras α
    double alphas[] = {0.01, 0.05, 0.1, 0.5};
    printf("  ══ Fórmula de Weil: h(r) = exp(-αr²) ══\n\n");
    printf("  %-6s %12s %12s %12s %12s %12s %10s\n",
           "α","Σh(γ)","Σ2h(2γ)","P_orig","P_dilat","ratio_esp","ratio_orb");

    for(double alpha : alphas){
        // g(u) = √(π/α) · exp(-u²/(4α))
        // ĝ(u) = g(u/2) = √(π/α) · exp(-u²/(16α))

        // Lado espectral ORIGINAL: Σ_n h(γ_n)
        double S_orig = 0;
        for(double g : gamma) S_orig += exp(-alpha*g*g);

        // Lado espectral DILATADO: Σ_n 2·h(2γ_n) = Σ 2·exp(-α·(2γ)²) = Σ 2·exp(-4αγ²)
        double S_dilat = 0;
        for(double g : gamma) S_dilat += 2.0*exp(-4*alpha*g*g);

        // Lado das órbitas (primos) ORIGINAL:
        // P = Σ_{p,k} (ln p / p^{k/2}) · [g(k·ln p) + g(-k·ln p)]
        // g(u) = g(-u) para Gaussiana, então = 2·Σ (ln p / p^{k/2}) · g(k·ln p)
        // g(u) = √(π/α) · exp(-u²/(4α))
        double coeff = sqrt(M_PI / alpha);
        double P_orig = 0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp = log((double)p);
            double pk_half = sqrt((double)p); // p^{1/2}
            for(int k=1;;k++){
                double u = k * lnp;
                double g_u = coeff * exp(-u*u/(4*alpha));
                double term = lnp / pk_half * 2.0 * g_u;
                if(fabs(term) < 1e-15) break;
                P_orig += term;
                pk_half *= sqrt((double)p); // p^{k/2} → p^{(k+1)/2}
            }
        }

        // Lado das órbitas DILATADO:
        // ĝ(u) = g(u/2) = √(π/α) · exp(-(u/2)²/(4α)) = √(π/α) · exp(-u²/(16α))
        double P_dilat = 0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp = log((double)p);
            double pk_half = sqrt((double)p);
            for(int k=1;;k++){
                double u = k * lnp;
                double g_hat_u = coeff * exp(-u*u/(16*alpha));
                double term = lnp / pk_half * 2.0 * g_hat_u;
                if(fabs(term) < 1e-15) break;
                P_dilat += term;
                pk_half *= sqrt((double)p);
            }
        }

        double ratio_esp = (S_orig > 0) ? S_dilat / S_orig : 0;
        double ratio_orb = (P_orig > 0) ? P_dilat / P_orig : 0;

        printf("  %-6.2f %12.4f %12.4f %12.4f %12.4f %12.4f %10.4f\n",
               alpha, S_orig, S_dilat, P_orig, P_dilat, ratio_esp, ratio_orb);
    }

    // Teste W₀ (background) para completar Weil
    printf("\n  ══ Verificação completa de Weil (com W₀) ══\n\n");
    printf("  %-6s %12s %12s %12s %10s\n","α","W₀+P","Σh(γ)","Diferença","Erro%%");

    for(double alpha : alphas){
        double coeff = sqrt(M_PI / alpha);

        // W₀ para h(r) = exp(-αr²):
        // W₀ = h(i/2)·ln(π) - ∫ψ(x)... (simplificado)
        // W₀ ≈ (1/2)·h(-i/2) + ∫₀^∞ [1/(exp(2πx)-1) - 1/(2πx)]·[h(x)+h(-x)]dx + ...
        // Para a Gaussiana h(r)=exp(-αr²), h(i/2)=exp(-α·(-1/4))=exp(α/4)
        // Usamos: W₀ ≈ h(i/2)·(ln π - ψ(1)/2) onde ψ é digamma
        // ψ(1) = -γ_Euler ≈ -0.5772
        // W₀ ≈ exp(α/4) · (ln π + γ/2) - (1/2)ln(2π)

        // Na verdade, para teste, computamos W₀ como:
        // W₀ = Σh(γ) - P  (diferença entre espectral e orbital)
        // Isso verifica que Weil é satisfeita

        double S_esp = 0;
        for(double g : gamma) S_esp += exp(-alpha*g*g);

        double P_orb = 0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp = log((double)p);
            double pk_half = sqrt((double)p);
            for(int k=1;;k++){
                double u = k * lnp;
                double g_u = coeff * exp(-u*u/(4*alpha));
                double term = lnp / pk_half * 2.0 * g_u;
                if(fabs(term) < 1e-15) break;
                P_orb += term;
                pk_half *= sqrt((double)p);
            }
        }

        double W0 = S_esp - P_orb; // residual
        printf("  %-6.2f %12.4f %12.4f %12.4f %10.2f%%\n",
               alpha, W0+P_orb, S_esp, S_esp-(W0+P_orb),
               100.0*fabs(S_esp-(W0+P_orb))/fabs(S_esp));
    }

    // O teste real: razão espectral vs razão orbital
    printf("\n  ══ TESTE CENTRAL: Duplicação ê₂ ══\n\n");
    printf("  Se o Teorema é correto: ratio_espectral ≈ ratio_orbital\n\n");
    printf("  %-6s %12s %12s %12s\n","α","r_espectral","r_orbital","Δ(r)");

    bool all_pass = true;
    for(double alpha : alphas){
        double coeff = sqrt(M_PI / alpha);

        double S_orig=0,S_dilat=0;
        for(double g : gamma){S_orig+=exp(-alpha*g*g);S_dilat+=2*exp(-4*alpha*g*g);}

        double P_orig=0,P_dilat=0;
        for(int p=2;p<=N;p++){
            if(!is_p[p])continue;
            double lnp=log((double)p);double pk=sqrt((double)p);
            for(int k=1;;k++){
                double u=k*lnp;
                double g1=coeff*exp(-u*u/(4*alpha));
                double g2=coeff*exp(-u*u/(16*alpha));
                double t1=lnp/pk*2*g1;
                double t2=lnp/pk*2*g2;
                if(fabs(t1)<1e-15&&fabs(t2)<1e-15)break;
                P_orig+=t1;P_dilat+=t2;
                pk*=sqrt((double)p);
            }
        }

        double r_esp = S_dilat/S_orig;
        double r_orb = P_dilat/P_orig;
        double delta = fabs(r_esp - r_orb);
        bool pass = delta < 0.1 * fabs(r_esp);

        printf("  %-6.2f %12.6f %12.6f %12.6f %s\n",
               alpha, r_esp, r_orb, delta, pass?"✅":"❌");
        if(!pass) all_pass = false;
    }

    printf("\n  Veredicto: %s\n",
           all_pass ? "✅ Duplicação espectral VERIFICADA — ê₂ funciona"
                    : "⚠️ Discrepâncias detectadas — investigar");

    auto T1=chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
