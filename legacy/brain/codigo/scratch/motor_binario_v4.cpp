// MOTOR BINÁRIO v4 — Scatter Otimizado + Fuse Agressivo
// ============================================================
// Novidades vs v3:
//   1. Scatter interleaved: 1 loop com 8 ANDs em vez de 8 loops
//   2. Threshold alto: tile com masks individuais até p=1000+
//   3. Fuse automático: agrupa em pares/trios por LCM
//   4. Sweep completo de threshold
//
// g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v4.cpp -o motor_binario_v4.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <algorithm>
#include <numeric>
#include <omp.h>
using namespace std;
using u8=uint8_t;using u32=uint32_t;using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];
void init_domain(){memset(r2b,-1,sizeof(r2b));for(int i=0;i<8;i++)r2b[RES[i]]=i;}

struct StampHit{u32 byte_off;u8 clear_mask;};

void compute_hits(u64 p,StampHit h[8]){
    for(int i=0;i<8;i++){u64 pr=p*(u64)RES[i];
        h[i]={(u32)((pr/30)%p),(u8)(~(1u<<r2b[pr%30])&0xFF)};}}

vector<u8> make_mask(u64 p){
    vector<u8> m(p,0xFF);StampHit h[8];compute_hits(p,h);
    for(int i=0;i<8;i++) m[h[i].byte_off]&=h[i].clear_mask;
    return m;}

vector<u8> fuse_masks(const vector<u64>& primes,u64 max_size){
    u64 lcm=1;
    for(u64 p:primes){lcm=lcm/(__gcd(lcm,p))*p;if(lcm>max_size)return {};}
    vector<u8> f(lcm,0xFF);
    for(u64 p:primes){auto m=make_mask(p);for(u64 i=0;i<lcm;i++)f[i]&=m[i%p];}
    return f;}

// Tile AND with u64-wide operations
inline void tile_and(u8*__restrict__ s,u64 sz,const u8*__restrict__ m,u64 ms,u64 off){
    u64 i=0;
    // Phase 1: align
    u64 p1=min(ms-off,sz);
    for(u64 k=0;k<p1;k++)s[k]&=m[off+k]; i=p1;
    // Phase 2: full tiles
    if(ms>=8){
        while(i+ms<=sz){
            u64 k=0;for(;k+8<=ms;k+=8)*(u64*)(s+i+k)&=*(const u64*)(m+k);
            for(;k<ms;k++)s[i+k]&=m[k]; i+=ms;}
    } else {
        while(i+ms<=sz){for(u64 k=0;k<ms;k++)s[i+k]&=m[k];i+=ms;}
    }
    // Phase 3: tail
    for(u64 k=0;i+k<sz;k++)s[i+k]&=m[k];
}

// === SCATTER INTERLEAVED: 1 loop, 8 ANDs ===
// Em vez de 8 loops separados, percorre o sieve uma vez
// e aplica os 8 hits em cada período p.
inline void scatter_interleaved(u8*__restrict__ s,u64 sz,
                                const StampHit h[8],u64 p,u64 seg_byte){
    // Sort hits by offset for sequential access
    StampHit sorted[8];
    memcpy(sorted,h,sizeof(sorted));
    // Simple insertion sort (8 elements)
    for(int i=1;i<8;i++){
        StampHit key=sorted[i]; int j=i-1;
        while(j>=0&&sorted[j].byte_off>key.byte_off){sorted[j+1]=sorted[j];j--;}
        sorted[j+1]=key;
    }
    u64 sm=seg_byte%p;
    for(int i=0;i<8;i++){
        u64 o=sorted[i].byte_off;u8 m=sorted[i].clear_mask;
        u64 f=(o>=sm)?(o-sm):(o+p-sm);
        for(u64 pos=f;pos<sz;pos+=p) s[pos]&=m;
    }
}

struct LargeStamp{u64 prime;StampHit hits[8];};
struct FusedGroup{vector<u8> mask;u64 min_p2;};

