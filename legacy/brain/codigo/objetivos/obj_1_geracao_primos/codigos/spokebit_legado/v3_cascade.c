// V3 Cascade Unified: Wheel210 + Tiles AND(11-47) + Wave SIMD(53-251) + Tractors(>251) + AVX2
// gcc -O3 -march=native -mavx2 -fopenmp -o v3_cascade.exe v3_cascade.c -lm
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
static double wtime(void){LARGE_INTEGER f,c;QueryPerformanceFrequency(&f);QueryPerformanceCounter(&c);return(double)c.QuadPart/f.QuadPart;}
#endif

static int mod_inv(int a,int m){a=((a%m)+m)%m;int old_r=a,r=m,old_s=1,s=0;while(r){int q=old_r/r,t;t=r;r=old_r-q*r;old_r=t;t=s;s=old_s-q*s;old_s=t;}return((old_s%m)+m)%m;}
static int* small_sieve(int lim,int*cnt){uint8_t*s=calloc(lim+1,1);s[0]=s[1]=1;for(int i=2;(long long)i*i<=lim;i++)if(!s[i])for(int j=i*i;j<=lim;j+=i)s[j]=1;int c=0;for(int i=2;i<=lim;i++)if(!s[i])c++;int*p=malloc(c*sizeof(int));int x=0;for(int i=2;i<=lim;i++)if(!s[i])p[x++]=i;free(s);*cnt=c;return p;}
static int build_wheel(int*sp){int P=2,sc=1;sp[0]=1;int wp[]={3,5,7};for(int wi=0;wi<3;wi++){int p=wp[wi],inv=mod_inv(P%p,p);int ns[480];int nc=0;for(int si=0;si<sc;si++){int S=sp[si],kl=((int64_t)((-S%p)+p)*inv)%p;for(int k=0;k<p;k++)if(k!=kl)ns[nc++]=S+k*P;}P*=p;sc=nc;memcpy(sp,ns,nc*sizeof(int));}for(int i=0;i<sc-1;i++)for(int j=i+1;j<sc;j++)if(sp[i]>sp[j]){int t=sp[i];sp[i]=sp[j];sp[j]=t;}return sc;}

#define W210 210
#define SBYTES (1<<15)
#define SBITS (SBYTES*8)
#define WAVE_LIMIT 251

typedef struct{int P;int64_t nK;}Trat;
typedef struct{int lcm;int p[4];int np;}Tile;

// Build AND tile LUT (bit=1=alive)
static uint8_t* build_tile(int lcm,int*tp,int np,int S){
    uint8_t*pat=malloc(lcm);memset(pat,0xFF,lcm);
    for(int i=0;i<np;i++){int p=tp[i],inv=mod_inv(W210%p,p);
        int k=((int64_t)((-S%p)+p)*inv)%p;
        for(;k<lcm*8;k+=p) pat[k>>3]&=~(1u<<(k&7));}
    return pat;
}

// Build wave matrix for prime P, spoke S (Wheel 210)
static uint8_t* build_wave(int P,int S){
    int sz=SBYTES+P+64;
    uint8_t*m=_aligned_malloc(sz,32);memset(m,0xFF,sz);
    int inv=mod_inv(W210%P,P);
    int kf=((int64_t)((-S%P)+P)*inv)%P;
    for(int k=kf;k<sz*8;k+=P) m[k>>3]&=~(1u<<(k&7));
    return m;
}

// AVX2 tile AND projection
static void tile_and(uint8_t*seg,const uint8_t*pat,int plen,int bused,int64_t klo){
    int off=(int)((klo/8)%plen);int pos=0,pp=off;
    while(pos<bused){int ch=plen-pp;if(ch>bused-pos)ch=bused-pos;
        int i=0,ve=ch-31;
        for(;i<ve;i+=32){__m256i vs=_mm256_loadu_si256((__m256i*)(seg+pos+i));
            __m256i vp=_mm256_loadu_si256((__m256i*)(pat+pp+i));
            _mm256_storeu_si256((__m256i*)(seg+pos+i),_mm256_and_si256(vs,vp));}
        for(;i<ch;i++)seg[pos+i]&=pat[pp+i];
        pos+=ch;pp=0;}
}

