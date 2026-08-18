// SpokeBitV6_Mirror.c — SpokeBit V5 + Mirror Symmetry Optimization
// Otimização: kf_mirror = (p - 1 - kf) % p → elimina mod_inv para 24 spokes
// schedule(static) validado pela distribuição uniforme dos j-proibidos
// gcc -O3 -march=native -mavx2 -fopenmp -o v6_mirror.exe v6_mirror.c -lm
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

#define P_WHEEL    210
#define NUM_SPOKES 48
#define SEG_BITS   (32768*8)
#define SEG_WORDS  (SEG_BITS/64)
#define TILE_LCM   2431

typedef struct { int P; int64_t nextK; } Trator;

// ═══════════════════════════════════════════════════════════
// Build mirror map: for each spoke index, store its mirror index
// ═══════════════════════════════════════════════════════════
static void build_mirror_map(int* spokes, int sc, int* mirror_of) {
    for (int i = 0; i < sc; i++) {
        int target = P_WHEEL - spokes[i];
        for (int j = 0; j < sc; j++) {
            if (spokes[j] == target) { mirror_of[i] = j; break; }
        }
    }
}

// ═══════════════════════════════════════════════════════════
//  V5 Original (reference) — unchanged
// ═══════════════════════════════════════════════════════════
static int64_t run_v5_ref(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit+P_WHEEL-1)/P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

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

    int64_t total = 4;

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(dynamic)
    #endif
    for (int si = 0; si < sc; si++) {
        int S = spokes[si];
        const uint64_t* lut = tile_lut[si];
        uint64_t* seg = (uint64_t*)_mm_malloc(SEG_WORDS * sizeof(uint64_t), 32);

        Trator* T = malloc(nSieve * sizeof(Trator));
        int nT = 0;
        for (int i = 0; i < pc; i++) {
            int p = primes[i]; if (p < 19) continue;
            int inv = mod_inv(P_WHEEL % p, p);
            int64_t kf = ((int64_t)((-S % p) + p) * inv) % p;
            int64_t km = (int64_t)ceil(((double)p * p - S) / P_WHEEL);
            if (km < 0) km = 0;
            if (kf < km) kf += ((km - kf + p - 1) / p) * (int64_t)p;
            if (kf <= maxG) { T[nT].P = p; T[nT].nextK = kf; nT++; }
        }

        int tile_gmin = (int)ceil((121.0 - S) / P_WHEEL);
        if (tile_gmin < 0) tile_gmin = 0;
        int64_t sc_local = 0;

        for (int64_t seg_start = 0; seg_start <= maxG; seg_start += SEG_BITS) {
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > maxG) seg_end = maxG;
            int64_t seg_len = seg_end - seg_start + 1;
            int seg_words_used = (int)((seg_len + 63) / 64);

            int tk = seg_start % TILE_LCM;
            if (seg_start >= tile_gmin) {
                for (int w = 0; w < seg_words_used; w++) {
                    seg[w] = lut[tk]; tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            } else {
                for (int w = 0; w < seg_words_used; w++) {
                    uint64_t val = lut[tk]; int64_t gs = seg_start + w * 64;
                    if (gs + 63 < tile_gmin) val = 0;
                    else if (gs < tile_gmin) val &= ~((1ULL << (tile_gmin - gs)) - 1);
                    seg[w] = val; tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            }

            for (int ti = 0; ti < nT; ti++) {
                int p = T[ti].P; int64_t vk = T[ti].nextK;
                if (vk > seg_end) continue;
                int64_t rk;
                if (vk >= seg_start) rk = vk - seg_start;
                else { int64_t diff = seg_start - vk;
                    rk = ((diff + p - 1) / p) * (int64_t)p - diff; }
                for (; rk < seg_len; rk += p)
                    seg[rk >> 6] |= 1ULL << (rk & 63);
                T[ti].nextK = seg_start + rk;
            }

            for (int w = 0; w < seg_words_used; w++) {
                uint64_t word = seg[w]; if (word == ~0ULL) continue;
                uint64_t pm = ~word; int64_t gs = seg_start + w * 64;
                if (gs > maxG) break; int64_t ge = gs + 63;
                if (ge > maxG) { int64_t vb = maxG - gs + 1; if (vb <= 0) break;
                    pm &= (vb >= 64) ? ~0ULL : ((1ULL << vb) - 1); }
                int64_t vs = (int64_t)S + gs * P_WHEEL;
                if (vs > limit) break;
                int64_t ve = (int64_t)S + ge * P_WHEEL;
                if (vs > 7 && ve <= limit) { sc_local += __builtin_popcountll(pm); }
                else { while (pm) { int b = __builtin_ctzll(pm);
                    int64_t v = (int64_t)S + (gs + b) * P_WHEEL;
                    if (v > 7 && v <= limit) sc_local++; pm &= pm - 1; } }
            }
        }
        total += sc_local;
        free(T); _mm_free(seg);
    }
    for (int i = 0; i < sc; i++) _mm_free(tile_lut[i]);
    free(tile_lut); free(primes);
    return total;
}

