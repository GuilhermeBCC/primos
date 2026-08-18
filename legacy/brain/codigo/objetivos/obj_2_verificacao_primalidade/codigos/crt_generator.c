/**
 * crt_generator.c — Gerador de Primos via Cascata Primorial + Bitmap
 *
 * Arquitetura:
 *   1. Roda P# = 30030 (phi=5760 spokes)
 *   2. CRT table (M=215441) filtra ~96% dos compostos sem sieve
 *   3. Bitmap residual (720 bytes/segmento) cobre o resto
 *   4. Iterar spokes + lookup = emitir primos
 *
 * Compara throughput contra segmented sieve wheel-210 simples.
 *
 * gcc -O3 -march=native -o crt_gen crt_generator.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <time.h>

/* ================================================================ */
/*  CONSTANTES                                                       */
/* ================================================================ */

#define P_SHARP    30030
#define PK         13
#define PHI_SHARP  5760
#define CRT_M      215441   /* 17*19*23*29 */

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

/* ================================================================ */
/*  MÉTODO 1: CRT + Bitmap (P# = 30030)                             */
/* ================================================================ */

typedef struct {
    uint16_t offsets[PHI_SHARP];  /* spoke offsets within P# */
    uint16_t idx_of[P_SHARP];    /* offset → spoke index (0xFFFF = none) */
    uint8_t  crt_table[CRT_M];   /* CRT lookup: 0=possible prime */
    uint16_t crt_base_r[PHI_SHARP]; /* precomputed spoke % CRT_M */
    int      n_spokes;
} CRTGen;

static void crt_gen_init(CRTGen *g) {
    g->n_spokes = 0;
    memset(g->idx_of, 0xFF, sizeof(g->idx_of));

    for (int s = 1; s < P_SHARP; s++) {
        if (gcd(s, P_SHARP) == 1) {
            g->idx_of[s] = (uint16_t)g->n_spokes;
            g->offsets[g->n_spokes] = (uint16_t)s;
            g->crt_base_r[g->n_spokes] = (uint16_t)(s % CRT_M);
            g->n_spokes++;
        }
    }

    /* Build CRT table from domain [1, P#) */
    memset(g->crt_table, 0, sizeof(g->crt_table));

    int nip; int *ip = sieve_primes((int)sqrt(P_SHARP)+1, &nip);
    /* Find intruders: primes PK+1 .. √P# */
    int intruders[100], ni = 0;
    for (int i = 0; i < nip; i++)
        if (ip[i] > PK && ip[i] <= (int)sqrt(P_SHARP))
            intruders[ni++] = ip[i];

    uint8_t *dom_sieve = (uint8_t*)calloc(P_SHARP, 1);
    for (int j = 0; j < ni; j++) {
        int p = intruders[j];
        for (int m = p*p; m < P_SHARP; m += p)
            if (!dom_sieve[m] && gcd(m, P_SHARP)==1)
                dom_sieve[m] = (uint8_t)p;
    }
    /* Also mark composites with SPF not in intruders (won't happen in domain) */
    for (int i = 0; i < g->n_spokes; i++) {
        int s = g->offsets[i];
        if (s <= 1) continue;
        if (dom_sieve[s]) {
            int r = s % CRT_M;
            if (!g->crt_table[r]) g->crt_table[r] = dom_sieve[s];
        }
    }

    free(dom_sieve);
    free(ip);
}

static uint64_t crt_gen_count(CRTGen *g, uint64_t limit) {
    uint64_t count = 0;

    /* Count base primes ≤ PK */
    static const int bp[] = {2,3,5,7,11,13};
    for (int i = 0; i < 6; i++) if ((uint64_t)bp[i] <= limit) count++;

    /* Sieve primes for bitmap construction */
    int sqrt_limit = (int)sqrt((double)limit) + 2;
    int np; int *primes = sieve_primes(sqrt_limit, &np);

    /* Find sieve primes > PK */
    int first_sieve = 0;
    while (first_sieve < np && primes[first_sieve] <= PK) first_sieve++;

    /* Process segments of size P# */
    uint64_t seg_lo = 1; /* start from 1 (spoke offsets start at 1) */
    uint8_t bitmap[PHI_SHARP / 8 + 1];

    while (seg_lo <= limit) {
        uint64_t seg_hi = seg_lo + P_SHARP;
        if (seg_hi > limit + 1) seg_hi = limit + 1;

        /* Build composite bitmap for this segment */
        memset(bitmap, 0, sizeof(bitmap));

        for (int pi = first_sieve; pi < np; pi++) {
            int p = primes[pi];
            uint64_t pp = (uint64_t)p * p;
            if (pp >= seg_hi) break;

            uint64_t start = ((seg_lo + p - 1) / p) * p;
            if (start < pp) start = pp;

            for (uint64_t n = start; n < seg_hi; n += p) {
                int s = (int)(n % P_SHARP);
                uint16_t idx = g->idx_of[s];
                if (idx != 0xFFFF)
                    bitmap[idx >> 3] |= (1 << (idx & 7));
            }
        }

        /* Count primes: iterate spokes, check bitmap */
        for (int i = 0; i < g->n_spokes; i++) {
            uint64_t n = seg_lo + g->offsets[i];
            if (n > limit) break;
            if (n < 2) continue;
            /* Skip base primes (already counted) */
            if (n <= 13) continue;

            if (!(bitmap[i >> 3] & (1 << (i & 7))))
                count++;
        }

        seg_lo += P_SHARP;
    }

    free(primes);
    return count;
}

