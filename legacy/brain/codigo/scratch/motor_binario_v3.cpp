// MOTOR BINÁRIO PURO v3 — Quatro Otimizações
// ============================================================
// 1. MASKS COMBINADAS: fundir primos pequenos em 1 mask AND
// 2. TILE LARGO: AND de 8 bytes (u64) por vez em vez de 1 byte
// 3. SEGMENTO L2: testar 256KB vs 32KB
// 4. TESTE P₄: mod 210 (6 bytes/ciclo) vs mod 30 (1 byte/ciclo)
//
// g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v3.cpp -o motor_binario_v3.exe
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
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];
void init_domain(){memset(r2b,-1,sizeof(r2b));for(int i=0;i<8;i++)r2b[RES[i]]=i;}

struct StampHit{u32 byte_off;u8 clear_mask;};

void compute_hits(u64 p,StampHit h[8]){
    for(int i=0;i<8;i++){u64 pr=p*(u64)RES[i];
        h[i]={(u32)((pr/30)%p),(u8)(~(1u<<r2b[pr%30])&0xFF)};}
}
// Precompute individual mask
vector<u8> make_mask(u64 p){
    vector<u8> m(p,0xFF); StampHit h[8]; compute_hits(p,h);
    for(int i=0;i<8;i++) m[h[i].byte_off]&=h[i].clear_mask;
    return m;
}

// === OTIMIZAÇÃO 1: Masks combinadas ===
// Funde vários primos numa única mask de LCM bytes.
// Um tile elimina TODOS esses primos de uma vez.
vector<u8> fuse_masks(const vector<u64>& primes){
    u64 lcm=1;
    for(u64 p:primes){lcm=lcm/(__gcd(lcm,p))*p; if(lcm>512*1024) return {};} // limite 512KB
    vector<u8> fused(lcm,0xFF);
    for(u64 p:primes){
        auto m=make_mask(p);
        // Tile individual mask across fused
        for(u64 i=0;i<lcm;i++) fused[i]&=m[i%p];
    }
    return fused;
}

// === OTIMIZAÇÃO 2: Tile largo (u64 AND) ===
inline void tile_and_wide(u8*__restrict__ sieve,u64 sz,
                          const u8*__restrict__ mask,u64 ms,u64 offset){
    // Phase 1: align to period start
    u64 i=0,j=offset;
    u64 phase1=min(ms-j,sz);
    for(u64 k=0;k<phase1;k++) sieve[k]&=mask[j+k];
    i=phase1;

    // Phase 2: full tiles with u64 AND when mask is large enough
    if(ms>=8){
        while(i+ms<=sz){
            u64 k=0;
            // u64 AND for bulk
            for(;k+8<=ms;k+=8){
                *(u64*)(sieve+i+k) &= *(const u64*)(mask+k);
            }
            // byte tail
            for(;k<ms;k++) sieve[i+k]&=mask[k];
            i+=ms;
        }
    } else {
        // Small mask: byte-by-byte
        while(i+ms<=sz) {
            for(u64 k=0;k<ms;k++) sieve[i+k]&=mask[k];
            i+=ms;
        }
    }
    // Phase 3: tail
    for(u64 k=0;i+k<sz;k++) sieve[i+k]&=mask[k];
}

// Scatter (unchanged from v2)
inline void scatter_hits(u8*__restrict__ s,u64 sz,const StampHit h[8],u64 p,u64 sb){
    u64 sm=sb%p;
    for(int i=0;i<8;i++){u64 o=h[i].byte_off;u8 m=h[i].clear_mask;
        u64 f=(o>=sm)?(o-sm):(o+p-sm);for(u64 pos=f;pos<sz;pos+=p)s[pos]&=m;}
}

struct LargeStamp{u64 prime;StampHit hits[8];};

