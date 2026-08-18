/**
 * WaveBitLUT.c — WaveBit + LUT Tile Zero-Branch (Técnica H3)
 *
 * Implementa a técnica validada no catálogo: pré-computa TODAS as words
 * do tile para cada spoke, e aplica com subtracção (sem modulo no loop).
 *
 * Pre-sieve: {17, 19, 23} → LCM = 7429 → LUT de 58KB (cabe na L1!)
 * Primos ≥ 29 continuam como tractors com unrolling.
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o WaveBitLUT.exe WaveBitLUT.c -lm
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

/* LUT Tile: {17, 19, 23} */
#define TILE_LCM 7429  /* 17 * 19 * 23 */
#define TILE_RAW_WORDS ((TILE_LCM + 63) / 64 + 2)
static const int TILE_PRIMES[] = {17, 19, 23};
#define TILE_PRIME_COUNT 3

int64_t spokes[SPOKES_COUNT];
int SPOKE_IDX[BASE];
uint16_t** CAYLEY_INV;

static int gcd(int a, int b){while(b){int t=b;b=a%b;a=t;}return a;}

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

static void build_tile_lut(uint64_t* tile_lut, const int64_t* intrusos,
                           int64_t s, int* ps_idx) {
    /* raw needs ceil(TILE_LCM/64)+1 words for safe extraction at any offset */
    int raw_words = (TILE_LCM + 63) / 64 + 1;  /* 117 + 1 = 118 */
    uint64_t raw[120]; /* static, safe margin */
    memset(raw, 0, sizeof(raw));

    for (int j = 0; j < TILE_PRIME_COUNT; j++) {
        uint32_t P = (uint32_t)intrusos[ps_idx[j]];
        int A = SPOKE_IDX[P % BASE];
        int x = CAYLEY_INV[A][s];
        uint64_t s_x = spokes[x];
        uint64_t q_x = ((uint64_t)P * s_x) / BASE;
        uint64_t cur = s_x;
        while (cur < P) { q_x += P; cur += BASE; }
        uint64_t kf = q_x;
        for (int64_t k = kf % P; k < TILE_LCM; k += P)
            raw[k >> 6] |= (1ULL << (k & 63));
    }
    /* Copy first word to position raw_words-1 for wrap-around */
    raw[raw_words - 1] = raw[0];

    /* Precompute all extract64 results */
    for (int tk = 0; tk < TILE_LCM; tk++) {
        int wi = tk >> 6;
        int off = tk & 63;
        if (off == 0) {
            tile_lut[tk] = raw[wi];
        } else {
            /* At worst, wi = (TILE_LCM-1)/64 = 116, wi+1 = 117 < 120 */
            tile_lut[tk] = (raw[wi] >> off) | (raw[wi+1] << (64 - off));
        }
    }
}

