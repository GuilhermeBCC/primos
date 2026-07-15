// TESTE FINAL: c teórico via Hardy-Littlewood vs c medido
// Pesquisa de Guilherme Farias Lima
//
// A variância de π(x, x+W) pode ser prevista pela conjectura de Hardy-Littlewood:
//
//   var(π(x,x+W)) = Σ_{d=1}^{W-1} S₂(d)·(1-d/W) / ln²(x) + mean
//
// onde S₂(d) é a série singular para twin primes à distância d:
//   S₂(d) = 0 se d é ímpar
//   S₂(d) = 2·C₂·∏_{p|d, p>2} (p-1)/(p-2) se d é par
//   C₂ = ∏_{p>2} (1 - 1/(p-1)²) ≈ 0.66016
//
// Se var/mean teórico ≈ 0.6 medido, o padrão é INTEIRAMENTE Hardy-Littlewood.
//
// Compilar: g++ -O3 -march=native -o teste_hl.exe teste_hardy_littlewood.cpp -lm

#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <algorithm>

std::vector<int> sieve_primes(int limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (int i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (int j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    for (int i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back(i);
    return primes;
}

std::vector<int> sieve_large(long long limit) {
    std::vector<bool> is_p(limit + 1, true);
    is_p[0] = is_p[1] = false;
    for (long long i = 2; i * i <= limit; i++)
        if (is_p[i])
            for (long long j = i * i; j <= limit; j += i)
                is_p[j] = false;
    std::vector<int> primes;
    primes.reserve(limit / 10);
    for (long long i = 2; i <= limit; i++)
        if (is_p[i]) primes.push_back((int)i);
    return primes;
}

int main() {
    printf("==========================================================\n");
    printf("TESTE FINAL: c TEÓRICO (Hardy-Littlewood) vs c MEDIDO\n");
    printf("==========================================================\n");
    printf("Pesquisa de Guilherme Farias Lima\n\n");
    
    // ===== PARTE 1: Calcular C₂ (constante de twin primes) =====
    printf("===== PARTE 1: CONSTANTE C₂ =====\n\n");
    
    auto small_primes = sieve_primes(10000);
    
    // C₂ = ∏_{p>2} (1 - 1/(p-1)²)
    double C2 = 1.0;
    for (int i = 1; i < (int)small_primes.size(); i++) { // i=1 pula p=2
        int p = small_primes[i];
        C2 *= 1.0 - 1.0 / ((double)(p - 1) * (p - 1));
    }
    printf("C₂ = ∏_{p>2}(1-1/(p-1)²) = %.8f\n", C2);
    printf("(Valor exato: 0.66016...)\n\n");
    
    // ===== PARTE 2: Série singular S₂(d) para cada d =====
    printf("===== PARTE 2: SÉRIE SINGULAR S₂(d) =====\n\n");
    
    // S₂(d) para d par = 2·C₂·∏_{p|d, p>2} (p-1)/(p-2)
    // S₂(d) para d ímpar = 0
    
    auto compute_S2 = [&](int d) -> double {
        if (d % 2 != 0) return 0.0;
        double S = 2.0 * C2;
        for (int i = 1; i < (int)small_primes.size(); i++) {
            int p = small_primes[i];
            if (p > d) break;
            if (d % p == 0) {
                S *= (double)(p - 1) / (p - 2);
            }
        }
        return S;
    };
    
    // Mostrar S₂ para d pequenos
    printf("  d  | S₂(d)  | Nota\n");
    printf("  ---|--------|-----\n");
    for (int d = 1; d <= 30; d++) {
        double s2 = compute_S2(d);
        const char* nota = "";
        if (d == 2) nota = "← twin primes";
        if (d == 6) nota = "← sexy primes";
        if (d == 30) nota = "← primorial(5)";
        printf("  %2d | %.4f | %s\n", d, s2, nota);
    }
    
    // ===== PARTE 3: Variância teórica de Hardy-Littlewood =====
    printf("\n\n===== PARTE 3: VARIÂNCIA TEÓRICA vs MEDIDA =====\n\n");
    
    // Para uma janela de tamanho W ao redor de x:
    //   mean = W / ln(x)
    //   var_HL = Σ_{d=1}^{W-1} S₂(d)·(1-d/W) / ln²(x) + mean - mean²/algumcorr
    //
    // Simplificando (Gallagher 1976):
    //   var ≈ (1/ln²(x)) · Σ_{d=1}^{W-1} S₂(d)·(1-d/W)
    //       + W/ln(x)     [contribuição do termo diagonal]
    //       - W²/ln²(x) × (algo de ordem inferior)
    //
    // Na prática, para W >> 1:
    //   var ≈ mean + (1/ln²(x)) · Σ_{d=1}^{W-1} S₂(d)·(1-d/W) - mean²/N
    //
    // O termo chave é a soma Σ S₂(d)(1-d/W).
    // Para W grande, essa soma ≈ W · <S₂> onde <S₂> é a média de S₂
    
    // Calcular soma de S₂ para vários W
    printf("  W    | Σ S₂(1-d/W) | Σ/W     | <S₂>    | var_HL/mean | c_teórico\n");
    printf("  -----|-------------|---------|---------|-------------|----------\n");
    
    int test_W[] = {30, 50, 100, 200, 400, 800, 1000, 2000, 5000};
    double lnx = log(3e8); // ln(3×10⁸) ≈ 19.5
    
    for (int W : test_W) {
        double sum_S2 = 0;
        for (int d = 1; d < W; d++) {
            sum_S2 += compute_S2(d) * (1.0 - (double)d / W);
        }
        
        double mean = (double)W / lnx;
        // var = mean + sum_S2/ln²(x)
        // Mas a série singular dá a parte CORRELATIVA da variância.
        // A variância total é:
        //   var = mean + (covariance sum)/ln²(x)
        //   var = W/ln(x) + sum_S2/ln²(x) - (W/ln(x))²·???
        //
        // Gallagher (1976) prova que sob Hardy-Littlewood:
        //   var(π(x,x+h)) ~ h/ln(x)  para h/ln(x) → ∞
        // o que daria var/mean → 1 (Poisson!).
        //
        // Mas isso é para h → ∞ com x. Para h FIXO:
        //   var ≈ Σ_{d=0}^{h-1} [S₂(|d|)/ln²(x)] + mean - mean²/... 
        //   ≈ mean · (1 + Σ_{d=1}^{h-1} S₂(d)(1-d/h) / (h/ln(x) · ln(x)))
        //   ≈ mean · (1 + sum_S2 / (mean · ln(x)))
        //
        // Hmm, let me be more careful.
        // E[π(x,x+h)] = h/ln(x) = mean
        // E[π²] = Σ_{n,m ∈ [x,x+h]} P(n prime ∧ m prime)
        //       = Σ_{n=m} P(n prime) + Σ_{n≠m} P(n,m both prime)
        //       = mean + Σ_{d=1}^{h-1} (h-d) · S₂(d)/ln²(x) · 2
        //         (factor 2 because d can be positive or negative, and (h-d) pairs at distance d)
        // 
        // var = E[π²] - (E[π])²
        //     = mean + 2·Σ_{d=1}^{h-1} (h-d)·S₂(d)/ln²(x) - mean²
        //     = mean + 2·Σ_{d=1}^{h-1} (h-d)·S₂(d)/ln²(x) - h²/ln²(x)
        //
        // var/mean = 1 + [2·Σ(h-d)·S₂(d) - h²] / (h·ln(x))
        
        double sum_weighted = 0;
        for (int d = 1; d < W; d++) {
            sum_weighted += (double)(W - d) * compute_S2(d);
        }
        
        double var_hl = mean + (2.0 * sum_weighted - (double)W * W) / (lnx * lnx);
        double c_teorico = var_hl / mean;
        
        printf("  %4d | %11.1f | %7.3f | %7.4f | %11.4f | %9.4f\n",
               W, sum_S2, sum_S2 / W, sum_S2 / (W / 2.0), // /W/2 porque metade são ímpares
               c_teorico, c_teorico);
    }
    
    // ===== PARTE 4: Medição direta de c em várias escalas =====
    printf("\n\n===== PARTE 4: c MEDIDO EM VÁRIAS ESCALAS =====\n\n");
    
    long long LIMIT = 500000000LL;
    printf("Gerando primos até %lld...\n", LIMIT);
    auto primes = sieve_large(LIMIT);
    printf("Total: %d primos\n\n", (int)primes.size());
    
    std::vector<bool> is_prime(LIMIT + 1, false);
    for (int p : primes) is_prime[p] = true;
    
    // Medir var/mean em regiões de x diferentes (para ver se depende de ln(x))
    printf("  Região         | ln(x)  | W=400  c | W=1000 c | W=2000 c\n");
    printf("  ---------------|--------|----------|----------|--------\n");
    
    long long regions[][2] = {
        {10000000, 20000000},
        {50000000, 100000000},
        {100000000, 200000000},
        {200000000, 400000000}
    };
    
    for (auto& reg : regions) {
        long long x0 = reg[0], x1 = reg[1];
        double lnx_local = log((double)(x0 + x1) / 2);
        
        printf("  [%.0e, %.0e] | %6.2f |", (double)x0, (double)x1, lnx_local);
        
        for (int W : {400, 1000, 2000}) {
            double s1 = 0, s2 = 0;
            int nw = 0;
            
            for (long long x = x0; x + W < x1; x += W) {
                int c = 0;
                for (long long i = x; i < x + W; i++)
                    if (is_prime[i]) c++;
                s1 += c;
                s2 += (double)c * c;
                nw++;
            }
            
            double mu = s1 / nw;
            double var = s2 / nw - mu * mu;
            double c_val = var / mu;
            printf(" %8.4f |", c_val);
        }
        printf("\n");
    }
    
    // ===== PARTE 5: Previsão teórica detalhada =====
    printf("\n\n===== PARTE 5: COMPARAÇÃO FINAL c_teórico vs c_medido =====\n\n");
    
    // Calcular c teórico para W=400 e W=1000 ao redor de x=2×10⁸
    for (int W : {400, 1000, 2000}) {
        double lnx_val = log(2e8);
        double mean = (double)W / lnx_val;
        
        double sum_weighted = 0;
        for (int d = 1; d < W; d++) {
            sum_weighted += (double)(W - d) * compute_S2(d);
        }
        
        double var_hl = mean + (2.0 * sum_weighted - (double)W * W) / (lnx_val * lnx_val);
        double c_teorico = var_hl / mean;
        
        // Medição direta na região [10⁸, 4×10⁸]
        double s1 = 0, s2 = 0;
        int nw = 0;
        for (long long x = 100000000; x + W < 400000000; x += W) {
            int c = 0;
            for (long long i = x; i < x + W; i++)
                if (is_prime[i]) c++;
            s1 += c; s2 += (double)c * c; nw++;
        }
        double mu = s1 / nw;
        double var_obs = s2 / nw - mu * mu;
        double c_medido = var_obs / mu;
        
        printf("  W = %d:\n", W);
        printf("    mean = %.2f, ln(x) = %.2f\n", mu, lnx_val);
        printf("    c_teórico (Hardy-Littlewood) = %.6f\n", c_teorico);
        printf("    c_medido                     = %.6f\n", c_medido);
        printf("    Diferença                    = %+.6f (%.2f%%)\n",
               c_medido - c_teorico, 100.0 * (c_medido - c_teorico) / c_medido);
        printf("    Ratio c_medido/c_teórico     = %.4f\n\n", c_medido / c_teorico);
    }
    
    // ===== VALIDAÇÃO =====
    printf("\n==========================================================\n");
    printf("[VALIDACAO]\n");
    printf("hipotese: c_medido ≈ 0.6 é explicado por Hardy-Littlewood\n");
    printf("arquivo_teste: teste_hardy_littlewood.cpp\n");
    printf("escala: 5×10^8\n");
    printf("nivel_rigor: R2-R3\n");
    printf("criterio: Se |c_teorico - c_medido| < 0.05 → HL explica tudo\n");
    printf("          Se |c_teorico - c_medido| > 0.05 → existe resíduo\n");
    
    return 0;
}
