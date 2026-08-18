/**
 * WaveBitAvalanche.c — Avalancha Analítica Completa
 *
 * 3 componentes:
 *   1. Decomposição analítica: p×s_j = q_pj × P# + r_pj (zero divisões)
 *   2. Bitmap contíguo intercalado: bit[k×φ + spoke_idx]
 *   3. Multi-tractor: cada primo processa TODOS os spokes de uma vez
 *
 * Segmento: 45 períodos × 5760 spokes = 259200 bits ≈ 32KB (L1)
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o WaveBitAvalanche.exe WaveBitAvalanche.c -lm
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
#define PHI  5760
#define PERIODS_PER_SEG 45
#define SEG_TOTAL_BITS (PERIODS_PER_SEG * PHI)  /* 259200 */
#define SEG_TOTAL_WORDS ((SEG_TOTAL_BITS + 63) / 64)  /* 4050 */
#define PHI_WORDS (PHI / 64)  /* 90 words per period row */

int64_t spokes[PHI];
int SPOKE_IDX[BASE];
uint16_t** CAYLEY_INV;

static int gcd(int a,int b){while(b){int t=b;b=a%b;a=t;}return a;}

void init_spokes_and_cayley() {
    int c = 0;
    for (int i = 0; i < BASE; i++) SPOKE_IDX[i] = -1;
    for (int i = 1; i < BASE; i++)
        if (gcd(i,(int)BASE)==1) { spokes[c]=i; SPOKE_IDX[i]=c; c++; }
    CAYLEY_INV = (uint16_t**)malloc(PHI * sizeof(uint16_t*));
    for (int i = 0; i < PHI; i++)
        CAYLEY_INV[i] = (uint16_t*)malloc(PHI * sizeof(uint16_t));
    for (int A = 0; A < PHI; A++)
        for (int x = 0; x < PHI; x++) {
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

/* Compute kf for prime P on spoke s using Cayley decomposition */
static inline uint64_t cayley_kf(uint32_t P, int s) {
    int A = SPOKE_IDX[P % BASE];
    int x = CAYLEY_INV[A][s];
    uint64_t s_x = spokes[x];
    uint64_t q_x = ((uint64_t)P * s_x) / BASE;
    uint64_t cur = s_x;
    while (cur < P) { q_x += P; cur += BASE; }
    return q_x;
}

int64_t run_avalanche(int64_t limit) {
    if (limit < BASE) return 0;
    int64_t max_p = (int64_t)sqrt((double)limit);
    int64_t p_count = 0;
    int64_t* intrusos = get_primes_up_to(max_p, &p_count);

    int64_t k_max = limit / BASE;
    int64_t NUM_SEGMENTS = (k_max + PERIODS_PER_SEG - 1) / PERIODS_PER_SEG;

    /* For each prime, precompute kf for all PHI spokes */
    /* next_k[p][s] = next k-position to mark for prime p on spoke s */
    uint64_t** next_k = (uint64_t**)malloc(p_count * sizeof(uint64_t*));
    for (int64_t i = 0; i < p_count; i++) {
        next_k[i] = (uint64_t*)malloc(PHI * sizeof(uint64_t));
        uint32_t P = intrusos[i];
        for (int s = 0; s < PHI; s++)
            next_k[i][s] = cayley_kf(P, s);
    }

    int64_t global_primes = 6; /* 2,3,5,7,11,13 */

    /* Process segments sequentially (bitmap is shared across spokes) */
    uint64_t* bmp = (uint64_t*)calloc(SEG_TOTAL_WORDS, sizeof(uint64_t));

    for (int64_t seg = 0; seg < NUM_SEGMENTS; seg++) {
        int64_t k_start = seg * PERIODS_PER_SEG;
        int64_t k_end = k_start + PERIODS_PER_SEG - 1;
        if (k_end > k_max) k_end = k_max;
        int64_t periods_this = k_end - k_start + 1;

        memset(bmp, 0, SEG_TOTAL_WORDS * sizeof(uint64_t));

        /* AVALANCHA: For each prime, mark ALL spokes at once */
        for (int64_t i = 0; i < p_count; i++) {
            uint32_t P = intrusos[i];
            for (int s = 0; s < PHI; s++) {
                uint64_t k = next_k[i][s];
                if (k < (uint64_t)k_start) {
                    /* Advance to this segment */
                    uint64_t diff = k_start - k;
                    k += ((diff + P - 1) / P) * P;
                }
                while (k <= (uint64_t)k_end) {
                    int64_t local_k = k - k_start;
                    int64_t bit_pos = local_k * PHI + s;
                    bmp[bit_pos >> 6] |= (1ULL << (bit_pos & 63));
                    k += P;
                }
                next_k[i][s] = k;
            }
        }

        /* COUNT: scan bitmap */
        for (int64_t local_k = 0; local_k < periods_this; local_k++) {
            for (int s = 0; s < PHI; s++) {
                int64_t abs_k = k_start + local_k;
                int64_t val = spokes[s] + abs_k * BASE;
                if (val > limit) continue;
                if (val <= 1) continue;
                int64_t bit_pos = local_k * PHI + s;
                if (!((bmp[bit_pos >> 6] >> (bit_pos & 63)) & 1))
                    global_primes++;
            }
        }
    }

    free(bmp);
    for (int64_t i = 0; i < p_count; i++) free(next_k[i]);
    free(next_k); free(intrusos);
    return global_primes;
}

int main(int c, char** v) {
    if (c<2){printf("Uso: %s <limite>\n",v[0]);return 1;}
    int64_t L = atoll(v[1]);
    init_spokes_and_cayley();
    printf("\n=== WaveBit Avalanche Analitica ===\n");
    printf("Bitmap Contiguo: %d periodos x %d spokes = %d bits/seg\n",
           PERIODS_PER_SEG, PHI, SEG_TOTAL_BITS);
    double t0=omp_get_wtime();
    int64_t pi=run_avalanche(L);
    double t1=omp_get_wtime();
    printf("PI(%lld) = %lld\nTime: %.4fs\n",(long long)L,(long long)pi,t1-t0);
    return 0;
}
