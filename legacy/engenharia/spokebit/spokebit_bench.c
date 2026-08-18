/* spokebit_bench.c — SpokeBitElevationFracV3: original x otimizado
 *
 * Pesquisa e algoritmo: Guilherme Farias Lima.
 * O agente implementou as otimizacoes de sistema e o arnes de medicao.
 *
 * As DUAS variantes vivem neste unico arquivo, atras de #ifdef OPT, para que o
 * benchmark compare exatamente o mesmo codigo com as mesmas flags (AGENTS.md §20).
 *
 *   base:  gcc -O3 -march=native -fopenmp -o base.exe spokebit_bench.c -lm
 *   opt :  gcc -O3 -march=native -fopenmp -DOPT -o opt.exe  spokebit_bench.c -lm
 *
 * Otimizacoes ativadas por -DOPT (e SOMENTE elas):
 *   [1] Barrett (mul+shift) no lugar das duas divisoes de 64 bits do laco de init
 *   [2] atalho S%P == S quando P > BASE  (S < BASE sempre)
 *   [5a] memset no lugar do laco manual de zerar o bitmap
 *   [5b] WINDOW_SIZE 128 -> 16 (o salto maximo e 1 + sqrt(N)/SEG_BITS)
 *   [5c] schedule(dynamic,32) no lugar de dynamic com chunk 1
 *   [5d] verificacao de limite do pool de buckets (era escrita em heap sem checagem)
 *
 * NAO alterado de proposito: a estrutura de spokes, o bucket sieve, o unrolling
 * do tractor, o inicio da marcacao (P^2 renderia ~1,3% e custaria aritmetica no
 * laco que ja e o gargalo).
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

#ifdef OPT
  #define OPT_DIV 1
  #define OPT_SYS 1
#endif

#ifndef WINDOW_SIZE
  #ifdef OPT_SYS
    #define WINDOW_SIZE 16        /* [5b] */
  #else
    #define WINDOW_SIZE 128
  #endif
#endif
#define WINDOW_MASK (WINDOW_SIZE - 1)

static int64_t spokes[SPOKES_COUNT];

static void init_spokes(void) {
    int c = 0;
    for (int i = 1; i < 510510; i++)
        if (i % 2 && i % 3 && i % 5 && i % 7 && i % 11 && i % 13 && i % 17)
            spokes[c++] = i;
}

static int64_t modInverse(int64_t a, int64_t m) {
    int64_t m0 = m, t, q, x0 = 0, x1 = 1;
    if (m == 1) return 0;
    while (a > 1) { q = a / m; t = m; m = a % m; a = t; t = x0; x0 = x1 - q * x0; x1 = t; }
    if (x1 < 0) x1 += m0;
    return x1;
}

static int64_t* get_primes_up_to(int64_t n, int64_t* count) {
    uint8_t* isP = (uint8_t*)malloc(n + 1);
    memset(isP, 1, n + 1);
    isP[0] = isP[1] = 0;
    for (int64_t i = 2; i * i <= n; i++)
        if (isP[i]) for (int64_t j = i * i; j <= n; j += i) isP[j] = 0;
    int64_t c = 0;
    for (int64_t i = 19; i <= n; i++) if (isP[i]) c++;
    int64_t* p = (int64_t*)malloc(c * sizeof(int64_t));
    c = 0;
    for (int64_t i = 19; i <= n; i++) if (isP[i]) p[c++] = i;
    free(isP);
    *count = c;
    return p;
}

#ifdef OPT_DIV
/* [1] Barrett: floor(2^64/d) precomputado; troca divisao (~25c) por mul+shift (~5c).
 * q_aprox subestima q_real em no maximo 2, logo <=2 subtracoes corrigem. d >= 19. */
typedef struct { uint64_t M; uint32_t d; } fastdiv_t;

