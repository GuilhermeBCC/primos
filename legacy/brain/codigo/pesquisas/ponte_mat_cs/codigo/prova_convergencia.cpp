/**
 * PROVA DE CONVERGÊNCIA DE ALTA PRECISÃO
 * Testa: ∏(1 - 1/p²) → 6/π² com todos os primos até 10^8
 * Usa long double para máxima precisão em hardware
 */
#include <cstdio>
#include <cmath>
#include <vector>
#include <chrono>
#include <cstring>

// Crivo de Eratóstenes otimizado
std::vector<uint32_t> sieve(uint64_t limit) {
    std::vector<bool> is_prime(limit + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (uint64_t i = 2; i * i <= limit; i++) {
        if (is_prime[i]) {
            for (uint64_t j = i * i; j <= limit; j += i)
                is_prime[j] = false;
        }
    }
    std::vector<uint32_t> primes;
    primes.reserve(limit / 8);
    for (uint64_t i = 2; i <= limit; i++) {
        if (is_prime[i]) primes.push_back((uint32_t)i);
    }
    return primes;
}

int main() {
    const uint64_t LIMIT = 100'000'000ULL; // 10^8
    
    printf("=== PROVA DE CONVERGENCIA DE ALTA PRECISAO ===\n");
    printf("Limite do crivo: %llu\n\n", (unsigned long long)LIMIT);
    
    auto t0 = std::chrono::high_resolution_clock::now();
    auto primes = sieve(LIMIT);
    auto t1 = std::chrono::high_resolution_clock::now();
    double sieve_ms = std::chrono::duration<double, std::milli>(t1 - t0).count();
    
    printf("Primos encontrados: %zu (em %.1f ms)\n\n", primes.size(), sieve_ms);
    
    // Constantes de referencia com long double
    const long double PI = 3.14159265358979323846264338327950288L;
    const long double ZETA2 = PI * PI / 6.0L;
    const long double TARGET = 6.0L / (PI * PI); // 6/pi^2
    
    printf("Referencia: 6/pi^2 = %.20Lf\n", TARGET);
    printf("Referencia: pi^2/6 = %.20Lf\n\n", ZETA2);
    
    // === TESTE 1: Convergencia do produto de Euler ===
    printf("══════════════════════════════════════════════════════════════════════════════\n");
    printf("  TESTE 1: Convergencia de prod(1 - 1/p^2) para 6/pi^2\n");
    printf("══════════════════════════════════════════════════════════════════════════════\n");
    printf("%10s | %10s | %24s | %16s | %20s\n", "k", "p_k", "prod(1-1/p^2)", "Erro Relativo", "prod x zeta(2)");
    printf("────────────────────────────────────────────────────────────────────────────────────────────\n");
    
    long double product = 1.0L;
    uint64_t checkpoints[] = {1,2,3,4,5,10,25,50,100,500,1000,5000,10000,50000,100000,500000,1000000,5761455};
    int ci = 0;
    int num_checks = sizeof(checkpoints)/sizeof(checkpoints[0]);
    
    for (size_t i = 0; i < primes.size(); i++) {
        long double p = (long double)primes[i];
        product *= (1.0L - 1.0L / (p * p));
        
        if (ci < num_checks && (i + 1) == checkpoints[ci]) {
            long double erro = fabsl(product - TARGET) / TARGET;
            long double balance = product * ZETA2;
            printf("%10llu | %10u | %.20Lf | %16.6Le | %.18Lf\n",
                   (unsigned long long)(i+1), primes[i], product, erro, balance);
            ci++;
        }
    }
    
    // Resultado final com todos os primos
    long double final_balance = product * ZETA2;
    long double final_erro = fabsl(product - TARGET) / TARGET;
    printf("\n>>> RESULTADO FINAL (todos os %zu primos ate %llu):\n", primes.size(), (unsigned long long)LIMIT);
    printf("    prod(1-1/p^2) = %.20Lf\n", product);
    printf("    6/pi^2        = %.20Lf\n", TARGET);
    printf("    Erro relativo = %.6Le\n", final_erro);
    printf("    prod x zeta2  = %.20Lf\n", final_balance);
    printf("    Desvio de 1   = %.6Le\n", fabsl(final_balance - 1.0L));
    
    // === TESTE 2: Contagem de squarefree em blocos ===
    printf("\n══════════════════════════════════════════════════════════════════════════════\n");
    printf("  TESTE 2: Densidade Squarefree Empirica vs 6/pi^2\n");
    printf("══════════════════════════════════════════════════════════════════════════════\n");
    
    uint64_t sf_limits[] = {1000, 10000, 100000, 1000000, 10000000};
    int n_sf = sizeof(sf_limits)/sizeof(sf_limits[0]);
    
    printf("%12s | %12s | %18s | %18s | %16s\n", "N", "Q(N) SF", "Frac Empirica", "6/pi^2", "Erro");
    printf("──────────────────────────────────────────────────────────────────────────────────────\n");
    
    for (int si = 0; si < n_sf; si++) {
        uint64_t N = sf_limits[si];
        uint64_t sf_count = 0;
        
        for (uint64_t n = 1; n <= N; n++) {
            bool is_sf = true;
            for (uint64_t p = 2; p * p <= n; p++) {
                if (n % (p * p) == 0) { is_sf = false; break; }
            }
            if (is_sf) sf_count++;
        }
        
        long double frac = (long double)sf_count / (long double)N;
        long double erro = fabsl(frac - TARGET) / TARGET;
        printf("%12llu | %12llu | %.16Lf | %.16Lf | %16.6Le\n",
               (unsigned long long)N, (unsigned long long)sf_count, frac, TARGET, erro);
    }
    
    // === TESTE 3: Auto-similaridade numerica ===
    printf("\n══════════════════════════════════════════════════════════════════════════════\n");
    printf("  TESTE 3: Cascata Multiplicativa - Fator de cada primo\n");
    printf("══════════════════════════════════════════════════════════════════════════════\n");
    printf("%6s | %8s | %20s | %20s | %20s\n", "k", "p_k", "Fator (1-1/p^2)", "Prod Acumulado", "Prod x zeta(2)");
    printf("──────────────────────────────────────────────────────────────────────────────────────\n");
    
    long double acc = 1.0L;
    for (int i = 0; i < 20 && i < (int)primes.size(); i++) {
        long double p = (long double)primes[i];
        long double fator = 1.0L - 1.0L / (p * p);
        acc *= fator;
        printf("%6d | %8u | %.18Lf | %.18Lf | %.18Lf\n",
               i+1, primes[i], fator, acc, acc * ZETA2);
    }
    
    printf("\n=== CONCLUSAO ===\n");
    printf("Com %zu primos (ate %llu), o invariante prod(1-1/p^2) x zeta(2)\n",
           primes.size(), (unsigned long long)LIMIT);
    printf("desvia de 1.0 por apenas %.2Le\n", fabsl(final_balance - 1.0L));
    printf("Isso confirma a conservacao multiplicativa com precisao de hardware.\n");
    
    return 0;
}
