/**
 * spokebit_v8.c — H14: Multi-Spoke Sieve (5760 spokes independentes)
 *
 * Cada spoke é um bitmap independente com stride p trivial.
 * Mesma arquitetura do V5, mas com P#=30030 (5760 spokes vs 48).
 * Cada spoke: 32KB bitmap = 262144 períodos = 7.87B range.
 * 100B precisa de ~13 segmentos.
 *
 * gcc -O3 -march=native -fopenmp -o v8 spokebit_v8.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>

#ifdef _OPENMP
#include <omp.h>
#else
static double omp_get_wtime(void){return(double)clock()/CLOCKS_PER_SEC;}
static int omp_get_max_threads(void){return 1;}
#endif

#define P_SHARP    30030
#define PK         13
#define PHI_SHARP  5760
#define SEG_BITS   262144
#define SEG_WORDS  (SEG_BITS / 64)    /* 4096 uint64 = 32KB */
#define SEG_RANGE  ((uint64_t)SEG_BITS * P_SHARP)  /* ~7.87B */

static int gcd(int a, int b){while(b){int t=b;b=a%b;a=t;}return a;}

/* Spoke offsets */
static uint16_t g_off[PHI_SHARP];
static int g_nspk;

static void init_spokes(void) {
    g_nspk = 0;
    for (int s=1; s<P_SHARP; s++)
        if (gcd(s, P_SHARP)==1) g_off[g_nspk++] = (uint16_t)s;
}

/* Sieve primes */
static int *g_primes, g_np, g_fp;

static void init_primes(uint64_t limit) {
    int sq = (int)sqrt((double)limit) + 10;
    uint8_t *c = (uint8_t*)calloc(sq+1, 1);
    for (int i=2; (long long)i*i<=sq; i++)
        if (!c[i]) for(int j=i*i; j<=sq; j+=i) c[j]=1;
    int n=0; for(int i=2;i<=sq;i++) if(!c[i]) n++;
    g_primes = (int*)malloc(n*sizeof(int));
    g_np = 0;
    for (int i=2; i<=sq; i++) if(!c[i]) g_primes[g_np++] = i;
    free(c);
    g_fp = 0;
    while (g_fp < g_np && g_primes[g_fp] <= PK) g_fp++;
}

/* Extended GCD for modular inverse */
static int64_t mod_inv(int64_t a, int64_t m) {
    int64_t old_r = a % m, r = m;
    int64_t old_s = 1, s = 0;
    while (r != 0) {
        int64_t q = old_r / r;
        int64_t tmp = r; r = old_r - q * r; old_r = tmp;
        tmp = s; s = old_s - q * s; old_s = tmp;
    }
    return ((old_s % m) + m) % m;
}

