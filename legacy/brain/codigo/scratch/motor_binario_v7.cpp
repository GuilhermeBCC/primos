// MOTOR BINÁRIO v7 — Best-of-Breed + Escalabilidade Fractal
// Combina: presieve≤17 (memcpy) + fused{19,23,29} + tile{31..97} + scatter{>97}
// g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v7.cpp -o motor_binario_v7.exe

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

struct Hit{u32 off;u8 mask;};
void get_hits(u64 p,Hit h[8]){
    for(int i=0;i<8;i++){u64 pr=p*(u64)RES[i];
        h[i]={(u32)((pr/30)%p),(u8)(~(1u<<r2b[pr%30])&0xFF)};}}

vector<u8> make_mask(u64 p){
    vector<u8> m(p,0xFF);Hit h[8];get_hits(p,h);
    for(int i=0;i<8;i++) m[h[i].off]&=h[i].mask;
    return m;}

// Fuse multiple primes into one mask
vector<u8> fuse(const vector<u64>& ps,u64 maxsz){
    u64 lcm=1;for(u64 p:ps){lcm=lcm/__gcd(lcm,p)*p;if(lcm>maxsz)return {};}
    vector<u8> f(lcm,0xFF);
    for(u64 p:ps){auto m=make_mask(p);for(u64 i=0;i<lcm;i++)f[i]&=m[i%p];}
    return f;}

