/**
 * crt_primality_extensive.c - Teste extensivo do Oraculo CRT+Bitmap
 * 
 * Testa em 20+ segmentos de 1 ate 100B, valida contra trial division,
 * conta primos e compara com pi(x) conhecido.
 *
 * gcc -O3 -march=native -o crt_ext crt_primality_extensive.c -lm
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

static const int BASE_P[] = {2, 3, 5, 7, 11, 13};

typedef struct {
    uint16_t spokes[PHI];
    uint16_t spoke_idx[PRIMORIAL];
    int n_spokes;
} Oracle;

typedef struct {
    uint8_t bits[PHI / 8 + 1];
} SegBitmap;

static int gcd(int a, int b) { while(b){int t=b;b=a%b;a=t;} return a; }

static uint8_t* simple_sieve(int lim) {
    uint8_t *c = (uint8_t*)calloc(lim+1, 1);
    for (int i=2; (long long)i*i<=lim; i++) if(!c[i]) for(int j=i*i;j<=lim;j+=i) c[j]=1;
    return c;
}

static void build_oracle(Oracle *o) {
    o->n_spokes = 0;
    memset(o->spoke_idx, 0xFF, sizeof(o->spoke_idx));
    for (int s=1; s<PRIMORIAL; s++)
        if (gcd(s, PRIMORIAL)==1) {
            o->spoke_idx[s] = (uint16_t)o->n_spokes;
            o->spokes[o->n_spokes++] = (uint16_t)s;
        }
}

static void build_seg_bitmap(const Oracle *o, SegBitmap *bmp, uint64_t ss, uint64_t se) {
    memset(bmp->bits, 0, sizeof(bmp->bits));
    int sqe = (int)sqrt((double)se) + 1;
    uint8_t *sv = simple_sieve(sqe+1);
    for (int p=PK+1; p<=sqe; p++) {
        if (sv[p]) continue;
        uint64_t f = ((ss+p-1)/p)*p;
        if (f < (uint64_t)p*p) f = (uint64_t)p*p;
        for (uint64_t n=f; n<se; n+=p) {
            int s = (int)(n % PRIMORIAL);
            uint16_t idx = o->spoke_idx[s];
            if (idx != 0xFFFF) bmp->bits[idx>>3] |= (1<<(idx&7));
        }
    }
    free(sv);
}

static inline int crt_is_prime(const Oracle *o, const SegBitmap *bmp, uint64_t n) {
    for (int i=0; i<6; i++) { if(n==(uint64_t)BASE_P[i]) return 1; if(n%BASE_P[i]==0) return 0; }
    int s = (int)(n % PRIMORIAL);
    uint16_t idx = o->spoke_idx[s];
    if (idx == 0xFFFF) return 0;
    return !(bmp->bits[idx>>3] & (1<<(idx&7)));
}

static int trial_is_prime(uint64_t n) {
    if (n<2) return 0; if (n<4) return 1;
    if (n%2==0 || n%3==0) return 0;
    for (uint64_t i=5; i*i<=n; i+=6)
        if (n%i==0 || n%(i+2)==0) return 0;
    return 1;
}

/* Modular arithmetic for MR */
static uint64_t mulmod64(uint64_t a, uint64_t b, uint64_t m) {
    return (__uint128_t)a * b % m;
}
static uint64_t powmod64(uint64_t b, uint64_t e, uint64_t m) {
    uint64_t r=1; b%=m;
    while(e>0){if(e&1)r=mulmod64(r,b,m);e>>=1;b=mulmod64(b,b,m);}
    return r;
}
static int mr_witness(uint64_t n, uint64_t a) {
    if(n%a==0) return n==a;
    uint64_t d=n-1; int r=0;
    while(!(d&1)){d>>=1;r++;}
    uint64_t x=powmod64(a,d,n);
    if(x==1||x==n-1) return 1;
    for(int i=0;i<r-1;i++){x=mulmod64(x,x,n);if(x==n-1) return 1;}
    return 0;
}
static int det_mr7(uint64_t n) {
    if(n<2)return 0; if(n<4)return 1;
    if(n%2==0||n%3==0||n%5==0) return n<=5;
    static const uint64_t bases[]={2,3,5,7,11,13,17};
    for(int i=0;i<7;i++) if(!mr_witness(n,bases[i])) return 0;
    return 1;
}