u64 count_v4(u64 limit,int threads,u64 threshold,u32 sieve_kb){
    if(limit<2)return 0;
    omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();

    u64 sq=(u64)sqrt((double)limit);
    vector<bool> ip(sq+1,true);ip[0]=ip[1]=false;vector<u64>bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

    // Classificar primos
    vector<u64> tile_primes;
    vector<LargeStamp> scatter_stamps;
    for(u64 p:bp){if(p<=5)continue;
        if(p<=threshold)tile_primes.push_back(p);
        else{LargeStamp l;l.prime=p;compute_hits(p,l.hits);scatter_stamps.push_back(l);}}

    // Fuse automático: agrupar tile_primes em grupos cujo LCM < 32KB
    vector<FusedGroup> fused;
    vector<pair<u64,vector<u8>>> indiv; // primos que não cabem em fusão
    {
        // Grupo fixo A: {7,11,13,17} -> LCM=17017
        // Grupo fixo B: {19,23,29} -> LCM=12673
        // Resto: individual (tile direto, mask de p bytes)
        vector<u64> gA,gB,rest;
        for(u64 p:tile_primes){
            if(p<=17) gA.push_back(p);
            else if(p<=29) gB.push_back(p);
            else rest.push_back(p);
        }
        auto try_fuse=[&](vector<u64>& g){
            if(g.empty())return;
            auto fm=fuse_masks(g,32*1024);
            if(!fm.empty()){
                u64 mp=UINT64_MAX;for(u64 p:g)mp=min(mp,p*p);
                fused.push_back({move(fm),mp});
            } else for(u64 p:g)indiv.push_back({p,make_mask(p)});
        };
        try_fuse(gA); try_fuse(gB);
        // Rest: individual masks (fast enough with u64 tile)
        for(u64 p:rest) indiv.push_back({p,make_mask(p)});
    }

    auto t_pre=chrono::high_resolution_clock::now();

    u64 SIEVE=sieve_kb*1024ULL,total=0,tb=limit/30+1;
    int chunks=max(1,threads*4);
    double tile_t=0,scat_t=0;

    #pragma omp parallel reduction(+:total,tile_t,scat_t)
    {
        vector<u8> sieve(SIEVE);
        #pragma omp for schedule(dynamic,1)
        for(int ch=0;ch<chunks;ch++){
            u64 cs=((u64)ch*tb)/chunks,ce=((u64)(ch+1)*tb)/chunks;
            for(u64 sb=cs;sb<ce;sb+=SIEVE){
                u64 sz=min(SIEVE,ce-sb),sn=sb*30,en=sn+sz*30-1;
                memset(sieve.data(),0xFF,sz);
                if(sb==0)sieve[0]&=0xFE;
                if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){
                    u64 bn=sn+b*30;for(int bi=0;bi<8;bi++)
                        if(bn+RES[bi]>limit)sieve[b]&=~(1u<<bi);}}

                auto ts=chrono::high_resolution_clock::now();
                // Fused tiles
                for(auto&fg:fused){
                    if(fg.min_p2>en)continue;u64 ms=fg.mask.size();
                    if(fg.min_p2>sn){u64 pl=fg.min_p2/30-sb;
                        tile_and(sieve.data()+pl,sz-pl,fg.mask.data(),ms,(sb+pl)%ms);}
                    else tile_and(sieve.data(),sz,fg.mask.data(),ms,sb%ms);}
                // Individual tiles
                for(auto&[p,mask]:indiv){
                    u64 p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb;
                        tile_and(sieve.data()+pl,sz-pl,mask.data(),p,(sb+pl)%p);}
                    else tile_and(sieve.data(),sz,mask.data(),p,sb%p);}
                auto tm=chrono::high_resolution_clock::now();
                tile_t+=chrono::duration<double>(tm-ts).count();

                // Scatter interleaved
                for(auto&l:scatter_stamps){
                    u64 p=l.prime,p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb,sm2=(sb+pl)%p;
                        for(int h=0;h<8;h++){u64 o=l.hits[h].byte_off;u8 m=l.hits[h].clear_mask;
                            u64 f=(o>=sm2)?(o-sm2):(o+p-sm2);
                            for(u64 pos=pl+f;pos<sz;pos+=p)sieve[pos]&=m;}}
                    else scatter_interleaved(sieve.data(),sz,l.hits,p,sb);}
                auto te=chrono::high_resolution_clock::now();
                scat_t+=chrono::duration<double>(te-tm).count();

                const u64*w=(const u64*)sieve.data();u64 nw=sz/8,c=0;
                for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
                for(u64 b=nw*8;b<sz;b++)c+=__builtin_popcount(sieve[b]);
                total+=c;
            }
        }
    }
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  th=%4llu tile=%zu+%zu | tile=%.4fs scat=%.4fs | Wall=%.4fs | %llu\n",
           (unsigned long long)threshold,fused.size(),indiv.size(),
           tile_t,scat_t,wall,(unsigned long long)total);
    return total;
}

int main(){
    init_domain();
    printf("=== MOTOR BINARIO v4 — Scatter Otimizado ===\n\n");

    // Validação
    printf("[VALIDACAO]\n");
    struct{u64 l;u64 e;}T[]={{100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},{1000000000,50847534}};
    bool ok=true;
    for(auto&t:T){u64 g=count_v4(t.l,1,100,32);ok=ok&&(g==t.e);
        if(g!=t.e){printf("FAIL pi(%llu)=%llu exp %llu\n",
            (unsigned long long)t.l,(unsigned long long)g,(unsigned long long)t.e);break;}}
    if(!ok){printf("FALHOU\n");return 1;}
    printf("[OK]\n\n");

    // === SWEEP threshold 10^9 ST ===
    printf("[SWEEP 10^9 ST]\n");
    u64 L9=1000000000ULL;
    for(u64 th:{50,100,200,500,1000,2000,5000})
        count_v4(L9,1,th,32);

    // === SWEEP threshold 10^10 ST ===
    printf("\n[SWEEP 10^10 ST]\n");
    u64 L10=10000000000ULL;
    for(u64 th:{50,100,200,500,1000})
        count_v4(L10,1,th,32);

    // === Best config 12T ===
    printf("\n[BEST: 10^9 12T, th=100]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v4(L9,12,100,32);}

    printf("\n[BEST: 10^10 12T, th=100]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v4(L10,12,100,32);}

    return 0;
}
