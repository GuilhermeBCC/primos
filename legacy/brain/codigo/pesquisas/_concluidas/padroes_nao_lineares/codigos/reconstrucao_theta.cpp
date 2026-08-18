// RECONSTRUÇÃO: θ(x) a partir dos zeros da zeta
// Pesquisa de Guilherme Farias Lima — 2026-05-12
//
// TEORIA: A fórmula explícita de von Mangoldt diz:
//   ψ(x) = x - Σ_ρ x^ρ/ρ - ln(2π) - ½ln(1-x⁻²)
//
// Para θ(x) ≈ ψ(x), podemos aproximar:
//   θ(x) ≈ x - Σ_{k=1}^{K} 2·Re(x^ρ_k / ρ_k) - ln(2π)
//
// onde ρ_k = 1/2 + i·γ_k (assumindo RH)
//
// TESTES:
//   1. Reconstruir θ(x) com 5, 10, 20, 30 zeros e comparar com real
//   2. Medir o RMSE da reconstrução vs número de zeros
//   3. Verificar que a reconstrução MELHORA com mais zeros
//   4. Calcular a "informação capturada" por cada zero adicional
//
// g++ -O3 -march=native -o reconstrucao.exe reconstrucao_theta.cpp -lm

#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>

int main(){
    printf("==========================================================\n");
    printf("RECONSTRUÇÃO DE θ(x) A PARTIR DOS ZEROS DA ZETA\n");
    printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
    printf("==========================================================\n\n");
    
    // 50 primeiros zeros (para ir além de 30)
    double zz[]={
        14.134725,21.022040,25.010858,30.424876,32.935062,
        37.586178,40.918719,43.327073,48.005151,49.773832,
        52.970321,56.446248,59.347044,60.831779,65.112544,
        67.079811,69.546402,72.067158,75.704691,77.144840,
        79.337375,82.910381,84.735493,87.425275,88.809111,
        92.491899,94.651344,95.870634,98.831194,101.317851,
        // 31-50 (valores aproximados dos zeros seguintes)
        103.725538,105.446623,107.168611,111.029535,111.874659,
        114.320220,116.226680,118.790783,121.370125,122.946829,
        124.256819,127.516684,129.578704,131.087688,133.497737,
        134.756510,138.116042,139.736209,141.123707,143.111846
    };
    int NZ_MAX=50;
    
    // Crivo
    long long N=500000000LL;
    printf("Crivo até %lld...\n",N);
    std::vector<bool> is_p(N+1,true);
    is_p[0]=is_p[1]=false;
    for(long long i=2;i*i<=N;i++) if(is_p[i]) for(long long j=i*i;j<=N;j+=i) is_p[j]=false;
    
    // θ(x) real — amostrar em 500 pontos log-space
    int nsamp=500;
    double t_min=log(100.0), t_max=log((double)N);
    double dt=(t_max-t_min)/nsamp;
    
    printf("Calculando θ(x) real...\n");
    std::vector<long long> x_vals(nsamp+1);
    std::vector<double> theta_real(nsamp+1,0);
    
    for(int i=0;i<=nsamp;i++){
        x_vals[i]=(long long)exp(t_min+i*dt);
        if(x_vals[i]>N) x_vals[i]=N;
    }
    
    {double th=0; int si=0;
    for(long long n=2;n<=N&&si<=nsamp;n++){
        if(is_p[n]) th+=log((double)n);
        while(si<=nsamp&&n>=x_vals[si]){theta_real[si]=th;si++;}
    }
    while(si<=nsamp){theta_real[si]=th;si++;}}
    
    printf("θ(5×10⁸) = %.2f\n\n",theta_real[nsamp]);
    
    // Reconstrução com K zeros
    // θ_K(x) ≈ x - Σ_{k=1}^{K} 2·Re(x^ρ/ρ) - ln(2π)
    // onde x^ρ = x^(1/2+iγ) = √x · (cos(γ·ln x) + i·sin(γ·ln x))
    // Re(x^ρ/ρ) = √x · [Re(1/ρ)·cos(γ·ln x) - Im(1/ρ)·sin(γ·ln x)]
    //           = √x / |ρ|² · [½·cos(γ·ln x) + γ·sin(γ·ln x)]
    
    auto theta_approx = [&](double x, int K) -> double {
        double sum = x - log(2*M_PI);
        double lnx = log(x);
        double sqx = sqrt(x);
        
        for(int k=0; k<K && k<NZ_MAX; k++){
            double gamma = zz[k];
            // ρ = 1/2 + iγ
            // x^ρ = x^(1/2) · e^{iγ·ln(x)} = √x · (cos(γ·lnx) + i·sin(γ·lnx))
            double cos_g = cos(gamma * lnx);
            double sin_g = sin(gamma * lnx);
            // 1/ρ = (1/2 - iγ) / (1/4 + γ²)
            double denom = 0.25 + gamma*gamma;
            double re_inv_rho = 0.5 / denom;
            double im_inv_rho = -gamma / denom;
            // Re(x^ρ/ρ) = Re(x^ρ · (1/ρ))
            //            = √x · (cos_g · re_inv_rho - sin_g · im_inv_rho)
            double re_contrib = sqx * (cos_g * re_inv_rho - sin_g * im_inv_rho);
            // Cada zero ρ contribui junto com ρ̄ = 1/2 - iγ
            // A soma ρ + ρ̄ dá 2·Re
            sum -= 2.0 * re_contrib;
        }
        
        // Termos adicionais: -½·ln(1-x⁻²) ≈ 0 para x grande
        // Contribuição dos "zeros triviais" (polos nos inteiros negativos pares)
        // -Σ_{n=1}^∞ x^{-2n}/(-2n) ≈ negligível para x > 100
        
        return sum;
    };
    
    // ==========================================
    // TESTE 1: Reconstrução visual com K=5,10,20,30,50 zeros
    // ==========================================
    printf("===== TESTE 1: RECONSTRUÇÃO DE θ(x) =====\n\n");
    
    int K_vals[] = {1, 5, 10, 20, 30, 50};
    int n_K = 6;
    
    // Calcular RMSE para cada K
    printf("  K zeros | RMSE(θ)    | RMSE/√N   | RMSE relativo\n");
    printf("  --------|------------|-----------|-------------\n");
    
    for(int ki=0; ki<n_K; ki++){
        int K = K_vals[ki];
        if(K > NZ_MAX) K = NZ_MAX;
        
        double sum_sq = 0;
        int count = 0;
        
        for(int i=10; i<=nsamp; i+=2){ // saltar pontos iniciais (x<1000)
            double x = (double)x_vals[i];
            if(x < 1000) continue;
            double approx = theta_approx(x, K);
            double real = theta_real[i];
            double err = approx - real;
            sum_sq += err*err;
            count++;
        }
        
        double rmse = sqrt(sum_sq/count);
        double sqrt_N = sqrt((double)N);
        printf("  %3d     | %10.1f | %9.4f | %8.4f%%\n",
               K, rmse, rmse/sqrt_N, 100*rmse/theta_real[nsamp]);
    }
    
    // ==========================================
    // TESTE 2: Informação por zero — RMSE incremental
    // ==========================================
    printf("\n===== TESTE 2: INFORMAÇÃO POR ZERO =====\n\n");
    printf("  K  | RMSE      | ΔRMSE     | %% melhoria\n");
    printf("  ---|-----------|-----------|----------\n");
    
    double prev_rmse = 0;
    for(int K=0; K<=NZ_MAX; K++){
        double sum_sq = 0;
        int count = 0;
        
        for(int i=10; i<=nsamp; i+=2){
            double x = (double)x_vals[i];
            if(x < 1000) continue;
            double approx = theta_approx(x, K);
            double real = theta_real[i];
            double err = approx - real;
            sum_sq += err*err;
            count++;
        }
        
        double rmse = sqrt(sum_sq/count);
        if(K==0 || K==1 || K==2 || K==3 || K==5 || K==10 || K==15 || 
           K==20 || K==25 || K==30 || K==40 || K==50){
            double improve = (prev_rmse > 0) ? 100*(prev_rmse-rmse)/prev_rmse : 0;
            printf("  %2d | %9.1f | %+9.1f | %+.1f%%\n",
                   K, rmse, -(prev_rmse-rmse), improve);
        }
        prev_rmse = rmse;
    }
    
    // ==========================================
    // TESTE 3: Comparação pontual em escalas específicas
    // ==========================================
    printf("\n===== TESTE 3: COMPARAÇÃO PONTUAL =====\n\n");
    
    long long test_x[] = {1000, 10000, 100000, 1000000, 10000000, 100000000, 500000000};
    int n_test = 7;
    
    printf("  x         | θ(x) real    | θ₃₀(x)       | Erro      | Erro%%\n");
    printf("  ----------|--------------|---------------|-----------|------\n");
    
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        // Encontrar θ real mais próximo
        double theta_r = 0;
        {double th=0;
        for(long long n=2; n<=x; n++){
            if(n<=N && is_p[n]) th+=log((double)n);
        }
        theta_r = th;}
        
        double theta_30 = theta_approx((double)x, 30);
        double err = theta_30 - theta_r;
        double err_pct = 100*err/theta_r;
        
        printf("  %9lld | %12.1f | %13.1f | %+9.1f | %+.3f%%\n",
               x, theta_r, theta_30, err, err_pct);
    }
    
    // ==========================================
    // TESTE 4: Resíduo normalizado — deveria ser O(√x)
    // ==========================================
    printf("\n===== TESTE 4: RESÍDUO θ(x)-θ₃₀(x) vs √x =====\n\n");
    printf("  x         | |θ-θ₃₀|   | √x        | Ratio\n");
    printf("  ----------|-----------|-----------|------\n");
    
    for(int t=0; t<n_test; t++){
        long long x = test_x[t];
        double theta_r = 0;
        {double th=0;
        for(long long n=2;n<=x;n++){if(n<=N&&is_p[n])th+=log((double)n);}
        theta_r=th;}
        
        double theta_30 = theta_approx((double)x, 30);
        double err = fabs(theta_30 - theta_r);
        double sqx = sqrt((double)x);
        
        printf("  %9lld | %9.1f | %9.1f | %5.2f\n",
               x, err, sqx, err/sqx);
    }
    
    printf("\n  Se |θ-θ₃₀|/√x → constante, o resíduo é dominado pelos zeros > ρ₃₀\n");
    printf("  (cada um contribuindo ~√x/γ)\n");
    
    // ==========================================
    // TESTE 5: Reconstrução da "escada" de primos
    // ==========================================
    printf("\n===== TESTE 5: DETECÇÃO DE PRIMOS VIA RECONSTRUÇÃO =====\n\n");
    
    // Em escala pequena, θ(x) tem saltos em cada primo
    // θ₃₀(x) deveria mostrar picos perto dos primos
    
    // Derivada numérica de θ₃₀(x) em [100, 300]
    printf("  Derivada de θ₃₀(x) — picos devem coincidir com primos:\n\n");
    printf("  x   | dθ₃₀/dx | primo? | Status\n");
    printf("  ----|---------|--------|-------\n");
    
    int hits=0, misses=0, false_pos=0;
    for(int x=101; x<=200; x++){
        double dx=0.5;
        double dtheta = (theta_approx(x+dx,30) - theta_approx(x-dx,30)) / (2*dx);
        bool is_peak = (dtheta > 1.5); // limiar
        bool is_prime = (x<=N && is_p[x]);
        
        if(is_peak || is_prime){
            const char* st = (is_peak&&is_prime) ? "✅" : 
                             (is_peak&&!is_prime) ? "❌ FP" : 
                             (!is_peak&&is_prime) ? "❌ FN" : "—";
            if(is_peak&&is_prime) hits++;
            else if(is_peak&&!is_prime) false_pos++;
            else if(!is_peak&&is_prime) misses++;
            
            printf("  %3d | %7.3f | %s    | %s\n",
                   x, dtheta, is_prime?"SIM":"NÃO", st);
        }
    }
    printf("\n  Acertos: %d, Falsos Positivos: %d, Falsos Negativos: %d\n",
           hits, false_pos, misses);
    printf("  Precisão: %.1f%%, Recall: %.1f%%\n",
           100.0*hits/(hits+false_pos+0.001), 100.0*hits/(hits+misses+0.001));
    
    printf("\n[VALIDACAO]\n");
    printf("hipotese: θ(x) pode ser reconstruída a partir dos zeros\n");
    printf("escala: até 5×10⁸\n");
    printf("nivel_rigor: R3 (5 testes quantitativos)\n");
    
    return 0;
}
