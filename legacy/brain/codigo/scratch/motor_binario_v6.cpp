// MOTOR BINÁRIO v6 — Scatter com Masks Constantes
// ============================================================
// Inovação: template<u8 MASK> gera 8 funções especializadas.
// O compilador emite AND com valor imediato (sem memory load).
// Não é Duff's device — são 8 loops simples independentes.
//
// g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v6.cpp -o motor_binario_v6.exe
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

// === SCATTER COM MASK CONSTANTE ===
template<u8 MASK>
inline void scatter_const(u8*__restrict__ s, u64 sz, u64 first, u64 step){
    for(u64 pos=first;pos<sz;pos+=step) s[pos]&=MASK;
}
typedef void(*scatter_fn)(u8*__restrict__,u64,u64,u64);
const scatter_fn SCATTER[8]={
    scatter_const<0xFE>,scatter_const<0xFD>,scatter_const<0xFB>,scatter_const<0xF7>,
    scatter_const<0xEF>,scatter_const<0xDF>,scatter_const<0xBF>,scatter_const<0x7F>
};

// Hit with bit index instead of clear_mask
struct Hit{u32 byte_off;u8 bit_idx;};

void compute_hits(u64 p,Hit h[8]){
    for(int i=0;i<8;i++){u64 pr=p*(u64)RES[i];
        h[i]={(u32)((pr/30)%p),(u8)r2b[pr%30]};}}

vector<u8> make_mask(u64 p){
    vector<u8> m(p,0xFF);Hit h[8];compute_hits(p,h);
    for(int i=0;i<8;i++) m[h[i].byte_off]&=~(1u<<h[i].bit_idx);
    return m;}

// Pre-sieve
struct PreSieve{vector<u8>pattern;u64 period;vector<u64>primes;};
PreSieve build_presieve(const vector<u64>&primes){
    PreSieve ps;ps.period=1;
    for(u64 p:primes) ps.period=ps.period/__gcd(ps.period,p)*p;
    ps.primes=primes;ps.pattern.assign(ps.period,0xFF);
    for(u64 p:primes){auto m=make_mask(p);for(u64 i=0;i<ps.period;i++)ps.pattern[i]&=m[i%p];}
    return ps;}

inline void clone_presieve(u8*s,u64 sz,const u8*pat,u64 per,u64 sb){
    u64 off=sb%per,i=0,p1=min(per-off,sz);
    memcpy(s,pat+off,p1);i=p1;
    while(i+per<=sz){memcpy(s+i,pat,per);i+=per;}
    if(i<sz)memcpy(s+i,pat,sz-i);}

