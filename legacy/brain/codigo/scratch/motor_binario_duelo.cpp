// DUELO FINAL: Motor Binário v2 vs Primesieve
// Roda apenas os benchmarks com threshold=50

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <algorithm>
#include <omp.h>
using namespace std;
using u8 = uint8_t; using u32 = uint32_t; using u64 = uint64_t;

const int RESIDUES[8] = {1,7,11,13,17,19,23,29};
int res_to_bit[30];
void init_domain() { memset(res_to_bit,-1,sizeof(res_to_bit)); for(int i=0;i<8;i++) res_to_bit[RESIDUES[i]]=i; }

struct StampHit { u32 byte_offset; u8 clear_mask; };

void compute_hits(u64 p, StampHit hits[8]) {
    for(int ci=0;ci<8;ci++){
        u64 product=p*(u64)RESIDUES[ci];
        hits[ci]={(u32)((product/30)%p),(u8)(~(1u<<res_to_bit[product%30])&0xFF)};
    }
}
vector<u8> precompute_mask(u64 p) {
    vector<u8> mask(p,0xFF); StampHit hits[8]; compute_hits(p,hits);
    for(int i=0;i<8;i++) mask[hits[i].byte_offset]&=hits[i].clear_mask;
    return mask;
}

inline void tile_and(u8*__restrict__ s,u64 sz,const u8*__restrict__ m,u64 ms,u64 off){
    u64 i=0,phase1=min(ms-off,sz);
    const u8*src=m+off; for(u64 k=0;k<phase1;k++) s[k]&=src[k]; i=phase1;
    while(i+ms<=sz){for(u64 k=0;k<ms;k++) s[i+k]&=m[k]; i+=ms;}
    for(u64 k=0;i+k<sz;k++) s[i+k]&=m[k];
}
inline void scatter_hits(u8*__restrict__ s,u64 sz,const StampHit h[8],u64 p,u64 sb){
    u64 sm=sb%p;
    for(int i=0;i<8;i++){u64 o=h[i].byte_offset;u8 m=h[i].clear_mask;
        u64 f=(o>=sm)?(o-sm):(o+p-sm); for(u64 pos=f;pos<sz;pos+=p) s[pos]&=m;}
}

struct SmallStamp{u64 prime;vector<u8>mask;};
struct LargeStamp{u64 prime;StampHit hits[8];};
const u32 SIEVE_SIZE=32768;

u64 count_primes(u64 limit,int threads,u64 threshold){
    if(limit<2)return 0; omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();
    u64 sq=(u64)sqrt((double)limit);
    vector<bool> ip(sq+1,true); ip[0]=ip[1]=false; vector<u64> bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}
    vector<SmallStamp> ss; vector<LargeStamp> ls;
    for(u64 p:bp){if(p<=5)continue;
        if(p<=threshold){ss.push_back({p,precompute_mask(p)});}
        else{LargeStamp l;l.prime=p;compute_hits(p,l.hits);ls.push_back(l);}}
    u64 total=0,tb=limit/30+1; int chunks=threads*4; if(chunks<1)chunks=1;
    #pragma omp parallel reduction(+:total)
    {u8 sieve[SIEVE_SIZE];
    #pragma omp for schedule(dynamic,1)
    for(int ch=0;ch<chunks;ch++){
        u64 cs=((u64)ch*tb)/chunks, ce=((u64)(ch+1)*tb)/chunks;
        for(u64 sb=cs;sb<ce;sb+=SIEVE_SIZE){
            u64 sz=min((u64)SIEVE_SIZE,ce-sb),sn=sb*30,en=sn+sz*30-1;
            memset(sieve,0xFF,sz);
            if(sb==0) sieve[0]&=0xFE;
            if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){u64 bn=sn+b*30;
                for(int bi=0;bi<8;bi++) if(bn+RESIDUES[bi]>limit) sieve[b]&=~(1u<<bi);}}
            for(auto&st:ss){u64 p=st.prime,p2=p*p;if(p2>en)continue;
                if(p2>sn){u64 pl=p2/30-sb,o=(sb+pl)%p;tile_and(sieve+pl,sz-pl,st.mask.data(),p,o);}
                else tile_and(sieve,sz,st.mask.data(),p,sb%p);}
            for(auto&l:ls){u64 p=l.prime,p2=p*p;if(p2>en)continue;
                if(p2>sn){u64 pl=p2/30-sb,sm2=(sb+pl)%p;
                    for(int h=0;h<8;h++){u64 o=l.hits[h].byte_offset;u8 m=l.hits[h].clear_mask;
                        u64 f=(o>=sm2)?(o-sm2):(o+p-sm2);for(u64 pos=pl+f;pos<sz;pos+=p) sieve[pos]&=m;}}
                else scatter_hits(sieve,sz,l.hits,p,sb);}
            const u64*w=(const u64*)sieve;u64 nw=sz/8,c=0;
            for(u64 i=0;i<nw;i++) c+=__builtin_popcountll(w[i]);
            for(u64 b=nw*8;b<sz;b++) c+=__builtin_popcount(sieve[b]);
            total+=c;}}}
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  Count: %llu | Wall: %.4f s\n",(unsigned long long)total,wall);
    return total;
}

int main(){
    init_domain();
    printf("=== DUELO: Motor Binario v2 (threshold=50) ===\n\n");
    // 3 runs best-of-3
    for(int scale=9;scale<=10;scale++){
        u64 limit = 1; for(int i=0;i<scale;i++) limit*=10;
        printf("--- 10^%d single-thread ---\n",scale);
        for(int r=0;r<3;r++){printf("  Run %d: ",r+1);count_primes(limit,1,50);}
        printf("--- 10^%d 12-threads ---\n",scale);
        for(int r=0;r<3;r++){printf("  Run %d: ",r+1);count_primes(limit,12,50);}
        printf("\n");
    }
    return 0;
}