static inline fastdiv_t fd_make(uint32_t d) {
    fastdiv_t f; f.d = d;
    f.M = (uint64_t)((((__uint128_t)1) << 64) / d);
    return f;
}
static inline uint64_t fd_mod(uint64_t a, fastdiv_t f) {
    uint64_t q = (uint64_t)(((__uint128_t)a * f.M) >> 64);
    uint64_t r = a - q * (uint64_t)f.d;
    while (r >= f.d) r -= f.d;
    return r;
}
#endif

typedef struct { uint32_t prime; uint32_t offset; } Hit;

#define BUCKET_CAPACITY 511
typedef struct Bucket { uint32_t count; Hit hits[BUCKET_CAPACITY]; struct Bucket* next; } Bucket;

static int64_t run_spokebit(int64_t limit) {
    if (limit < BASE) return 0;
    init_spokes();

    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    int64_t* inv_map = (int64_t*)malloc(p_count * sizeof(int64_t));
    for (int64_t i = 0; i < p_count; i++)
        inv_map[i] = modInverse(BASE % intrusos[i], intrusos[i]);

#ifdef OPT_DIV
    fastdiv_t* fd = (fastdiv_t*)malloc(p_count * sizeof(fastdiv_t));
    for (int64_t i = 0; i < p_count; i++) fd[i] = fd_make((uint32_t)intrusos[i]);
#endif
#ifdef OPT_DIV2
    /* layout empacotado: 16B por primo num unico stream (era 32B em 3 streams) */
    typedef struct { uint64_t M; uint32_t d; uint32_t inv; } pk_t;
    pk_t* pk = (pk_t*)malloc(p_count * sizeof(pk_t));
    for (int64_t i = 0; i < p_count; i++) {
        pk[i].d = (uint32_t)intrusos[i];
        pk[i].inv = (uint32_t)inv_map[i];
        pk[i].M = (uint64_t)((((__uint128_t)1) << 64) / (uint32_t)intrusos[i]);
    }
#endif
#ifdef OPT_SYS
    /* [5b] a janela deslizante precisa cobrir o salto maximo: 1 + max_p/SEG_BITS */
    int64_t salto_max = 1 + max_p / SEG_BITS;
    if (salto_max >= WINDOW_SIZE) {
        fprintf(stderr, "ERRO: WINDOW_SIZE=%d insuficiente (salto maximo %lld). Aumente.\n",
                WINDOW_SIZE, (long long)salto_max);
        exit(2);
    }
#endif

    int64_t global_primes = 7;                 /* 2,3,5,7,11,13,17 */
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;
    int64_t pool_capacity = (p_count / BUCKET_CAPACITY) + (WINDOW_SIZE * 4) + 16;

    int max_threads = omp_get_max_threads();
    uint64_t** thread_bmp = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    uint32_t** thread_small_p = (uint32_t**)malloc(max_threads * sizeof(uint32_t*));
    uint64_t** thread_small_next_k = (uint64_t**)malloc(max_threads * sizeof(uint64_t*));
    Bucket*** thread_buckets = (Bucket***)malloc(max_threads * sizeof(Bucket**));
    Bucket** thread_pools = (Bucket**)malloc(max_threads * sizeof(Bucket*));

    for (int t = 0; t < max_threads; t++) {
        thread_bmp[t] = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));
        thread_small_p[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        thread_small_next_k[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        thread_buckets[t] = (Bucket**)calloc(WINDOW_SIZE, sizeof(Bucket*));
        thread_pools[t] = (Bucket*)malloc(pool_capacity * sizeof(Bucket));
    }

#ifdef OPT_SYS
    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic,32)   /* [5c] */
#else
    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic)