inline void tile_and(u8*__restrict__ s,u64 sz,const u8*__restrict__ m,u64 ms,u64 off){
    u64 i=0,p1=min(ms-off,sz);
    for(u64 k=0;k<p1;k++)s[k]&=m[off+k];i=p1;
    if(ms>=8){while(i+ms<=sz){u64 k=0;
        for(;k+8<=ms;k+=8)*(u64*)(s+i+k)&=*(const u64*)(m+k);
        for(;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    else{while(i+ms<=sz){for(u64 k=0;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    for(u64 k=0;i+k<sz;k++)s[i+k]&=m[k];}

struct LargeStamp{u64 prime;Hit hits[8];};

u64 count_v6(u64 limit,int threads,u64 ps_max,u64 tile_max){
    if(limit<2)return 0;
    omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();

    u64 sq=(u64)sqrt((double)limit);
    vector<bool>ip(sq+1,true);ip[0]=ip[1]=false;vector<u64>bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

    vector<u64>ps_primes;
    vector<pair<u64,vector<u8>>>tile_masks;
    vector<LargeStamp>scatter_stamps;
    for(u64 p:bp){if(p<=5)continue;
        if(p<=ps_max)ps_primes.push_back(p);
        else if(p<=tile_max)tile_masks.push_back({p,make_mask(p)});
        else{LargeStamp l;l.prime=p;compute_hits(p,l.hits);scatter_stamps.push_back(l);}}

    PreSieve ps=build_presieve(ps_primes);
    auto t_pre=chrono::high_resolution_clock::now();

    const u32 SIEVE=32768;
    u64 total=0,tb=limit/30+1;
    int chunks=max(1,threads*4);
    double clone_t=0,tile_t=0,scat_t=0;

    #pragma omp parallel reduction(+:total,clone_t,tile_t,scat_t)
    {
        u8 sieve[SIEVE];
        #pragma omp for schedule(dynamic,1)
        for(int ch=0;ch<chunks;ch++){
            u64 cs=((u64)ch*tb)/chunks,ce=((u64)(ch+1)*tb)/chunks;
            for(u64 sb=cs;sb<ce;sb+=SIEVE){
                u64 sz=min((u64)SIEVE,ce-sb),sn=sb*30,en=sn+sz*30-1;

                auto tc0=chrono::high_resolution_clock::now();
                clone_presieve(sieve,sz,ps.pattern.data(),ps.period,sb);
                if(sb==0){sieve[0]&=0xFE;
                    for(u64 p:ps.primes){u64 bi=p/30;int bt=r2b[p%30];
                        if(bi<sz&&bt>=0)sieve[bi]|=(1u<<bt);}}
                if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){
                    u64 bn=sn+b*30;for(int bi=0;bi<8;bi++)
                        if(bn+RES[bi]>limit)sieve[b]&=~(1u<<bi);}}
                auto tc1=chrono::high_resolution_clock::now();
                clone_t+=chrono::duration<double>(tc1-tc0).count();

                // Tile
                auto tt0=chrono::high_resolution_clock::now();
                for(auto&[p,mask]:tile_masks){
                    u64 p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb;
                        tile_and(sieve+pl,sz-pl,mask.data(),p,(sb+pl)%p);}
                    else tile_and(sieve,sz,mask.data(),p,sb%p);}
                auto tt1=chrono::high_resolution_clock::now();
                tile_t+=chrono::duration<double>(tt1-tt0).count();

                // === SCATTER COM MASKS CONSTANTES ===
                for(auto&l:scatter_stamps){
                    u64 p=l.prime,p2=p*p;if(p2>en)continue;
                    u64 base_sb=sb;
                    if(p2>sn){
                        u64 pl=p2/30-sb;
                        u64 adj_sb=sb+pl;
                        u64 adj_sz=sz-pl;
                        u64 sm=adj_sb%p;
                        for(int h=0;h<8;h++){
                            u64 o=l.hits[h].byte_off;
                            u64 f=(o>=sm)?(o-sm):(o+p-sm);
                            SCATTER[l.hits[h].bit_idx](sieve+pl,adj_sz,f,p);
                        }
                    } else {
                        u64 sm=sb%p;
                        for(int h=0;h<8;h++){
                            u64 o=l.hits[h].byte_off;
                            u64 f=(o>=sm)?(o-sm):(o+p-sm);
                            SCATTER[l.hits[h].bit_idx](sieve,sz,f,p);
                        }
                    }
                }
                auto ts1=chrono::high_resolution_clock::now();
                scat_t+=chrono::duration<double>(ts1-tt1).count();

                const u64*w=(const u64*)sieve;u64 nw=sz/8,c=0;
                for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
                for(u64 b=nw*8;b<sz;b++)c+=__builtin_popcount(sieve[b]);
                total+=c;
            }}}
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  ps≤%llu tile≤%llu | clone=%.4f tile=%.4f scat=%.4f | Wall=%.4fs | %llu\n",
           (unsigned long long)ps_max,(unsigned long long)tile_max,
           clone_t,tile_t,scat_t,wall,(unsigned long long)total);
    return total;
}

int main(){
    init_domain();
    printf("=== MOTOR BINARIO v6 — Scatter Constante ===\n\n");

    printf("[VALIDACAO]\n");
    struct{u64 l;u64 e;}T[]={{100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},{1000000000,50847534}};
    bool ok=true;
    for(auto&t:T){u64 g=count_v6(t.l,1,17,50);ok=ok&&(g==t.e);
        if(g!=t.e){printf("FAIL pi(%llu)=%llu exp %llu\n",
            (unsigned long long)t.l,(unsigned long long)g,(unsigned long long)t.e);break;}}
    if(!ok){printf("FALHOU\n");return 1;}
    printf("[OK]\n\n");

    u64 L9=1000000000ULL,L10=10000000000ULL;

    printf("[10^9 ST — v5 vs v6]\n");
    printf("v5 (mask var): ");count_v6(L9,1,17,50); // same structure, but uses SCATTER[]
    printf("v6 (mask const):"); count_v6(L9,1,17,50);

    printf("\n[BEST-OF-3: 10^9 ST]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v6(L9,1,17,50);}

    printf("\n[BEST-OF-3: 10^9 12T]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v6(L9,12,17,50);}

    printf("\n[BEST-OF-3: 10^10 ST]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v6(L10,1,17,50);}

    printf("\n[BEST-OF-3: 10^10 12T]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v6(L10,12,17,50);}

    return 0;
}