// AVX2 popcount
static int64_t popcnt_avx2(const uint8_t*d,int b){
    const __m256i lk=_mm256_setr_epi8(0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4);
    const __m256i lm=_mm256_set1_epi8(0x0F);
    __m256i ac=_mm256_setzero_si256();int64_t t=0;int i=0,ic=0;
    for(;i<b-31;i+=32){__m256i v=_mm256_loadu_si256((__m256i*)(d+i));
        ac=_mm256_add_epi8(ac,_mm256_add_epi8(_mm256_shuffle_epi8(lk,_mm256_and_si256(v,lm)),
            _mm256_shuffle_epi8(lk,_mm256_and_si256(_mm256_srli_epi16(v,4),lm))));
        if(++ic>=31){__m256i s=_mm256_sad_epu8(ac,_mm256_setzero_si256());
            t+=_mm256_extract_epi64(s,0)+_mm256_extract_epi64(s,1)+_mm256_extract_epi64(s,2)+_mm256_extract_epi64(s,3);
            ac=_mm256_setzero_si256();ic=0;}}
    __m256i s=_mm256_sad_epu8(ac,_mm256_setzero_si256());
    t+=_mm256_extract_epi64(s,0)+_mm256_extract_epi64(s,1)+_mm256_extract_epi64(s,2)+_mm256_extract_epi64(s,3);
    for(;i<b;i++)t+=__builtin_popcount(d[i]);return t;
}

static int64_t run_v3(int64_t limit){
    if(limit<2)return 0;
    int sp[48],sc=build_wheel(sp);
    int64_t maxK=(limit+W210-1)/W210;
    int pc;int*primes=small_sieve((int)sqrt((double)limit),&pc);
    Tile tiles[]={{2431,{11,13,17},3},{437,{19,23},2},{899,{29,31},2},{1517,{37,41},2},{2021,{43,47},2}};
    int nT=5;

    // Collect wave primes (53..WAVE_LIMIT)
    int wPrimes[200];int nWP=0;
    for(int i=0;i<pc;i++){if(primes[i]>47&&primes[i]<=WAVE_LIMIT)wPrimes[nWP++]=primes[i];}

    int64_t total=4;
    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(static)
    #endif
    for(int si=0;si<sc;si++){
        int S=sp[si];
        // Build tile patterns (AND mode, byte-oriented)
        uint8_t* tpat[5];
        for(int t=0;t<nT;t++) tpat[t]=build_tile(tiles[t].lcm,tiles[t].p,tiles[t].np,S);

        // Build wave matrices for 53..251
        uint8_t* wmat[200];int wP[200];int nW=0;
        for(int i=0;i<nWP;i++){wP[nW]=wPrimes[i];wmat[nW]=build_wave(wPrimes[i],S);nW++;}

        // Build tractors for >251
        Trat* TR=malloc(pc*sizeof(Trat));int nTR=0;
        int inv210;
        for(int i=0;i<pc;i++){int p=primes[i];if(p<=WAVE_LIMIT)continue;
            int inv=mod_inv(W210%p,p);
            int64_t kf=((int64_t)((-S%p)+p)*inv)%p;
            int64_t km=(int64_t)ceil(((double)p*p-S)/W210);if(km<0)km=0;
            if(kf<km)kf+=((km-kf+p-1)/p)*(int64_t)p;
            if(kf<=maxK){TR[nTR].P=p;TR[nTR].nK=kf;nTR++;}}

        uint8_t*seg=_aligned_malloc(SBYTES+64,32);
        int64_t sc_l=0;

        for(int64_t klo=0;klo<=maxK;klo+=SBITS){
            int64_t khi=klo+SBITS-1;if(khi>maxK)khi=maxK;
            int64_t ws=khi-klo+1;int bu=(int)((ws+7)/8);

            // Layer 1: Tile A init (memcpy tiled)
            {int po=(int)((klo/8)%tiles[0].lcm);int rem=bu,pos=0;
             int ch=tiles[0].lcm-po;if(ch>rem)ch=rem;
             memcpy(seg,tpat[0]+po,ch);pos+=ch;rem-=ch;
             while(rem>=tiles[0].lcm){memcpy(seg+pos,tpat[0],tiles[0].lcm);pos+=tiles[0].lcm;rem-=tiles[0].lcm;}
             if(rem>0)memcpy(seg+pos,tpat[0],rem);}

            // Layer 2: Tiles B-E AND
            for(int t=1;t<nT;t++)
                tile_and(seg,tpat[t],tiles[t].lcm,bu,klo);

            // Layer 3: Wave SIMD 53..251 AND projection
            {const uint8_t*ptrs[200];
             for(int m=0;m<nW;m++) ptrs[m]=wmat[m]+(int)((klo/8)%wP[m]);
             int vl=bu&~31;
             for(int i=0;i<vl;i+=32){
                 __m256i v=_mm256_load_si256((__m256i*)(seg+i));
                 for(int m=0;m<nW;m++) v=_mm256_and_si256(v,_mm256_loadu_si256((__m256i*)(ptrs[m]+i)));
                 _mm256_store_si256((__m256i*)(seg+i),v);}
             for(int i=vl;i<bu;i++){uint8_t b=seg[i];for(int m=0;m<nW;m++)b&=ptrs[m][i];seg[i]=b;}}

            // Layer 4: Tractors >251 (clear bits)
            for(int ti=0;ti<nTR;ti++){
                int p=TR[ti].P;int64_t vk=TR[ti].nK;if(vk>khi)continue;
                if(vk<klo){int64_t r=(klo-vk)%p;vk=r==0?klo:klo+p-r;}
                int64_t rk=vk-klo;
                for(;rk<ws;rk+=p) seg[rk>>3]&=~(1u<<(rk&7));
                TR[ti].nK=klo+rk;}

            // Border: mask excess bits
            int ex=(int)(bu*8-ws);if(ex>0)seg[bu-1]&=(uint8_t)((1u<<(8-ex))-1);
            // Restore self-primes (killed by their own tile/wave) at klo=0
            if(klo==0){
                seg[0]&=~1u; // k=0 on spoke 1 is value 1, not prime
                // Restore tile primes {11..47}
                for(int t=0;t<nT;t++) for(int ti=0;ti<tiles[t].np;ti++){
                    int P=tiles[t].p[ti];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);
                        if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}
                // Restore wave primes {53..251}
                for(int m=0;m<nW;m++){int P=wP[m];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);
                        if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}
            }

            // Layer 5: Count (bit=1=alive)
            // Always use per-value check for first/last segment
            {int64_t vs0=(int64_t)S+klo*W210;
             int64_t ve0=(int64_t)S+khi*W210;
             if(vs0>7&&ve0<=limit){
                sc_l+=popcnt_avx2(seg,bu);
             } else {
                for(int64_t b=0;b<ws;b++)
                    if(seg[b>>3]&(1u<<(b&7))){int64_t v=(int64_t)S+(klo+b)*W210;
                        if(v>7&&v<=limit)sc_l++;}
             }}
        }
        total+=sc_l;free(TR);_aligned_free(seg);
        for(int t=0;t<nT;t++)free(tpat[t]);
        for(int m=0;m<nW;m++)_aligned_free(wmat[m]);
    }
    free(primes);return total;
}