inline void tile(u8*s,u64 sz,const u8*m,u64 ms,u64 off){
    u64 i=0,p1=min(ms-off,sz);
    for(u64 k=0;k<p1;k++)s[k]&=m[off+k];i=p1;
    if(ms>=8){while(i+ms<=sz){u64 k=0;
        for(;k+8<=ms;k+=8)*(u64*)(s+i+k)&=*(const u64*)(m+k);
        for(;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    else{while(i+ms<=sz){for(u64 k=0;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    for(u64 k=0;i+k<sz;k++)s[i+k]&=m[k];}

inline void scatter(u8*s,u64 sz,const Hit h[8],u64 p,u64 sb){
    u64 sm=sb%p;
    for(int i=0;i<8;i++){u64 o=h[i].off;u8 m=h[i].mask;
        u64 f=(o>=sm)?(o-sm):(o+p-sm);for(u64 pos=f;pos<sz;pos+=p)s[pos]&=m;}}

struct Stamp{u64 prime;Hit hits[8];};

u64 sieve_v7(u64 limit,int threads){
    if(limit<2)return 0;
    omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();

    u64 sq=(u64)sqrt((double)limit);
    vector<bool>ip(sq+1,true);ip[0]=ip[1]=false;vector<u64>bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

    // Layer 1: Presieve ≤17 (17,017 bytes, L1-resident)
    vector<u64> ps_primes;
    for(u64 p:bp) if(p>=7&&p<=17) ps_primes.push_back(p);
    u64 ps_period=1;
    for(u64 p:ps_primes) ps_period=ps_period/__gcd(ps_period,p)*p;
    vector<u8> presieve(ps_period,0xFF);
    for(u64 p:ps_primes){auto m=make_mask(p);for(u64 i=0;i<ps_period;i++)presieve[i]&=m[i%p];}

    // Layer 2: Fused {19,23,29} (12,673 bytes)
    vector<u64> fuse_primes;
    for(u64 p:bp) if(p>=19&&p<=29) fuse_primes.push_back(p);
    auto fused_mask=fuse(fuse_primes,32768);
    u64 fused_sz=fused_mask.size();
    u64 fused_min_p2=19ULL*19;

    // Layer 3: Individual tile {31..97}
    vector<pair<u64,vector<u8>>> tiles;
    for(u64 p:bp) if(p>=31&&p<=97) tiles.push_back({p,make_mask(p)});

    // Layer 4: Scatter {>97}
    vector<Stamp> stamps;
    for(u64 p:bp){if(p<=97||p<=5)continue;
        Stamp s;s.prime=p;get_hits(p,s.hits);stamps.push_back(s);}

    const u32 SEG=32768;
    u64 total=0,tb=limit/30+1;
    int chunks=max(1,threads*4);
    double t_clone=0,t_tile=0,t_scat=0;

    #pragma omp parallel reduction(+:total,t_clone,t_tile,t_scat)
    {
        u8 sieve[SEG];
        #pragma omp for schedule(dynamic,1)
        for(int ch=0;ch<chunks;ch++){
            u64 cs=((u64)ch*tb)/chunks,ce=((u64)(ch+1)*tb)/chunks;
            for(u64 sb=cs;sb<ce;sb+=SEG){
                u64 sz=min((u64)SEG,ce-sb),sn=sb*30,en=sn+sz*30-1;

                // L1: Clone presieve
                auto c0=chrono::high_resolution_clock::now();
                {u64 off=sb%ps_period,i=0,p1=min(ps_period-off,sz);
                 memcpy(sieve,presieve.data()+off,p1);i=p1;
                 while(i+ps_period<=sz){memcpy(sieve+i,presieve.data(),ps_period);i+=ps_period;}
                 if(i<sz)memcpy(sieve+i,presieve.data(),sz-i);}
                if(sb==0){sieve[0]&=0xFE;
                    for(u64 p:ps_primes){u64 bi=p/30;int bt=r2b[p%30];
                        if(bi<sz&&bt>=0)sieve[bi]|=(1u<<bt);}}
                if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){
                    u64 bn=sn+b*30;for(int bi=0;bi<8;bi++)
                        if(bn+RES[bi]>limit)sieve[b]&=~(1u<<bi);}}

                // L2: Fused tile {19,23,29}
                auto c1=chrono::high_resolution_clock::now();
                t_clone+=chrono::duration<double>(c1-c0).count();
                if(fused_min_p2<=en){
                    if(fused_min_p2>sn){u64 pl=fused_min_p2/30-sb;
                        tile(sieve+pl,sz-pl,fused_mask.data(),fused_sz,(sb+pl)%fused_sz);}
                    else tile(sieve,sz,fused_mask.data(),fused_sz,sb%fused_sz);}
                // L3: Individual tiles {31..97}
                for(auto&[p,m]:tiles){u64 p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb;tile(sieve+pl,sz-pl,m.data(),p,(sb+pl)%p);}
                    else tile(sieve,sz,m.data(),p,sb%p);}
                auto c2=chrono::high_resolution_clock::now();
                t_tile+=chrono::duration<double>(c2-c1).count();

                // L4: Scatter {>97}
                for(auto&st:stamps){u64 p=st.prime,p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb,sm2=(sb+pl)%p;
                        for(int h=0;h<8;h++){u64 o=st.hits[h].off;u8 m=st.hits[h].mask;
                            u64 f=(o>=sm2)?(o-sm2):(o+p-sm2);
                            for(u64 pos=pl+f;pos<sz;pos+=p)sieve[pos]&=m;}}
                    else scatter(sieve,sz,st.hits,p,sb);}
                auto c3=chrono::high_resolution_clock::now();
                t_scat+=chrono::duration<double>(c3-c2).count();

                const u64*w=(const u64*)sieve;u64 nw=sz/8,c=0;
                for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
                for(u64 b=nw*8;b<sz;b++)c+=__builtin_popcount(sieve[b]);
                total+=c;
            }}}
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  clone=%.4f tile=%.4f scat=%.4f | Wall=%.4fs | %llu\n",
           t_clone,t_tile,t_scat,wall,(unsigned long long)total);
    return total;
}

int main(){
    init_domain();
    printf("=== MOTOR BINARIO v7 — Best-of-Breed ===\n");
    printf("Presieve{7..17} + Fused{19,23,29} + Tile{31..97} + Scatter{>97}\n\n");

    printf("[VALIDACAO]\n");
    struct{u64 l;u64 e;}T[]={{100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},{1000000000,50847534}};
    bool ok=true;
    for(auto&t:T){u64 g=sieve_v7(t.l,1);ok=ok&&(g==t.e);
        if(g!=t.e){printf("FAIL pi(%llu)=%llu exp %llu\n",
            (unsigned long long)t.l,(unsigned long long)g,(unsigned long long)t.e);break;}}
    if(!ok)return 1;
    printf("[OK]\n\n");

    u64 L9=1000000000ULL,L10=10000000000ULL;
    printf("[BEST-OF-3: 10^9 ST]\n");
    for(int r=0;r<3;r++){printf("R%d:",r+1);sieve_v7(L9,1);}
    printf("\n[BEST-OF-3: 10^9 12T]\n");
    for(int r=0;r<3;r++){printf("R%d:",r+1);sieve_v7(L9,12);}
    printf("\n[BEST-OF-3: 10^10 ST]\n");
    for(int r=0;r<3;r++){printf("R%d:",r+1);sieve_v7(L10,1);}
    printf("\n[BEST-OF-3: 10^10 12T]\n");
    for(int r=0;r<3;r++){printf("R%d:",r+1);sieve_v7(L10,12);}
    return 0;
}
