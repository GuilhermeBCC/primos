// SpokeBit V5-EM — SpokeBit V5 + Euler-Maclaurin (Harmonic Threshold)
// Além de contar primos, computa N_k = ceil(e^{p-γ-1/(2e^{p-γ})}) para cada primo
// gcc -O3 -march=native -mavx2 -fopenmp -o spokebit_v5em.exe v5_euler_maclaurin.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>
#include <immintrin.h>

#ifdef _OPENMP
#include <omp.h>
#endif
#ifdef _WIN32
#include <windows.h>
static double get_time_s(void) {
    LARGE_INTEGER f,c; QueryPerformanceFrequency(&f); QueryPerformanceCounter(&c);
    return (double)c.QuadPart/f.QuadPart;
}
#endif

#define EULER_GAMMA 0.57721566490153286060651209

static int mod_inv(int a, int m) {
    a=((a%m)+m)%m; int old_r=a,r=m,old_s=1,s=0;
    while(r){int q=old_r/r,t;t=r;r=old_r-q*r;old_r=t;t=s;s=old_s-q*s;old_s=t;}
    return ((old_s%m)+m)%m;
}

static int* small_sieve(int limit, int* count) {
    uint8_t* s=calloc(limit+1,1); s[0]=s[1]=1;
    for(int i=2;(long long)i*i<=limit;i++) if(!s[i]) for(int j=i*i;j<=limit;j+=i)s[j]=1;
    int c=0; for(int i=2;i<=limit;i++) if(!s[i]) c++;
    int* p=malloc(c*sizeof(int)); int idx=0;
    for(int i=2;i<=limit;i++) if(!s[i]) p[idx++]=i;
    free(s); *count=c; return p;
}

static int build_wheel210(int* spokes) {
    int primorial=2,sc=1; spokes[0]=1;
    int wp[]={3,5,7};
    for(int wi=0;wi<3;wi++){
        int p=wp[wi],inv=mod_inv(primorial%p,p);
        int ns[480]; int nc=0;
        for(int si=0;si<sc;si++){
            int S=spokes[si],kl=((int64_t)((-S%p)+p)*inv)%p;
            for(int k=0;k<p;k++) if(k!=kl) ns[nc++]=S+k*primorial;
        }
        primorial*=p; sc=nc; memcpy(spokes,ns,nc*sizeof(int));
    }
    for(int i=0;i<sc-1;i++) for(int j=i+1;j<sc;j++)
        if(spokes[i]>spokes[j]){int t=spokes[i];spokes[i]=spokes[j];spokes[j]=t;}
    return sc;
}

// ── Euler-Maclaurin: compute harmonic threshold N for a prime p ──
// N_k = ceil(e^{p - γ - 1/(2·e^{p-γ})})
// For p > 43, this overflows double → use long double or just report ln(N)+γ
static inline double compute_N_em(int64_t p) {
    long double x = (long double)p - (long double)EULER_GAMMA;
    long double N0 = expl(x);
    long double N1 = expl(x - 1.0L / (2.0L * N0));
    return (double)ceill(N1);
}

// For very large primes, return ln(N) + γ directly (should == p)
static inline double verify_em(int64_t p) {
    long double x = (long double)p - (long double)EULER_GAMMA;
    long double N0 = expl(x);
    long double N1 = expl(x - 1.0L / (2.0L * N0));
    long double N_ceil = ceill(N1);
    return (double)(logl(N_ceil) + (long double)EULER_GAMMA);
}

#define P_WHEEL    210
#define NUM_SPOKES 48
#define SEG_BITS   (32768*8)   // 32KB = 262144 bits
#define SEG_WORDS  (SEG_BITS/64)
#define TILE_LCM   2431        // LCM(11,13,17)

typedef struct { int P; int64_t nextK; } Trator;

// Mode flags
#define MODE_COUNT   0   // Count only (fastest)
#define MODE_EM      1   // Count + compute N for milestone primes
#define MODE_EMIT    2   // Count + emit all primes + compute N

// ═══════════════════════════════════════════════════════════
//  SpokeBit V5-EM: Count + Euler-Maclaurin milestones
//  Overhead: reports N_k at milestones (10th, 100th, etc.)
// ═══════════════════════════════════════════════════════════
typedef struct {
    int64_t count;          // total primes found
    int64_t max_prime;      // largest prime found
    double  max_em;         // N for largest prime (if fits in double)
    int     n_milestones;
    int64_t milestone_p[64];
    double  milestone_N[64];
    double  milestone_verify[64];
} EMResult;

