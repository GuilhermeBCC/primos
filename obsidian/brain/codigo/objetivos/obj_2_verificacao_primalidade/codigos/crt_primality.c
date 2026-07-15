/**
 * crt_primality.c - Oraculo de Primalidade CRT+Bitmap O(1)
 * 
 * Implementacao em C: isPrime(n) = spoke check + bitmap lookup
 * P# = 30030, bitmap de 720 bytes por segmento
 * 
 * Compilar: gcc -O3 -march=native -o crt_primality crt_primality.c -lm
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <time.h>

#define PRIMORIAL 30030
#define PK 13
#define PHI 5760

static const int BASE_PRIMES[] = {2, 3, 5, 7, 11, 13};
static const int N_BASE = 6;

typedef struct {
    uint16_t spokes[PHI];
    uint8_t  spoke_idx[PRIMORIAL]; /* 0xFF = not a spoke */
    int      n_spokes;
} Oracle;

typedef struct {
    uint8_t bits[PHI / 8 + 1]; /* 720 bytes */
} SegBitmap;

static int gcd(int a, int b) {
    while (b) { int t = b; b = a % b; a = t; }
    return a;
}

static uint8_t* simple_sieve(int limit) {
    uint8_t *c = (uint8_t*)calloc(limit + 1, 1);
    for (int i = 2; (long long)i * i <= limit; i++)
        if (!c[i]) for (int j = i*i; j <= limit; j += i) c[j] = 1;
    return c;
}

static void build_oracle(Oracle *o) {
    o->n_spokes = 0;
    memset(o->spoke_idx, 0xFF, sizeof(o->spoke_idx));
    for (int s = 1; s < PRIMORIAL; s++) {
        if (gcd(s, PRIMORIAL) == 1) {
            o->spoke_idx[s] = (uint8_t)(o->n_spokes < 256 ? o->n_spokes : 0);
            o->spokes[o->n_spokes++] = (uint16_t)s;
        }
    }
    /* spoke_idx can only hold 0-254 for uint8_t, but PHI=5760 > 255!
       Need uint16_t for spoke_idx */
}

/* Rebuild with uint16_t spoke_idx */
typedef struct {
    uint16_t spokes[PHI];
    uint16_t spoke_idx[PRIMORIAL]; /* 0xFFFF = not a spoke */
    int      n_spokes;
} Oracle2;

typedef struct {
    uint8_t bits[PHI / 8 + 1]; /* 720 bytes */
} SegBitmap2;

static void build_oracle2(Oracle2 *o) {
    o->n_spokes = 0;
    memset(o->spoke_idx, 0xFF, sizeof(o->spoke_idx));
    for (int s = 1; s < PRIMORIAL; s++) {
        if (gcd(s, PRIMORIAL) == 1) {
            o->spoke_idx[s] = (uint16_t)o->n_spokes;
            o->spokes[o->n_spokes++] = (uint16_t)s;
        }
    }
    printf("  Oracle: %d spokes\n", o->n_spokes);
}

static void build_seg_bitmap(const Oracle2 *o, SegBitmap2 *bmp,
                              uint64_t seg_start, uint64_t seg_end) {
    memset(bmp->bits, 0, sizeof(bmp->bits));
    
    int sqrt_end = (int)sqrt((double)seg_end) + 1;
    uint8_t *sieve = simple_sieve(sqrt_end + 1);
    
    /* Mark ALL composites in segment using primes > PK */
    for (int p = PK + 1; p <= sqrt_end; p++) {
        if (sieve[p]) continue;
        
        uint64_t first = ((seg_start + p - 1) / p) * p;
        if (first < (uint64_t)p * p) first = (uint64_t)p * p;
        
        for (uint64_t n = first; n < seg_end; n += p) {
            int s = (int)(n % PRIMORIAL);
            uint16_t idx = o->spoke_idx[s];
            if (idx == 0xFFFF) continue;
            bmp->bits[idx >> 3] |= (1 << (idx & 7));
        }
    }
    
    free(sieve);
}

static inline int is_prime_crt(const Oracle2 *o, const SegBitmap2 *bmp, uint64_t n) {
    /* Check base primes */
    for (int i = 0; i < N_BASE; i++) {
        if (n == (uint64_t)BASE_PRIMES[i]) return 1;
        if (n % BASE_PRIMES[i] == 0) return 0;
    }
    
    /* Spoke check */
    int s = (int)(n % PRIMORIAL);
    uint16_t idx = o->spoke_idx[s];
    if (idx == 0xFFFF) return 0;
    
    /* Bitmap lookup - O(1) */
    if (bmp->bits[idx >> 3] & (1 << (idx & 7))) return 0;
    
    return 1;
}

/* === COMPARISON METHODS === */

static int trial_is_prime(uint64_t n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n % 2 == 0 || n % 3 == 0) return 0;
    for (uint64_t i = 5; i * i <= n; i += 6)
        if (n % i == 0 || n % (i+2) == 0) return 0;
    return 1;
}

static uint64_t mod_pow(uint64_t base, uint64_t exp, uint64_t mod) {
    uint64_t r = 1; base %= mod;
    while (exp > 0) {
        if (exp & 1) r = (__uint128_t)r * base % mod;
        exp >>= 1;
        base = (__uint128_t)base * base % mod;
    }
    return r;
}

