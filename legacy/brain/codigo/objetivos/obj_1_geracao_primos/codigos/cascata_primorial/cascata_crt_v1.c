#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <stdbool.h>
#include <string.h>
#include <time.h>

#define P_SHARP 30030ULL
#define PHI_SHARP 5760
#define M_CRT 215441ULL

uint8_t T1[M_CRT];
uint16_t spokes[PHI_SHARP];
int spoke_idx[P_SHARP];
uint32_t diff[PHI_SHARP];
int num_spokes = 0;

uint32_t invisibles[100000];
int num_invisibles = 0;

void precompute_spokes() {
    int primes[] = {2, 3, 5, 7, 11, 13};
    for (int i = 0; i < P_SHARP; i++) spoke_idx[i] = -1;
    
    for (int i = 1; i < P_SHARP; i++) {
        bool coprimo = true;
        for (int j = 0; j < 6; j++) {
            if (i % primes[j] == 0) {
                coprimo = false;
                break;
            }
        }
        if (coprimo) {
            spoke_idx[i] = num_spokes;
            spokes[num_spokes++] = i;
        }
    }
    
    diff[0] = (P_SHARP - spokes[PHI_SHARP - 1]) + spokes[0];
    for (int i = 1; i < PHI_SHARP; i++) {
        diff[i] = spokes[i] - spokes[i - 1];
    }
}

void precompute_crt() {
    int K_primes[] = {17, 19, 23, 29};
    for (uint32_t r = 0; r < M_CRT; r++) {
        T1[r] = 0;
        for (int i = 0; i < 4; i++) {
            if (r % K_primes[i] == 0) {
                T1[r] = K_primes[i];
                break;
            }
        }
    }
}

// Geração simples dos invisíveis usando Eratóstenes até sqrt(LIMIT)
void precompute_invisibles(uint64_t limit) {
    uint64_t max_p = 0;
    for (uint64_t i = 1; i * i <= limit; i++) max_p = i;
    
    uint8_t* is_prime = (uint8_t*)malloc(max_p + 1);
    memset(is_prime, 1, max_p + 1);
    is_prime[0] = is_prime[1] = 0;
    
    for (uint64_t p = 2; p * p <= max_p; p++) {
        if (is_prime[p]) {
            for (uint64_t i = p * p; i <= max_p; i += p)
                is_prime[i] = 0;
        }
    }
    
    for (uint64_t p = 31; p <= max_p; p++) {
        if (is_prime[p]) invisibles[num_invisibles++] = p;
    }
    free(is_prime);
}

int main() {
    printf("--- Nova Arquitetura V3b (Camada 2: Faixa Deslizante) ---\n");
    
    uint64_t LIMIT = 1000000000ULL; // 1 Bilhão
    printf("Limite de Busca: %llu\n", LIMIT);
    
    precompute_spokes();
    precompute_crt();
    precompute_invisibles(LIMIT);

    uint64_t count_primes = 6; // 2, 3, 5, 7, 11, 13
    
    clock_t start = clock();
    
    uint64_t max_k = LIMIT / P_SHARP;
    uint64_t B_k[90]; // 5760 bits = 90 uint64_t. (720 bytes no L1!)
    
    uint64_t S = spokes[1];
    uint32_t r_crt = spokes[1] % M_CRT;
    int s_i = 1;
    
    for (uint64_t k = 0; k <= max_k; k++) {
        uint64_t offset = k * P_SHARP;
        
        // 1. Montar a Faixa Deslizante (Invisíveis)
        memset(B_k, 0, sizeof(B_k));
        for (int p_i = 0; p_i < num_invisibles; p_i++) {
            uint64_t p = invisibles[p_i];
            if (p * p > offset + P_SHARP) break; // Só precisamos dos primos até a raiz do domínio atual
            
            uint64_t m = (offset / p) * p;
            if (m < offset) m += p;
            if (m < p * p) m = p * p;
            
            // Marca os múltiplos no pequeno bitmap do domínio
            for (; m < offset + P_SHARP; m += p) {
                uint32_t r = m - offset;
                int s_idx = spoke_idx[r];
                if (s_idx != -1) {
                    B_k[s_idx >> 6] |= (1ULL << (s_idx & 63));
                }
            }
        }
        
        // 2. O Loop da Cascata (O mesmo de antes)
        // Precisamos processar até que S saia do domínio atual
        uint64_t next_domain = offset + P_SHARP;
        while (S < next_domain && S <= LIMIT) {
            
            // Teste O(1) CRT
            if (T1[r_crt] == 0) {
                // Teste O(1) Camada 2 (Bitmap de Dúvidas)
                if ((B_k[s_i >> 6] & (1ULL << (s_i & 63))) == 0) {
                    count_primes++; // É PRIMO VERDADEIRO!
                }
            }
            
            // Avança Cascata
            s_i++;
            if (s_i == PHI_SHARP) s_i = 0;
            
            uint32_t d = diff[s_i];
            S += d;
            r_crt += d;
            if (r_crt >= M_CRT) r_crt -= M_CRT;
        }
    }
    
    clock_t end = clock();
    double time_taken = ((double)end - start) / CLOCKS_PER_SEC;
    
    printf("\nResultados:\n");
    printf("Total de Primos Encontrados: %llu\n", count_primes + 4); // +4 para (17, 19, 23, 29) que o CRT pegou
    printf("Tempo total de execucao: %.4f segundos\n", time_taken);
    
    return 0;
}
