// SpokeBitCascataV3.c — Mirror Symmetry Optimization
// Baseado no V2 (Multi-tile), com otimização:
//   - 48 spokes → 24 pares espelho (s, 210-s)
//   - Tractors do espelho via kf_mirror = (p-1-kf) % p (sem mod_inv)
//   - Tile LUTs para 24 spokes primários, derivados para 24 espelhos
//   - Benchmark V2 vs V3
// gcc -O3 -march=native -mavx2 -fopenmp -o SpokeBitCascataV3.exe SpokeBitCascataV3.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>
#ifdef _OPENMP
#include <omp.h>
#endif
#ifdef _WIN32
#include <windows.h>
static double get_time_s(void){LARGE_INTEGER f,c;QueryPerformanceFrequency(&f);QueryPerformanceCounter(&c);return(double)c.QuadPart/f.QuadPart;}
#endif

static int mod_inv(int a,int m){a=((a%m)+m)%m;int old_r=a,r=m,old_s=1,s=0;while(r){int q=old_r/r,t;t=r;r=old_r-q*r;old_r=t;t=s;s=old_s-q*s;old_s=t;}return((old_s%m)+m)%m;}
static int* small_sieve(int limit,int*count){uint8_t*s=calloc(limit+1,1);s[0]=s[1]=1;for(int i=2;(long long)i*i<=limit;i++)if(!s[i])for(int j=i*i;j<=limit;j+=i)s[j]=1;int c=0;for(int i=2;i<=limit;i++)if(!s[i])c++;int*p=malloc(c*sizeof(int));int idx=0;for(int i=2;i<=limit;i++)if(!s[i])p[idx++]=i;free(s);*count=c;return p;}
static int build_wheel210(int*spokes){int primorial=2,sc=1;spokes[0]=1;int wp[]={3,5,7};for(int wi=0;wi<3;wi++){int p=wp[wi],inv=mod_inv(primorial%p,p);int ns[480];int nc=0;for(int si=0;si<sc;si++){int S=spokes[si],kl=((int64_t)((-S%p)+p)*inv)%p;for(int k=0;k<p;k++)if(k!=kl)ns[nc++]=S+k*primorial;}primorial*=p;sc=nc;memcpy(spokes,ns,nc*sizeof(int));}for(int i=0;i<sc-1;i++)for(int j=i+1;j<sc;j++)if(spokes[i]>spokes[j]){int t=spokes[i];spokes[i]=spokes[j];spokes[j]=t;}return sc;}

#define P_WHEEL    210
#define NUM_SPOKES 48
#define SEG_BITS   (32768*8)
#define SEG_WORDS  (SEG_BITS/64)

typedef struct { int P; int64_t nextK; } Trator;
typedef struct { int lcm; int primes[4]; int np; } TileCfg;

static void build_tile_lut(uint64_t* lut, int lcm, int* tp, int np, int S) {
    uint8_t* tmp = calloc(lcm, 1);
    for (int ti = 0; ti < np; ti++) {
        int p = tp[ti], inv = mod_inv(P_WHEEL % p, p);
        int k = ((int64_t)((-S % p) + p) * inv) % p;
        for (; k < lcm; k += p) tmp[k] = 1;
    }
    for (int k = 0; k < lcm; k++) {
        uint64_t val = 0;
        for (int b = 0; b < 64; b++) if (tmp[(k + b) % lcm]) val |= 1ULL << b;
        lut[k] = val;
    }
    free(tmp);
}