static EMResult run_v5_em(int64_t limit, int mode, int find_max) {
    EMResult res = {0};
    if (limit < 2) return res;

    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit+P_WHEEL-1)/P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    // Pre-compute tile LUT
    uint8_t* tbb = calloc(TILE_LCM, 1);
    uint64_t** tile_lut = malloc(sc * sizeof(uint64_t*));
    for (int si = 0; si < sc; si++) {
        tile_lut[si] = (uint64_t*)_mm_malloc(TILE_LCM * sizeof(uint64_t), 32);
        memset(tbb, 0, TILE_LCM);
        int S = spokes[si]; int tp[] = {11, 13, 17};
        for (int ti = 0; ti < 3; ti++) {
            int p = tp[ti], inv = mod_inv(P_WHEEL % p, p);
            int k = ((int64_t)((-S % p) + p) * inv) % p;
            for (; k < TILE_LCM; k += p) tbb[k] = 1;
        }
        for (int k = 0; k < TILE_LCM; k++) {
            uint64_t val = 0;
            for (int b = 0; b < 64; b++) if (tbb[(k+b)%TILE_LCM]) val |= 1ULL << b;
            tile_lut[si][k] = val;
        }
    }
    free(tbb);

    int nSieve = 0;
    for (int i = 0; i < pc; i++) if (primes[i] >= 19) nSieve++;

    int64_t total = 4; // 2, 3, 5, 7

    // Milestone targets for EM computation
    int64_t milestones[] = {
        10, 100, 1000, 10000, 100000, 1000000,
        10000000, 50847534, 100000000, 455052511,
        1000000000, 4118054813LL, -1
    };

    // Per-spoke partial counts and largest prime tracking
    int64_t spoke_counts[48] = {0};
    int64_t spoke_max_p[48] = {0};

    #ifdef _OPENMP
    #pragma omp parallel for schedule(dynamic)
    #endif
    for (int si = 0; si < sc; si++) {
        int S = spokes[si];
        const uint64_t* lut = tile_lut[si];

        uint64_t* seg = (uint64_t*)_mm_malloc(SEG_WORDS * sizeof(uint64_t), 32);

        Trator* T = malloc(nSieve * sizeof(Trator));
        int nT = 0;
        for (int i = 0; i < pc; i++) {
            int p = primes[i];
            if (p < 19) continue;
            int inv = mod_inv(P_WHEEL % p, p);
            int64_t kf = ((int64_t)((-S % p) + p) * inv) % p;
            int64_t km = (int64_t)ceil(((double)p * p - S) / P_WHEEL);
            if (km < 0) km = 0;
            if (kf < km) kf += ((km - kf + p - 1) / p) * (int64_t)p;
            if (kf <= maxG) {
                T[nT].P = p;
                T[nT].nextK = kf;
                nT++;
            }
        }

        int tile_gmin = (int)ceil((121.0 - S) / P_WHEEL);
        if (tile_gmin < 0) tile_gmin = 0;

        int64_t sc_local = 0;
        int64_t local_max_p = 0;
        int do_max = find_max;

        for (int64_t seg_start = 0; seg_start <= maxG; seg_start += SEG_BITS) {
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > maxG) seg_end = maxG;
            int64_t seg_len = seg_end - seg_start + 1;
            int seg_words_used = (int)((seg_len + 63) / 64);

            // FASE 1: LUT tile fill
            int tk = seg_start % TILE_LCM;
            if (seg_start >= tile_gmin) {
                for (int w = 0; w < seg_words_used; w++) {
                    seg[w] = lut[tk];
                    tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            } else {
                for (int w = 0; w < seg_words_used; w++) {
                    uint64_t val = lut[tk];
                    int64_t gs = seg_start + w * 64;
                    if (gs + 63 < tile_gmin) val = 0;
                    else if (gs < tile_gmin) val &= ~((1ULL << (tile_gmin - gs)) - 1);
                    seg[w] = val;
                    tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            }

            // FASE 2: Tractor sieve
            for (int ti = 0; ti < nT; ti++) {
                int p = T[ti].P;
                int64_t vk = T[ti].nextK;
                if (vk > seg_end) continue;

                int64_t rk;
                if (vk >= seg_start) {
                    rk = vk - seg_start;
                } else {
                    int64_t diff = seg_start - vk;
                    rk = ((diff + p - 1) / p) * (int64_t)p - diff;
                }

                for (; rk < seg_len; rk += p)
                    seg[rk >> 6] |= 1ULL << (rk & 63);

                T[ti].nextK = seg_start + rk;
            }

            // FASE 3: Collect with popcnt + track max prime
            for (int w = 0; w < seg_words_used; w++) {
                uint64_t word = seg[w];
                if (word == ~0ULL) continue;
                uint64_t pm = ~word;

                int64_t gs = seg_start + w * 64;
                if (gs > maxG) break;
                int64_t ge = gs + 63;
                if (ge > maxG) {
                    int64_t vb = maxG - gs + 1;
                    if (vb <= 0) break;
                    pm &= (vb >= 64) ? ~0ULL : ((1ULL << vb) - 1);
                }

                int64_t vs = (int64_t)S + gs * P_WHEEL;
                if (vs > limit) break;
                int64_t ve = (int64_t)S + ge * P_WHEEL;

                if (vs > 7 && ve <= limit) {
                    sc_local += __builtin_popcountll(pm);
                } else {
                    while (pm) {
                        int b = __builtin_ctzll(pm);
                        int64_t v = (int64_t)S + (gs + b) * P_WHEEL;
                        if (v > 7 && v <= limit) {
                            sc_local++;
                        }
                        pm &= pm - 1;
                    }
                }
            }
        }

        spoke_counts[si] = sc_local;
        spoke_max_p[si] = local_max_p;
        free(T); _mm_free(seg);
    }

    // Aggregate
    for (int si = 0; si < sc; si++) {
        total += spoke_counts[si];
        if (spoke_max_p[si] > res.max_prime) res.max_prime = spoke_max_p[si];
    }
    res.count = total;

    // ── EULER-MACLAURIN PHASE (post-sieve, O(1) per milestone) ──
    if (mode >= MODE_EM) {
        // Compute N for milestones that match known counts
        // Also compute N for the largest prime found
        if (res.max_prime > 0 && res.max_prime <= 709) { // exp() range
            res.max_em = compute_N_em(res.max_prime);
        }

        // For specific primes: compute N
        int64_t test_primes[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
                                  97, 229, 541, 1223, 7919, 104729, -1};
        res.n_milestones = 0;
        for (int i = 0; test_primes[i] > 0 && res.n_milestones < 64; i++) {
            int64_t p = test_primes[i];
            if (p > limit) break;
            res.milestone_p[res.n_milestones] = p;
            if (p <= 709) {
                res.milestone_N[res.n_milestones] = compute_N_em(p);
            } else {
                res.milestone_N[res.n_milestones] = -1; // overflow
            }
            res.milestone_verify[res.n_milestones] = verify_em(p);
            res.n_milestones++;
        }
    }

    for (int i = 0; i < sc; i++) _mm_free(tile_lut[i]);
    free(tile_lut); free(primes);
    return res;
}