/* Variant: CRT pre-filter + residual sieve */
static uint64_t crt_gen_count_hybrid(CRTGen *g, uint64_t limit) {
    uint64_t count = 0;

    static const int bp[] = {2,3,5,7,11,13};
    for (int i = 0; i < 6; i++) if ((uint64_t)bp[i] <= limit) count++;

    int sqrt_limit = (int)sqrt((double)limit) + 2;
    int np; int *primes = sieve_primes(sqrt_limit, &np);
    int first_sieve = 0;
    while (first_sieve < np && primes[first_sieve] <= PK) first_sieve++;

    /* Identify which sieve primes are NOT covered by CRT */
    /* CRT covers intruders whose SPF appears in the table.
       In practice, CRT catches composites divisible by 17,19,23,29.
       Other intruders (31,37,...,173) need explicit sieving. */
    int crt_primes[] = {17, 19, 23, 29};
    int n_crt = 4;

    uint64_t seg_lo = 1;
    uint8_t bitmap[PHI_SHARP / 8 + 1];

    while (seg_lo <= limit) {
        uint64_t seg_hi = seg_lo + P_SHARP;
        if (seg_hi > limit + 1) seg_hi = limit + 1;

        /* Phase 1: CRT pre-filter marks composites divisible by {17,19,23,29} */
        memset(bitmap, 0, sizeof(bitmap));

        uint32_t seg_r = (uint32_t)(seg_lo % CRT_M);
        for (int i = 0; i < g->n_spokes; i++) {
            uint32_t r = g->crt_base_r[i] + seg_r;
            if (r >= CRT_M) r -= CRT_M;
            if (g->crt_table[r])
                bitmap[i >> 3] |= (1 << (i & 7));
        }

        /* Phase 2: Sieve with remaining primes (31..√seg_hi) */
        for (int pi = first_sieve; pi < np; pi++) {
            int p = primes[pi];
            uint64_t pp = (uint64_t)p * p;
            if (pp >= seg_hi) break;

            /* Skip CRT primes — already handled */
            int is_crt = 0;
            for (int c = 0; c < n_crt; c++) if (p == crt_primes[c]) { is_crt=1; break; }
            if (is_crt) continue;

            uint64_t start = ((seg_lo + p - 1) / p) * p;
            if (start < pp) start = pp;

            for (uint64_t n = start; n < seg_hi; n += p) {
                int s = (int)(n % P_SHARP);
                uint16_t idx = g->idx_of[s];
                if (idx != 0xFFFF)
                    bitmap[idx >> 3] |= (1 << (idx & 7));
            }
        }

        /* Count primes */
        for (int i = 0; i < g->n_spokes; i++) {
            uint64_t n = seg_lo + g->offsets[i];
            if (n > limit) break;
            if (n <= 13) continue;
            if (!(bitmap[i >> 3] & (1 << (i & 7))))
                count++;
        }

        seg_lo += P_SHARP;
    }

    free(primes);
    return count;
}

/* ================================================================ */
/*  MÉTODO 2: Segmented Sieve Wheel-30 (referência simples)          */
/* ================================================================ */

static uint64_t simple_seg_sieve(uint64_t limit) {
    if (limit < 2) return 0;
    int sqrt_limit = (int)sqrt((double)limit) + 2;
    int np; int *primes = sieve_primes(sqrt_limit, &np);

    uint64_t count = 0;
    /* Count primes ≤ sqrt_limit from the sieve */
    for (int i = 0; i < np; i++) if ((uint64_t)primes[i] <= limit) count++;

    uint64_t seg_size = 32768 * 8; /* 32KB in bits */
    uint8_t *seg = (uint8_t*)calloc(seg_size/8, 1);

    uint64_t lo = (uint64_t)sqrt_limit + 1;
    if (lo % 2 == 0) lo++;

    while (lo <= limit) {
        uint64_t hi = lo + seg_size - 1;
        if (hi > limit) hi = limit;
        uint64_t range = hi - lo + 1;
        uint64_t bytes = (range + 15) / 16; /* only odd numbers */
        memset(seg, 0, bytes);

        for (int i = 0; i < np; i++) {
            uint64_t p = primes[i];
            if (p < 3) continue;
            uint64_t start = ((lo + p - 1) / p) * p;
            if (start % 2 == 0) start += p;
            if (start < p * p) { if (p*p >= lo) start = p*p; }

            for (uint64_t n = start; n <= hi; n += 2*p) {
                uint64_t idx = (n - lo) / 2;
                seg[idx >> 3] |= (1 << (idx & 7));
            }
        }

        for (uint64_t i = 0; i < (range+1)/2; i++) {
            if (!(seg[i >> 3] & (1 << (i & 7)))) {
                uint64_t n = lo + 2*i;
                if (n <= limit) count++;
            }
        }

        lo = hi + 2;
    }

    free(seg);
    free(primes);
    return count;
}

