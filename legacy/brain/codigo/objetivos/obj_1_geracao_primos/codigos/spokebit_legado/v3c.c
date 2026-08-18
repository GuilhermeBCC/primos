// V3c: V3b + forbidden table + mirror kf + all micro-opts
// gcc -O3 -march=native -mavx2 -fopenmp -o v3c.exe v3c.c -lm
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

// Build tile using PRE-COMPUTED kf values (no mod_inv inside!)
static uint8_t* build_tile_fast(int lcm,int*tp,int np,int*kfs){
    uint8_t*pat=malloc(lcm);memset(pat,0xFF,lcm);
    for(int i=0;i<np;i++){int p=tp[i];
        for(int k=kfs[i];k<lcm*8;k+=p) pat[k>>3]&=~(1u<<(k&7));}
    return pat;}
static uint8_t* build_wave_fast(int P,int kf){
    int sz=SBYTES+P+64;uint8_t*m=_aligned_malloc(sz,32);memset(m,0xFF,sz);
    for(int k=kf;k<sz*8;k+=P) m[k>>3]&=~(1u<<(k&7));return m;}
static void tile_and(uint8_t*seg,const uint8_t*pat,int plen,int bused,int64_t klo){
    int off=(int)((klo/8)%plen);int pos=0,pp=off;
    while(pos<bused){int ch=plen-pp;if(ch>bused-pos)ch=bused-pos;int i=0,ve=ch-31;
        for(;i<ve;i+=32){_mm256_storeu_si256((__m256i*)(seg+pos+i),_mm256_and_si256(
            _mm256_loadu_si256((__m256i*)(seg+pos+i)),_mm256_loadu_si256((__m256i*)(pat+pp+i))));}
        for(;i<ch;i++)seg[pos+i]&=pat[pp+i];pos+=ch;pp=0;}}
static int64_t popcnt_avx2(const uint8_t*d,int b){
    const __m256i lk=_mm256_setr_epi8(0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4);
    const __m256i lm=_mm256_set1_epi8(0x0F);__m256i ac=_mm256_setzero_si256();int64_t t=0;int i=0,ic=0;
    for(;i<b-31;i+=32){__m256i v=_mm256_loadu_si256((__m256i*)(d+i));
        ac=_mm256_add_epi8(ac,_mm256_add_epi8(_mm256_shuffle_epi8(lk,_mm256_and_si256(v,lm)),
            _mm256_shuffle_epi8(lk,_mm256_and_si256(_mm256_srli_epi16(v,4),lm))));
        if(++ic>=31){__m256i s=_mm256_sad_epu8(ac,_mm256_setzero_si256());
            t+=_mm256_extract_epi64(s,0)+_mm256_extract_epi64(s,1)+_mm256_extract_epi64(s,2)+_mm256_extract_epi64(s,3);
            ac=_mm256_setzero_si256();ic=0;}}
    __m256i s=_mm256_sad_epu8(ac,_mm256_setzero_si256());
    t+=_mm256_extract_epi64(s,0)+_mm256_extract_epi64(s,1)+_mm256_extract_epi64(s,2)+_mm256_extract_epi64(s,3);
    for(;i<b;i++)t+=__builtin_popcount(d[i]);return t;}

