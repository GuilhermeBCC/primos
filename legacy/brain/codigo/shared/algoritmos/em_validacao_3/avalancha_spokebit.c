#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <time.h>
#include <string.h>

// ============================================================================
// AVALANCHA ANALÍTICA — PROTÓTIPO C
// ============================================================================
// Zero divisões no hot-loop. Saltos de índices analíticos exatos.
// Usa Roda P_4# = 210 (48 spokes).

#define PK_HASH 210
#define PHI_PK 48

// Os 48 spokes da roda 210
const int SPOKES[PHI_PK] = {
    1, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 
    71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 121, 127, 131, 137, 
    139, 143, 149, 151, 157, 163, 167, 169, 173, 179, 181, 187, 191, 193, 
    197, 199, 209
};

// Lookup reverso para obter o índice do spoke rapidamente [0..209] -> [0..47]
int SPOKE_IDX[PK_HASH];

void init_lookup() {
    for (int i = 0; i < PK_HASH; i++) SPOKE_IDX[i] = -1;
    for (int i = 0; i < PHI_PK; i++) SPOKE_IDX[SPOKES[i]] = i;
}

// BitArray dinâmico (armazenado em uint64_t)
typedef struct {
    uint64_t* bits;
    size_t num_bits;
    size_t num_words;
} BitArray;

BitArray create_bitarray(size_t num_bits) {
    BitArray ba;
    ba.num_bits = num_bits;
    ba.num_words = (num_bits + 63) / 64;
    ba.bits = (uint64_t*)calloc(ba.num_words, sizeof(uint64_t));
    return ba;
}

void free_bitarray(BitArray ba) {
    free(ba.bits);
}

// Marca o bit 1 (composto) no índice específico
inline void mark_bit(BitArray* ba, size_t idx) {
    ba->bits[idx >> 6] |= (1ULL << (idx & 63));
}

// Verifica se o bit é 0 (primo)
inline int is_prime_bit(BitArray* ba, size_t idx) {
    return (ba->bits[idx >> 6] & (1ULL << (idx & 63))) == 0;
}

// ============================================================================
// O SALTO ANALÍTICO
// ============================================================================
// Recebe os primos conhecidos, o limite X^2 e preenche o bitarray
int avalanche_jump(int* known_primes, int num_known, uint64_t next_limit, int** out_new_primes) {
    
    // 1. Dimensionar o Universo (quantos spokes existem até next_limit)
    size_t full_cycles = next_limit / PK_HASH;
    size_t rem = next_limit % PK_HASH;
    size_t num_candidates = full_cycles * PHI_PK;
    for(int i = 0; i < PHI_PK; i++) {
        if(SPOKES[i] <= rem) num_candidates++;
        else break;
    }
    
    BitArray ba = create_bitarray(num_candidates);
    
    // Os "Intrusos" são primos conhecidos > 7
    int num_intruders = 0;
    for (int i = 0; i < num_known; i++) {
        if (known_primes[i] > 7) num_intruders++;
    }
    
    // 2. A MAGIA ANALÍTICA (Zero Divisões no cruzamento iterativo)
    for (int i = 0; i < num_known; i++) {
        int p = known_primes[i];
        if (p <= 7) continue; // Base da roda
        
        // p * s_j = q * PK_HASH + r
        // O salto no array contíguo de spokes é exatamente (p * PHI_PK)
        size_t jump = (size_t)p * PHI_PK;
        
        // Cada intruso tem 48 "tratores", um para cada spoke inicial
        for (int j = 0; j < PHI_PK; j++) {
            int s_j = SPOKES[j];
            uint64_t p_times_sj = (uint64_t)p * s_j;
            
            // Posição inicial no BitArray para este trator
            // Idx = q_{pj} * PHI_PK + idx(r_{pj})
            uint64_t q_pj = p_times_sj / PK_HASH;
            int r_pj = p_times_sj % PK_HASH;
            
            size_t start_idx = q_pj * PHI_PK + SPOKE_IDX[r_pj];
            
            // Avançar o trator até m >= p (para não riscar a ele mesmo ou fatores menores)
            size_t current_idx = start_idx;
            uint64_t current_m = s_j;
            
            while (current_m < p) {
                current_idx += jump;
                current_m += PK_HASH;
            }
            
            // O HOT-LOOP: Puramente aditivo! Um trator clássico.
            while (current_idx < num_candidates) {
                mark_bit(&ba, current_idx);
                current_idx += jump; // Salta sem divisões!
            }
        }
    }
    
    // 3. Coletar os sobreviventes (Oceano de Primos)
    int est_primes = num_known + num_candidates; // alocação segura para alta densidade inicial
    int* new_primes = (int*)malloc(est_primes * sizeof(int));
    int count = 0;
    
    // Inserir base
    int base_p[] = {2, 3, 5, 7};
    for(int i=0; i<4; i++) new_primes[count++] = base_p[i];
    
    size_t idx = 0;
    for (uint64_t cycle = 0; cycle <= full_cycles; cycle++) {
        for (int j = 0; j < PHI_PK; j++) {
            uint64_t val = cycle * PK_HASH + SPOKES[j];
            if (val > next_limit) goto finish_collect;
            if (val > 1) { // ignora 1
                if (is_prime_bit(&ba, idx)) {
                    new_primes[count++] = (int)val;
                }
                idx++;
            } else if (val == 1) {
                idx++;
            }
        }
    }

finish_collect:
    free_bitarray(ba);
    *out_new_primes = new_primes;
    return count;
}