// ═══════════════════════════════════════════════════════════
//  V6: Mirror Symmetry + schedule(static)
//  Key optimizations over V5:
//    1. Pre-compute kf for 24 primary spokes only
//    2. Derive kf for 24 mirror spokes: kf_mirror = (p-1-kf) % p
//    3. Pre-compute ALL tractor kf values (shared array)
//    4. schedule(static) — validated by uniform j-distribution
// ═══════════════════════════════════════════════════════════
static int64_t run_v6_mirror(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit+P_WHEEL-1)/P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    // Build mirror map
    int mirror_of[48];
    build_mirror_map(spokes, sc, mirror_of);

    // Identify 24 primary spokes (s < 210-s, i.e., s < 105)
    int is_primary[48];
    for (int si = 0; si < sc; si++)
        is_primary[si] = (spokes[si] < P_WHEEL - spokes[si]) ? 1 : 0;

    // ═══ Tile LUT: build for all 48, but mirror spokes use derived kf ═══
    uint8_t* tbb = calloc(TILE_LCM, 1);
    uint64_t** tile_lut = malloc(sc * sizeof(uint64_t*));
    int tp[] = {11, 13, 17};

    // Pre-compute kf for tile primes: primary spokes via mod_inv, mirrors via formula
    int tile_kf[48][3]; // [spoke_idx][tile_prime_idx]
    for (int si = 0; si < sc; si++) {
        if (is_primary[si]) {
            // Full mod_inv computation
            int S = spokes[si];
            for (int ti = 0; ti < 3; ti++) {
                int p = tp[ti], inv = mod_inv(P_WHEEL % p, p);
                tile_kf[si][ti] = ((int64_t)((-S % p) + p) * inv) % p;
            }
            // Derive mirror's kf
            int mi = mirror_of[si];
            for (int ti = 0; ti < 3; ti++) {
                int p = tp[ti];
                tile_kf[mi][ti] = (p - 1 - tile_kf[si][ti]) % p;
            }
        }
    }

    // Build tile LUTs using pre-computed kf (no mod_inv inside)
    for (int si = 0; si < sc; si++) {
        tile_lut[si] = (uint64_t*)_mm_malloc(TILE_LCM * sizeof(uint64_t), 32);
        memset(tbb, 0, TILE_LCM);
        for (int ti = 0; ti < 3; ti++) {
            int p = tp[ti];
            for (int k = tile_kf[si][ti]; k < TILE_LCM; k += p) tbb[k] = 1;
        }
        for (int k = 0; k < TILE_LCM; k++) {
            uint64_t val = 0;
            for (int b = 0; b < 64; b++) if (tbb[(k+b)%TILE_LCM]) val |= 1ULL << b;
            tile_lut[si][k] = val;
        }
    }
    free(tbb);

    // ═══ Pre-compute tractor kf for all spokes ═══
    // Only primes >= 19 (tile handles 11,13,17)
    int nSieve = 0;
    for (int i = 0; i < pc; i++) if (primes[i] >= 19) nSieve++;

    // Compute kf for primary spokes, derive mirrors
    // kf_all[spoke_idx][sieve_prime_idx] = initial kf (before km adjustment)
    int** kf_raw = malloc(sc * sizeof(int*));
    for (int si = 0; si < sc; si++) kf_raw[si] = malloc(nSieve * sizeof(int));

    {
        int idx = 0;
        for (int i = 0; i < pc; i++) {
            int p = primes[i]; if (p < 19) continue;
            int inv = mod_inv(P_WHEEL % p, p);

            // Primary spokes: full computation
            for (int si = 0; si < sc; si++) {
                if (is_primary[si]) {
                    int S = spokes[si];
                    kf_raw[si][idx] = ((int64_t)((-S % p) + p) * inv) % p;
                    // ═══ THE FORMULA: derive mirror ═══
                    int mi = mirror_of[si];
                    kf_raw[mi][idx] = (p - 1 - kf_raw[si][idx]) % p;
                }
            }
            idx++;
        }
    }

    int64_t total = 4;

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(static)
    #endif
    for (int si = 0; si < sc; si++) {
        int S = spokes[si];
        const uint64_t* lut = tile_lut[si];
        uint64_t* seg = (uint64_t*)_mm_malloc(SEG_WORDS * sizeof(uint64_t), 32);

        // Build tractors using PRE-COMPUTED kf (no mod_inv here!)
        Trator* T = malloc(nSieve * sizeof(Trator));
        int nT = 0;
        {
            int idx = 0;
            for (int i = 0; i < pc; i++) {
                int p = primes[i]; if (p < 19) continue;
                int64_t kf = kf_raw[si][idx];
                int64_t km = (int64_t)ceil(((double)p * p - S) / P_WHEEL);
                if (km < 0) km = 0;
                if (kf < km) kf += ((km - kf + p - 1) / p) * (int64_t)p;
                if (kf <= maxG) { T[nT].P = p; T[nT].nextK = kf; nT++; }
                idx++;
            }
        }

        int tile_gmin = (int)ceil((121.0 - S) / P_WHEEL);
        if (tile_gmin < 0) tile_gmin = 0;
        int64_t sc_local = 0;

        for (int64_t seg_start = 0; seg_start <= maxG; seg_start += SEG_BITS) {
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > maxG) seg_end = maxG;
            int64_t seg_len = seg_end - seg_start + 1;
            int seg_words_used = (int)((seg_len + 63) / 64);

            int tk = seg_start % TILE_LCM;
            if (seg_start >= tile_gmin) {
                for (int w = 0; w < seg_words_used; w++) {
                    seg[w] = lut[tk]; tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            } else {
                for (int w = 0; w < seg_words_used; w++) {
                    uint64_t val = lut[tk]; int64_t gs = seg_start + w * 64;
                    if (gs + 63 < tile_gmin) val = 0;
                    else if (gs < tile_gmin) val &= ~((1ULL << (tile_gmin - gs)) - 1);
                    seg[w] = val; tk += 64; if (tk >= TILE_LCM) tk -= TILE_LCM;
                }
            }

            for (int ti = 0; ti < nT; ti++) {
                int p = T[ti].P; int64_t vk = T[ti].nextK;
                if (vk > seg_end) continue;
                int64_t rk;
                if (vk >= seg_start) rk = vk - seg_start;
                else { int64_t diff = seg_start - vk;
                    rk = ((diff + p - 1) / p) * (int64_t)p - diff; }
                for (; rk < seg_len; rk += p)
                    seg[rk >> 6] |= 1ULL << (rk & 63);
                T[ti].nextK = seg_start + rk;
            }

            for (int w = 0; w < seg_words_used; w++) {
                uint64_t word = seg[w]; if (word == ~0ULL) continue;
                uint64_t pm = ~word; int64_t gs = seg_start + w * 64;
                if (gs > maxG) break; int64_t ge = gs + 63;
                if (ge > maxG) { int64_t vb = maxG - gs + 1; if (vb <= 0) break;
                    pm &= (vb >= 64) ? ~0ULL : ((1ULL << vb) - 1); }
                int64_t vs = (int64_t)S + gs * P_WHEEL;
                if (vs > limit) break;
                int64_t ve = (int64_t)S + ge * P_WHEEL;
                if (vs > 7 && ve <= limit) { sc_local += __builtin_popcountll(pm); }
                else { while (pm) { int b = __builtin_ctzll(pm);
                    int64_t v = (int64_t)S + (gs + b) * P_WHEEL;
                    if (v > 7 && v <= limit) sc_local++; pm &= pm - 1; } }
            }
        }
        total += sc_local;
        free(T); _mm_free(seg);
    }

    for (int i = 0; i < sc; i++) _mm_free(tile_lut[i]);
    free(tile_lut);
    for (int si = 0; si < sc; si++) free(kf_raw[si]);
    free(kf_raw);
    free(primes);
    return total;
}

