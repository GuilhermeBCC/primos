/**
 * WaveBitMultiLevel.c — WaveBit + Multi-Level Primes + Sorted Tractors
 *
 * Optimizações inspiradas no primesieve:
 *   1. 3 classes de primos (Small/Medium/Large) com código optimizado
 *   2. Small primes ordenados por tamanho (branch prediction friendly)
 *   3. Medium primes: hit directo sem loop (0-1 hits por segmento)
 *   4. memset + unrolling 4x
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o WaveBitML.exe WaveBitMultiLevel.c -lm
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
static int omp_get_thread_num(void){return 0;}
#endif

#define BASE 30030LL
#define PK   13
#define SPOKES_COUNT 5760
#define SEG_BITS_SHIFT 18
#define SEG_BITS (1LL << SEG_BITS_SHIFT)
#define SEG_MASK (SEG_BITS - 1)
#define SEG_WORDS (SEG_BITS / 64)

/* Medium threshold: primes that hit 0-1 times per segment */
#define MEDIUM_THRESH (SEG_BITS / 2)  /* 131072 */

int64_t spokes[SPOKES_COUNT];
int SPOKE_IDX[BASE];
uint16_t** CAYLEY_INV;

static int gcd(int a,int b){while(b){int t=b;b=a%b;a=t;}return a;}

void init_spokes_and_cayley() {
    int c = 0;
    for (int i = 0; i < BASE; i++) SPOKE_IDX[i] = -1;
    for (int i = 1; i < BASE; i++)
        if (gcd(i,(int)BASE)==1) { spokes[c]=i; SPOKE_IDX[i]=c; c++; }
    CAYLEY_INV = (uint16_t**)malloc(SPOKES_COUNT * sizeof(uint16_t*));
    for (int i = 0; i < SPOKES_COUNT; i++)
        CAYLEY_INV[i] = (uint16_t*)malloc(SPOKES_COUNT * sizeof(uint16_t));
    for (int A = 0; A < SPOKES_COUNT; A++)
        for (int x = 0; x < SPOKES_COUNT; x++) {
            uint64_t prod = (uint64_t)spokes[A] * spokes[x];
            CAYLEY_INV[A][SPOKE_IDX[prod % BASE]] = x;
        }
}

int64_t* get_primes_up_to(int64_t n, int64_t* count) {
    uint8_t* isP = (uint8_t*)calloc(n+1,1);
    for(int64_t i=2;i<=n;i++)isP[i]=1;
    for(int64_t i=2;i*i<=n;i++) if(isP[i]) for(int64_t j=i*i;j<=n;j+=i)isP[j]=0;
    int64_t c=0;
    for(int64_t i=PK+1;i<=n;i++) if(isP[i])c++;
    int64_t* p=(int64_t*)malloc(c*sizeof(int64_t)); c=0;
    for(int64_t i=PK+1;i<=n;i++) if(isP[i])p[c++]=i;
    free(isP); *count=c; return p;
}

typedef struct{uint32_t prime;uint32_t offset;}Hit;
#define BUCKET_CAPACITY 511
typedef struct Bucket{uint32_t count;Hit hits[BUCKET_CAPACITY];struct Bucket*next;}Bucket;

/* Comparison for qsort: ascending prime size */
static int cmp_u32(const void* a, const void* b) {
    uint32_t va = *(const uint32_t*)a, vb = *(const uint32_t*)b;
    return (va > vb) - (va < vb);
}

