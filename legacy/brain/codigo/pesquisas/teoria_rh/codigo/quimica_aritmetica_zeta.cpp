#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

using namespace std;
typedef unsigned long long u64;
typedef unsigned char u8;

int main() {
    printf("#  FAMÍLIA B: A QUÍMICA ARITMÉTICA DE ZETA(3) e ZETA(4)          #\\n");
    printf("#  Lentes de Elevação: Partículas, Semi-Primos e Polímeros       #\\n\\n");

    const u64 X = 100;
    const u64 X2 = X * X;               // 10.000
    const u64 X3 = X * X * X;           // 1.000.000
    const u64 X4 = X * X * X * X;       // 100.000.000
    const u64 LIMIT = X4;

    printf("  [1] Sintetizando o Espaço de Hilbert (LIMIT = %llu)...\\n", LIMIT);

    // Estrutura rapida para calcular Omega(n) = numero de fatores primos
    vector<int> min_prime(LIMIT + 1, 0);
    for (u64 i = 2; i * i <= LIMIT; i++) {
        if (min_prime[i] == 0) {
            for (u64 j = i * i; j <= LIMIT; j += i) {
                if (min_prime[j] == 0) min_prime[j] = i;
            }
        }
    }
    for (u64 i = 2; i <= LIMIT; i++) {
        if (min_prime[i] == 0) min_prime[i] = i; // Primos
    }

    vector<u8> omega(LIMIT + 1, 0);
    for (u64 i = 2; i <= LIMIT; i++) {
        omega[i] = omega[i / min_prime[i]] + 1;
    }

    printf("  [2] Crivando múltiplos da Base Espacial (p <= X=%llu)...\\n\\n", X);
    vector<bool> is_survivor(LIMIT + 1, true);
    is_survivor[0] = is_survivor[1] = false;
    
    // O Crivo aplica as Lentes de Zeta
    for (u64 p = 2; p <= X; p++) {
        if (min_prime[p] == p) {
            for (u64 i = p; i <= LIMIT; i += p) {
                is_survivor[i] = false;
            }
        }
    }

    printf("  [3] Espectrometria de Moléculas (Varredura nas Lentes Dimensionais)\\n\\n");
    printf("  Camada (Lente Zeta)    | Intervalo         | Primos (W=1) | Semi-Primos (W=2) | Tri-Moléculas (W=3) | Outros \\n");
    printf("-------------------------|-------------------|--------------|-------------------|---------------------|--------\\n");

    auto scan_layer = [&](string name, u64 start, u64 end) {
        u64 w1 = 0, w2 = 0, w3 = 0, w_other = 0;
        for (u64 i = start; i <= end; i++) {
            if (is_survivor[i]) {
                if (omega[i] == 1) w1++;
                else if (omega[i] == 2) w2++;
                else if (omega[i] == 3) w3++;
                else w_other++;
            }
        }
        printf("  %-22s | %7.0e - %7.0e | %12llu | %17llu | %19llu | %6llu\\n", 
               name.c_str(), (double)start, (double)end, w1, w2, w3, w_other);
    };

    scan_layer("Zeta(2): Partículas", X, X2);
    scan_layer("Zeta(3): Binárias(RSA)", X2 + 1, X3);
    scan_layer("Zeta(4): Polímeros", X3 + 1, X4);

    printf("\\n  == CONCLUSÃO FÍSICO-ARITMÉTICA ==\\n");
    printf("  O crivo mecânico NÃO FALHA ao ultrapassar a Elevação Quadrática (X^2).\\n");
    printf("  Ele sofre uma Transição de Fase Dimensional rigorosa:\\n");
    printf("  - Na lente Zeta(2) [X, X^2]: 100%% da matéria que sobrevive é Prima Pura.\\n");
    printf("  - Na lente Zeta(3) (X^2, X^3]: O crivo expulsa toda a matéria impura, exceto as\\n");
    printf("    Moléculas Binárias (Semi-primos). A fábrica exata das Chaves RSA!\\n");
    printf("  - Na lente Zeta(4) (X^3, X^4]: Nascem as Tri-Moléculas.\\n\\n");
    printf("  A Função Zeta não é apenas um contador de primos. É um Prisma Dimensional\\n");
    printf("  que divide os inteiros por níveis de emaranhamento W (Omega). \\n");

    return 0;
}