static int64_t run_v3c(int64_t limit){
    if(limit<2)return 0;
    int sp[48],sc=build_wheel(sp);
    int64_t maxK=(limit+W210-1)/W210;
    int pc;int*primes=small_sieve((int)sqrt((double)limit),&pc);
    Tile tiles[]={{2431,{11,13,17},3},{437,{19,23},2},{33263,{29,31,37},3},{1763,{41,43},2},{47,{47},1}};
    int nTiles=5;

    // Collect ALL sieve primes and their categories
    int allTP[20]; int nATP=0; // tile primes
    for(int t=0;t<nTiles;t++) for(int i=0;i<tiles[t].np;i++) allTP[nATP++]=tiles[t].p[i];
    int wPrimes[200]; int nWP=0;
    for(int i=0;i<pc;i++){if(primes[i]>47&&primes[i]<=WAVE_LIMIT)wPrimes[nWP++]=primes[i];}

    // ═══ FORBIDDEN TABLE: pre-compute kf[spoke][prime] ═══
    // Compute for 24 primary spokes, derive 24 mirrors via kf_mirror=(p-1-kf)%p
    int mirror_of[48]; int is_primary[48];
    for(int i=0;i<sc;i++){int target=W210-sp[i];
        for(int j=0;j<sc;j++) if(sp[j]==target){mirror_of[i]=j;break;}
        is_primary[i]=(sp[i]<W210-sp[i])?1:0;}

    // Tile kf table [spoke][tile_prime_idx]
    int tile_kf[48][20];
    for(int si=0;si<sc;si++){
        if(!is_primary[si]) continue;
        for(int pi=0;pi<nATP;pi++){
            int p=allTP[pi],inv=mod_inv(W210%p,p);
            tile_kf[si][pi]=((int64_t)((-sp[si]%p)+p)*inv)%p;
            tile_kf[mirror_of[si]][pi]=(p-1-tile_kf[si][pi])%p; // MIRROR!
        }
    }
    // Wave kf table [spoke][wave_prime_idx]
    int wave_kf[48][200];
    for(int si=0;si<sc;si++){
        if(!is_primary[si]) continue;
        for(int wi=0;wi<nWP;wi++){
            int p=wPrimes[wi],inv=mod_inv(W210%p,p);
            wave_kf[si][wi]=((int64_t)((-sp[si]%p)+p)*inv)%p;
            wave_kf[mirror_of[si]][wi]=(p-1-wave_kf[si][wi])%p; // MIRROR!
        }
    }

    int64_t total=4;
    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(static)
    #endif
    for(int si=0;si<sc;si++){
        int S=sp[si];
        // Build tiles using pre-computed kf (NO mod_inv per spoke!)
        uint8_t* tpat[5]; int kf_off=0;
        for(int t=0;t<nTiles;t++){
            tpat[t]=build_tile_fast(tiles[t].lcm,tiles[t].p,tiles[t].np,&tile_kf[si][kf_off]);
            kf_off+=tiles[t].np;}
        // Build waves using pre-computed kf
        uint8_t* wmat[200];
        for(int w=0;w<nWP;w++) wmat[w]=build_wave_fast(wPrimes[w],wave_kf[si][w]);
        // Tractors >251 (still need mod_inv here for km adjustment)
        Trat* TR=malloc(pc*sizeof(Trat));int nTR=0;
        for(int i=0;i<pc;i++){int p=primes[i];if(p<=WAVE_LIMIT)continue;
            int inv=mod_inv(W210%p,p);int64_t kf=((int64_t)((-S%p)+p)*inv)%p;
            int64_t km=(int64_t)ceil(((double)p*p-S)/W210);if(km<0)km=0;
            if(kf<km)kf+=((km-kf+p-1)/p)*(int64_t)p;
            if(kf<=maxK){TR[nTR].P=p;TR[nTR].nK=kf;nTR++;}}

        uint8_t*seg=_aligned_malloc(SBYTES+64,32);int64_t sc_l=0;
        for(int64_t klo=0;klo<=maxK;klo+=SBITS){
            int64_t khi=klo+SBITS-1;if(khi>maxK)khi=maxK;
            int64_t ws=khi-klo+1;int bu=(int)((ws+7)/8);
            {int po=(int)((klo/8)%tiles[0].lcm);int rem=bu,pos=0;
             int ch=tiles[0].lcm-po;if(ch>rem)ch=rem;
             memcpy(seg,tpat[0]+po,ch);pos+=ch;rem-=ch;
             while(rem>=tiles[0].lcm){memcpy(seg+pos,tpat[0],tiles[0].lcm);pos+=tiles[0].lcm;rem-=tiles[0].lcm;}
             if(rem>0)memcpy(seg+pos,tpat[0],rem);}
            for(int t=1;t<nTiles;t++) tile_and(seg,tpat[t],tiles[t].lcm,bu,klo);
            {const uint8_t*ptrs[200];
             for(int m=0;m<nWP;m++) ptrs[m]=wmat[m]+(int)((klo/8)%wPrimes[m]);
             int vl=bu&~31;
             for(int i=0;i<vl;i+=32){__m256i v=_mm256_load_si256((__m256i*)(seg+i));
                 for(int m=0;m<nWP;m++) v=_mm256_and_si256(v,_mm256_loadu_si256((__m256i*)(ptrs[m]+i)));
                 _mm256_store_si256((__m256i*)(seg+i),v);}
             for(int i=vl;i<bu;i++){uint8_t b=seg[i];for(int m=0;m<nWP;m++)b&=ptrs[m][i];seg[i]=b;}}
            for(int ti=0;ti<nTR;ti++){int p=TR[ti].P;int64_t vk=TR[ti].nK;if(vk>khi)continue;
                if(vk<klo){int64_t r=(klo-vk)%p;vk=r==0?klo:klo+p-r;}int64_t rk=vk-klo;
                for(;rk<ws;rk+=p)seg[rk>>3]&=~(1u<<(rk&7));TR[ti].nK=klo+rk;}
            int ex=(int)(bu*8-ws);if(ex>0)seg[bu-1]&=(uint8_t)((1u<<(8-ex))-1);
            if(klo==0){seg[0]&=~1u;
                for(int t=0;t<nTiles;t++) for(int ti=0;ti<tiles[t].np;ti++){int P=tiles[t].p[ti];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}
                for(int m=0;m<nWP;m++){int P=wPrimes[m];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}}
            {int64_t vs0=(int64_t)S+klo*W210;int64_t ve0=(int64_t)S+khi*W210;
             if(vs0>7&&ve0<=limit){sc_l+=popcnt_avx2(seg,bu);}
             else{for(int64_t b=0;b<ws;b++)if(seg[b>>3]&(1u<<(b&7))){int64_t v=(int64_t)S+(klo+b)*W210;
                 if(v>7&&v<=limit)sc_l++;}}}}
        total+=sc_l;free(TR);_aligned_free(seg);
        for(int t=0;t<nTiles;t++)free(tpat[t]);
        for(int w=0;w<nWP;w++)_aligned_free(wmat[w]);}
    free(primes);return total;}

