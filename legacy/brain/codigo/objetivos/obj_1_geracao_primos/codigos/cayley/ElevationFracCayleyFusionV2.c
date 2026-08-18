/**
 * ElevationFracCayleyFusionV2.c — O Motor dos Primos Definitivo
 *
 * Funde a Tabela de Cayley O(1) (do V11) com a Elevação Fraccional (roda 510510).
 * Para evitar uma matriz Cayley de 17 GB (92160x92160), aplicamos a
 * Fatoração do Grupo de Cayley via CRT:
 * - Resolvemos o Cayley na roda base 30030 (66 MB RAM).
 * - Elevamos o resultado para 510510 usando matemática modular simples O(1).
 * 
 * Resultado: Inicialização hiper-rápida (0 divisões não-constantes),
 * operando sobre a matriz superesparsa 510510, com crivo em 2 Estágios (Tractor+Buckets).
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o ElevationFracCayleyFusionV2 ElevationFracCayleyFusionV2.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <string.h>

#ifdef _OPENMP
#include <omp.h>
#else
static double omp_get_wtime(void){return(double)clock()/CLOCKS_PER_SEC;}
static int omp_get_max_threads(void){return 1;}
#endif

#define BASE_SMALL 30030LL
#define BASE_LARGE 510510LL
#define SPOKES_SMALL 5760
#define SPOKES_LARGE 92160

#define SEG_BITS_SHIFT 18
#define SEG_BITS (1LL << SEG_BITS_SHIFT) // 32KB L1 Cache
#define SEG_MASK (SEG_BITS - 1)
#define SEG_WORDS (SEG_BITS / 64)

int SPOKE_IDX_SMALL[BASE_SMALL];
uint16_t spokes_small[SPOKES_SMALL];
uint8_t x1_mod_17_array[SPOKES_SMALL];

int spokes_large[SPOKES_LARGE];

// A Tabela de Inversão de Cayley para a roda 30030 (66.3 MB)
uint16_t** CAYLEY_INV;

// Tabela de inversos multiplicativos módulo 17
uint8_t INV_17[17] = {0, 1, 9, 6, 13, 7, 3, 5, 15, 2, 12, 14, 10, 4, 11, 8, 16};

static int gcd(int a, int b){while(b){int t=b;b=a%b;a=t;}return a;}

void init_spokes_and_cayley() {
    int c = 0;
    for (int i = 0; i < BASE_SMALL; i++) SPOKE_IDX_SMALL[i] = -1;
    for (int i = 1; i < BASE_SMALL; i++) {
        if (gcd(i, BASE_SMALL) == 1) {
            spokes_small[c] = i;
            SPOKE_IDX_SMALL[i] = c;
            x1_mod_17_array[c] = i % 17;
            c++;
        }
    }

    CAYLEY_INV = (uint16_t**)malloc(SPOKES_SMALL * sizeof(uint16_t*));
    for(int i = 0; i < SPOKES_SMALL; i++) {
        CAYLEY_INV[i] = (uint16_t*)malloc(SPOKES_SMALL * sizeof(uint16_t));
    }

    for (int A = 0; A < SPOKES_SMALL; A++) {
        for (int x = 0; x < SPOKES_SMALL; x++) {
            uint64_t prod = (uint64_t)spokes_small[A] * spokes_small[x];
            int B = SPOKE_IDX_SMALL[prod % BASE_SMALL];
            CAYLEY_INV[A][B] = x;
        }
    }

    c = 0;
    for (int i = 1; i < BASE_LARGE; i++) {
        if (gcd(i, BASE_LARGE) == 1) {
            spokes_large[c++] = i;
        }
    }
}

int64_t* get_primes_up_to(int64_t n, int64_t* count) {
    uint8_t* isP = (uint8_t*)calloc(n + 1, 1);
    for (int64_t i = 2; i <= n; i++) isP[i] = 1;
    for (int64_t i = 2; i * i <= n; i++) {
        if (isP[i]) {
            for (int64_t j = i * i; j <= n; j += i) isP[j] = 0;
        }
    }
    int64_t c = 0;
    // Omitimos 2, 3, 5, 7, 11, 13, 17. O primeiro primo é 19.
    for (int64_t i = 19; i <= n; i++) if (isP[i]) c++;
    int64_t* p = (int64_t*)malloc(c * sizeof(int64_t));
    c = 0;
    for (int64_t i = 19; i <= n; i++) if (isP[i]) p[c++] = i;
    free(isP);
    *count = c;
    return p;
}

typedef struct {
    uint32_t P;
    uint16_t A_idx;
    uint8_t  A_2_inv;
} PrimeInfo;

typedef struct {
    uint32_t prime;
    uint32_t offset;
} Hit;

#define BUCKET_CAPACITY 511
typedef struct Bucket {
    uint32_t count;
    Hit hits[BUCKET_CAPACITY];
    struct Bucket* next;
} Bucket;

int64_t run_elevation_frac_cayley_fusion(int64_t limit) {
    if (limit < BASE_LARGE) return 0; // Por segurança, embora calculável
    
    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);
    
    // Pré-computação das propriedades estáticas dos primos (Aceleração Absoluta)
    PrimeInfo* p_info = (PrimeInfo*)malloc(p_count * sizeof(PrimeInfo));
    for(int i = 0; i < p_count; i++) {
        uint32_t P = intrusos[i];
        p_info[i].P = P;
        p_info[i].A_idx = SPOKE_IDX_SMALL[P % BASE_SMALL];
        p_info[i].A_2_inv = INV_17[P % 17];
    }
    
    int64_t global_primes = 7; // 2, 3, 5, 7, 11, 13, 17
    int64_t k_max_global = limit / BASE_LARGE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;

    int max_threads = omp_get_max_threads();
    int64_t pool_capacity = NUM_SEGMENTS * 3 + (p_count / BUCKET_CAPACITY) + 128;
    
    uint64_t** thread_bmp = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    uint32_t** thread_small_p = (uint32_t**)malloc(max_threads * sizeof(uint32_t*));
    uint64_t** thread_small_next_k = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    Bucket*** thread_buckets = (Bucket***)malloc(max_threads * sizeof(Bucket**));
    Bucket** thread_pools = (Bucket**)malloc(max_threads * sizeof(Bucket*));

    for (int t = 0; t < max_threads; t++) {
        thread_bmp[t] = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));
        thread_small_p[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        thread_small_next_k[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        thread_buckets[t] = (Bucket**)calloc(NUM_SEGMENTS + 1, sizeof(Bucket*));
        thread_pools[t] = (Bucket*)malloc(pool_capacity * sizeof(Bucket));
    }

    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic, 16)
    for (int s = 0; s < SPOKES_LARGE; s++) {
        int tid = omp_get_thread_num();
        int64_t S = spokes_large[s];
        
        // Propriedades do spoke projetadas nas bases
        int s_1 = S % BASE_SMALL;
        int s_idx = SPOKE_IDX_SMALL[s_1];
        int s_2 = S % 17;
        
        uint64_t* bmp = thread_bmp[tid];
        uint32_t* small_p = thread_small_p[tid];
        uint64_t* small_next_k = thread_small_next_k[tid];
        Bucket** buckets = thread_buckets[tid];
        Bucket* pool = thread_pools[tid];
        
        int num_small = 0;
        int pool_ptr = 0;
        
        for (int64_t i = 0; i <= NUM_SEGMENTS; i++) buckets[i] = NULL;
        
        // Fatoração de Grupo de Cayley O(1) via CRT
        for (int64_t i = 0; i < p_count; i++) {
            uint32_t P = p_info[i].P;
            
            // Cayley Inv na roda 30030
            uint16_t x_idx = CAYLEY_INV[ p_info[i].A_idx ][ s_idx ];
            uint32_t X_1 = spokes_small[x_idx];
            uint32_t x1_mod_17 = x1_mod_17_array[x_idx];
            
            // Cayley Inv na roda 17
            uint32_t X_2 = (s_2 * p_info[i].A_2_inv) % 17;
            
            // Fusão CRT hyper-otimizada
            uint32_t k_crt = (15 * (X_2 + 17 - x1_mod_17)) % 17;
            uint64_t X_val = X_1 + BASE_SMALL * k_crt;
            
            // Calculo do Start K_f sem divisão variável
            uint64_t q_x = ((uint64_t)P * X_val) / BASE_LARGE;
            uint64_t current_m = X_val;
            while (current_m < P) {
                q_x += P;
                current_m += BASE_LARGE;
            }
            uint64_t kf = q_x;
            
            if (P < SEG_BITS) {
                small_p[num_small] = P;
                small_next_k[num_small] = kf;
                num_small++;
            } else {
                int64_t seg_idx = kf >> SEG_BITS_SHIFT;
                uint32_t offset = (uint32_t)(kf & SEG_MASK);
                if (seg_idx < NUM_SEGMENTS) {
                    Bucket* b = buckets[seg_idx];
                    if (!b || b->count == BUCKET_CAPACITY) {
                        b = &pool[pool_ptr++];
                        b->count = 0;
                        b->next = buckets[seg_idx];
                        buckets[seg_idx] = b;
                    }
                    b->hits[b->count++] = (Hit){P, offset};
                }
            }
        }
        
        // Estágios de Crivo (1: Tractor, 2: Buckets)
        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
            for (int64_t w = 0; w < SEG_WORDS; w++) bmp[w] = 0;
            
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;
            
            for (int i = 0; i < num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k < limit_k) {
                    bmp[k >> 6] |= (1ULL << (k & 63));
                    k += P;
                }
                small_next_k[i] = seg_start + k;
            }
            
            Bucket* free_list = NULL;
            Bucket* b = buckets[seg];
            while (b) {
                int c = b->count;
                for (int i = 0; i < c; i++) {
                    uint32_t P = b->hits[i].prime;
                    uint32_t offset = b->hits[i].offset;
                    
                    if (offset < limit_k) {
                        bmp[offset >> 6] |= (1ULL << (offset & 63));
                    }
                    
                    uint32_t next_k_off = offset + P;
                    uint32_t jump = next_k_off >> SEG_BITS_SHIFT;
                    uint32_t next_seg = seg + jump;
                    
                    if (next_seg < NUM_SEGMENTS) {
                        uint32_t next_offset = next_k_off & SEG_MASK;
                        Bucket* target = buckets[next_seg];
                        if (!target || target->count == BUCKET_CAPACITY) {
                            if (free_list) {
                                target = free_list;
                                free_list = free_list->next;
                            } else {
                                target = &pool[pool_ptr++];
                            }
                            target->count = 0;
                            target->next = buckets[next_seg];
                            buckets[next_seg] = target;
                        }
                        target->hits[target->count++] = (Hit){P, next_offset};
                    }
                }
                Bucket* next_b = b->next;
                b->next = free_list;
                free_list = b;
                b = next_b;
            }
            
            int64_t local_count = 0;
            if (seg_end == k_max_global) {
                for (int64_t k = 0; k < limit_k; k++) {
                    int64_t val = S + (seg_start + k) * BASE_LARGE;
                    if (val > limit) break;
                    if (val > 1 && !((bmp[k >> 6] >> (k & 63)) & 1)) {
                        local_count++;
                    }
                }
            } else {
                for (int64_t w = 0; w < SEG_WORDS; w++) {
                    local_count += 64 - __builtin_popcountll(bmp[w]);
                }
                if (seg_start == 0 && S == 1) local_count--;
            }
            
            global_primes += local_count;
        }
    }
    
    for (int t = 0; t < max_threads; t++) {
        free(thread_bmp[t]);
        free(thread_small_p[t]);
        free(thread_small_next_k[t]);
        free(thread_buckets[t]);
        free(thread_pools[t]);
    }
    free(thread_bmp);
    free(thread_small_p);
    free(thread_small_next_k);
    free(thread_buckets);
    free(thread_pools);
    
    free(intrusos);
    free(p_info);
    return global_primes;
}

int main(int c, char** v) {
    if (c < 2) {
        printf("Uso: ./ElevationFracCayleyFusionV2 <LIMIT>\n");
        return 1;
    }
    int64_t L = atoll(v[1]);
    
    printf("\n  ==============================================================\n");
    printf("  ElevationFracCayleyFusionV2: O Motor Definitivo\n");
    printf("  Roda 510510 (Elevacao Fraccional) + Tabela Cayley 30030 (CRT O(1))\n");
    printf("  Limite: %lld | Threads: %d\n", (long long)L, omp_get_max_threads());
    printf("  ==============================================================\n\n");
    
    init_spokes_and_cayley();
    run_elevation_frac_cayley_fusion(1000000LL); // warmup
    
    double t0 = omp_get_wtime();
    int64_t pi = run_elevation_frac_cayley_fusion(L);
    double t1 = omp_get_wtime();
    
    printf("  PI(%lld) = %lld\n", (long long)L, (long long)pi);
    printf("  TIME = %.3fs\n\n", t1 - t0);
    return 0;
}