#endif
    for (int s = 0; s < SPOKES_COUNT; s++) {
        int tid = omp_get_thread_num();
        int64_t S = spokes[s];

        uint64_t* bmp = thread_bmp[tid];
        uint32_t* small_p = thread_small_p[tid];
        uint64_t* small_next_k = thread_small_next_k[tid];
        Bucket** buckets = thread_buckets[tid];
        Bucket* pool = thread_pools[tid];

        int num_small = 0, pool_ptr = 0;
        for (int i = 0; i < WINDOW_SIZE; i++) buckets[i] = NULL;

        /* ---------- FASE 1: fases iniciais (o gargalo em N pequeno) ---------- */
        for (int64_t i = 0; i < p_count; i++) {
#if defined(OPT_DIV2)
            /* stream unico de 16B/primo: {M, d, inv} */
            const uint64_t M = pk[i].M;
            const uint32_t Pd = pk[i].d;
            const int64_t P = (int64_t)Pd;
            uint64_t sv;
            if (P > BASE) { sv = (uint64_t)S; }
            else { uint64_t q = (uint64_t)(((__uint128_t)(uint64_t)S * M) >> 64);
                   sv = (uint64_t)S - q * Pd; while (sv >= Pd) sv -= Pd; }
            uint64_t prod = sv * (uint64_t)pk[i].inv;
            uint64_t q2 = (uint64_t)(((__uint128_t)prod * M) >> 64);
            uint64_t r2 = prod - q2 * Pd; while (r2 >= Pd) r2 -= Pd;
            int64_t kf = r2 ? (int64_t)(Pd - r2) : 0;
#elif defined(OPT_DIV)
            const int64_t P = intrusos[i];
            int64_t v_mod = (P > BASE) ? S : (int64_t)fd_mod((uint64_t)S, fd[i]);
            int64_t prod = v_mod * inv_map[i];
            int64_t r = (int64_t)fd_mod((uint64_t)prod, fd[i]);
            int64_t kf = r ? (P - r) : 0;
#else
            const int64_t P = intrusos[i];
            int64_t v_mod = S % P;
            int64_t kf = ((-v_mod * inv_map[i]) % P + P) % P;
#endif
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
#ifdef OPT_SYS
                        if (pool_ptr >= pool_capacity) {          /* [5d] */
                            fprintf(stderr, "ERRO: pool de buckets estourou (%d/%lld)\n",
                                    pool_ptr, (long long)pool_capacity);
                            exit(3);
                        }
#endif
                        b = &pool[pool_ptr++];
                        b->count = 0; b->next = buckets[win_idx]; buckets[win_idx] = b;
                    }
                    b->hits[b->count++] = (Hit){(uint32_t)P, offset};
                }
            }
        }

        /* ---------- FASE 2: crivagem por segmentos ---------- */
        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
#ifdef OPT_SYS
            memset(bmp, 0, SEG_WORDS * sizeof(uint64_t));        /* [5a] */
#else
            for (int64_t w = 0; w < SEG_WORDS; w++) bmp[w] = 0;
#endif
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;

            for (int i = 0; i < num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k + 4 * P < (uint64_t)limit_k) {
                    bmp[k >> 6] |= (1ULL << (k & 63)); k += P;
                    bmp[k >> 6] |= (1ULL << (k & 63)); k += P;
                    bmp[k >> 6] |= (1ULL << (k & 63)); k += P;
                    bmp[k >> 6] |= (1ULL << (k & 63)); k += P;
                }
                while (k < (uint64_t)limit_k) { bmp[k >> 6] |= (1ULL << (k & 63)); k += P; }
                small_next_k[i] = seg_start + k;
            }

            uint32_t current_win = seg & WINDOW_MASK;
            Bucket* free_list = NULL;
            Bucket* b = buckets[current_win];
            buckets[current_win] = NULL;

            while (b) {
                int c = b->count;
                for (int i = 0; i < c; i++) {
                    uint32_t P = b->hits[i].prime, offset = b->hits[i].offset;
                    if (offset < limit_k) bmp[offset >> 6] |= (1ULL << (offset & 63));
                    uint32_t next_k_off = offset + P;
                    uint32_t jump = next_k_off >> SEG_BITS_SHIFT;
                    uint32_t next_seg = seg + jump;
                    if (next_seg < NUM_SEGMENTS) {
                        uint32_t next_offset = next_k_off & SEG_MASK;
                        uint32_t target_win = next_seg & WINDOW_MASK;
                        Bucket* target = buckets[target_win];
                        if (!target || target->count == BUCKET_CAPACITY) {
                            if (free_list) { target = free_list; free_list = free_list->next; }
                            else {
#ifdef OPT_SYS
                                if (pool_ptr >= pool_capacity) {   /* [5d] */
                                    fprintf(stderr, "ERRO: pool estourou na redistribuicao\n");
                                    exit(3);
                                }
#endif
                                target = &pool[pool_ptr++];
                            }
                            target->count = 0; target->next = buckets[target_win];
                            buckets[target_win] = target;
                        }
                        target->hits[target->count++] = (Hit){P, next_offset};
                    }
                }
                Bucket* nb = b->next; b->next = free_list; free_list = b; b = nb;
            }

            int64_t local_count = 0;
            if (seg_end == k_max_global) {
                for (int64_t k = 0; k < limit_k; k++) {
                    int64_t val = S + (seg_start + k) * BASE;
                    if (val > limit) break;
                    if (val > 1 && !((bmp[k >> 6] >> (k & 63)) & 1)) local_count++;
                }
            } else {
                for (int64_t w = 0; w < SEG_WORDS; w++)
                    local_count += 64 - __builtin_popcountll(bmp[w]);
                if (seg_start == 0 && S == 1) local_count--;
            }
            global_primes += local_count;
        }
    }

    for (int t = 0; t < max_threads; t++) {
        free(thread_bmp[t]); free(thread_small_p[t]); free(thread_small_next_k[t]);
        free(thread_buckets[t]); free(thread_pools[t]);
    }
    free(thread_bmp); free(thread_small_p); free(thread_small_next_k);
    free(thread_buckets); free(thread_pools);
    free(intrusos); free(inv_map);
