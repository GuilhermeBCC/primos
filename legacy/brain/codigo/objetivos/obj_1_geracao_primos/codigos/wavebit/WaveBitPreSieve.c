/**
 * WaveBitPreSieve.c — WaveBit + Pre-Sieving Tiles
 * 
 * Testa o impacto de pre-sieving com níveis configuráveis.
 * Nível 0: sem pre-sieve (baseline V3)
 * Nível 1: pre-sieve {17..29}   — 4 primos, ~18% work removed
 * Nível 2: pre-sieve {17..53}   — 11 primos, ~30% work removed  
 * Nível 3: pre-sieve {17..97}   — 19 primos, ~38% work removed
 * Nível 4: pre-sieve {17..163}  — 30+ primos, ~44% work removed
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o WaveBitPreSieve.exe WaveBitPreSieve.c -lm
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <omp.h>
#include <string.h>

#define BASE 510510LL
#define SPOKES_COUNT 92160

#define SEG_BITS_SHIFT 18
#define SEG_BITS (1LL << SEG_BITS_SHIFT)
#define SEG_MASK (SEG_BITS - 1)
#define SEG_WORDS (SEG_BITS / 64)

#define WINDOW_SIZE 128
#define WINDOW_MASK (WINDOW_SIZE - 1)

static int PRESIEVE_LIMIT = 97; /* Default: Level 3 */

int64_t spokes[SPOKES_COUNT];

void init_spokes() {
    int c = 0;
    for (int i = 1; i < 510510; i++) {
        if (i%2 && i%3 && i%5 && i%7 && i%11 && i%13 && i%17)
            spokes[c++] = i;
    }
}

int64_t modInverse(int64_t a, int64_t m) {
    int64_t m0=m, t, q, x0=0, x1=1;
    if (m==1) return 0;
    while (a>1) { q=a/m; t=m; m=a%m; a=t; t=x0; x0=x1-q*x0; x1=t; }
    if (x1<0) x1+=m0;
    return x1;
}

int64_t* get_primes_up_to(int64_t n, int64_t* count) {
    uint8_t* isP = (uint8_t*)calloc(n+1, 1);
    for (int64_t i=2; i<=n; i++) isP[i]=1;
    for (int64_t i=2; i*i<=n; i++)
        if (isP[i]) for (int64_t j=i*i; j<=n; j+=i) isP[j]=0;
    int64_t c=0;
    for (int64_t i=19; i<=n; i++) if (isP[i]) c++;
    int64_t* p = (int64_t*)malloc(c * sizeof(int64_t));
    c=0;
    for (int64_t i=19; i<=n; i++) if (isP[i]) p[c++]=i;
    free(isP);
    *count = c;
    return p;
}

typedef struct { uint32_t prime; uint32_t offset; } Hit;
#define BUCKET_CAPACITY 511
typedef struct Bucket {
    uint32_t count;
    Hit hits[BUCKET_CAPACITY];
    struct Bucket* next;
} Bucket;

/* Pre-sieve: para cada primo P, gera tile de P words (P*64 bits).
   Tile[w] tem bits set nas posições k onde k ≡ 0 (mod P) dentro de [w*64, w*64+63] */
typedef struct {
    uint64_t* tile;     /* array de P words */
    uint32_t prime;     /* o primo */
} PreSieveTile;

