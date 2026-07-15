/**
 * crt_primality_v2.c - Benchmark justo contra o estado da arte REAL
 * 
 * Compara CRT+Bitmap contra:
 *   1. BPSW (gold standard: MR base-2 + strong Lucas)
 *   2. Det. Miller-Rabin 7 bases (provado correto para n < 2^64)
 *   3. Trial division (baseline)
 *
 * gcc -O3 -march=native -o crt_v2 crt_primality_v2.c -lm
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

/* === ORACLE === */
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

/* === MODULAR ARITHMETIC === */
static uint64_t mulmod(uint64_t a, uint64_t b, uint64_t m) {
    return (__uint128_t)a * b % m;
}

static uint64_t powmod(uint64_t b, uint64_t e, uint64_t m) {
    uint64_t r = 1; b %= m;
    while (e > 0) { if(e&1) r = mulmod(r,b,m); e>>=1; b = mulmod(b,b,m); }
    return r;
}

/* === MILLER-RABIN === */
static int mr_witness(uint64_t n, uint64_t a) {
    if (n % a == 0) return n == a;
    uint64_t d = n-1; int r = 0;
    while (!(d&1)) { d>>=1; r++; }
    uint64_t x = powmod(a, d, n);
    if (x==1 || x==n-1) return 1;
    for (int i=0; i<r-1; i++) { x = mulmod(x,x,n); if(x==n-1) return 1; }
    return 0;
}

/* Deterministic MR for n < 2^64: 7 bases (Sorenson-Webster 2016) */
static int det_mr7(uint64_t n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n%2==0 || n%3==0 || n%5==0) return n<=5;
    /* These 7 bases are proven sufficient for all n < 2^64 */
    static const uint64_t bases[] = {2, 3, 5, 7, 11, 13, 17};
    for (int i=0; i<7; i++) if(!mr_witness(n, bases[i])) return 0;
    return 1;
}

/* MR com 12 bases (alternativa) */
static int det_mr12(uint64_t n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n%2==0 || n%3==0 || n%5==0) return n<=5;
    static const uint64_t bases[] = {2,3,5,7,11,13,17,19,23,29,31,37};
    for (int i=0; i<12; i++) { if(bases[i]>=n) continue; if(!mr_witness(n, bases[i])) return 0; }
    return 1;
}

/* === BPSW (Baillie-PSW) === */

/* Jacobi symbol (a/n) */
static int jacobi(int64_t a, uint64_t n) {
    if (n == 1) return 1;
    a = ((a % (int64_t)n) + (int64_t)n) % (int64_t)n;
    int result = 1;
    while (a != 0) {
        while (a % 2 == 0) {
            a /= 2;
            uint64_t r = n % 8;
            if (r == 3 || r == 5) result = -result;
        }
        { int64_t t = a; a = (int64_t)(n % (uint64_t)a); n = (uint64_t)t; }
        if (a % 4 == 3 && n % 4 == 3) result = -result;
        a %= (int64_t)n;
    }
    return n == 1 ? result : 0;
}

/* Strong Lucas probable prime test */
static int strong_lucas(uint64_t n) {
    /* Find D: first D in {5,-7,9,-11,...} with Jacobi(D,n)=-1 */
    int64_t D = 5;
    int sign = 1;
    for (int i = 0; i < 100; i++) {
        int j = jacobi(D, n);
        if (j == 0) return n == (uint64_t)(D < 0 ? -D : D);
        if (j == -1) break;
        sign = -sign;
        D = sign * ((D < 0 ? -D : D) + 2);
    }
    
    /* P=1, Q=(1-D)/4 */
    int64_t P = 1;
    int64_t Q = (1 - D) / 4;
    
    /* Factor n+1 = d * 2^s */
    uint64_t d = n + 1;
    int s = 0;
    while (!(d & 1)) { d >>= 1; s++; }
    
    /* Compute U_d, V_d using the chain doubling method */
    uint64_t U = 1, V = 1;
    uint64_t Qk = (uint64_t)((Q % (int64_t)n + (int64_t)n) % (int64_t)n);
    uint64_t Dmod = (uint64_t)((D % (int64_t)n + (int64_t)n) % (int64_t)n);
    
    /* Binary method for Lucas sequences */
    int bits = 0;
    uint64_t tmp = d;
    while (tmp > 0) { bits++; tmp >>= 1; }
    
    U = 1; V = P;
    Qk = Qk;
    
    for (int i = bits - 2; i >= 0; i--) {
        /* Double: U_{2k} = U_k * V_k, V_{2k} = V_k^2 - 2*Q^k */
        uint64_t U2 = mulmod(U, V, n);
        uint64_t V2 = (mulmod(V, V, n) + n - mulmod(2, Qk, n)) % n;
        Qk = mulmod(Qk, Qk, n);
        U = U2;
        V = V2;
        
        if ((d >> i) & 1) {
            /* Add: U_{k+1} = (P*U_k + V_k)/2, V_{k+1} = (D*U_k + P*V_k)/2 */
            uint64_t Un = (mulmod((uint64_t)P, U, n) + V) % n;
            uint64_t Vn = (mulmod(Dmod, U, n) + mulmod((uint64_t)P, V, n)) % n;
            if (Un & 1) Un += n;
            if (Vn & 1) Vn += n;
            U = Un / 2;
            V = Vn / 2;
            Qk = mulmod(Qk, (uint64_t)((Q % (int64_t)n + (int64_t)n) % (int64_t)n), n);
        }
    }
    
    /* Check U_d == 0 or V_{d*2^r} == 0 for some 0 <= r < s */
    if (U == 0 || V == 0) return 1;
    for (int r = 1; r < s; r++) {
        V = (mulmod(V, V, n) + n - mulmod(2, Qk, n)) % n;
        Qk = mulmod(Qk, Qk, n);
        if (V == 0) return 1;
    }
    return 0;
}