// V3b reference (no mirror, no forbidden table)
static uint8_t* build_tile_ref(int lcm,int*tp,int np,int S){
    uint8_t*pat=malloc(lcm);memset(pat,0xFF,lcm);
    for(int i=0;i<np;i++){int p=tp[i],inv=mod_inv(W210%p,p);
        int k=((int64_t)((-S%p)+p)*inv)%p;for(;k<lcm*8;k+=p)pat[k>>3]&=~(1u<<(k&7));}return pat;}
static uint8_t* build_wave_ref(int P,int S){
    int sz=SBYTES+P+64;uint8_t*m=_aligned_malloc(sz,32);memset(m,0xFF,sz);
    int inv=mod_inv(W210%P,P);int kf=((int64_t)((-S%P)+P)*inv)%P;
    for(int k=kf;k<sz*8;k+=P)m[k>>3]&=~(1u<<(k&7));return m;}

static int64_t run_v3b(int64_t limit){
    if(limit<2)return 0;
    int sp[48],sc=build_wheel(sp);int64_t maxK=(limit+W210-1)/W210;
    int pc;int*primes=small_sieve((int)sqrt((double)limit),&pc);
    Tile tiles[]={{2431,{11,13,17},3},{437,{19,23},2},{33263,{29,31,37},3},{1763,{41,43},2},{47,{47},1}};
    int nTiles=5;int wPrimes[200];int nWP=0;
    for(int i=0;i<pc;i++){if(primes[i]>47&&primes[i]<=WAVE_LIMIT)wPrimes[nWP++]=primes[i];}
    int64_t total=4;
    #ifdef _OPENMP
    #pragma omp parallel for reduction(+:total) schedule(static)
    #endif
    for(int si=0;si<sc;si++){int S=sp[si];
        uint8_t* tpat[5];for(int t=0;t<nTiles;t++)tpat[t]=build_tile_ref(tiles[t].lcm,tiles[t].p,tiles[t].np,S);
        uint8_t* wmat[200];for(int w=0;w<nWP;w++)wmat[w]=build_wave_ref(wPrimes[w],S);
        Trat* TR=malloc(pc*sizeof(Trat));int nTR=0;
        for(int i=0;i<pc;i++){int p=primes[i];if(p<=WAVE_LIMIT)continue;
            int inv=mod_inv(W210%p,p);int64_t kf=((int64_t)((-S%p)+p)*inv)%p;
            int64_t km=(int64_t)ceil(((double)p*p-S)/W210);if(km<0)km=0;
            if(kf<km)kf+=((km-kf+p-1)/p)*(int64_t)p;if(kf<=maxK){TR[nTR].P=p;TR[nTR].nK=kf;nTR++;}}
        uint8_t*seg=_aligned_malloc(SBYTES+64,32);int64_t sc_l=0;
        for(int64_t klo=0;klo<=maxK;klo+=SBITS){
            int64_t khi=klo+SBITS-1;if(khi>maxK)khi=maxK;int64_t ws=khi-klo+1;int bu=(int)((ws+7)/8);
            {int po=(int)((klo/8)%tiles[0].lcm);int rem=bu,pos=0;int ch=tiles[0].lcm-po;if(ch>rem)ch=rem;
             memcpy(seg,tpat[0]+po,ch);pos+=ch;rem-=ch;
             while(rem>=tiles[0].lcm){memcpy(seg+pos,tpat[0],tiles[0].lcm);pos+=tiles[0].lcm;rem-=tiles[0].lcm;}
             if(rem>0)memcpy(seg+pos,tpat[0],rem);}
            for(int t=1;t<nTiles;t++)tile_and(seg,tpat[t],tiles[t].lcm,bu,klo);
            {const uint8_t*ptrs[200];for(int m=0;m<nWP;m++)ptrs[m]=wmat[m]+(int)((klo/8)%wPrimes[m]);
             int vl=bu&~31;for(int i=0;i<vl;i+=32){__m256i v=_mm256_load_si256((__m256i*)(seg+i));
                 for(int m=0;m<nWP;m++)v=_mm256_and_si256(v,_mm256_loadu_si256((__m256i*)(ptrs[m]+i)));
                 _mm256_store_si256((__m256i*)(seg+i),v);}
             for(int i=vl;i<bu;i++){uint8_t b=seg[i];for(int m=0;m<nWP;m++)b&=ptrs[m][i];seg[i]=b;}}
            for(int ti=0;ti<nTR;ti++){int p=TR[ti].P;int64_t vk=TR[ti].nK;if(vk>khi)continue;
                if(vk<klo){int64_t r=(klo-vk)%p;vk=r==0?klo:klo+p-r;}int64_t rk=vk-klo;
                for(;rk<ws;rk+=p)seg[rk>>3]&=~(1u<<(rk&7));TR[ti].nK=klo+rk;}
            int ex=(int)(bu*8-ws);if(ex>0)seg[bu-1]&=(uint8_t)((1u<<(8-ex))-1);
            if(klo==0){seg[0]&=~1u;
                for(int t=0;t<nTiles;t++)for(int ti=0;ti<tiles[t].np;ti++){int P=tiles[t].p[ti];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}
                for(int m=0;m<nWP;m++){int P=wPrimes[m];
                    if(((int64_t)P-S)%W210==0){int K=(int)((P-S)/W210);if(K>=0&&K<ws)seg[K>>3]|=(1u<<(K&7));}}}
            {int64_t vs0=(int64_t)S+klo*W210;int64_t ve0=(int64_t)S+khi*W210;
             if(vs0>7&&ve0<=limit){sc_l+=popcnt_avx2(seg,bu);}
             else{for(int64_t b=0;b<ws;b++)if(seg[b>>3]&(1u<<(b&7))){int64_t v=(int64_t)S+(klo+b)*W210;
                 if(v>7&&v<=limit)sc_l++;}}}}
        total+=sc_l;free(TR);_aligned_free(seg);
        for(int t=0;t<nTiles;t++)free(tpat[t]);for(int w=0;w<nWP;w++)_aligned_free(wmat[w]);}
    free(primes);return total;}

