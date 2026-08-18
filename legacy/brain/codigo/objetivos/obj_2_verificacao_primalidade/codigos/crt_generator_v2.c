/**
 * crt_generator_v2.c — Gerador CRT otimizado
 *
 * Problema do V1: segmentos P#=30030 sao pequenos demais.
 * O sieve usa seg de 32KB=262144 bits, processando 8.7x mais candidatos.
 * 
 * Solucao: usar MULTIPLOS P# por segmento.
 * Segmento = K * P# onde K * P# ~ 32KB * 8 = 262144
 * K = 262144 / 5760 = ~45 periodos por segmento
 * Ou: usar bitmap GRANDE de ceil(32KB*8/phi)*phi bits
 *
 * gcc -O3 -march=native -mavx2 -o crt_v2 crt_generator_v2.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <time.h>
#include <immintrin.h>

#define P_SHARP    30030
#define PK         13
#define PHI_SHARP  5760
#define SEG_BYTES  32768                          /* 32KB L1 cache */
#define SEG_BITS   (SEG_BYTES * 8)                /* 262144 bits */

/* ================================================================ */
/*  UTILIDADES                                                       */
/* ================================================================ */

static int gcd(int a, int b) { while(b){int t=b;b=a%b;a=t;} return a; }

static int* sieve_primes(int limit, int *count) {
    uint8_t *c = (uint8_t*)calloc(limit+1, 1);
    int n = 0;
    for (int i=2; i<=limit; i++) if(!c[i]) {
        n++;
        if ((long long)i*i <= limit)
            for (int j=i*i; j<=limit; j+=i) c[j]=1;
    }
    int *p = (int*)malloc(n * sizeof(int));
    int k = 0;
    for (int i=2; i<=limit; i++) if(!c[i]) p[k++] = i;
    free(c);
    *count = n;
    return p;
}

/* popcount for 64-bit */
static inline int popcnt64(uint64_t x) {
    return __builtin_popcountll(x);
}

/* ================================================================ */
/*  MÉTODO A: Segmented Sieve Wheel-210 (como V5 simplificado)       */
/* ================================================================ */

/* Wheel 210 = 2*3*5*7, phi(210) = 48 */
#define WHEEL 210
#define WHEEL_PHI 48

static const int wheel_offs[48] = {
    1,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,
    89,97,101,103,107,109,113,121,127,131,137,139,143,149,151,157,
    163,167,169,173,179,181,187,191,193,197,199,209
};

static uint64_t seg_sieve_w210(uint64_t limit) {
    if (limit < 2) return 0;

    int sqrt_limit = (int)sqrt((double)limit) + 2;
    int np; int *primes = sieve_primes(sqrt_limit, &np);

    /* Count base primes {2,3,5,7} */
    uint64_t count = 0;
    for (int i = 0; i < np; i++) if ((uint64_t)primes[i] <= limit) {
        if (primes[i] <= 7) count++;
    }

    /* Segmented sieve: 1 bit per wheel position */
    /* Each segment covers SEG_BITS * WHEEL / WHEEL_PHI integers */
    uint64_t seg_range = (uint64_t)SEG_BITS * WHEEL / WHEEL_PHI;
    uint8_t *seg = (uint8_t*)calloc(SEG_BYTES, 1);

    /* Precompute first_spoke[p] for each prime > 7 */
    int first_p = 0;
    while (first_p < np && primes[first_p] <= 7) first_p++;

    for (uint64_t lo = 1; lo <= limit; lo += seg_range) {
        uint64_t hi = lo + seg_range - 1;
        if (hi > limit) hi = limit;

        memset(seg, 0, SEG_BYTES);

        for (int pi = first_p; pi < np; pi++) {
            uint64_t p = primes[pi];
            uint64_t pp = p * p;
            if (pp > hi) break;

            uint64_t start = (lo <= pp) ? pp : ((lo + p - 1) / p) * p;

            for (uint64_t n = start; n <= hi; n += p) {
                /* Check if n is on a wheel spoke */
                int r = (int)(n % WHEEL);
                /* Quick coprimality check */
                if (r % 2 == 0 || r % 3 == 0 || r % 5 == 0 || r % 7 == 0) continue;

                /* Map to bit position */
                uint64_t block = (n - lo) / WHEEL;
                /* Find spoke index */
                int si = -1;
                for (int j = 0; j < WHEEL_PHI; j++) {
                    if (wheel_offs[j] == r) { si = j; break; }
                }
                if (si < 0) continue;
                uint64_t bit = block * WHEEL_PHI + si;
                if (bit < (uint64_t)SEG_BITS)
                    seg[bit >> 3] |= (1 << (bit & 7));
            }
        }

        /* Count survivors */
        for (uint64_t block = 0; ; block++) {
            for (int j = 0; j < WHEEL_PHI; j++) {
                uint64_t n = lo + block * WHEEL + wheel_offs[j];
                if (n > hi) goto done_seg;
                if (n <= 7) continue;

                uint64_t bit = block * WHEEL_PHI + j;
                if (bit < (uint64_t)SEG_BITS &&
                    !(seg[bit >> 3] & (1 << (bit & 7))))
                    count++;
            }
        }
        done_seg: ;
    }

    free(seg);
    free(primes);
    return count;
}

/* ================================================================ */
/*  MÉTODO B: CRT+Bitmap Generator (P# = 30030, large segments)     */
/* ================================================================ */

typedef struct {
    uint16_t offsets[PHI_SHARP];
    uint16_t idx_of[P_SHARP];
    int      n_spokes;
} CRTGen;