/* ================================================================ */
/*  MAIN                                                             */
/* ================================================================ */

int main() {
    printf("\n");
    printf("  ================================================================\n");
    printf("  =  Gerador de Primos: CRT+Bitmap vs Segmented Sieve           =\n");
    printf("  ================================================================\n\n");

    CRTGen gen;
    crt_gen_init(&gen);
    printf("  CRT Generator: %d spokes, CRT period=%d\n\n", gen.n_spokes, CRT_M);

    /* Known pi(N) values for validation */
    typedef struct { uint64_t n; uint64_t pi; const char *label; } PiVal;
    PiVal known[] = {
        { 1000000ULL,       78498,      "1M" },
        { 10000000ULL,      664579,     "10M" },
        { 100000000ULL,     5761455,    "100M" },
        { 1000000000ULL,    50847534,   "1B" },
        { 10000000000ULL,   455052511,  "10B" },
    };
    int nk = sizeof(known)/sizeof(known[0]);

    /* Validation */
    printf("  === VALIDACAO: pi(N) ===\n\n");
    printf("  N       | pi(N) real  | CRT bitmap | CRT hybrid | Seg sieve\n");
    printf("  --------|-------------|------------|------------|----------\n");

    for (int i = 0; i < 3; i++) { /* up to 100M for speed */
        uint64_t c1 = crt_gen_count(&gen, known[i].n);
        uint64_t c2 = crt_gen_count_hybrid(&gen, known[i].n);
        uint64_t c3 = simple_seg_sieve(known[i].n);
        printf("  %-7s | %11llu | %10llu %s | %10llu %s | %10llu %s\n",
               known[i].label,
               (unsigned long long)known[i].pi,
               (unsigned long long)c1, c1==known[i].pi?"OK":"XX",
               (unsigned long long)c2, c2==known[i].pi?"OK":"XX",
               (unsigned long long)c3, c3==known[i].pi?"OK":"XX");
    }

    /* Benchmark */
    printf("\n  === BENCHMARK ===\n\n");

    uint64_t bench_targets[] = { 10000000ULL, 100000000ULL, 1000000000ULL };
    const char *bench_labels[] = { "10M", "100M", "1B" };
    int nb = 3;

    for (int bi = 0; bi < nb; bi++) {
        uint64_t target = bench_targets[bi];
        int rounds = (target <= 10000000) ? 10 : (target <= 100000000) ? 3 : 1;

        printf("  pi(%s) — %d rodada(s):\n", bench_labels[bi], rounds);

        clock_t t0;
        uint64_t result;

        /* CRT bitmap */
        t0 = clock();
        for (int r = 0; r < rounds; r++) result = crt_gen_count(&gen, target);
        double t_crt = (double)(clock()-t0)/CLOCKS_PER_SEC/rounds;

        /* CRT hybrid */
        t0 = clock();
        for (int r = 0; r < rounds; r++) result = crt_gen_count_hybrid(&gen, target);
        double t_hyb = (double)(clock()-t0)/CLOCKS_PER_SEC/rounds;

        /* Segmented sieve */
        t0 = clock();
        for (int r = 0; r < rounds; r++) result = simple_seg_sieve(target);
        double t_seg = (double)(clock()-t0)/CLOCKS_PER_SEC/rounds;

        double primes_per_sec_crt = result / t_crt;
        double primes_per_sec_hyb = result / t_hyb;
        double primes_per_sec_seg = result / t_seg;

        printf("    CRT bitmap: %.3fs  (%.1fM primos/s)\n", t_crt, primes_per_sec_crt/1e6);
        printf("    CRT hybrid: %.3fs  (%.1fM primos/s)\n", t_hyb, primes_per_sec_hyb/1e6);
        printf("    Seg sieve:  %.3fs  (%.1fM primos/s)\n", t_seg, primes_per_sec_seg/1e6);
        printf("    CRT/Sieve ratio: %.2fx (bitmap) %.2fx (hybrid)\n\n",
               t_seg/t_crt, t_seg/t_hyb);
    }

    printf("  pi(N) = %llu\n\n", (unsigned long long)crt_gen_count(&gen, 1000000000ULL));

    return 0;
}