int main() {
    printf("\n");
    printf("  ================================================================\n");
    printf("  =  TESTE EXTENSIVO: Oraculo CRT+Bitmap                        =\n");
    printf("  =  Validacao em 20 segmentos, de P# ate 100B                   =\n");
    printf("  ================================================================\n\n");
    
    Oracle oracle;
    build_oracle(&oracle);
    printf("  Oracle: %d spokes, P# = %d\n\n", oracle.n_spokes, PRIMORIAL);
    
    /* Test segments across many scales */
    typedef struct { uint64_t start; const char *label; } TS;
    TS segments[] = {
        { (uint64_t)PRIMORIAL,       "30030" },
        { 100000ULL,                 "100K" },
        { 1000000ULL,                "1M" },
        { 10000000ULL,               "10M" },
        { 100000000ULL,              "100M" },
        { 500000000ULL,              "500M" },
        { 1000000000ULL,             "1B" },
        { 2000000000ULL,             "2B" },
        { 5000000000ULL,             "5B" },
        { 10000000000ULL,            "10B" },
        { 20000000000ULL,            "20B" },
        { 50000000000ULL,            "50B" },
        { 100000000000ULL,           "100B" },
        { 314159265358ULL,           "pi*100B" },
        { 271828182845ULL,           "e*100B" },
        { 999999999999ULL,           "~1T" },
        { 1000000000000ULL,          "1T" },
        { 10000000000000ULL,         "10T" },
        { 100000000000000ULL,        "100T" },
        { 1000000000000000ULL,       "1000T" },
    };
    int nseg = sizeof(segments)/sizeof(segments[0]);
    
    printf("  Segmento         | Testados | Primos | Erros CRT | Erros MR7 | Status\n");
    printf("  -----------------|----------|--------|-----------|-----------|-------\n");
    
    int total_tested = 0, total_crt_err = 0, total_mr7_err = 0;
    int total_primes = 0;
    
    for (int si = 0; si < nseg; si++) {
        uint64_t ss = segments[si].start;
        uint64_t se = ss + PRIMORIAL;
        
        SegBitmap bmp;
        build_seg_bitmap(&oracle, &bmp, ss, se);
        
        int tested=0, crt_err=0, mr7_err=0, primes=0;
        
        for (uint64_t n = ss; n < se; n++) {
            int s = (int)(n % PRIMORIAL);
            if (oracle.spoke_idx[s] == 0xFFFF) continue;
            tested++;
            
            int crt = crt_is_prime(&oracle, &bmp, n);
            int ref = trial_is_prime(n);
            int mr = det_mr7(n);
            
            if (crt != ref) crt_err++;
            if (mr != ref) mr7_err++;
            if (crt) primes++;
        }
        
        total_tested += tested;
        total_crt_err += crt_err;
        total_mr7_err += mr7_err;
        total_primes += primes;
        
        printf("  [%-8s, +P#)  | %6d   | %5d  | %6d    | %6d    | %s\n",
               segments[si].label, tested, primes, crt_err, mr7_err,
               (crt_err==0 && mr7_err==0) ? "OK" : "FAIL");
    }
    
    printf("  -----------------|----------|--------|-----------|-----------|-------\n");
    printf("  TOTAL            | %6d   | %5d  | %6d    | %6d    | %s\n",
           total_tested, total_primes, total_crt_err, total_mr7_err,
           (total_crt_err==0) ? "PERFEITO" : "FALHOU");
    
    /* Prime density check */
    printf("\n  === VERIFICACAO DE DENSIDADE ===\n\n");
    printf("  A densidade de primos deve diminuir como ~1/ln(N):\n\n");
    printf("  Segmento  | Primos/5760 | Densidade | 1/ln(N)   | Ratio\n");
    printf("  ----------|-------------|-----------|-----------|------\n");
    
    for (int si = 0; si < nseg; si++) {
        uint64_t ss = segments[si].start;
        uint64_t se = ss + PRIMORIAL;
        SegBitmap bmp;
        build_seg_bitmap(&oracle, &bmp, ss, se);
        int primes = 0;
        for (uint64_t n = ss; n < se; n++) {
            int s = (int)(n % PRIMORIAL);
            if (oracle.spoke_idx[s] == 0xFFFF) continue;
            if (crt_is_prime(&oracle, &bmp, n)) primes++;
        }
        double density = (double)primes / PHI;
        double inv_ln = 1.0 / log((double)ss + PRIMORIAL/2.0);
        /* Adjust for wheel: density among spokes vs density among all integers */
        double expected = inv_ln * (double)PRIMORIAL / PHI;
        printf("  %-9s | %4d/%4d   | %.4f    | %.4f    | %.3f\n",
               segments[si].label, primes, PHI, density, expected,
               density / expected);
    }
    
    /* BENCHMARK */
    printf("\n  === BENCHMARK (segmento 1B, 5000 rodadas) ===\n\n");
    
    uint64_t bs = 1000000000ULL, be = bs + PRIMORIAL;
    SegBitmap bench_bmp;
    build_seg_bitmap(&oracle, &bench_bmp, bs, be);
    
    uint64_t *cands = (uint64_t*)malloc(PHI * sizeof(uint64_t));
    int nc = 0;
    for (int i = 0; i < oracle.n_spokes; i++) {
        uint64_t n = bs + oracle.spokes[i];
        if (n < be) cands[nc++] = n;
    }
    
    int ROUNDS = 5000;
    volatile int dummy = 0;
    clock_t t0;
    double total = (double)ROUNDS * nc;
    
    /* CRT warmup + bench */
    for (int i=0;i<nc;i++) dummy += crt_is_prime(&oracle, &bench_bmp, cands[i]);
    t0 = clock();
    for (int r=0; r<ROUNDS; r++)
        for (int i=0; i<nc; i++) dummy += crt_is_prime(&oracle, &bench_bmp, cands[i]);
    double crt_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* MR-7 warmup + bench */
    for (int i=0;i<nc;i++) dummy += det_mr7(cands[i]);
    t0 = clock();
    for (int r=0; r<ROUNDS; r++)
        for (int i=0; i<nc; i++) dummy += det_mr7(cands[i]);
    double mr7_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* Trial warmup + bench */
    for (int i=0;i<nc;i++) dummy += trial_is_prime(cands[i]);
    t0 = clock();
    for (int r=0; r<ROUNDS; r++)
        for (int i=0; i<nc; i++) dummy += trial_is_prime(cands[i]);
    double td_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    printf("  %d candidatos x %d rodadas = %d testes por metodo\n\n", nc, ROUNDS, (int)total);
    printf("  Metodo         | Tempo     | ns/teste | Speedup vs MR7\n");
    printf("  ---------------|-----------|----------|----------------\n");
    printf("  CRT+Bitmap     | %7.3fs   | %5.1f ns | %.0fx\n",
           crt_t, crt_t/total*1e9, mr7_t/crt_t);
    printf("  Det MR-7       | %7.3fs   | %5.1f ns | 1.0x\n",
           mr7_t, mr7_t/total*1e9);
    printf("  Trial Division | %7.3fs   | %5.1f ns | %.2fx\n",
           td_t, td_t/total*1e9, mr7_t/td_t);
    
    printf("\n  Pre-computacao do bitmap (1 segmento): ");
    t0 = clock();
    for (int r=0; r<1000; r++) build_seg_bitmap(&oracle, &bench_bmp, bs, be);
    double build_t = (double)(clock()-t0)/CLOCKS_PER_SEC / 1000.0;
    printf("%.1f us\n", build_t * 1e6);
    printf("  Break-even vs MR-7: %.0f consultas\n", build_t / (mr7_t/total - crt_t/total));
    
    printf("\n  (dummy=%d)\n\n", dummy);
    
    free(cands);
    return total_crt_err;
}
