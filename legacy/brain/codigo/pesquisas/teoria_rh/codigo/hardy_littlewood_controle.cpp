#include <cstdio>
#include <cmath>
#include <vector>

using namespace std;
typedef long long i64;

int main() {
    printf("=== CONTROLE: Hardy-Littlewood vs Roda Primorial ===\n\n");
    
    const i64 X = 10000000; // 10M
    printf("[1] Crivo ate %lld...\n", X);
    
    vector<bool> sieve(X + 1, true);
    sieve[0] = sieve[1] = false;
    for (i64 i = 2; i * i <= X; i++)
        if (sieve[i]) for (i64 j = i*i; j <= X; j += i) sieve[j] = false;
    
    // Twin prime constant C2 = prod_{p>=3} (1 - 1/(p-1)^2)
    double C2 = 1.0;
    for (i64 p = 3; p <= 1000; p++) {
        if (!sieve[p]) continue;
        C2 *= (1.0 - 1.0 / ((p-1.0)*(p-1.0)));
    }
    printf("[2] C2 (twin prime constant) = %.8f\n", C2);
    
    // Hardy-Littlewood singular series S2(d):
    //   S2(d) = 2 * C2 * prod_{p|d, p>2} (p-1)/(p-2)    (d even)
    //   S2(d) = 0                                          (d odd, since p and p+d both odd only if d even)
    
    // Pair correlation: count pairs (p, p+d) both prime, p <= X
    // Expected: ~ S2(d) * X / ln^2(X)
    
    printf("[3] Calculando correlacao de pares para distancias selecionadas...\n\n");
    
    // Test distances: primorial-related vs arbitrary
    vector<int> dists = {2, 4, 6, 30, 60, 210, 420, 2310};
    vector<const char*> dlabels = {
        "d=2 (twin)", "d=4", "d=6 (sexy)", "d=30 (P3#)", 
        "d=60", "d=210 (P4#)", "d=420", "d=2310 (P5#)"
    };
    
    printf("  %18s | Pares medidos | S2(d) previsto | Pares previstos | Ratio Med/Prev\n", "Distancia");
    printf("  ------------------|---------------|----------------|-----------------|----------------\n");
    
    double expected_base = (double)X / (log((double)X) * log((double)X));
    
    for (size_t k = 0; k < dists.size(); k++) {
        int d = dists[k];
        
        // Contar pares
        i64 pairs = 0;
        for (i64 p = 2; p + d <= X; p++) {
            if (sieve[p] && sieve[p + d]) pairs++;
        }
        
        // Calcular S2(d)
        double S2 = 0;
        if (d % 2 == 0) {
            S2 = 2.0 * C2;
            // Multiply by (p-1)/(p-2) for each odd prime p dividing d
            int dd = d;
            for (int p = 3; p <= dd; p += 2) {
                if (dd % p != 0) continue;
                // check p is prime
                bool is_p = true;
                for (int q = 2; q * q <= p; q++) if (p % q == 0) { is_p = false; break; }
                if (!is_p) continue;
                S2 *= (double)(p - 1) / (p - 2);
                while (dd % p == 0) dd /= p;
            }
        }
        
        double predicted = S2 * expected_base;
        double ratio = (predicted > 0) ? (double)pairs / predicted : 0;
        
        printf("  %18s | %13lld | %14.4f | %15.1f | %14.4f\n",
               dlabels[k], pairs, S2, predicted, ratio);
    }
    
    printf("\n  INTERPRETACAO:\n");
    printf("  Se Ratio Med/Prev ~ 1.0 para TODOS os d, Hardy-Littlewood explica\n");
    printf("  TODA a correlacao de pares. Se os d primoriais (30, 210, 2310) mostram\n");
    printf("  ratios sistematicamente diferentes, existe efeito adicional da roda.\n");
    
    return 0;
}