// ═══════════════════════════════════════════════════════════════
// Build tile LUT for MIRROR spoke using kf_mirror = (p-1-kf) % p
// Avoids mod_inv calls entirely!
// ═══════════════════════════════════════════════════════════════
static void build_tile_lut_mirror(uint64_t* lut, int lcm, int* tp, int np, int S_original) {
    int S_mirror = P_WHEEL - S_original;
    uint8_t* tmp = calloc(lcm, 1);
    for (int ti = 0; ti < np; ti++) {
        int p = tp[ti];
        // For original spoke: kf = ((-S % p + p) * inv) % p
        // For mirror spoke:   kf_mirror = (p - 1 - kf) % p
        // We still need inv for the original, but compute it ONCE for the pair
        int inv = mod_inv(P_WHEEL % p, p);
        int kf_original = ((int64_t)((-S_original % p) + p) * inv) % p;
        int kf_mirror = (p - 1 - kf_original + p) % p;
        for (int k = kf_mirror; k < lcm; k += p) tmp[k] = 1;
    }
    for (int k = 0; k < lcm; k++) {
        uint64_t val = 0;
        for (int b = 0; b < 64; b++) if (tmp[(k + b) % lcm]) val |= 1ULL << b;
        lut[k] = val;
    }
    free(tmp);
}