// ═══════════════════════════════════════════════════════════
int main(void) {
    int threads=1;
    #ifdef _OPENMP
    threads=omp_get_max_threads();
    #endif

    printf("================================================================\n");
    printf("  SpokeBit V6 (Mirror Symmetry) vs V5\n");
    printf("  Otimizacao: kf_mirror = (p-1-kf) %% p\n");
    printf("  48 spokes, 24 primarios + 24 derivados\n");
    printf("  schedule: V6=static, V5=dynamic\n");
    printf("  Threads: %d\n", threads);
    printf("================================================================\n\n");
    fflush(stdout);

    // Validação
    printf("-- Validacao --\n");
    typedef struct{int64_t N;int64_t pi;const char*l;}Scale;
    Scale valid[]={{10000000LL,664579LL,"10M"},{100000000LL,5761455LL,"100M"}};
    for (int i = 0; i < 2; i++) {
        int64_t rv5 = run_v5_ref(valid[i].N);
        int64_t rv6 = run_v6_mirror(valid[i].N);
        printf("  %s: V5=%lld V6=%lld exp=%lld %s\n", valid[i].l,
               (long long)rv5,(long long)rv6,(long long)valid[i].pi,
               (rv5==valid[i].pi&&rv6==valid[i].pi)?"OK":"ERRO!");
    }
    printf("\n"); fflush(stdout);

    // Benchmark
    Scale scales[]={
        {100000000LL,5761455LL,"100M"},
        {1000000000LL,50847534LL,"1B"},
        {10000000000LL,455052511LL,"10B"},
        {100000000000LL,4118054813LL,"100B"},
    };
    int ns = 4;

    printf("%-6s  %12s  %12s  %8s  %s\n","Scale","V5(orig)","V6(mirror)","Speedup","Status");
    printf("------  ------------  ------------  --------  ------\n");
    fflush(stdout);

    for (int s = 0; s < ns; s++) {
        int64_t N = scales[s].N;
        run_v5_ref(10000000LL); run_v6_mirror(10000000LL); // warmup

        double t0 = get_time_s();
        int64_t rv5 = run_v5_ref(N);
        double tv5 = get_time_s() - t0;

        t0 = get_time_s();
        int64_t rv6 = run_v6_mirror(N);
        double tv6 = get_time_s() - t0;

        int ok = (rv5==scales[s].pi&&rv6==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",
            scales[s].l, tv5, tv6, tv5/tv6, ok?"OK":"ERRO");
        fflush(stdout);
    }
    printf("\n================================================================\n");
    return 0;
}
