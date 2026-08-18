// SpokeBitCombinadoV5_OMP.c — SpokeBit V4 Optimizado + OpenMP + Tractors
// gcc -O3 -march=native -mavx2 -fopenmp -o SpokeBitCombinadoV5_OMP.exe SpokeBitCombinadoV5_OMP.c -lm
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
#define SEG_BITS   (32768*8)   // 32KB = 262144 bits
#define SEG_WORDS  (SEG_BITS/64)
#define TILE_LCM   2431        // LCM(11,13,17)

typedef struct { int P; int64_t nextK; } Trator;

// ═══════════════════════════════════════════════════════════
//  SpokeBit V4 Original (single-thread) — referência
// ═══════════════════════════════════════════════════════════
static int64_t run_v4_single(int64_t limit) {
    int spokes[48], sc=build_wheel210(spokes);
    int64_t maxG=(limit+P_WHEEL-1)/P_WHEEL;
    int pc; int* primes=small_sieve((int)sqrt((double)limit),&pc);

    uint8_t* tbb=calloc(TILE_LCM,1);
    uint64_t** tile_lut=malloc(sc*sizeof(uint64_t*));
    for(int si=0;si<sc;si++){
        tile_lut[si]=(uint64_t*)_mm_malloc(TILE_LCM*sizeof(uint64_t),32);
        memset(tbb,0,TILE_LCM);
        int S=spokes[si]; int tp[]={11,13,17};
        for(int ti=0;ti<3;ti++){
            int p=tp[ti],inv=mod_inv(P_WHEEL%p,p);
            int k=((int64_t)((-S%p)+p)*inv)%p;
            for(;k<TILE_LCM;k+=p) tbb[k]=1;
        }
        for(int k=0;k<TILE_LCM;k++){
            uint64_t val=0;
            for(int b=0;b<64;b++) if(tbb[(k+b)%TILE_LCM]) val|=1ULL<<b;
            tile_lut[si][k]=val;
        }
    }
    free(tbb);

    uint64_t* seg=(uint64_t*)_mm_malloc(SEG_WORDS*sizeof(uint64_t),32);
    int64_t total=4;

    for(int si=0;si<sc;si++){
        int S=spokes[si]; const uint64_t* lut=tile_lut[si];
        int tile_gmin=(int)ceil((121.0-S)/P_WHEEL); if(tile_gmin<0)tile_gmin=0;

        for(int64_t ss=0;ss<=maxG;ss+=SEG_BITS){
            int64_t se=ss+SEG_BITS-1; if(se>maxG)se=maxG;
            int64_t sl=se-ss+1; int sw=(int)((sl+63)/64);
            int tk=ss%TILE_LCM;
            if(ss>=tile_gmin){
                for(int w=0;w<sw;w++){seg[w]=lut[tk];tk+=64;if(tk>=TILE_LCM)tk-=TILE_LCM;}
            }else{
                for(int w=0;w<sw;w++){
                    uint64_t val=lut[tk]; int64_t gs=ss+w*64;
                    if(gs+63<tile_gmin)val=0;
                    else if(gs<tile_gmin)val&=~((1ULL<<(tile_gmin-gs))-1);
                    seg[w]=val; tk+=64;if(tk>=TILE_LCM)tk-=TILE_LCM;
                }
            }
            for(int pi=0;pi<pc;pi++){
                int p=primes[pi]; if(p<19)continue;
                if((int64_t)p*p>se*P_WHEEL+S)break;
                int inv=mod_inv(P_WHEEL%p,p);
                int64_t kf=((int64_t)((-S%p)+p)*inv)%p;
                int64_t km=(int64_t)ceil(((double)p*p-S)/P_WHEEL);if(km<0)km=0;
                if(kf<km)kf+=((km-kf+p-1)/p)*p;
                int64_t k;
                if(kf>=ss)k=kf-ss; else{int64_t d=ss-kf;k=kf+((d+p-1)/p)*p-ss;}
                for(;k<sl;k+=p)seg[k>>6]|=1ULL<<(k&63);
            }
            for(int w=0;w<sw;w++){
                uint64_t word=seg[w]; if(word==~0ULL)continue;
                uint64_t pm=~word; int64_t gs=ss+w*64;
                if(gs>maxG)break; int64_t ge=gs+63;
                if(ge>maxG){int64_t vb=maxG-gs+1;if(vb<=0)break;pm&=(vb>=64)?~0ULL:((1ULL<<vb)-1);}
                int64_t vs=(int64_t)spokes[si]+gs*P_WHEEL;
                if(vs>limit)break;
                int64_t ve=(int64_t)spokes[si]+ge*P_WHEEL;
                if(vs>7&&ve<=limit){total+=__builtin_popcountll(pm);}
                else{while(pm){int b=__builtin_ctzll(pm);
                    int64_t v=(int64_t)spokes[si]+(gs+b)*P_WHEEL;
                    if(v>7&&v<=limit)total++;pm&=pm-1;}}
            }
        }
    }
    _mm_free(seg); for(int i=0;i<sc;i++)_mm_free(tile_lut[i]);
    free(tile_lut); free(primes); return total;
}