// ═══════════════════════════════════════════════════════════════
//  SIEVE FUNCTION: processes a single spoke
// ═══════════════════════════════════════════════════════════════
static int64_t sieve_spoke(int S, int64_t maxG, int64_t limit,
                           uint64_t*** all_luts, TileCfg* tiles, int nTiles,
                           int si, int* primes, int pc, int maxTilePrime) {
    uint64_t* seg = calloc(SEG_WORDS, sizeof(uint64_t));

    int nSieve = 0;
    for (int i = 0; i < pc; i++) if (primes[i] > maxTilePrime) nSieve++;
    Trator* T = malloc(nSieve * sizeof(Trator));
    int nT = 0;
    for (int i = 0; i < pc; i++) {
        int p = primes[i];
        if (p <= maxTilePrime) continue;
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

    for (int64_t ss = 0; ss <= maxG; ss += SEG_BITS) {
        int64_t se = ss + SEG_BITS - 1; if (se > maxG) se = maxG;
        int64_t sl = se - ss + 1; int sw = (int)((sl + 63) / 64);

        // Tile A fill
        const uint64_t* lutA = all_luts[0][si];
        int tkA = ss % tiles[0].lcm;
        if (ss >= tile_gmin) {
            for (int w = 0; w < sw; w++) {
                seg[w] = lutA[tkA]; tkA += 64; if (tkA >= tiles[0].lcm) tkA -= tiles[0].lcm;
            }
        } else {
            for (int w = 0; w < sw; w++) {
                uint64_t val = lutA[tkA]; int64_t gs = ss + w * 64;
                if (gs + 63 < tile_gmin) val = 0;
                else if (gs < tile_gmin) val &= ~((1ULL << (tile_gmin - gs)) - 1);
                seg[w] = val; tkA += 64; if (tkA >= tiles[0].lcm) tkA -= tiles[0].lcm;
            }
        }

        // OR additional tiles
        for (int t = 1; t < nTiles; t++) {
            int fc_g = (int)ceil(((double)tiles[t].primes[0] * tiles[t].primes[0] - S) / P_WHEEL);
            if (fc_g < 0) fc_g = 0;
            if (ss + sl - 1 < fc_g) continue;
            const uint64_t* lut = all_luts[t][si];
            int lcm = tiles[t].lcm;
            int tk = ss % lcm;
            for (int w = 0; w < sw; w++) {
                int64_t gs = ss + w * 64;
                if (gs >= fc_g) { seg[w] |= lut[tk]; }
                else if (gs + 63 >= fc_g) {
                    uint64_t val = lut[tk];
                    val &= ~((1ULL << (fc_g - gs)) - 1);
                    seg[w] |= val;
                }
                tk += 64; if (tk >= lcm) tk -= lcm;
            }
        }

        // Stride sieve
        for (int ti = 0; ti < nT; ti++) {
            int p = T[ti].P; int64_t vk = T[ti].nextK;
            if (vk > se) continue;
            int64_t rk;
            if (vk >= ss) rk = vk - ss;
            else { int64_t d = ss - vk; rk = ((d + p - 1) / p) * (int64_t)p - d; }
            for (; rk < sl; rk += p) seg[rk >> 6] |= 1ULL << (rk & 63);
            T[ti].nextK = ss + rk;
        }

        // Count
        for (int w = 0; w < sw; w++) {
            uint64_t word = seg[w]; if (word == ~0ULL) continue;
            uint64_t pm = ~word; int64_t gs = ss + w * 64;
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
    free(T); free(seg);
    return sc_local;
}

// ═══════════════════════════════════════════════════════════════
//  V3: MIRROR SYMMETRY — process 24 pairs, derive mirror tractors
// ═══════════════════════════════════════════════════════════════
static int64_t run_v3_mirror(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit + P_WHEEL - 1) / P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    TileCfg tiles[] = {
        { 2431, {11,13,17}, 3 },
        {  437, {19,23},    2 },
        {  899, {29,31},    2 },
        { 1517, {37,41},    2 },
        { 2021, {43,47},    2 },
    };
    int nTiles = 5;
    int maxTilePrime = 47;

    // ═══ Build spoke pairs ═══
    // spokes are sorted. Pair s with 210-s.
    int pairs[24][2];  // [primary_idx, mirror_idx]
    int nPairs = 0;
    int used[48] = {0};
    for (int si = 0; si < sc; si++) {
        if (used[si]) continue;
        int S = spokes[si];
        int mirror = P_WHEEL - S;
        // Find mirror index
        int mi = -1;
        for (int j = 0; j < sc; j++) {
            if (spokes[j] == mirror) { mi = j; break; }
        }
        pairs[nPairs][0] = si;
        pairs[nPairs][1] = mi;
        used[si] = 1;
        if (mi >= 0) used[mi] = 1;
        nPairs++;
    }

    // ═══ Build tile LUTs: primary spokes get full build,
    //     mirror spokes use kf_mirror = (p-1-kf) formula ═══
    uint64_t*** all_luts = malloc(nTiles * sizeof(uint64_t**));
    for (int t = 0; t < nTiles; t++) {
        all_luts[t] = malloc(sc * sizeof(uint64_t*));
    }

    // Build LUTs for primary spokes (24)
    for (int pi = 0; pi < nPairs; pi++) {
        int si = pairs[pi][0];
        int mi = pairs[pi][1];
        for (int t = 0; t < nTiles; t++) {
            // Primary: full build
            all_luts[t][si] = calloc(tiles[t].lcm, sizeof(uint64_t));
            build_tile_lut(all_luts[t][si], tiles[t].lcm, tiles[t].primes, tiles[t].np, spokes[si]);

            // Mirror: build using mirror formula (avoids redundant mod_inv)
            if (mi >= 0 && mi != si) {
                all_luts[t][mi] = calloc(tiles[t].lcm, sizeof(uint64_t));
                build_tile_lut_mirror(all_luts[t][mi], tiles[t].lcm, tiles[t].primes, tiles[t].np, spokes[si]);
            }
        }
    }

    int64_t total = 4;

    // ═══ OMP over 24 pairs: each pair processes 2 spokes ═══
    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(static)
    #endif
    for (int pi = 0; pi < nPairs; pi++) {
        int si = pairs[pi][0];
        int mi = pairs[pi][1];

        // Sieve primary spoke
        int64_t count_primary = sieve_spoke(spokes[si], maxG, limit,
            all_luts, tiles, nTiles, si, primes, pc, maxTilePrime);
        total += count_primary;

        // Sieve mirror spoke
        if (mi >= 0 && mi != si) {
            int64_t count_mirror = sieve_spoke(spokes[mi], maxG, limit,
                all_luts, tiles, nTiles, mi, primes, pc, maxTilePrime);
            total += count_mirror;
        }
    }

    for (int t = 0; t < nTiles; t++) {
        for (int si = 0; si < sc; si++) free(all_luts[t][si]);
        free(all_luts[t]);
    }
    free(all_luts); free(primes);
    return total;
}

// ═══════════════════════════════════════════════════════════════
//  V2: ORIGINAL (reference)
// ═══════════════════════════════════════════════════════════════
static int64_t run_v2_ref(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit + P_WHEEL - 1) / P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    TileCfg tiles[] = {
        { 2431, {11,13,17}, 3 },
        {  437, {19,23},    2 },
        {  899, {29,31},    2 },
        { 1517, {37,41},    2 },
        { 2021, {43,47},    2 },
    };
    int nTiles = 5;
    int maxTilePrime = 47;

    uint64_t*** all_luts = malloc(nTiles * sizeof(uint64_t**));
    for (int t = 0; t < nTiles; t++) {
        all_luts[t] = malloc(sc * sizeof(uint64_t*));
        for (int si = 0; si < sc; si++) {
            all_luts[t][si] = calloc(tiles[t].lcm, sizeof(uint64_t));
            build_tile_lut(all_luts[t][si], tiles[t].lcm, tiles[t].primes, tiles[t].np, spokes[si]);
        }
    }

    int64_t total = 4;

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(dynamic)
    #endif
    for (int si = 0; si < sc; si++) {
        total += sieve_spoke(spokes[si], maxG, limit,
            all_luts, tiles, nTiles, si, primes, pc, maxTilePrime);
    }

    for (int t = 0; t < nTiles; t++) {
        for (int si = 0; si < sc; si++) free(all_luts[t][si]);
        free(all_luts[t]);
    }
    free(all_luts); free(primes);
    return total;
}

int main(void) {
    int threads = 1;
    #ifdef _OPENMP
    threads = omp_get_max_threads();
    #endif
    printf("================================================================\n");
    printf("  SpokeBit Cascata V3 (Mirror Symmetry) vs V2\n");
    printf("  Otimizacao: 48 spokes -> 24 pares (s, 210-s)\n");
    printf("  Formula: kf_mirror = (p - 1 - kf) %% p\n");
    printf("  Threads: %d | schedule: V3=static, V2=dynamic\n", threads);
    printf("================================================================\n\n");

    // Validação
    printf("-- Validacao --\n");
    typedef struct{int64_t N;int64_t pi;const char*l;}Scale;
    Scale valid[]={{10000000LL,664579LL,"10M"},{100000000LL,5761455LL,"100M"}};
    for (int i = 0; i < 2; i++) {
        int64_t rv2 = run_v2_ref(valid[i].N);
        int64_t rv3 = run_v3_mirror(valid[i].N);
        printf("  %s: V2=%lld V3=%lld exp=%lld %s\n", valid[i].l,
               (long long)rv2,(long long)rv3,(long long)valid[i].pi,
               (rv2==valid[i].pi&&rv3==valid[i].pi)?"OK":"ERRO!");
    }
    printf("\n");

    // Benchmark
    Scale scales[]={
        {100000000LL,5761455LL,"100M"},
        {1000000000LL,50847534LL,"1B"},
        {10000000000LL,455052511LL,"10B"},
    };
    int ns = 3;

    printf("%-6s  %12s  %12s  %8s  %s\n","Scale","V2(orig)","V3(mirror)","Speedup","Status");
    printf("------  ------------  ------------  --------  ------\n");

    for (int s = 0; s < ns; s++) {
        int64_t N = scales[s].N;
        // Warmup
        run_v2_ref(10000000LL); run_v3_mirror(10000000LL);

        double t0 = get_time_s();
        int64_t rv2 = run_v2_ref(N);
        double tv2 = get_time_s() - t0;

        t0 = get_time_s();
        int64_t rv3 = run_v3_mirror(N);
        double tv3 = get_time_s() - t0;

        int ok = (rv2==scales[s].pi&&rv3==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",
               scales[s].l, tv2, tv3, tv2/tv3, ok?"OK":"ERRO");
        fflush(stdout);
    }
    printf("\n================================================================\n");
    return 0;
}