// === MOTOR v3 ===
u64 count_primes_v3(u64 limit, int threads, u64 threshold,
                    u32 sieve_kb, bool use_fused){
    if(limit<2)return 0;
    omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();

    u64 sq=(u64)sqrt((double)limit);
    vector<bool> ip(sq+1,true); ip[0]=ip[1]=false; vector<u64> bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

    // Separar primos
    vector<u64> small_primes, medium_primes;
    vector<LargeStamp> large_stamps;
    for(u64 p:bp){
        if(p<=5)continue;
        if(p<=threshold) small_primes.push_back(p);
        else{LargeStamp l;l.prime=p;compute_hits(p,l.hits);large_stamps.push_back(l);}
    }

    // OTIMIZAÇÃO 1: Tentar fundir primos pequenos em grupos
    struct FusedGroup{ vector<u8> mask; u64 min_p2; };
    vector<FusedGroup> fused_groups;
    vector<pair<u64,vector<u8>>> individual_masks; // fallback

    if(use_fused && !small_primes.empty()){
        // Grupo A: {7,11,13,17} -> LCM=17017 bytes (~16.6KB)
        // Grupo B: {19,23,29} -> LCM=12673 bytes (~12.4KB)
        // Grupo C: {31,37,41,43,47} -> individual (LCM too large)
        vector<vector<u64>> groups;
        vector<u64> gA,gB,gC;
        for(u64 p:small_primes){
            if(p<=17) gA.push_back(p);
            else if(p<=29) gB.push_back(p);
            else gC.push_back(p);
        }
        if(!gA.empty()) groups.push_back(gA);
        if(!gB.empty()) groups.push_back(gB);
        // gC: try pairs
        for(size_t i=0;i<gC.size();i+=2){
            if(i+1<gC.size()){
                vector<u64> pair={gC[i],gC[i+1]};
                u64 lcm=pair[0]/(__gcd(pair[0],pair[1]))*pair[1];
                if(lcm<=sieve_kb*1024) groups.push_back(pair);
                else{individual_masks.push_back({gC[i],make_mask(gC[i])});
                     individual_masks.push_back({gC[i+1],make_mask(gC[i+1])});}
            } else individual_masks.push_back({gC[i],make_mask(gC[i])});
        }

        for(auto&g:groups){
            auto fm=fuse_masks(g);
            if(!fm.empty()){
                u64 minp2=UINT64_MAX; for(u64 p:g) minp2=min(minp2,p*p);
                fused_groups.push_back({move(fm),minp2});
            } else {
                for(u64 p:g) individual_masks.push_back({p,make_mask(p)});
            }
        }
    } else {
        for(u64 p:small_primes) individual_masks.push_back({p,make_mask(p)});
    }

    auto t_pre=chrono::high_resolution_clock::now();
    double precomp_s=chrono::duration<double>(t_pre-t0).count();

    u64 SIEVE_SIZE=sieve_kb*1024;
    u64 total=0,tb=limit/30+1;
    int chunks=max(1,threads*4);
    double tile_t=0,scatter_t=0;

    #pragma omp parallel reduction(+:total,tile_t,scatter_t)
    {
        vector<u8> sieve(SIEVE_SIZE);

        #pragma omp for schedule(dynamic,1)
        for(int ch=0;ch<chunks;ch++){
            u64 cs=((u64)ch*tb)/chunks, ce=((u64)(ch+1)*tb)/chunks;
            for(u64 sb=cs;sb<ce;sb+=SIEVE_SIZE){
                u64 sz=min(SIEVE_SIZE,ce-sb),sn=sb*30,en=sn+sz*30-1;
                memset(sieve.data(),0xFF,sz);
                if(sb==0)sieve[0]&=0xFE;
                if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){
                    u64 bn=sn+b*30;for(int bi=0;bi<8;bi++)
                        if(bn+RES[bi]>limit)sieve[b]&=~(1u<<bi);}}

                auto ts=chrono::high_resolution_clock::now();

                // Fused groups (1 tile = multiple primes)
                for(auto&fg:fused_groups){
                    if(fg.min_p2>en)continue;
                    u64 ms=fg.mask.size();
                    if(fg.min_p2>sn){
                        u64 pl=fg.min_p2/30-sb;
                        tile_and_wide(sieve.data()+pl,sz-pl,fg.mask.data(),ms,(sb+pl)%ms);
                    } else {
                        tile_and_wide(sieve.data(),sz,fg.mask.data(),ms,sb%ms);
                    }
                }
                // Individual small masks
                for(auto&[p,mask]:individual_masks){
                    u64 p2=p*p; if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb;
                        tile_and_wide(sieve.data()+pl,sz-pl,mask.data(),p,(sb+pl)%p);}
                    else tile_and_wide(sieve.data(),sz,mask.data(),p,sb%p);
                }

                auto tm=chrono::high_resolution_clock::now();
                tile_t+=chrono::duration<double>(tm-ts).count();

                // Scatter large primes
                for(auto&l:large_stamps){
                    u64 p=l.prime,p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb,sm2=(sb+pl)%p;
                        for(int h=0;h<8;h++){u64 o=l.hits[h].byte_off;u8 m=l.hits[h].clear_mask;
                            u64 f=(o>=sm2)?(o-sm2):(o+p-sm2);
                            for(u64 pos=pl+f;pos<sz;pos+=p)sieve[pos]&=m;}}
                    else scatter_hits(sieve.data(),sz,l.hits,p,sb);
                }
                auto te=chrono::high_resolution_clock::now();
                scatter_t+=chrono::duration<double>(te-tm).count();

                const u64*w=(const u64*)sieve.data();u64 nw=sz/8,c=0;
                for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
                for(u64 b=nw*8;b<sz;b++)c+=__builtin_popcount(sieve[b]);
                total+=c;
            }
        }
    }
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  Sieve=%uKB fused=%s th=%llu | tile=%.4fs scat=%.4fs | Wall=%.4fs | %llu %s\n",
           sieve_kb,use_fused?"YES":"NO",(unsigned long long)threshold,
           tile_t,scatter_t,wall,(unsigned long long)total,
           total==(limit>=1000000000ULL?(limit>=10000000000ULL?455052511ULL:50847534ULL):0)?"OK":"??");
    return total;
}

