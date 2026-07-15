// SpokeBitCascataV2.c — Multi-tile pre-sieve (cascata via LUT)
// Tiles: A=LCM(11,13,17)=2431, B=LCM(19,23)=437, C=LCM(29,31)=899,
//        D=LCM(37,41)=1517, E=LCM(43,47)=2021
// Pre-sieves 13 primes (11-47) via O(1)-per-word LUT instead of stride
// gcc -O3 -march=native -mavx2 -fopenmp -o SpokeBitCascataV2.exe SpokeBitCascataV2.c -lm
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

// Tile config: pairs of primes grouped into small LCM tiles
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

// The first composite that tile primes can produce
static int tile_first_composite(int* tp, int np) {
    int min = tp[0] * tp[0];
    return min;
}

static int64_t run_v6_multitile(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit + P_WHEEL - 1) / P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    // Define tile groups
    TileCfg tiles[] = {
        { 2431, {11,13,17}, 3 },   // Tile A (original)
        {  437, {19,23},    2 },   // Tile B
        {  899, {29,31},    2 },   // Tile C
        { 1517, {37,41},    2 },   // Tile D
        { 2021, {43,47},    2 },   // Tile E
    };
    int nTiles = 5;
    int maxTilePrime = 47; // largest prime handled by tiles

    // Build all tile LUTs per spoke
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
        int S = spokes[si];
        uint64_t* seg = calloc(SEG_WORDS, sizeof(uint64_t));

        // Tractors only for primes > maxTilePrime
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

            // ══ MULTI-TILE FILL: OR all tiles into segment ══
            // Start with tile A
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

            // OR additional tiles B-E (only if segment is past their first composite)
            for (int t = 1; t < nTiles; t++) {
                int fc_g = (int)ceil(((double)tiles[t].primes[0] * tiles[t].primes[0] - S) / P_WHEEL);
                if (fc_g < 0) fc_g = 0;
                if (ss + sl - 1 < fc_g) continue; // segment entirely before first composite

                const uint64_t* lut = all_luts[t][si];
                int lcm = tiles[t].lcm;
                int tk = ss % lcm;
                for (int w = 0; w < sw; w++) {
                    int64_t gs = ss + w * 64;
                    if (gs >= fc_g) {
                        seg[w] |= lut[tk];
                    } else if (gs + 63 >= fc_g) {
                        uint64_t val = lut[tk];
                        val &= ~((1ULL << (fc_g - gs)) - 1);
                        seg[w] |= val;
                    }
                    tk += 64; if (tk >= lcm) tk -= lcm;
                }
            }

            // ══ STRIDE SIEVE: remaining primes > 47 ══
            for (int ti = 0; ti < nT; ti++) {
                int p = T[ti].P; int64_t vk = T[ti].nextK;
                if (vk > se) continue;
                int64_t rk;
                if (vk >= ss) rk = vk - ss;
                else { int64_t d = ss - vk; rk = ((d + p - 1) / p) * (int64_t)p - d; }
                for (; rk < sl; rk += p) seg[rk >> 6] |= 1ULL << (rk & 63);
                T[ti].nextK = ss + rk;
            }

            // ══ COUNT with popcnt ══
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
        total += sc_local;
        free(T); free(seg);
    }
    for (int t = 0; t < nTiles; t++) { for (int si = 0; si < sc; si++) free(all_luts[t][si]); free(all_luts[t]); }
    free(all_luts); free(primes);
    return total;
}