int64_t run(int64_t limit) {
    if (limit < BASE) return 0;
    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    /* Find tile prime indices */
    int ps_idx[TILE_PRIME_COUNT];
    int ps_found = 0;
    for (int64_t i = 0; i < p_count && ps_found < TILE_PRIME_COUNT; i++)
        for (int j = 0; j < TILE_PRIME_COUNT; j++)
            if (intrusos[i] == TILE_PRIMES[j]) { ps_idx[ps_found++] = i; break; }

    int64_t global_primes = 6;
    int64_t k_max_global = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max_global + SEG_BITS) / SEG_BITS;
    int64_t pool_cap = NUM_SEGMENTS * 3 + (p_count / BUCKET_CAPACITY) + 128;
    int mt = omp_get_max_threads();

    uint64_t** tbmp = (uint64_t**)malloc(mt*sizeof(uint64_t*));
    uint32_t** tsp = (uint32_t**)malloc(mt*sizeof(uint32_t*));
    uint64_t** tsnk = (uint64_t**)malloc(mt*sizeof(uint64_t*));
    Bucket*** tbu = (Bucket***)malloc(mt*sizeof(Bucket**));
    Bucket** tpo = (Bucket**)malloc(mt*sizeof(Bucket*));
    uint64_t** tlut = (uint64_t**)malloc(mt*sizeof(uint64_t*));

    for (int t = 0; t < mt; t++) {
        tbmp[t] = (uint64_t*)malloc(SEG_WORDS * sizeof(uint64_t));
        tsp[t] = (uint32_t*)malloc(p_count * sizeof(uint32_t));
        tsnk[t] = (uint64_t*)malloc(p_count * sizeof(uint64_t));
        tbu[t] = (Bucket**)calloc(NUM_SEGMENTS + 1, sizeof(Bucket*));
        tpo[t] = (Bucket*)malloc(pool_cap * sizeof(Bucket));
        tlut[t] = (uint64_t*)malloc(TILE_LCM * sizeof(uint64_t)); /* 58KB */
    }

    #pragma omp parallel for reduction(+:global_primes) schedule(dynamic, 16)
    for (int s = 0; s < SPOKES_COUNT; s++) {
        int tid = omp_get_thread_num();
        int64_t S = spokes[s];
        uint64_t* bmp = tbmp[tid];
        uint32_t* small_p = tsp[tid];
        uint64_t* small_next_k = tsnk[tid];
        Bucket** buckets = tbu[tid];
        Bucket* pool = tpo[tid];
        uint64_t* tile_lut = tlut[tid];
        int num_small = 0, pool_ptr = 0;

        for (int64_t i = 0; i <= NUM_SEGMENTS; i++) buckets[i] = NULL;

        /* BUILD LUT for this spoke (58KB, fits in L1) */
        build_tile_lut(tile_lut, intrusos, s, ps_idx);

        /* CAYLEY AVALANCHE for remaining primes (skip tile primes) */
        for (int64_t i = 0; i < p_count; i++) {
            int is_tile = 0;
            for (int j = 0; j < TILE_PRIME_COUNT; j++)
                if (i == ps_idx[j]) { is_tile = 1; break; }
            if (is_tile) continue;

            uint32_t P = intrusos[i];
            int A = SPOKE_IDX[P % BASE];
            int x = CAYLEY_INV[A][s];
            uint64_t s_x = spokes[x];
            uint64_t q_x = ((uint64_t)P * s_x) / BASE;
            uint64_t cur = s_x;
            while (cur < P) { q_x += P; cur += BASE; }
            uint64_t kf = q_x;

            if (P < SEG_BITS) {
                small_p[num_small] = P; small_next_k[num_small] = kf; num_small++;
            } else {
                int64_t si = kf >> SEG_BITS_SHIFT;
                uint32_t off = (uint32_t)(kf & SEG_MASK);
                if (si < NUM_SEGMENTS) {
                    Bucket* b = buckets[si];
                    if (!b || b->count == BUCKET_CAPACITY) {
                        b = &pool[pool_ptr++]; b->count=0; b->next=buckets[si]; buckets[si]=b;
                    }
                    b->hits[b->count++] = (Hit){P, off};
                }
            }
        }

        /* === SIEVE === */
        for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
            int64_t seg_start = seg << SEG_BITS_SHIFT;
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > k_max_global) seg_end = k_max_global;
            int64_t limit_k = seg_end - seg_start + 1;

            /* H3: LUT Tile Zero-Branch — subtracção, não modulo! */
            int tk = (int)(seg_start % TILE_LCM);  /* Um modulo por segmento */
            for (int64_t w = 0; w < SEG_WORDS; w++) {
                bmp[w] = tile_lut[tk];  /* Direct lookup, zero shift */
                tk += 64;
                if (tk >= TILE_LCM) tk -= TILE_LCM;  /* Subtracção! */
            }

            /* SMALL PRIMES (≥29) with unrolling */
            for (int i = 0; i < num_small; i++) {
                uint32_t P = small_p[i];
                uint64_t k = small_next_k[i] - seg_start;
                while (k < (uint64_t)limit_k) {
                    bmp[k>>6] |= (1ULL<<(k&63)); k += P;
                }
                small_next_k[i] = seg_start + k;
            }

            /* LARGE PRIMES */
            Bucket* fl = NULL;
            Bucket* b = buckets[seg];
            while (b) {
                int c = b->count;
                for (int i = 0; i < c; i++) {
                    uint32_t P = b->hits[i].prime, off = b->hits[i].offset;
                    if (off < limit_k) bmp[off>>6] |= (1ULL<<(off&63));
                    uint32_t nko=off+P, jmp=nko>>SEG_BITS_SHIFT, ns=seg+jmp;
                    if (ns < NUM_SEGMENTS) {
                        uint32_t no=nko&SEG_MASK;
                        Bucket* tgt=buckets[ns];
                        if (!tgt||tgt->count==BUCKET_CAPACITY) {
                            if(fl){tgt=fl;fl=fl->next;}else{tgt=&pool[pool_ptr++];}
                            tgt->count=0;tgt->next=buckets[ns];buckets[ns]=tgt;
                        }
                        tgt->hits[tgt->count++]=(Hit){P,no};
                    }
                }
                Bucket* nb=b->next;b->next=fl;fl=b;b=nb;
            }

            int64_t lc = 0;
            if (seg_end == k_max_global) {
                for (int64_t k=0;k<limit_k;k++) {
                    int64_t v=S+(seg_start+k)*BASE;if(v>limit)break;
                    if(v>1&&!((bmp[k>>6]>>(k&63))&1))lc++;
                }
            } else {
                for (int64_t w=0;w<SEG_WORDS;w++) lc+=64-__builtin_popcountll(bmp[w]);
                if(seg_start==0&&S==1)lc--;
            }
            global_primes += lc;
        }
    }

    for(int t=0;t<mt;t++){free(tbmp[t]);free(tsp[t]);free(tsnk[t]);free(tbu[t]);free(tpo[t]);free(tlut[t]);}
    free(tbmp);free(tsp);free(tsnk);free(tbu);free(tpo);free(tlut);free(intrusos);
    return global_primes;
}

int main(int c, char** v) {
    if(c<2){printf("Uso: %s <limite>\n",v[0]);return 1;}
    int64_t L=atoll(v[1]);
    init_spokes_and_cayley();
    run(1000000LL);
    printf("\n=== WaveBit + LUT Tile Zero-Branch (H3) ===\n");
    printf("Tile: {17,19,23} LCM=%d | LUT=58KB/thread\n", TILE_LCM);
    double t0=omp_get_wtime();
    int64_t pi=run(L);
    double t1=omp_get_wtime();
    printf("PI(%lld) = %lld\nTime: %.4fs\n",(long long)L,(long long)pi,t1-t0);
    return 0;
}