int main() {
    init_lookup();
    
    printf("======================================================================\n");
    printf("   AVALANCHA ANALÍTICA EM C - PERFORMANCE NO METAL\n");
    printf("======================================================================\n");

    // Semente
    int primes[] = {2, 3, 5, 7};
    int num_primes = 4;
    int* current_primes = (int*)malloc(num_primes * sizeof(int));
    memcpy(current_primes, primes, num_primes * sizeof(int));
    
    clock_t start, end;
    
    // SALTO 1: 7 -> 49
    uint64_t limit1 = 49;
    int* next_primes1 = NULL;
    start = clock();
    int count1 = avalanche_jump(current_primes, num_primes, limit1, &next_primes1);
    end = clock();
    double cpu_time_used1 = ((double) (end - start)) / CLOCKS_PER_SEC * 1000.0;
    printf("[ SALTO 1 ] Limite: %llu | Primos achados: %d | Tempo: %.3f ms\n", limit1, count1, cpu_time_used1);
    
    free(current_primes);
    current_primes = next_primes1;
    num_primes = count1;
    
    // SALTO 2: 47 -> 2209
    uint64_t limit2 = 2209;
    int* next_primes2 = NULL;
    start = clock();
    int count2 = avalanche_jump(current_primes, num_primes, limit2, &next_primes2);
    end = clock();
    double cpu_time_used2 = ((double) (end - start)) / CLOCKS_PER_SEC * 1000.0;
    printf("[ SALTO 2 ] Limite: %llu | Primos achados: %d | Tempo: %.3f ms\n", limit2, count2, cpu_time_used2);
    
    free(current_primes);
    current_primes = next_primes2;
    num_primes = count2;
    
    // SALTO 3: 2207 -> 4870849
    uint64_t limit3 = 4870849;
    int* next_primes3 = NULL;
    start = clock();
    int count3 = avalanche_jump(current_primes, num_primes, limit3, &next_primes3);
    end = clock();
    double cpu_time_used3 = ((double) (end - start)) / CLOCKS_PER_SEC * 1000.0;
    printf("[ SALTO 3 ] Limite: %llu | Primos achados: %d | Tempo: %.3f ms\n", limit3, count3, cpu_time_used3);
    
    printf("\nUltimos primos descobertos:\n");
    for(int i = count3 - 5; i < count3; i++) {
        printf("  %d\n", next_primes3[i]);
    }
    
    free(next_primes3);
    return 0;
}