int64_t run(int64_t limit) {
    if (limit < BASE) return 0;
    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    int64_t global_primes = 6;
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;
    int64_t pool_cap = NUM_SEGMENTS * 3 + (p_count / BUCKET_CAPACITY) + 128;
    int mt = omp_get_max_threads();

    /* Per-thread arrays */
    uint64_t** tbmp = (uint64_t**)malloc(mt*sizeof(uint64_t*));
    /* Tier 1: Small primes (P < MEDIUM_THRESH) — many hits, sorted ascending */
    uint32_t** t_sp = (uint32_t**)malloc(mt*sizeof(uint32_t*));
    uint64_t** t_snk = (uint64_t**)malloc(mt*sizeof(uint64_t*));
    /* Tier 2: Medium primes (MEDIUM_THRESH <= P < SEG_BITS) — few hits per seg */
    uint32_t** t_mp = (uint32_t**)malloc(mt*sizeof(uint32_t*));
    uint64_t** t_mnk = (uint64_t**)malloc(mt*sizeof(uint64_t*));
    /* Tier 3: Large primes (P >= SEG_BITS) — bucket sieve */
    Bucket*** tbu = (Bucket***)malloc(mt*sizeof(Bucket**));
    Bucket** tpo = (Bucket**)malloc(mt*sizeof(Bucket*));

    for (int t = 0; t < mt; t++) {
        tbmp[t] = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));
        t_sp[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        t_snk[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        t_mp[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        t_mnk[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        tbu[t] = (Bucket**)calloc(NUM_SEGMENTS + 1, sizeof(Bucket*));
        tpo[t] = (Bucket*)malloc(pool_cap * sizeof(Bucket));
    }

    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic, 16)
    for (int s = 0; s < SPOKES_COUNT; s++) {
        int tid = omp_get_thread_num();
        uint64_t* bmp = tbmp[tid];
        uint32_t* small_p = t_sp[tid];
        uint64_t* small_nk = t_snk[tid];
        uint32_t* med_p = t_mp[tid];
        uint64_t* med_nk = t_mnk[tid];
        Bucket** buckets = tbu[tid];
        Bucket* pool = tpo[tid];
        int ns = 0, nm = 0, pool_ptr = 0;

        for (int64_t i = 0; i <= NUM_SEGMENTS; i++) buckets[i] = NULL;

        /* CAYLEY AVALANCHE + 3-tier classification */
        for (int64_t i = 0; i < p_count; i++) {
            uint32_t P = intrusos[i];
            int A = SPOKE_IDX[P % BASE];
            int x = CAYLEY_INV[A][s];
            uint64_t s_x = spokes[x];
            uint64_t q_x = ((uint64_t)P * s_x) / BASE;
            uint64_t cur = s_x;
            while (cur < P) { q_x += P; cur += BASE; }
            uint64_t kf = q_x;

            if (P < MEDIUM_THRESH) {
                /* TIER 1: Small — many hits per segment */
                small_p[ns] = P; small_nk[ns] = kf; ns++;
            } else if (P < SEG_BITS) {
                /* TIER 2: Medium — 1-2 hits per segment */
                med_p[nm] = P; med_nk[nm] = kf; nm++;
            } else {
                /* TIER 3: Large — bucket sieve */
                int64_t si = kf >> SEG_BITS_SHIFT;
                uint32_t off = (uint32_t)(kf & SEG_MASK);
                if (si < NUM_SEGMENTS) {
                    Bucket* b = buckets[si];
                    if (!b || b->count == BUCKET_CAPACITY) {
                        b = &pool[pool_ptr++]; b->count=0;
                        b->next=buckets[si]; buckets[si]=b;
                    }
                    b->hits[b->count++] = (Hit){P, off};
                }
            }
        }

        /* Sort small primes ascending (branch prediction: small P first = more iterations = predictable loop) */
        /* Sort paired arrays by prime value */
        /* Simple insertion sort (ns is small, ~20K max) */
        for (int i = 1; i < ns; i++) {
            uint32_t kp = small_p[i];
            uint64_t kn = small_nk[i];
            int j = i - 1;
            while (j >= 0 && small_p[j] > kp) {
                small_p[j+1] = small_p[j];
                small_nk[j+1] = small_nk[j];
                j--;
            }
            small_p[j+1] = kp;
            small_nk[j+1] = kn;
        }

        /* === SIEVE === */
        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
            memset(bmp, 0, SEG_WORDS * sizeof(uint64_t));
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;

            /* TIER 1: Small primes — unrolled tractor (sorted ascending) */
            for (int i = 0; i < ns; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_nk[i] - seg_start;
                while (k + 4*(uint64_t)P < (uint64_t)limit_k) {
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                }
                while (k < (uint64_t)limit_k) {
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                }
                small_nk[i] = seg_start + k;
            }

            /* TIER 2: Medium primes — direct hit (0-2 hits, no loop overhead) */
            for (int i = 0; i < nm; i++) {
                uint32_t P = med_p[i];
                uint64_t k = med_nk[i] - seg_start;
                if (k < (uint64_t)limit_k) {
                    bmp[k>>6] |= (1ULL<<(k&63));
                    k += P;
                    if (k < (uint64_t)limit_k) {
                        bmp[k>>6] |= (1ULL<<(k&63));
                        k += P;
                    }
                }
                med_nk[i] = seg_start + k;
            }

            /* TIER 3: Large primes — bucket sieve */
            Bucket* fl = NULL;
            Bucket* b = buckets[seg];
            while (b) {
                int c = b->count;
                for (int i = 0; i < c; i++) {
                    uint32_t P = b->hits[i].prime, off = b->hits[i].offset;
                    if (off < limit_k)
                        bmp[off>>6] |= (1ULL<<(off&63));
                    uint32_t nko = off+P, jmp = nko>>SEG_BITS_SHIFT;
                    uint32_t next_seg = seg + jmp;
                    if (next_seg < NUM_SEGMENTS) {
                        uint32_t no = nko & SEG_MASK;
                        Bucket* tgt = buckets[next_seg];
                        if (!tgt || tgt->count == BUCKET_CAPACITY) {
                            if(fl){tgt=fl;fl=fl->next;}else{tgt=&pool[pool_ptr++];}
                            tgt->count=0; tgt->next=buckets[next_seg]; buckets[next_seg]=tgt;
                        }
                        tgt->hits[tgt->count++] = (Hit){P, no};
                    }
                }
                Bucket* nb = b->next; b->next=fl; fl=b; b=nb;
            }

            /* COUNT */
            int64_t lc = 0;
            if (seg_end == k_max_global) {
                for (int64_t k = 0; k < limit_k; k++) {
                    int64_t v = spokes[s] + (seg_start+k)*BASE;
                    if (v > limit) break;
                    if (v > 1 && !((bmp[k>>6]>>(k&63))&1)) lc++;
                }
            } else {
                for (int64_t w = 0; w < SEG_WORDS; w++)
                    lc += 64 - __builtin_popcountll(bmp[w]);
                if (seg_start == 0 && spokes[s] == 1) lc--;
            }
            global_primes += lc;
        }
    }

    for(int t=0;t<mt;t++){
        free(tbmp[t]);free(t_sp[t]);free(t_snk[t]);
        free(t_mp[t]);free(t_mnk[t]);free(tbu[t]);free(tpo[t]);
    }
    free(tbmp);free(t_sp);free(t_snk);free(t_mp);free(t_mnk);
    free(tbu);free(tpo);free(intrusos);
    return global_primes;
}

int main(int c, char** v) {
    if(c<2){printf("Uso: %s <limite>\n",v[0]);return 1;}
    int64_t L=atoll(v[1]);
    init_spokes_and_cayley();
    run(1000000LL);
    printf("\n=== WaveBit MultiLevel (3-Tier + Sorted Tractors) ===\n");
    double t0=omp_get_wtime();
    int64_t pi=run(L);
    double t1=omp_get_wtime();
    printf("PI(%lld) = %lld\nTime: %.4fs\n",(long long)L,(long long)pi,t1-t0);
    return 0;
}