static uint64_t count_primes_v8(uint64_t limit) {
    if (limit < 2) return 0;
    uint64_t total = 0;

    /* Count base primes */
    int bp[]={2,3,5,7,11,13};
    for (int i=0;i<6;i++) if((uint64_t)bp[i]<=limit) total++;

    /* Precompute modinv(P#, p) for each sieve prime */
    int *inv_p = (int*)malloc(g_np * sizeof(int));
    for (int pi = g_fp; pi < g_np; pi++)
        inv_p[pi] = (int)mod_inv(P_SHARP, g_primes[pi]);

    #pragma omp parallel reduction(+:total)
    {
        uint64_t *seg = (uint64_t*)calloc(SEG_WORDS, 8);
        int *nextK = (int*)malloc(g_np * sizeof(int));

        #pragma omp for schedule(dynamic, 16)
        for (int si = 0; si < g_nspk; si++) {
            int O = g_off[si];

            /* Compute initial nextK for each prime.
             * Candidates: n = O + k*P#  for k = 0, 1, 2, ...
             * We need: O + k*P# ≡ 0 (mod p)
             *   k ≡ -O * inv(P#, p) (mod p)
             * Then advance to k where n ≥ p*p. */
            for (int pi = g_fp; pi < g_np; pi++) {
                int p = g_primes[pi];
                int64_t k0 = ((-(int64_t)O) % p + p) % p;
                k0 = (k0 * inv_p[pi]) % p;

                /* Advance to p*p */
                uint64_t pp = (uint64_t)p * p;
                uint64_t n_at_k0 = (uint64_t)O + (uint64_t)k0 * P_SHARP;
                if (n_at_k0 < pp) {
                    uint64_t need = pp - n_at_k0;
                    uint64_t jump = (need + (uint64_t)p * P_SHARP - 1)
                                  / ((uint64_t)p * P_SHARP);
                    k0 += jump * p;
                }
                nextK[pi] = (int)k0;
            }

            /* Process segments */
            uint64_t base_k = 0; /* starting period index */
            while (1) {
                uint64_t first_n = (uint64_t)O + base_k * P_SHARP;
                if (first_n > limit) break;

                /* How many periods in this segment */
                int nper = SEG_BITS;
                uint64_t last_n = (uint64_t)O + (base_k + nper - 1) * P_SHARP;
                if (last_n > limit) {
                    nper = (int)((limit - O) / P_SHARP - base_k) + 1;
                    if (nper <= 0) break;
                    if (nper > SEG_BITS) nper = SEG_BITS;
                }

                /* Clear bitmap */
                int nw = (nper + 63) / 64;
                memset(seg, 0, nw * 8);

                /* Sieve */
                for (int pi = g_fp; pi < g_np; pi++) {
                    int k = nextK[pi];
                    int p = g_primes[pi];
                    while (k < nper) {
                        seg[k >> 6] |= 1ULL << (k & 63);
                        k += p;
                    }
                    nextK[pi] = k - nper;
                }

                /* Count primes: clear bits = primes */
                if (base_k == 0) {
                    /* First segment: skip n <= 13 (base primes) */
                    for (int k = 0; k < nper; k++) {
                        uint64_t n = (uint64_t)O + (uint64_t)k * P_SHARP;
                        if (n <= 13) continue;
                        if (!(seg[k>>6] & (1ULL << (k&63))))
                            total++;
                    }
                } else {
                    /* Fast path: popcount */
                    for (int w = 0; w < nw - 1; w++)
                        total += 64 - __builtin_popcountll(seg[w]);
                    int rem = nper - (nw-1)*64;
                    uint64_t last_word = seg[nw-1];
                    uint64_t mask = (rem >= 64) ? ~0ULL : (1ULL << rem) - 1;
                    total += rem - __builtin_popcountll(last_word & mask);
                }

                base_k += SEG_BITS;
            }
        }

        free(seg);
        free(nextK);
    }

    free(inv_p);
    return total;
}

int main() {
    printf("\n  SpokeBit V8 (H14): Multi-Spoke Sieve, P#=30030\n");
    printf("  %d spokes, seg=%d bits (32KB), range=%.1fB/seg\n",
           PHI_SHARP, SEG_BITS, (double)SEG_RANGE/1e9);
    printf("  Threads: %d\n\n", omp_get_max_threads());

    init_spokes();

    typedef struct { uint64_t n; uint64_t pi; const char *l; } PV;
    PV known[] = {
        {      1000000ULL,       78498, "1M"},
        {     10000000ULL,      664579, "10M"},
        {    100000000ULL,     5761455, "100M"},
        {   1000000000ULL,    50847534, "1B"},
        {  10000000000ULL,   455052511, "10B"},
        { 100000000000ULL, 4118054813ULL, "100B"},
    };

    printf("  === VALIDACAO + BENCHMARK ===\n\n");

    for (int i = 0; i < 6; i++) {
        if (g_primes) { free(g_primes); g_primes=NULL; }
        init_primes(known[i].n);

        double best = 1e9; uint64_t res = 0;
        int runs = known[i].n <= 1000000000 ? 3 : 1;

        for (int r = 0; r < runs; r++) {
            double t0 = omp_get_wtime();
            res = count_primes_v8(known[i].n);
            double dt = omp_get_wtime() - t0;
            if (dt < best) best = dt;
        }
        printf("  pi(%5s) = %12llu %s [%.3fs]\n",
               known[i].l, (unsigned long long)res,
               res==known[i].pi ? "OK  " : "FAIL", best);
    }

    /* 100B best-of-3 */
    printf("\n  === 100B BENCHMARK (V7 ref = 2.875s) ===\n\n");
    if (g_primes) { free(g_primes); g_primes=NULL; }
    init_primes(100000000000ULL);

    double best = 1e9; uint64_t res = 0;
    for (int r = 0; r < 3; r++) {
        double t0 = omp_get_wtime();
        res = count_primes_v8(100000000000ULL);
        double dt = omp_get_wtime() - t0;
        printf("  Run %d: %.3fs -> %llu\n", r+1, dt, (unsigned long long)res);
        if (dt < best) best = dt;
    }
    printf("\n  V8 best:  %.3fs\n", best);
    printf("  V7 ref:   2.875s\n");
    printf("  Ratio:    %.2fx\n\n", best / 2.875);

    free(g_primes);
    return 0;
}