int main(){
    init_domain();
    printf("=== MOTOR BINARIO v3 — Sweep de Otimizacoes ===\n\n");

    // Validação rápida
    printf("[VALIDACAO]\n");
    struct{u64 l;u64 e;}T[]={{100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},{1000000000,50847534}};
    bool ok=true;
    for(auto&t:T){
        u64 got=count_primes_v3(t.l,1,50,32,true);
        ok=ok&&(got==t.e);
        if(got!=t.e){printf("  FAIL pi(%llu)=%llu expected %llu\n",
            (unsigned long long)t.l,(unsigned long long)got,(unsigned long long)t.e);break;}
    }
    if(!ok){printf("VALIDACAO FALHOU\n");return 1;}
    printf("[OK]\n\n");

    // === SWEEP 10^9 single-thread ===
    printf("[SWEEP 10^9 ST — encontrar melhor combinacao]\n");
    u64 L9=1000000000ULL;

    printf("\n-- v2 baseline (no fuse, 32KB, th=50) --\n");
    count_primes_v3(L9,1,50,32,false);

    printf("\n-- Fused masks, 32KB, th=50 --\n");
    count_primes_v3(L9,1,50,32,true);

    printf("\n-- Fused masks, L2=256KB, th=50 --\n");
    count_primes_v3(L9,1,50,256,true);

    printf("\n-- Fused masks, L2=128KB, th=50 --\n");
    count_primes_v3(L9,1,50,128,true);

    printf("\n-- Fused, 32KB, th=100 (mais primos no tile) --\n");
    count_primes_v3(L9,1,100,32,true);

    printf("\n-- Fused, 256KB, th=100 --\n");
    count_primes_v3(L9,1,100,256,true);

    // === Best config multi-thread ===
    printf("\n\n[BEST-OF-3: 10^9 12T]\n");
    for(int r=0;r<3;r++){printf("Run %d: ",r+1);count_primes_v3(L9,12,50,32,true);}

    printf("\n[BEST-OF-3: 10^10 12T]\n");
    u64 L10=10000000000ULL;
    for(int r=0;r<3;r++){printf("Run %d: ",r+1);count_primes_v3(L10,12,50,32,true);}

    printf("\n[BEST-OF-3: 10^10 ST]\n");
    for(int r=0;r<3;r++){printf("Run %d: ",r+1);count_primes_v3(L10,1,50,32,true);}

    return 0;
}