static void crt_gen_init(CRTGen *g) {
    g->n_spokes = 0;
    memset(g->idx_of, 0xFF, sizeof(g->idx_of));
    for (int s = 1; s < P_SHARP; s++)
        if (gcd(s, P_SHARP) == 1) {
            g->idx_of[s] = (uint16_t)g->n_spokes;
            g->offsets[g->n_spokes++] = (uint16_t)s;
        }
}

static uint64_t crt_gen_count(CRTGen *g, uint64_t limit) {
    if (limit < 2) return 0;

    uint64_t count = 0;
    static const int bp[] = {2,3,5,7,11,13};
    for (int i = 0; i < 6; i++) if ((uint64_t)bp[i] <= limit) count++;

    int sqrt_limit = (int)sqrt((double)limit) + 2;
    int np; int *primes = sieve_primes(sqrt_limit, &np);
    int first_p = 0;
    while (first_p < np && primes[first_p] <= PK) first_p++;

    /* Multi-period segments: N_PERIODS * P# per segment */
    /* Target ~32KB bitmap = 262144 bits / 5760 = ~45 periods */
    int N_PERIODS = SEG_BITS / PHI_SHARP;
    if (N_PERIODS < 1) N_PERIODS = 1;
    uint64_t seg_range = (uint64_t)N_PERIODS * P_SHARP;
    int seg_spokes = N_PERIODS * PHI_SHARP;

    uint8_t *bitmap = (uint8_t*)calloc(seg_spokes / 8 + 1, 1);

    for (uint64_t lo = 1; lo <= limit; lo += seg_range) {
        uint64_t hi = lo + seg_range;
        if (hi > limit + 1) hi = limit + 1;

        int bmp_bytes = seg_spokes / 8 + 1;
        memset(bitmap, 0, bmp_bytes);

        /* Sieve composites */
        for (int pi = first_p; pi < np; pi++) {
            uint64_t p = primes[pi];
            uint64_t pp = p * p;
            if (pp >= hi) break;

            uint64_t start = ((lo + p - 1) / p) * p;
            if (start < pp) start = pp;

            for (uint64_t n = start; n < hi; n += p) {
                int s = (int)(n % P_SHARP);
                uint16_t si = g->idx_of[s];
                if (si == 0xFFFF) continue;

                uint64_t period = (n - lo) / P_SHARP;
                uint64_t bit = period * PHI_SHARP + si;
                bitmap[bit >> 3] |= (1 << (bit & 7));
            }
        }

        /* Count primes via popcount on inverted bitmap */
        /* But we need to handle the boundary and skip base primes */
        for (uint64_t per = 0; per < (uint64_t)N_PERIODS; per++) {
            for (int j = 0; j < PHI_SHARP; j++) {
                uint64_t n = lo + per * P_SHARP + g->offsets[j];
                if (n > limit) goto done;
                if (n <= 13) continue;

                uint64_t bit = per * PHI_SHARP + j;
                if (!(bitmap[bit >> 3] & (1 << (bit & 7))))
                    count++;
            }
        }
        done: ;
    }

    free(bitmap);
    free(primes);
    return count;
}

/* ================================================================ */
/*  MAIN                                                             */
/* ================================================================ */

int main() {
    printf("\n");
    printf("  ================================================================\n");
    printf("  =  Gerador CRT v2: segmentos grandes + wheel-210 ref          =\n");
    printf("  ================================================================\n\n");

    CRTGen gen;
    crt_gen_init(&gen);

    typedef struct { uint64_t n; uint64_t pi; const char *label; } PiVal;
    PiVal known[] = {
        { 100000ULL,        9592,       "100K" },
        { 1000000ULL,       78498,      "1M" },
        { 10000000ULL,      664579,     "10M" },
        { 100000000ULL,     5761455,    "100M" },
        { 1000000000ULL,    50847534,   "1B" },
    };
    int nk = 5;

    printf("  === VALIDACAO ===\n\n");
    printf("  N       | pi(N) real  | CRT P#30030 | Sieve W210\n");
    printf("  --------|-------------|-------------|----------\n");

    for (int i = 0; i < 4; i++) { /* up to 100M */
        uint64_t c1 = crt_gen_count(&gen, known[i].n);
        uint64_t c2 = seg_sieve_w210(known[i].n);
        printf("  %-7s | %11llu | %11llu %s | %10llu %s\n",
               known[i].label,
               (unsigned long long)known[i].pi,
               (unsigned long long)c1, c1==known[i].pi?"OK":"XX",
               (unsigned long long)c2, c2==known[i].pi?"OK":"XX");
    }

    printf("\n  === BENCHMARK ===\n\n");

    uint64_t targets[] = { 10000000, 100000000, 1000000000ULL };
    const char *labels[] = { "10M", "100M", "1B" };

    for (int i = 0; i < 3; i++) {
        uint64_t t = targets[i];
        int rounds = (t <= 10000000) ? 5 : (t <= 100000000) ? 2 : 1;

        printf("  pi(%s):\n", labels[i]);
        clock_t t0;

        t0 = clock();
        uint64_t r1 = 0;
        for (int r = 0; r < rounds; r++) r1 = crt_gen_count(&gen, t);
        double dt1 = (double)(clock()-t0)/CLOCKS_PER_SEC/rounds;

        t0 = clock();
        uint64_t r2 = 0;
        for (int r = 0; r < rounds; r++) r2 = seg_sieve_w210(t);
        double dt2 = (double)(clock()-t0)/CLOCKS_PER_SEC/rounds;

        printf("    CRT P#30030: %.3fs  (%.1fM p/s) -> %llu\n",
               dt1, r1/dt1/1e6, (unsigned long long)r1);
        printf("    Sieve W210:  %.3fs  (%.1fM p/s) -> %llu\n",
               dt2, r2/dt2/1e6, (unsigned long long)r2);
        printf("    Ratio CRT/Sieve: %.2fx\n\n", dt2/dt1);
    }

    return 0;
}