#ifdef OPT_DIV
    free(fd);
#endif
#ifdef OPT_DIV2
    free(pk);
#endif
    return global_primes;
}

/* ---------- ground truth tabelado (AGENTS.md §30) ---------- */
static int64_t pi_tabelado(int64_t n) {
    switch (n) {
        case 1000000000LL:    return 50847534LL;
        case 10000000000LL:   return 455052511LL;
        case 100000000000LL:  return 4118054813LL;
        case 1000000000000LL: return 37607912018LL;
        default: return -1;
    }
}

static int cmp_d(const void* a, const void* b) {
    double x = *(const double*)a, y = *(const double*)b;
    return (x > y) - (x < y);
}

int main(int argc, char** argv) {
    if (argc < 2) { printf("Uso: %s <limite> [reps]\n", argv[0]); return 1; }
    int64_t L = atoll(argv[1]);
    int reps = (argc > 2) ? atoi(argv[2]) : 5;

#if defined(OPT_DIV2)
    const char* variante = "DIV-PACK ";
#elif defined(OPT_DIV) && defined(OPT_SYS)
    const char* variante = "DIV+SYS  ";
#elif defined(OPT_DIV)
    const char* variante = "SO-DIV   ";
#elif defined(OPT_SYS)
    const char* variante = "SO-SYS   ";
#else
    const char* variante = "BASE     ";
#endif

    run_spokebit(1000000LL);   /* warmup */

    double* ts = (double*)malloc(reps * sizeof(double));
    int64_t r = 0;
    for (int i = 0; i < reps; i++) {
        double t0 = omp_get_wtime();
        r = run_spokebit(L);
        ts[i] = omp_get_wtime() - t0;
    }
    qsort(ts, reps, sizeof(double), cmp_d);

    int64_t gt = pi_tabelado(L);
    const char* status = (gt < 0) ? "SEM-TABELA" : (r == gt ? "OK" : "FALHOU");

    printf("%s | N=%-14lld reps=%d | min=%8.4fs mediana=%8.4fs max=%8.4fs | pi=%lld | gt=%s\n",
           variante, (long long)L, reps, ts[0], ts[reps / 2], ts[reps - 1],
           (long long)r, status);
    if (gt >= 0 && r != gt)
        printf("   !! esperado %lld, obtido %lld — nenhum tempo acima e valido\n",
               (long long)gt, (long long)r);
    free(ts);
    return (gt >= 0 && r != gt) ? 1 : 0;
}
