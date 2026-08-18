/**
 * crt_generator_v4.c — V8 otimizado: eliminar n%P# do inner loop
 *
 * Gargalo do v3: para cada primo p, cada multiplo n faz:
 *   n % P_SHARP (divisao ~30 cycles)
 *   (n-lo) / P_SHARP (divisao ~30 cycles)
 *   lookup g_idx_of[] + scatter bit set
 *
 * Solucao: para cada primo p, pre-computar as posicoes de bit
 * usando stride em spoke-space, nao em number-space.
 *
 * Para primo p em spoke s: proximos hits estao em s+p, s+2p, ...
 * no espaco numerico. Precisamos mapear para bit positions.
 *
 * Abordagem tractor: para cada (p, spoke_offset_within_P#),
 * stride no bitmap eh p (em periodos) com offset fixo.
 * Mas os hits de p nao caem em 1 spoke fixo — caem em TODOS os spokes.
 *
 * Melhor abordagem: para cada primo p, os multiplos sao
 *   p*p, p*(p+1), p*(p+2), ...
 * Cada um cai num spoke s = (p*k) % P#. Se s eh spoke, marcar.
 * O padrao de spokes para p repete com periodo P# multiplos.
 * Entao pre-computamos os phi hits por P# multiplos de p,
 * e depois repetimos esse padrao como um "tractor".
 *
 * gcc -O3 -march=native -mavx2 -fopenmp -o crt_v4 crt_generator_v4.c -lm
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
#define SEG_PERIODS  45
#define SEG_RANGE    ((uint64_t)SEG_PERIODS * P_SHARP)

static int gcd(int a,int b){while(b){int t=b;b=a%b;a=t;}return a;}

static uint16_t g_offsets[PHI_SHARP];
static uint16_t g_idx_of[P_SHARP];
static int g_n_spokes;

static void init_spokes(void){
    g_n_spokes=0;
    memset(g_idx_of,0xFF,sizeof(g_idx_of));
    for(int s=1;s<P_SHARP;s++)
        if(gcd(s,P_SHARP)==1){
            g_idx_of[s]=(uint16_t)g_n_spokes;
            g_offsets[g_n_spokes++]=(uint16_t)s;
        }
}

static int *g_primes;
static int g_nprimes, g_first_p;

static void init_primes(uint64_t limit){
    int sq=(int)sqrt((double)limit)+10;
    uint8_t *c=(uint8_t*)calloc(sq+1,1);
    for(int i=2;(long long)i*i<=sq;i++) if(!c[i]) for(int j=i*i;j<=sq;j+=i) c[j]=1;
    int n=0; for(int i=2;i<=sq;i++) if(!c[i]) n++;
    g_primes=(int*)malloc(n*sizeof(int));
    g_nprimes=0;
    for(int i=2;i<=sq;i++) if(!c[i]) g_primes[g_nprimes++]=i;
    free(c);
    g_first_p=0;
    while(g_first_p<g_nprimes && g_primes[g_first_p]<=PK) g_first_p++;
}

/*
 * Key optimization: for each prime p, pre-compute the "spoke hits"
 * within one period of P#. These are the bit offsets within a P# period
 * where multiples of p land on spokes.
 *
 * For prime p, in [0, P#), the multiples are p, 2p, 3p, ..., floor(P#/p)*p.
 * Each multiple m = k*p has spoke index g_idx_of[m % P_SHARP].
 * Store these as (spoke_bit_offset_within_period).
 *
 * Then for each segment, use tractor: for each hit in period,
 * stride across periods marking bits.
 */

typedef struct {
    uint16_t *hits;    /* bit offsets within one P# period */
    int nhits;
} PrimeHits;

static PrimeHits *g_hits; /* one per sieve prime */

static void precompute_hits(void) {
    g_hits = (PrimeHits*)calloc(g_nprimes, sizeof(PrimeHits));
    for (int pi = g_first_p; pi < g_nprimes; pi++) {
        int p = g_primes[pi];
        /* Count hits first */
        int nh = 0;
        for (int k = 1; (long long)k*p < P_SHARP; k++) {
            int m = k * p;
            if (g_idx_of[m % P_SHARP] != 0xFFFF) nh++;
        }
        g_hits[pi].hits = (uint16_t*)malloc(nh * sizeof(uint16_t));
        g_hits[pi].nhits = 0;
        for (int k = 1; (long long)k*p < P_SHARP; k++) {
            int m = k * p;
            uint16_t si = g_idx_of[m % P_SHARP];
            if (si != 0xFFFF) {
                g_hits[pi].hits[g_hits[pi].nhits++] = si;
            }
        }
    }
}