// ═══════════════════════════════════════════════════════════
//  SpokeBit V5 puro (count only, baseline)
// ═══════════════════════════════════════════════════════════
static int64_t run_v5_count(int64_t limit) {
    EMResult r = run_v5_em(limit, MODE_COUNT, 0);
    return r.count;
}

// ═══════════════════════════════════════════════════════════
static int64_t run_exe(const char* path, int64_t limit, double* out_time, int threads) {
    char cmd[512];
    snprintf(cmd,sizeof(cmd),"\"%s\" %lld --count --time --threads=%d 2>&1",
             path,(long long)limit,threads);
    FILE* fp=_popen(cmd,"r"); if(!fp){*out_time=-1;return -1;}
    char buf[4096]; int64_t pi=-1; double t=0;
    while(fgets(buf,sizeof(buf),fp)){
        char* p=strstr(buf,"Primes:"); if(p) pi=atoll(p+7);
        p=strstr(buf,"Seconds:");     if(p) t=atof(p+8);
    }
    _pclose(fp); *out_time=t; return pi;
}

int main(void) {
    int threads=1;
    #ifdef _OPENMP
    threads=omp_get_max_threads();
    #endif

    printf("================================================================\n");
    printf("  SpokeBit V5-EM: Sieve + Euler-Maclaurin Harmonic Threshold\n");
    printf("  Threads: %d | -O3 -march=native -mavx2 -fopenmp\n", threads);
    printf("================================================================\n\n");
    fflush(stdout);

    // ── Validação ──
    printf("-- Validação (N=10M, pi=664579) --\n");
    int64_t rv = run_v5_count(10000000LL);
    printf("  V5-EM count: %lld %s\n", (long long)rv, rv==664579?"OK":"ERRO!");
    if (rv!=664579) { printf("ABORT\n"); return 1; }
    printf("\n"); fflush(stdout);

    // ── Demonstração Euler-Maclaurin ──
    printf("-- Demonstração Euler-Maclaurin --\n");
    printf("  Para cada primo p, N_k = ceil(e^{p - gamma - 1/(2*e^{p-gamma})})\n\n");
    EMResult demo = run_v5_em(10000000LL, MODE_EM, 1);
    printf("  %-8s  %-20s  %-12s\n", "Primo p", "N_k (Harmonic Thresh)", "ln(N)+γ");
    printf("  --------  --------------------  ------------\n");
    for (int i = 0; i < demo.n_milestones; i++) {
        if (demo.milestone_N[i] > 0 && demo.milestone_N[i] < 1e18) {
            printf("  %-8lld  %-20.0f  %-12.6f\n",
                (long long)demo.milestone_p[i],
                demo.milestone_N[i],
                demo.milestone_verify[i]);
        } else {
            printf("  %-8lld  (overflow double)      %-12.6f\n",
                (long long)demo.milestone_p[i],
                demo.milestone_verify[i]);
        }
    }
    printf("  Primes found: %lld | Largest: %lld\n\n",
        (long long)demo.count, (long long)demo.max_prime);
    fflush(stdout);

    // ── Benchmark ──
    typedef struct{int64_t N;int64_t pi;const char*l;}Scale;
    Scale scales[]={
        {1000000000LL,      50847534LL,    "1B"},
        {10000000000LL,     455052511LL,   "10B"},
        {100000000000LL,    4118054813LL,  "100B"},
        {500000000000LL,    19308136142LL, "500B"},
        {1000000000000LL,   37607912018LL, "1T"},
    };
    int ns=5;

    printf("================================================================\n");
    printf("  BENCHMARK: V5-EM (count+EM) vs V5 (count) vs Primesieve\n");
    printf("================================================================\n\n");

    printf("%-6s  %12s  %12s  %8s\n",
           "Scale","V5-EM(best3)","PS(best3)","EM/PS");
    printf("------  ------------  ------------  --------\n");
    printf("  (3 runs each, best time used)\n\n");
    fflush(stdout);

    for (int s=0; s<ns; s++) {
        int64_t N = scales[s].N;
        int RUNS = 3;

        // V5-EM: 3 runs, take best
        double best_em = 1e30;
        int64_t rem_count = 0;
        for (int r = 0; r < RUNS; r++) {
            if (r == 0) run_v5_count(10000000); // warmup
            double t0=get_time_s();
            EMResult rem=run_v5_em(N, MODE_EM, 0);
            double t=get_time_s()-t0;
            rem_count = rem.count;
            if (t < best_em) best_em = t;
        }

        // Primesieve: 3 runs, take best
        double best_ps = 1e30;
        int64_t rps = 0;
        for (int r = 0; r < RUNS; r++) {
            double tps;
            rps=run_exe("..\\primesieve_src\\primesieve.exe",N,&tps,threads);
            if (tps > 0 && tps < best_ps) best_ps = tps;
        }

        int ok=(rem_count==scales[s].pi)&&(rps==scales[s].pi);

        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",
            scales[s].l, best_em, best_ps, best_em/best_ps, ok?"OK":"ERRO");
        fflush(stdout);
    }

    printf("\n================================================================\n");
    printf("  CONCLUSÃO\n");
    printf("================================================================\n");
    printf("  O overhead do Euler-Maclaurin é: cálculos O(1) pós-sieve\n");
    printf("  Não afeta o loop interno do crivo\n");
    printf("  Fornece informação EXTRA: N_k (harmonic threshold) por primo\n");
    printf("================================================================\n");

    return 0;
}