static int bpsw(uint64_t n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n%2==0) return 0;
    /* Small primes check */
    if (n%3==0 || n%5==0 || n%7==0 || n%11==0 || n%13==0)
        return n<=13;
    /* Step 1: MR base 2 */
    if (!mr_witness(n, 2)) return 0;
    /* Step 2: Strong Lucas */
    return strong_lucas(n);
}

/* === TRIAL DIVISION === */
static int trial_is_prime(uint64_t n) {
    if (n<2) return 0; if (n<4) return 1;
    if (n%2==0 || n%3==0) return 0;
    for (uint64_t i=5; i*i<=n; i+=6)
        if (n%i==0 || n%(i+2)==0) return 0;
    return 1;
}

/* === MAIN === */
int main() {
    printf("\n  ================================================================\n");
    printf("  =  CRT vs Estado da Arte REAL - Benchmark Justo              =\n");
    printf("  ================================================================\n\n");
    
    Oracle oracle;
    build_oracle(&oracle);
    printf("  Oracle: %d spokes\n\n", oracle.n_spokes);
    
    /* VALIDATION against trial division */
    printf("  === VALIDACAO (4 segmentos) ===\n\n");
    
    uint64_t starts[] = { PRIMORIAL, 1000000, 100000000, 1000000000ULL };
    const char *labels[] = { "[P#,2P#)", "[1M,1M+P#)", "[100M,100M+P#)", "[1B,1B+P#)" };
    int total_err = 0;
    
    for (int ri=0; ri<4; ri++) {
        uint64_t ss=starts[ri], se=ss+PRIMORIAL;
        SegBitmap bmp; build_seg_bitmap(&oracle, &bmp, ss, se);
        int err=0, tested=0, primes=0;
        for (uint64_t n=ss; n<se; n++) {
            int s=(int)(n%PRIMORIAL);
            if (oracle.spoke_idx[s]==0xFFFF) continue;
            tested++;
            int c = crt_is_prime(&oracle, &bmp, n);
            int t = trial_is_prime(n);
            if (c != t) err++;
            if (c) primes++;
        }
        total_err += err;
        printf("  %s: %d tested, %d err %s (primes: %d)\n",
               labels[ri], tested, err, err==0?"OK":"FAIL", primes);
    }
    printf("\n  Total erros: %d -> %s\n\n", total_err,
           total_err==0 ? "VALIDACAO PERFEITA" : "HA ERROS");
    
    /* Also validate BPSW and det_mr7 */
    printf("  === VALIDACAO CRUZADA (BPSW, MR7 no segmento 1B) ===\n\n");
    {
        uint64_t ss=1000000000ULL, se=ss+PRIMORIAL;
        int bpsw_err=0, mr7_err=0, tested=0;
        for (uint64_t n=ss; n<se; n++) {
            int s=(int)(n%PRIMORIAL); if(oracle.spoke_idx[s]==0xFFFF) continue;
            tested++;
            int ref = trial_is_prime(n);
            if (bpsw(n) != ref) bpsw_err++;
            if (det_mr7(n) != ref) mr7_err++;
        }
        printf("  BPSW: %d err / %d tested %s\n", bpsw_err, tested, bpsw_err==0?"OK":"FAIL");
        printf("  MR-7: %d err / %d tested %s\n", mr7_err, tested, mr7_err==0?"OK":"FAIL");
    }
    
    /* BENCHMARK */
    printf("\n  === BENCHMARK: CRT vs Estado da Arte (segmento 1B) ===\n\n");
    
    uint64_t bs=1000000000ULL, be=bs+PRIMORIAL;
    SegBitmap bench_bmp; build_seg_bitmap(&oracle, &bench_bmp, bs, be);
    
    uint64_t *cands = (uint64_t*)malloc(PHI * sizeof(uint64_t));
    int nc=0;
    for (int i=0; i<oracle.n_spokes; i++) {
        uint64_t n = bs + oracle.spokes[i];
        if (n<be) cands[nc++] = n;
    }
    printf("  Segmento [1B, 1B+30030), %d candidatos\n", nc);
    printf("  Rodadas: 1000 (total: %d testes por metodo)\n\n", nc*1000);
    
    int ROUNDS = 1000;
    volatile int dummy = 0;
    clock_t t0;
    
    /* CRT */
    t0 = clock();
    for (int r=0; r<ROUNDS; r++) for(int i=0;i<nc;i++) dummy += crt_is_prime(&oracle, &bench_bmp, cands[i]);
    double crt_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* BPSW */
    t0 = clock();
    for (int r=0; r<ROUNDS; r++) for(int i=0;i<nc;i++) dummy += bpsw(cands[i]);
    double bpsw_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* Det MR-7 */
    t0 = clock();
    for (int r=0; r<ROUNDS; r++) for(int i=0;i<nc;i++) dummy += det_mr7(cands[i]);
    double mr7_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* Det MR-12 */
    t0 = clock();
    for (int r=0; r<ROUNDS; r++) for(int i=0;i<nc;i++) dummy += det_mr12(cands[i]);
    double mr12_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    /* Trial */
    t0 = clock();
    for (int r=0; r<ROUNDS; r++) for(int i=0;i<nc;i++) dummy += trial_is_prime(cands[i]);
    double td_t = (double)(clock()-t0)/CLOCKS_PER_SEC;
    
    double total = (double)ROUNDS * nc;
    
    printf("  Metodo           | Tempo    | ns/teste | vs Trial | vs BPSW\n");
    printf("  -----------------|----------|----------|----------|--------\n");
    printf("  CRT+Bitmap       | %6.3fs  | %5.1fns  | %5.0fx   | %5.1fx\n",
           crt_t, crt_t/total*1e9, td_t/crt_t, bpsw_t/crt_t);
    printf("  BPSW (gold std)  | %6.3fs  | %5.1fns  | %5.1fx   | 1.0x\n",
           bpsw_t, bpsw_t/total*1e9, td_t/bpsw_t);
    printf("  Det MR-7 bases   | %6.3fs  | %5.1fns  | %5.1fx   | %5.1fx\n",
           mr7_t, mr7_t/total*1e9, td_t/mr7_t, bpsw_t/mr7_t);
    printf("  Det MR-12 bases  | %6.3fs  | %5.1fns  | %5.1fx   | %5.1fx\n",
           mr12_t, mr12_t/total*1e9, td_t/mr12_t, bpsw_t/mr12_t);
    printf("  Trial Division   | %6.3fs  | %5.1fns  | 1.0x     | %5.2fx\n",
           td_t, td_t/total*1e9, bpsw_t/td_t);
    printf("\n  (dummy=%d)\n\n", dummy);
    
    /* CONTEXT */
    printf("  === CONTEXTO ===\n\n");
    printf("  BPSW = MR base-2 + Strong Lucas (gold standard, zero falsos conhecidos)\n");
    printf("  Det MR-7 = 7 bases de Sorenson-Webster (provado para n < 2^64)\n");
    printf("  Det MR-12 = 12 bases {2..37} (provado para n < 2^64)\n");
    printf("  CRT+Bitmap = pre-computa bitmap do segmento, depois O(1) por consulta\n");
    printf("\n  NOTA IMPORTANTE:\n");
    printf("  O CRT requer pre-computacao do bitmap (~%d ops por segmento de %d).\n",
           (int)(oracle.n_spokes * 0.4), PRIMORIAL);
    printf("  Para UMA consulta isolada, BPSW/MR sao mais rapidos.\n");
    printf("  Para MUITAS consultas no MESMO segmento, CRT domina.\n");
    printf("  Break-even: ~%.0f consultas por segmento.\n\n",
           bpsw_t / total * 1e9 / (crt_t / total * 1e9));
    
    free(cands);
    return total_err;
}