int64_t run_presieve(int64_t limit) {
    if (limit < BASE) return 0;
    init_spokes();

    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    int64_t* inv_map = (int64_t*)malloc(p_count * sizeof(int64_t));
    for (int64_t i=0; i<p_count; i++)
        inv_map[i] = modInverse(BASE % intrusos[i], intrusos[i]);

    /* Separar primos em pre-sieve vs tractor */
    int num_presieve = 0;
    for (int64_t i=0; i<p_count; i++)
        if (intrusos[i] <= PRESIEVE_LIMIT) num_presieve++;

    /* Alocar tiles para pre-sieve primes */
    PreSieveTile* tiles = (PreSieveTile*)malloc(num_presieve * sizeof(PreSieveTile));
    for (int i=0; i<num_presieve; i++) {
        uint32_t P = (uint32_t)intrusos[i];
        tiles[i].prime = P;
        tiles[i].tile = (uint64_t*)calloc(P, sizeof(uint64_t));
        /* Gera tile: marca posição k=0,P,2P,... dentro de P*64 bits */
        for (uint64_t k=0; k < (uint64_t)P * 64; k += P) {
            tiles[i].tile[k >> 6] |= (1ULL << (k & 63));
        }
    }

    int64_t global_primes = 7;
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;
    int64_t pool_capacity = (p_count / BUCKET_CAPACITY) + (WINDOW_SIZE * 4) + 16;

    int max_threads = omp_get_max_threads();
    uint64_t** thread_bmp = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    uint32_t** thread_small_p = (uint32_t**)malloc(max_threads * sizeof(uint32_t*));
    uint64_t** thread_small_next_k = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    Bucket*** thread_buckets = (Bucket***)malloc(max_threads * sizeof(Bucket**));
    Bucket** thread_pools = (Bucket**)malloc(max_threads * sizeof(Bucket*));

    for (int t=0; t<max_threads; t++) {
        thread_bmp[t] = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));
        thread_small_p[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        thread_small_next_k[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        thread_buckets[t] = (Bucket**)calloc(WINDOW_SIZE, sizeof(Bucket*));
        thread_pools[t] = (Bucket*)malloc(pool_capacity * sizeof(Bucket));
    }

    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic)
    for (int s=0; s<SPOKES_COUNT; s++) {
        int tid = omp_get_thread_num();
        int64_t S = spokes[s];
        uint64_t* bmp = thread_bmp[tid];
        uint32_t* small_p = thread_small_p[tid];
        uint64_t* small_next_k = thread_small_next_k[tid];
        Bucket** buckets = thread_buckets[tid];
        Bucket* pool = thread_pools[tid];
        int num_small=0, pool_ptr=0;

        for (int i=0; i<WINDOW_SIZE; i++) buckets[i] = NULL;

        /* Computar kf para pre-sieve primes (guardar offsets) */
        uint64_t* presieve_kf = (uint64_t*)malloc(num_presieve * sizeof(uint64_t));
        for (int i=0; i<num_presieve; i++) {
            int64_t P = intrusos[i];
            int64_t v_mod = S % P;
            int64_t kf = ((-v_mod * inv_map[i]) % P + P) % P;
            if (S + kf * BASE == P) kf += P;
            presieve_kf[i] = kf;
        }

        /* Primos normais (acima do pre-sieve limit) */
        for (int64_t i=num_presieve; i<p_count; i++) {
            int64_t P = intrusos[i];
            int64_t v_mod = S % P;
            int64_t kf = ((-v_mod * inv_map[i]) % P + P) % P;
            if (S + kf * BASE == P) kf += P;

            if (P < SEG_BITS) {
                small_p[num_small] = (uint32_t)P;
                small_next_k[num_small] = kf;
                num_small++;
            } else {
                int64_t seg_idx = kf >> SEG_BITS_SHIFT;
                uint32_t offset = (uint32_t)(kf & SEG_MASK);
                if (seg_idx < NUM_SEGMENTS) {
                    uint32_t win_idx = seg_idx & WINDOW_MASK;
                    Bucket* b = buckets[win_idx];
                    if (!b || b->count == BUCKET_CAPACITY) {
                        b = &pool[pool_ptr++];
                        b->count = 0;
                        b->next = buckets[win_idx];
                        buckets[win_idx] = b;
                    }
                    b->hits[b->count++] = (Hit){(uint32_t)P, offset};
                }
            }
        }

        for (int64_t seg=0; seg<NUM_SEGMENTS; seg++) {
            memset(bmp, 0, SEG_WORDS * sizeof(uint64_t));
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;

            /* PRE-SIEVE: tile patterns para primos pequenos */
            for (int t=0; t<num_presieve; t++) {
                uint32_t P = tiles[t].prime;
                uint64_t* tile = tiles[t].tile;
                /* offset dentro do tile para este segmento */
                uint64_t abs_k = presieve_kf[t];
                if (abs_k < (uint64_t)seg_start) {
                    uint64_t diff = seg_start - abs_k;
                    uint64_t rem = diff % P;
                    abs_k = (rem == 0) ? 0 : P - rem;
                } else {
                    abs_k -= seg_start;
                }
                /* Tile the pattern across the segment */
                uint64_t k = abs_k;
                while (k < (uint64_t)limit_k) {
                    bmp[k >> 6] |= (1ULL << (k & 63));
                    k += P;
                }
            }

            /* SMALL PRIMES (acima de PRESIEVE_LIMIT) — Loop Unrolling 4x */
            for (int i=0; i<num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k + 4*P < limit_k) {
                    bmp[k>>6] |= (1ULL << (k&63)); k += P;
                    bmp[k>>6] |= (1ULL << (k&63)); k += P;
                    bmp[k>>6] |= (1ULL << (k&63)); k += P;
                    bmp[k>>6] |= (1ULL << (k&63)); k += P;
                }
                while (k < limit_k) {
                    bmp[k>>6] |= (1ULL << (k&63)); k += P;
                }
                small_next_k[i] = seg_start + k;
            }

            /* LARGE PRIMES — Janela Deslizante */
            uint32_t current_win = seg & WINDOW_MASK;
            Bucket* free_list = NULL;
            Bucket* b = buckets[current_win];
            buckets[current_win] = NULL;
            while (b) {
                int c = b->count;
                for (int i=0; i<c; i++) {
                    uint32_t P = b->hits[i].prime;
                    uint32_t offset = b->hits[i].offset;
                    if (offset < limit_k)
                        bmp[offset>>6] |= (1ULL << (offset&63));
                    uint32_t nko = offset + P;
                    uint32_t jump = nko >> SEG_BITS_SHIFT;
                    uint32_t ns = seg + jump;
                    if (ns < NUM_SEGMENTS) {
                        uint32_t no = nko & SEG_MASK;
                        uint32_t tw = ns & WINDOW_MASK;
                        Bucket* tgt = buckets[tw];
                        if (!tgt || tgt->count == BUCKET_CAPACITY) {
                            if (free_list) { tgt=free_list; free_list=free_list->next; }
                            else { tgt=&pool[pool_ptr++]; }
                            tgt->count=0; tgt->next=buckets[tw]; buckets[tw]=tgt;
                        }
                        tgt->hits[tgt->count++] = (Hit){P, no};
                    }
                }
                Bucket* nb = b->next; b->next=free_list; free_list=b; b=nb;
            }

            int64_t local_count = 0;
            if (seg_end == k_max_global) {
                for (int64_t k=0; k<limit_k; k++) {
                    int64_t val = S + (seg_start+k)*BASE;
                    if (val > limit) break;
                    if (val > 1 && !((bmp[k>>6] >> (k&63)) & 1)) local_count++;
                }
            } else {
                for (int64_t w=0; w<SEG_WORDS; w++)
                    local_count += 64 - __builtin_popcountll(bmp[w]);
                if (seg_start==0 && S==1) local_count--;
            }
            global_primes += local_count;
        }
        free(presieve_kf);
    }

    for (int t=0; t<max_threads; t++) {
        free(thread_bmp[t]); free(thread_small_p[t]);
        free(thread_small_next_k[t]); free(thread_buckets[t]); free(thread_pools[t]);
    }
    free(thread_bmp); free(thread_small_p); free(thread_small_next_k);
    free(thread_buckets); free(thread_pools);
    for (int i=0; i<num_presieve; i++) free(tiles[i].tile);
    free(tiles); free(intrusos); free(inv_map);
    return global_primes;
}

int main(int c, char** v) {
    if (c < 2) { printf("Uso: %s <limite> [presieve_limit]\n", v[0]); return 1; }
    int64_t L = atoll(v[1]);
    if (c >= 3) PRESIEVE_LIMIT = atoi(v[2]);

    printf("\n=== WaveBit PreSieve (limit=%d) ===\n", PRESIEVE_LIMIT);
    run_presieve(1000000LL);

    double t0 = omp_get_wtime();
    int64_t pi = run_presieve(L);
    double t1 = omp_get_wtime();

    printf("PI(%lld) = %lld\n", (long long)L, (long long)pi);
    printf("Time: %.4fs\n", t1-t0);
    return 0;
}