// V5 reference (inline)
static int64_t run_v5_ref(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit + P_WHEEL - 1) / P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);
    uint8_t* tbb = calloc(2431, 1);
    uint64_t** tile_lut = malloc(sc * sizeof(uint64_t*));
    for (int si = 0; si < sc; si++) {
        tile_lut[si] = calloc(2431, sizeof(uint64_t));
        memset(tbb, 0, 2431); int S = spokes[si]; int tp[] = {11,13,17};
        for (int ti = 0; ti < 3; ti++) { int p = tp[ti], inv = mod_inv(P_WHEEL%p,p);
            int k = ((int64_t)((-S%p)+p)*inv)%p; for (; k < 2431; k += p) tbb[k] = 1; }
        for (int k = 0; k < 2431; k++) { uint64_t val = 0;
            for (int b = 0; b < 64; b++) if (tbb[(k+b)%2431]) val |= 1ULL << b;
            tile_lut[si][k] = val; }
    } free(tbb);
    int64_t total = 4;
    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(dynamic)
    #endif
    for (int si = 0; si < sc; si++) {
        int S = spokes[si]; const uint64_t* lut = tile_lut[si];
        uint64_t* seg = calloc(SEG_WORDS, sizeof(uint64_t));
        int nS = 0; for (int i = 0; i < pc; i++) if (primes[i] >= 19) nS++;
        Trator* T = malloc(nS * sizeof(Trator)); int nT = 0;
        for (int i = 0; i < pc; i++) { int p = primes[i]; if (p < 19) continue;
            int inv = mod_inv(P_WHEEL%p,p); int64_t kf = ((int64_t)((-S%p)+p)*inv)%p;
            int64_t km = (int64_t)ceil(((double)p*p-S)/P_WHEEL); if (km < 0) km = 0;
            if (kf < km) kf += ((km-kf+p-1)/p)*(int64_t)p;
            if (kf <= maxG) { T[nT].P = p; T[nT].nextK = kf; nT++; } }
        int tg = (int)ceil((121.0-S)/P_WHEEL); if (tg < 0) tg = 0;
        int64_t sl2 = 0;
        for (int64_t ss = 0; ss <= maxG; ss += SEG_BITS) {
            int64_t se = ss+SEG_BITS-1; if (se > maxG) se = maxG;
            int64_t sl = se-ss+1; int sw = (int)((sl+63)/64);
            int tk = ss % 2431;
            if (ss >= tg) { for (int w = 0; w < sw; w++) { seg[w] = lut[tk]; tk += 64; if (tk >= 2431) tk -= 2431; } }
            else { for (int w = 0; w < sw; w++) { uint64_t val = lut[tk]; int64_t gs = ss+w*64;
                if (gs+63 < tg) val = 0; else if (gs < tg) val &= ~((1ULL<<(tg-gs))-1);
                seg[w] = val; tk += 64; if (tk >= 2431) tk -= 2431; } }
            for (int ti = 0; ti < nT; ti++) { int p = T[ti].P; int64_t vk = T[ti].nextK;
                if (vk > se) continue; int64_t rk;
                if (vk >= ss) rk = vk-ss; else { int64_t d = ss-vk; rk = ((d+p-1)/p)*(int64_t)p-d; }
                for (; rk < sl; rk += p) seg[rk>>6] |= 1ULL<<(rk&63); T[ti].nextK = ss+rk; }
            for (int w = 0; w < sw; w++) { uint64_t word = seg[w]; if (word == ~0ULL) continue;
                uint64_t pm = ~word; int64_t gs = ss+w*64;
                if (gs > maxG) break; int64_t ge = gs+63;
                if (ge > maxG) { int64_t vb = maxG-gs+1; if (vb <= 0) break;
                    pm &= (vb >= 64) ? ~0ULL : ((1ULL<<vb)-1); }
                int64_t vs = (int64_t)S+gs*P_WHEEL; if (vs > limit) break;
                int64_t ve = (int64_t)S+ge*P_WHEEL;
                if (vs > 7 && ve <= limit) { sl2 += __builtin_popcountll(pm); }
                else { while (pm) { int b = __builtin_ctzll(pm);
                    int64_t v = (int64_t)S+(gs+b)*P_WHEEL;
                    if (v > 7 && v <= limit) sl2++; pm &= pm-1; } } }
        } total += sl2; free(T); free(seg);
    } for (int i = 0; i < sc; i++) free(tile_lut[i]); free(tile_lut); free(primes); return total;
}

int main(void) {
    int threads = 1;
    #ifdef _OPENMP
    threads = omp_get_max_threads();
    #endif
    printf("================================================================\n");
    printf("  SpokeBit Cascata V2 (Multi-Tile) vs V5\n");
    printf("  Threads: %d | Tiles: 5 (primes 11-47)\n", threads);
    printf("================================================================\n\n");

    typedef struct{int64_t N;int64_t pi;const char*l;}Scale;
    Scale valid[]={{10000000LL,664579LL,"10M"},{100000000LL,5761455LL,"100M"}};
    printf("-- Validação --\n");
    for (int i = 0; i < 2; i++) {
        int64_t rc = run_v6_multitile(valid[i].N);
        int64_t rv = run_v5_ref(valid[i].N);
        printf("  %s: V6=%lld V5=%lld exp=%lld %s\n", valid[i].l,
               (long long)rc,(long long)rv,(long long)valid[i].pi,
               (rc==valid[i].pi&&rv==valid[i].pi)?"OK":"ERRO!");
    }
    printf("\n");

    Scale scales[]={{100000000LL,5761455LL,"100M"},{1000000000LL,50847534LL,"1B"},{10000000000LL,455052511LL,"10B"}};
    int ns = 3;
    printf("%-6s  %12s  %12s  %8s  %s\n","Scale","V5(ref)","V6(multi)","Speedup","Status");
    printf("------  ------------  ------------  --------  ------\n");

    for (int s = 0; s < ns; s++) {
        int64_t N = scales[s].N;
        run_v5_ref(10000000LL); run_v6_multitile(10000000LL); // warmup
        double t0 = get_time_s(); int64_t rv = run_v5_ref(N); double tv = get_time_s()-t0;
        t0 = get_time_s(); int64_t rc = run_v6_multitile(N); double tc = get_time_s()-t0;
        int ok = (rv==scales[s].pi&&rc==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n", scales[s].l, tv, tc, tv/tc, ok?"OK":"ERRO");
        fflush(stdout);
    }
    printf("\n================================================================\n");
    return 0;
}
