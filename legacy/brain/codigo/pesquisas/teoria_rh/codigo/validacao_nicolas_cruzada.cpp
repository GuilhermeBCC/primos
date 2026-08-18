#include <iostream>
#include <vector>
#include <cmath>

using namespace std;
typedef unsigned long long u64;

int main() {
    printf("=== VALIDAÇÃO CRUZADA: Nicolas Ratio (verificação independente) ===\n\n");
    
    // Verificar Nicolas usando a fórmula direta:
    // ratio = prod(p/(p-1)) / (e^gamma * ln(ln(P#)))
    // Onde P# = prod(p) (o primorial)
    
    const double GAMMA = 0.57721566490153286060;
    const double e_gamma = exp(GAMMA);
    
    const u64 X_MAX = 10000000;
    printf("[1] Crivo ate %llu...\n", X_MAX);
    
    vector<bool> is_prime(X_MAX + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (u64 p = 2; p * p <= X_MAX; p++) {
        if (is_prime[p]) {
            for (u64 i = p * p; i <= X_MAX; i += p)
                is_prime[i] = false;
        }
    }

    // Calcular theta(p) = sum ln(p') para p'<=p
    // Calcular prod p/(p-1) acumulado
    // Calcular e^gamma * ln(theta(p))
    
    double theta = 0;
    double log_product = 0; // log(prod p/(p-1))
    
    double min_ratio = 1e30;
    u64 min_ratio_p = 0;
    int count = 0;
    int violations = 0;
    
    printf("\n[2] Verificando Nicolas para TODOS os primos ate %llu...\n\n", X_MAX);
    printf("    Primo p |     theta(p) | prod p/(p-1) | e^g*ln(theta)| Ratio    | Status\n");
    printf("   ---------|--------------|--------------|--------------|----------|---------\n");
    
    vector<u64> checkpoints = {100, 1000, 10000, 100000, 1000000, 10000000};
    int chk_idx = 0;
    
    for (u64 p = 2; p <= X_MAX; p++) {
        if (!is_prime[p]) continue;
        
        theta += log((double)p);
        log_product += log((double)p / (p - 1));
        count++;
        
        if (theta > 1.0) {
            double product = exp(log_product);
            double bound = e_gamma * log(theta);
            double ratio = product / bound;
            
            if (ratio < min_ratio) {
                min_ratio = ratio;
                min_ratio_p = p;
            }
            
            if (ratio < 1.0) {
                violations++;
                printf("   %9llu | %12.4f | %12.6f | %12.6f | %.6f | *** VIOLAÇÃO ***\n",
                       p, theta, product, bound, ratio);
            }
            
            if (chk_idx < (int)checkpoints.size() && p >= checkpoints[chk_idx]) {
                printf("   %9llu | %12.4f | %12.6f | %12.6f | %.6f | OK\n",
                       p, theta, product, bound, ratio);
                chk_idx++;
            }
        }
    }
    
    printf("\n[3] RESUMO:\n");
    printf("    Primos verificados: %d\n", count);
    printf("    Violações: %d\n", violations);
    printf("    Ratio mínimo: %.10f em p=%llu\n", min_ratio, min_ratio_p);
    printf("    Margem mínima (ratio-1): %.2e\n", min_ratio - 1.0);
    
    if (violations == 0) {
        printf("\n    [PASSOU] Nicolas satisfeito para TODOS os primos ate %llu.\n", X_MAX);
    } else {
        printf("\n    [FALHOU] %d violações encontradas!\n", violations);
    }
    
    return 0;
}
