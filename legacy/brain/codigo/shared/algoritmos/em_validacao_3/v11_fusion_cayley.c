/**
 * v11_fusion_cayley.c — O Fim do Limite de Memória (Tabela de Cayley)
 *
 * A superação do "Problema dos 3.8 GB":
 * Em vez de pré-computar um mapa global `p x spokes` para gerar os offsets,
 * exploramos o facto de que os raios da roda 30030 formam um grupo 
 * multiplicativo finito (O Grupo de Cayley Primorial).
 *
 * Como P = S_A (mod 30030), a equação (P * S_x) = S_j (mod 30030)
 * resume-se a encontrar o inverso num espaço de 5760x5760.
 *
 * Pré-computamos a Tabela de Inversão de Cayley (66 MB) em < 50ms.
 * Para qualquer primo até ao infinito, o arranque do trator (kf) é O(1)
 * com 0 divisões não-constantes e 0 MB extra.
 * 
 * gcc -O3 -march=native -fopenmp -o v11_fusion v11_fusion_cayley.c -lm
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

#define BASE 30030LL
#define PK   13
#define SPOKES_COUNT 5760

#define SEG_BITS_SHIFT 18
#define SEG_BITS (1LL << SEG_BITS_SHIFT) // 32KB L1 Cache
#define SEG_MASK (SEG_BITS - 1)
#define SEG_WORDS (SEG_BITS / 64)

int64_t spokes[SPOKES_COUNT];
int SPOKE_IDX[BASE];

// A Tabela de Inversão do Grupo Primorial (Cayley)
uint16_t** CAYLEY_INV;

static int gcd(int a, int b){while(b){int t=b;b=a%b;a=t;}return a;}

void init_spokes_and_cayley() {
    int c = 0;
    for (int i = 0; i < BASE; i++) SPOKE_IDX[i] = -1;
    for (int i = 1; i < BASE; i++) {
        if (gcd(i, BASE) == 1) {
            spokes[c] = i;
            SPOKE_IDX[i] = c;
            c++;
        }
    }

    // Alocar e gerar a Tabela de Cayley Invertida (66.3 MB)
    CAYLEY_INV = (uint16_t**)malloc(SPOKES_COUNT * sizeof(uint16_t*));
    for(int i = 0; i < SPOKES_COUNT; i++) {
        CAYLEY_INV[i] = (uint16_t*)malloc(SPOKES_COUNT * sizeof(uint16_t));
    }

    // Mapeia A * x = B  =>  CAYLEY_INV[A][B] = x
    for (int A = 0; A < SPOKES_COUNT; A++) {
        for (int x = 0; x < SPOKES_COUNT; x++) {
            uint64_t prod = (uint64_t)spokes[A] * spokes[x];
            int B = SPOKE_IDX[prod % BASE];
            CAYLEY_INV[A][B] = x;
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
    for (int64_t i = PK+1; i <= n; i++) if (isP[i]) c++;
    int64_t* p = (int64_t*)malloc(c * sizeof(int64_t));
    c = 0;
    for (int64_t i = PK+1; i <= n; i++) if (isP[i]) p[c++] = i;
    free(isP);
    *count = c;
    return p;
}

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

int64_t run_fusion_cayley(int64_t limit) {
    if (limit < BASE) return 0;
    
    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);
    
    int64_t global_primes = 6; // 2, 3, 5, 7, 11, 13
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;

    // Alocação super limpa: Menos de 100 MB globais, zero arrays de 3.8 GB
    int max_threads = omp_get_max_threads();
    
    // Aumentamos a pool capacity ligeiramente para maior segurança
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
    for (int s = 0; s < SPOKES_COUNT; s++) {
        int tid = omp_get_thread_num();
        int64_t S = spokes[s];
        
        uint64_t* bmp = thread_bmp[tid];
        uint32_t* small_p = thread_small_p[tid];
        uint64_t* small_next_k = thread_small_next_k[tid];
        Bucket** buckets = thread_buckets[tid];
        Bucket* pool = thread_pools[tid];
        
        int num_small = 0;
        int pool_ptr = 0;
        
        for (int64_t i = 0; i <= NUM_SEGMENTS; i++) buckets[i] = NULL;
        
        // CAYLEY AVALANCHE: O(1) start_k por primo
        for (int64_t i = 0; i < p_count; i++) {
            uint32_t P = intrusos[i];
            
            // O Segredo Magico: P (mod 30030) é sempre um spoke!
            int A = SPOKE_IDX[P % BASE];
            
            // Queremos x tal que A * x = s (mod 30030)
            int x = CAYLEY_INV[A][s];
            uint64_t s_x = spokes[x];
            
            // q_x é a base analítica sem divisões
            uint64_t q_x = ((uint64_t)P * s_x) / BASE;
            
            // Garantir m >= p
            uint64_t current_m = s_x;
            while (current_m < P) {
                q_x += P;
                current_m += BASE;
            }
            
            uint64_t kf = q_x;
            
            // Preenchimento Buckets e Tractors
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
        
        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
            for (int64_t w = 0; w < SEG_WORDS; w++) bmp[w] = 0;
            
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;
            
            // SMALL PRIMES
            for (int i = 0; i < num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k < limit_k) {
                    bmp[k >> 6] |= (1ULL << (k & 63));
                    k += P;
                }
                small_next_k[i] = seg_start + k;
            }
            
            // LARGE PRIMES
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
                    int64_t val = S + (seg_start + k) * BASE;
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
    return global_primes;
}

int main(int c, char** v) {
    if (c < 2) {
        printf("Uso: ./v11_fusion <LIMIT>\n");
        return 1;
    }
    int64_t L = atoll(v[1]);
    
    printf("\n  ==============================================================\n");
    printf("  V11 CAYLEY FUSION: Avalanche Sem Limite de RAM\n");
    printf("  Roda Base: 30030 | Tabela Cayley 66MB | Zero Divisoes e 0 Mod_Inv\n");
    printf("  Limite: %lld | Threads: %d\n", (long long)L, omp_get_max_threads());
    printf("  ==============================================================\n\n");
    
    init_spokes_and_cayley();
    run_fusion_cayley(1000000LL); // warmup
    
    double t0 = omp_get_wtime();
    int64_t pi = run_fusion_cayley(L);
    double t1 = omp_get_wtime();
    
    printf("  PI(%lld) = %lld\n", (long long)L, (long long)pi);
    printf("  TIME = %.3fs\n\n", t1 - t0);
    return 0;
}