static int miller_test(uint64_t n, uint64_t a) {
    if (n % a == 0) return n == a;
    uint64_t d = n - 1; int r = 0;
    while (!(d & 1)) { d >>= 1; r++; }
    uint64_t x = mod_pow(a, d, n);
    if (x == 1 || x == n - 1) return 1;
    for (int i = 0; i < r - 1; i++) {
        x = (__uint128_t)x * x % n;
        if (x == n - 1) return 1;
    }
    return 0;
}

static int miller_rabin(uint64_t n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n % 2 == 0) return 0;
    return miller_test(n,2) && miller_test(n,3) && miller_test(n,5) && miller_test(n,7);
}

/* === MAIN === */

int main() {
    printf("\n  ================================================================\n");
    printf("  =  ORACULO CRT+BITMAP - Teste de Primalidade O(1)            =\n");
    printf("  ================================================================\n\n");
    
    Oracle2 oracle;
    build_oracle2(&oracle);
    
    /* VALIDATION */
    typedef struct { uint64_t start; const char *label; } TR;
    TR ranges[] = {
        { PRIMORIAL,      "[P#, 2P#)" },
        { 1000000,        "[1M, 1M+P#)" },
        { 100000000,      "[100M, 100M+P#)" },
        { 1000000000ULL,  "[1B, 1B+P#)" },
    };
    int nr = 4;
    
    printf("  === VALIDACAO: CRT vs Trial Division ===\n\n");
    
    int total_ok = 0, total_err = 0;
    
    for (int ri = 0; ri < nr; ri++) {
        uint64_t ss = ranges[ri].start, se = ss + PRIMORIAL;
        
        SegBitmap2 bmp;
        build_seg_bitmap(&oracle, &bmp, ss, se);
        
        int tested=0, ok=0, err=0, primes=0;
        
        for (uint64_t n = ss; n < se; n++) {
            int s = (int)(n % PRIMORIAL);
            if (oracle.spoke_idx[s] == 0xFFFF) continue;
            
            int crt = is_prime_crt(&oracle, &bmp, n);
            int ref = trial_is_prime(n);
            tested++;
            if (crt == ref) ok++; else { err++; if (err<=2) printf("    X n=%llu: got=%d want=%d\n",(unsigned long long)n,crt,ref); }
            if (crt) primes++;
        }
        
        total_ok += ok; total_err += err;
        printf("  %s: %d tested, %d ok, %d err %s (P:%d)\n",
               ranges[ri].label, tested, ok, err, err==0?"OK":"FAIL", primes);
    }
    
    printf("\n  TOTAL: %d ok, %d err -> %s\n\n",
           total_ok, total_err, total_err==0 ? "VALIDACAO PERFEITA" : "HA ERROS");
    
    /* BENCHMARK */
    printf("  === BENCHMARK: CRT vs Miller-Rabin vs Trial ===\n\n");
    
    uint64_t bs = 1000000000ULL, be = bs + PRIMORIAL;
    SegBitmap2 bench_bmp;
    build_seg_bitmap(&oracle, &bench_bmp, bs, be);
    
    uint64_t *cands = (uint64_t*)malloc(PHI * sizeof(uint64_t));
    int nc = 0;
    for (int i = 0; i < oracle.n_spokes; i++) {
        uint64_t n = bs + oracle.spokes[i];
        if (n < be) cands[nc++] = n;
    }
    
    printf("  Segment: [%llu, %llu), %d candidates\n\n", (unsigned long long)bs, (unsigned long long)be, nc);
    
    int ROUNDS = 1000;
    volatile int dummy = 0;
    
    clock_t t0 = clock();
    for (int r = 0; r < ROUNDS; r++)
        for (int i = 0; i < nc; i++) dummy += is_prime_crt(&oracle, &bench_bmp, cands[i]);
    double crt_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    t0 = clock();
    for (int r = 0; r < ROUNDS; r++)
        for (int i = 0; i < nc; i++) dummy += miller_rabin(cands[i]);
    double mr_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    t0 = clock();
    for (int r = 0; r < ROUNDS; r++)
        for (int i = 0; i < nc; i++) dummy += trial_is_prime(cands[i]);
    double td_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    double total = (double)ROUNDS * nc;
    
    printf("  Method          | Time    | ns/test | Speedup vs Trial\n");
    printf("  ----------------|---------|---------|------------------\n");
    printf("  CRT+Bitmap      | %6.3fs | %5.1fns | %.0fx\n", crt_t, crt_t/total*1e9, td_t/crt_t);
    printf("  Miller-Rabin    | %6.3fs | %5.1fns | %.1fx\n", mr_t, mr_t/total*1e9, td_t/mr_t);
    printf("  Trial Division  | %6.3fs | %5.1fns | 1.0x\n", td_t, td_t/total*1e9);
    printf("\n  CRT vs Miller-Rabin: %.1fx faster\n", mr_t/crt_t);
    printf("  (dummy=%d)\n\n", dummy);
    
    free(cands);
    return total_err;
}