// ═══════════════════════════════════════════════════════════
//  SpokeBit V5: OpenMP + Tractors + LUT Tile
//  Key optimizations over V4:
//    1. Tractor propagation (pre-compute kstart ONCE, propagate nextK)
//    2. OpenMP over 48 spokes
//    3. No mod_inv recalculation per segment
// ═══════════════════════════════════════════════════════════
static int64_t run_v5_omp(int64_t limit) {
    if (limit < 2) return 0;
    int spokes[48], sc = build_wheel210(spokes);
    int64_t maxG = (limit+P_WHEEL-1)/P_WHEEL;
    int pc; int* primes = small_sieve((int)sqrt((double)limit), &pc);

    // Pre-compute tile LUT (once, shared across threads)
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

    // Count sieve primes (>= 19 only)
    int nSieve = 0;
    for (int i = 0; i < pc; i++) if (primes[i] >= 19) nSieve++;

    int64_t total = 4; // 2, 3, 5, 7

    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(dynamic)
    #endif
    for (int si = 0; si < sc; si++) {
        int S = spokes[si];
        const uint64_t* lut = tile_lut[si];

        // Per-thread segment buffer
        uint64_t* seg = (uint64_t*)_mm_malloc(SEG_WORDS * sizeof(uint64_t), 32);

        // ── Pre-compute tractors ONCE for this spoke ──
        // This is the critical optimization: mod_inv computed ONCE per spoke,
        // then nextK is propagated segment-to-segment without recalculation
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

        for (int64_t seg_start = 0; seg_start <= maxG; seg_start += SEG_BITS) {
            int64_t seg_end = seg_start + SEG_BITS - 1;
            if (seg_end > maxG) seg_end = maxG;
            int64_t seg_len = seg_end - seg_start + 1;
            int seg_words_used = (int)((seg_len + 63) / 64);

            // ── FASE 1: LUT tile fill ──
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

            // ── FASE 2: Tractor sieve (NO mod_inv recalculation!) ──
            for (int ti = 0; ti < nT; ti++) {
                int p = T[ti].P;
                int64_t vk = T[ti].nextK;
                if (vk > seg_end) continue;

                // Align to segment
                int64_t rk;
                if (vk >= seg_start) {
                    rk = vk - seg_start;
                } else {
                    int64_t diff = seg_start - vk;
                    rk = ((diff + p - 1) / p) * (int64_t)p - diff;
                }

                // Mark composites
                for (; rk < seg_len; rk += p)
                    seg[rk >> 6] |= 1ULL << (rk & 63);

                // Propagate nextK for next segment
                T[ti].nextK = seg_start + rk;
            }

            // ── FASE 3: Collect with popcnt ──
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
                        if (v > 7 && v <= limit) sc_local++;
                        pm &= pm - 1;
                    }
                }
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
    printf("  SpokeBit: V4(1T) vs V5(OMP+Tractors) vs Primesieve\n");
    printf("  Threads: %d | -O3 -march=native -mavx2 -fopenmp\n", threads);
    printf("================================================================\n\n");
    fflush(stdout);

    // Validação
    printf("-- Validacao (N=10M, pi=664579) --\n");
    int64_t r4 = run_v4_single(10000000LL);
    int64_t r5 = run_v5_omp(10000000LL);
    printf("  V4 single: %lld %s\n", (long long)r4, r4==664579?"OK":"ERRO!");
    printf("  V5 OMP:    %lld %s\n", (long long)r5, r5==664579?"OK":"ERRO!");
    if (r4!=664579||r5!=664579) { printf("ABORT\n"); return 1; }
    printf("\n"); fflush(stdout);

    typedef struct{int64_t N;int64_t pi;const char*l;}Scale;
    Scale scales[]={
        {1000000000LL,      50847534LL,   "1B"},
        {10000000000LL,     455052511LL,  "10B"},
        {100000000000LL,    4118054813LL, "100B"},
    };
    int ns=3;

    printf("%-6s  %12s  %12s  %12s  %8s  %8s\n",
           "Scale","V4(1T)","V5(OMP)","Primesieve","V5/PS","V5/V4");
    printf("------  ------------  ------------  ------------  --------  --------\n");
    fflush(stdout);

    for (int s=0; s<ns; s++) {
        int64_t N = scales[s].N;

        // V4 single
        run_v4_single(10000000);
        double t0=get_time_s();
        int64_t rv4=run_v4_single(N);
        double tv4=get_time_s()-t0;

        // V5 OMP
        run_v5_omp(10000000);
        t0=get_time_s();
        int64_t rv5=run_v5_omp(N);
        double tv5=get_time_s()-t0;

        // Primesieve
        double tps; int64_t rps=run_exe("primesieve_src\\primesieve.exe",N,&tps,threads);

        int ok=(rv4==scales[s].pi)&&(rv5==scales[s].pi)&&(rps==scales[s].pi);

        printf("%-6s  %11.3fs  %11.3fs  %11.3fs  %6.2fx  %6.2fx  %s\n",
            scales[s].l, tv4, tv5, tps, tv5/tps, tv4/tv5, ok?"OK":"ERRO");
        fflush(stdout);
    }

    printf("\n================================================================\n");
    return 0;
}