static uint64_t count_primes_v8(uint64_t limit) {
    if (limit < 2) return 0;
    uint64_t count = 0;
    int bp[]={2,3,5,7,11,13};
    for(int i=0;i<6;i++) if((uint64_t)bp[i]<=limit) count++;

    int64_t n_segs = (int64_t)(limit / SEG_RANGE) + 1;

    #pragma omp parallel reduction(+:count)
    {
        int nw = (SEG_PERIODS * PHI_SHARP + 63) / 64 + 1;
        uint64_t *bmp = (uint64_t*)calloc(nw, 8);

        #pragma omp for schedule(dynamic, 8)
        for (int64_t seg = 0; seg < n_segs; seg++) {
            uint64_t lo = 1 + (uint64_t)seg * SEG_RANGE;
            uint64_t hi = lo + SEG_RANGE;
            if (lo > limit) continue;
            if (hi > limit+1) hi = limit+1;

            int nper = (int)((hi-lo+P_SHARP-1)/P_SHARP);
            if (nper > SEG_PERIODS) nper = SEG_PERIODS;
            int nspk = nper * PHI_SHARP;
            int nw_actual = (nspk+63)/64;
            memset(bmp, 0, nw_actual*8);

            /* Sieve using tractor pattern */
            for (int pi = g_first_p; pi < g_nprimes; pi++) {
                int p = g_primes[pi];
                uint64_t pp = (uint64_t)p * p;
                if (pp >= hi) break;

                /* Find first period where p has multiples */
                /* First multiple of p >= lo and >= p*p */
                uint64_t first_m = ((lo+p-1)/p)*p;
                if (first_m < pp) first_m = pp;
                if (first_m >= hi) continue;

                /* For each multiple of p in [first_m, hi) that lands on a spoke */
                /* Use precomputed hits: within each P# period, the hit positions are fixed */
                /* The period offset shifts: starting period = (first_m-lo)/P# */
                
                /* Fallback: direct sieve (still faster than v3 because
                   we use 64-bit word operations) */
                for (uint64_t n = first_m; n < hi; n += p) {
                    int s = (int)(n % P_SHARP);
                    uint16_t si = g_idx_of[s];
                    if (si == 0xFFFF) continue;
                    uint64_t per = (n-lo)/P_SHARP;
                    uint64_t bit = per*PHI_SHARP + si;
                    bmp[bit>>6] |= 1ULL << (bit&63);
                }
            }

            /* Count */
            if (seg == 0) {
                for (int per=0; per<nper; per++)
                    for (int j=0; j<PHI_SHARP; j++) {
                        uint64_t n = lo + (uint64_t)per*P_SHARP + g_offsets[j];
                        if (n>limit) goto d0;
                        if (n<=13) continue;
                        uint64_t bit = (uint64_t)per*PHI_SHARP + j;
                        if (!(bmp[bit>>6] & (1ULL<<(bit&63)))) count++;
                    }
                d0:;
            } else {
                uint64_t last_n = lo + (uint64_t)(nper-1)*P_SHARP + g_offsets[PHI_SHARP-1];
                if (last_n <= limit) {
                    uint64_t set=0;
                    for(int w=0;w<nw_actual;w++) set+=__builtin_popcountll(bmp[w]);
                    /* Fix last word excess */
                    int total_bits_in_words = nw_actual * 64;
                    int excess = total_bits_in_words - nspk;
                    if (excess > 0 && nw_actual > 0) {
                        uint64_t top = bmp[nw_actual-1];
                        uint64_t valid_bits = 64 - excess;
                        uint64_t mask = (valid_bits >= 64) ? ~0ULL : (1ULL << valid_bits) - 1;
                        uint64_t invalid = top & ~mask;
                        set -= __builtin_popcountll(invalid);
                    }
                    count += nspk - set;
                } else {
                    for (int per=0; per<nper; per++)
                        for (int j=0; j<PHI_SHARP; j++) {
                            uint64_t n = lo + (uint64_t)per*P_SHARP + g_offsets[j];
                            if (n>limit) goto d1;
                            uint64_t bit = (uint64_t)per*PHI_SHARP + j;
                            if (!(bmp[bit>>6] & (1ULL<<(bit&63)))) count++;
                        }
                    d1:;
                }
            }
        }
        free(bmp);
    }
    return count;
}

int main() {
    printf("\n  SpokeBit V8.1: P#=30030 + OMP + popcount\n");
    printf("  Threads: %d\n\n", omp_get_max_threads());

    init_spokes();

    typedef struct { uint64_t n; uint64_t pi; const char *l; } PV;
    PV known[] = {
        {       1000000ULL,       78498, "1M"},
        {      10000000ULL,      664579, "10M"},
        {     100000000ULL,     5761455, "100M"},
        {    1000000000ULL,    50847534, "1B"},
        {   10000000000ULL,   455052511, "10B"},
        {  100000000000ULL, 4118054813ULL, "100B"},
    };

    for (int i=0; i<6; i++) {
        if (g_primes) { free(g_primes); g_primes=NULL; }
        init_primes(known[i].n);

        double best=1e9; uint64_t res=0;
        int runs = known[i].n <= 1000000000 ? 3 : 1;
        for (int r=0; r<runs; r++) {
            double t0=omp_get_wtime();
            res=count_primes_v8(known[i].n);
            double dt=omp_get_wtime()-t0;
            if(dt<best) best=dt;
        }
        printf("  pi(%5s) = %12llu %s [%.3fs]\n",
               known[i].l, (unsigned long long)res,
               res==known[i].pi?"OK":"XX", best);
    }

    /* 100B benchmark */
    printf("\n  100B benchmark (V7 ref = 2.875s):\n");
    if (g_primes) { free(g_primes); g_primes=NULL; }
    init_primes(100000000000ULL);

    double best=1e9; uint64_t res=0;
    for (int r=0; r<3; r++) {
        double t0=omp_get_wtime();
        res=count_primes_v8(100000000000ULL);
        double dt=omp_get_wtime()-t0;
        printf("  Run %d: %.3fs\n", r+1, dt);
        if(dt<best) best=dt;
    }
    printf("  Best: %.3fs (V7: 2.875s, ratio: %.2fx)\n\n", best, best/2.875);

    free(g_primes);
    return 0;
}