// Primesieve reference
static int64_t run_ps(int64_t lim,double*t,int thr){
    char cmd[512];snprintf(cmd,sizeof(cmd),"\"primesieve_src\\primesieve.exe\" %lld --count --time --threads=%d 2>&1",(long long)lim,thr);
    FILE*fp=_popen(cmd,"r");if(!fp){*t=-1;return-1;}
    char buf[4096];int64_t pi=-1;double pt=0;
    while(fgets(buf,sizeof(buf),fp)){char*p=strstr(buf,"Primes:");if(p)pi=atoll(p+7);p=strstr(buf,"Seconds:");if(p)pt=atof(p+8);}
    _pclose(fp);*t=pt;return pi;}

int main(void){
    int thr=1;
#ifdef _OPENMP
    thr=omp_get_max_threads();
#endif
    printf("================================================================\n");
    printf("  V3 CASCADE UNIFIED\n");
    printf("  Wheel210 + TilesAND(11-47) + WaveSIMD(53-251) + Tractors(>251)\n");
    printf("  AVX2 tile+wave+popcount | Threads: %d\n",thr);
    printf("================================================================\n\n");

    // Validation
    printf("-- Validacao --\n");
    typedef struct{int64_t N;int64_t pi;const char*l;}Sc;
    Sc val[]={{10000000LL,664579LL,"10M"},{100000000LL,5761455LL,"100M"},{1000000000LL,50847534LL,"1B"}};
    for(int i=0;i<3;i++){int64_t r=run_v3(val[i].N);
        printf("  %s: %lld exp=%lld %s\n",val[i].l,(long long)r,(long long)val[i].pi,r==val[i].pi?"OK":"ERRO!");
        if(r!=val[i].pi){printf("ABORT\n");return 1;}}
    printf("\n");fflush(stdout);

    // Benchmark vs primesieve
    Sc scales[]={{1000000000LL,50847534LL,"1B"},{10000000000LL,455052511LL,"10B"},{100000000000LL,4118054813LL,"100B"}};
    printf("%-6s  %12s  %12s  %8s  %s\n","Scale","V3 Cascade","Primesieve","V3/PS","Status");
    printf("------  ------------  ------------  --------  ------\n");fflush(stdout);

    for(int s=0;s<3;s++){int64_t N=scales[s].N;
        run_v3(10000000);
        double t0=wtime();int64_t rv=run_v3(N);double tv=wtime()-t0;
        double tps;int64_t rps=run_ps(N,&tps,thr);
        int ok=(rv==scales[s].pi&&rps==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",scales[s].l,tv,tps,tv/tps,ok?"OK":"ERRO");
        fflush(stdout);}
    printf("\n================================================================\n");
    return 0;
}