int main(void){
    int thr=1;
#ifdef _OPENMP
    thr=omp_get_max_threads();
#endif
    printf("================================================================\n");
    printf("  V3c (forbidden table + mirror kf) vs V3b (baseline)\n");
    printf("  Opts: #5 static, #6 algebraic kf, #7 forbidden[48][N]\n");
    printf("  Threads: %d\n",thr);
    printf("================================================================\n\n");
    printf("-- Validacao --\n");
    typedef struct{int64_t N;int64_t pi;const char*l;}Sc;
    Sc val[]={{10000000LL,664579LL,"10M"},{100000000LL,5761455LL,"100M"},{1000000000LL,50847534LL,"1B"}};
    for(int i=0;i<3;i++){int64_t rb=run_v3b(val[i].N);int64_t rc=run_v3c(val[i].N);
        printf("  %s: V3b=%lld V3c=%lld exp=%lld %s\n",val[i].l,(long long)rb,(long long)rc,(long long)val[i].pi,
            (rb==val[i].pi&&rc==val[i].pi)?"OK":"ERRO!");
        if(rb!=val[i].pi||rc!=val[i].pi){printf("ABORT\n");return 1;}}
    printf("\n");fflush(stdout);
    Sc scales[]={{1000000000LL,50847534LL,"1B"},{10000000000LL,455052511LL,"10B"},{100000000000LL,4118054813LL,"100B"}};
    printf("%-6s  %12s  %12s  %8s  %s\n","Scale","V3b","V3c(+opts)","Speedup","Status");
    printf("------  ------------  ------------  --------  ------\n");fflush(stdout);
    for(int s=0;s<3;s++){int64_t N=scales[s].N;
        run_v3b(10000000);run_v3c(10000000);
        double t0=wtime();int64_t rb=run_v3b(N);double tb=wtime()-t0;
        t0=wtime();int64_t rc=run_v3c(N);double tc=wtime()-t0;
        int ok=(rb==scales[s].pi&&rc==scales[s].pi);
        printf("%-6s  %11.3fs  %11.3fs  %6.2fx  %s\n",scales[s].l,tb,tc,tb/tc,ok?"OK":"ERRO");
        fflush(stdout);}
    printf("\n================================================================\n");return 0;}
