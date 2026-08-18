// MOTOR BINÁRIO v5 — Pre-Sieving por Projeção Combinada
// ============================================================
// IDEIA CENTRAL: Em vez de memset(0xFF) + tile_and(masks),
// precomputar uma fita-mestre com primos pequenos JÁ eliminados.
// Cada segmento inicia com memcpy(presieve) em vez de memset(0xFF).
//
// Isso substitui:
//   memset(sieve, 0xFF)     ← 1 write stream
//   tile_and(group_A)       ← 2 read + 1 write = 3 streams
//   tile_and(group_B)       ← 2 read + 1 write = 3 streams
//   TOTAL: 7 memory streams
//
// Por:
//   memcpy(presieve, sieve) ← 1 read + 1 write = 2 streams
//   TOTAL: 2 memory streams
//
// A fita-mestre tem tamanho LCM(primos_eliminados).
// É computada UMA vez e clonada em cada segmento com offset rotacional.
//
// g++ -O3 -march=native -std=c++17 -fopenmp motor_binario_v5.cpp -o motor_binario_v5.exe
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

// === PRE-SIEVE: Fita-Mestre ===
// Precomputa uma fita de LCM bytes com todos os primos ≤ max_p eliminados.
// A fita é periódica e pode ser clonada com offset rotacional.
struct PreSieve {
    vector<u8> pattern;
    u64 period;        // LCM = tamanho da fita
    u64 min_p2;        // menor p² dos primos incluídos
    vector<u64> primes; // quais primos estão incluídos
};

PreSieve build_presieve(const vector<u64>& primes) {
    PreSieve ps;
    ps.period = 1;
    ps.min_p2 = UINT64_MAX;
    for (u64 p : primes) {
        ps.period = ps.period / __gcd(ps.period, p) * p;
        ps.min_p2 = min(ps.min_p2, p * p);
    }
    ps.primes = primes;
    ps.pattern.assign(ps.period, 0xFF);
    // Aplicar cada primo
    for (u64 p : primes) {
        auto mask = make_mask(p);
        for (u64 i = 0; i < ps.period; i++)
            ps.pattern[i] &= mask[i % p];
    }
    return ps;
}

// Clonar presieve no sieve com offset rotacional
inline void clone_presieve(u8* __restrict__ sieve, u64 sz,
                           const u8* __restrict__ pattern, u64 period, u64 seg_byte) {
    u64 offset = seg_byte % period;
    u64 i = 0;
    // Phase 1: copy from offset to end of period
    u64 phase1 = min(period - offset, sz);
    memcpy(sieve, pattern + offset, phase1);
    i = phase1;
    // Phase 2: full copies
    while (i + period <= sz) {
        memcpy(sieve + i, pattern, period);
        i += period;
    }
    // Phase 3: tail
    if (i < sz) memcpy(sieve + i, pattern, sz - i);
}

// Tile AND para primos individuais (não incluídos no presieve)
inline void tile_and(u8*__restrict__ s,u64 sz,const u8*__restrict__ m,u64 ms,u64 off){
    u64 i=0,p1=min(ms-off,sz);
    for(u64 k=0;k<p1;k++)s[k]&=m[off+k]; i=p1;
    if(ms>=8){while(i+ms<=sz){u64 k=0;
        for(;k+8<=ms;k+=8)*(u64*)(s+i+k)&=*(const u64*)(m+k);
        for(;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    else{while(i+ms<=sz){for(u64 k=0;k<ms;k++)s[i+k]&=m[k];i+=ms;}}
    for(u64 k=0;i+k<sz;k++)s[i+k]&=m[k];
}

// Scatter
inline void scatter8(u8*__restrict__ s,u64 sz,const StampHit h[8],u64 p,u64 sb){
    u64 sm=sb%p;
    for(int i=0;i<8;i++){u64 o=h[i].byte_off;u8 m=h[i].clear_mask;
        u64 f=(o>=sm)?(o-sm):(o+p-sm);for(u64 pos=f;pos<sz;pos+=p)s[pos]&=m;}}

struct LargeStamp{u64 prime;StampHit hits[8];};

// === MOTOR v5 ===
u64 count_v5(u64 limit, int threads, u64 presieve_max, u64 tile_max) {
    if(limit<2)return 0;
    omp_set_num_threads(threads);
    auto t0=chrono::high_resolution_clock::now();

    u64 sq=(u64)sqrt((double)limit);
    vector<bool> ip(sq+1,true);ip[0]=ip[1]=false;vector<u64>bp;
    for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

    // Classificar primos em 3 camadas:
    // 1. presieve: primos ≤ presieve_max → fita-mestre (memcpy)
    // 2. tile: presieve_max < p ≤ tile_max → tile AND individual
    // 3. scatter: p > tile_max → scatter 8 hits
    vector<u64> ps_primes;
    vector<pair<u64,vector<u8>>> tile_masks;
    vector<LargeStamp> scatter_stamps;

    for(u64 p:bp){
        if(p<=5) continue;
        if(p<=presieve_max) ps_primes.push_back(p);
        else if(p<=tile_max) tile_masks.push_back({p, make_mask(p)});
        else{LargeStamp l;l.prime=p;compute_hits(p,l.hits);scatter_stamps.push_back(l);}
    }

    // Construir fita-mestre
    PreSieve ps = build_presieve(ps_primes);

    auto t_pre=chrono::high_resolution_clock::now();
    double precomp=chrono::duration<double>(t_pre-t0).count();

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

                // === ENGRENAGEM 1: Clonar fita-mestre ===
                // Substitui memset(0xFF) + tile_and(groups)
                auto tc0=chrono::high_resolution_clock::now();
                clone_presieve(sieve, sz, ps.pattern.data(), ps.period, sb);
                auto tc1=chrono::high_resolution_clock::now();
                clone_t+=chrono::duration<double>(tc1-tc0).count();

                // Limpar bit para 1 e restaurar primos do presieve
                if(sb==0){
                    sieve[0]&=0xFE; // 1 não é primo
                    // Restaurar os primos incluídos no presieve
                    // (a fita-mestre elimina p×1=p, mas p é primo!)
                    for(u64 p:ps.primes){
                        u64 byte_idx=p/30;
                        int bit=r2b[p%30];
                        if(byte_idx<sz && bit>=0)
                            sieve[byte_idx]|=(1u<<bit);
                    }
                }
                // Limpar além do limite
                if(en>limit){for(u64 b=max((u64)0,(limit-sn)/30);b<sz;b++){
                    u64 bn=sn+b*30;for(int bi=0;bi<8;bi++)
                        if(bn+RES[bi]>limit)sieve[b]&=~(1u<<bi);}}

                // === ENGRENAGEM 2: Tile masks individuais ===
                auto tt0=chrono::high_resolution_clock::now();
                for(auto&[p,mask]:tile_masks){
                    u64 p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb;
                        tile_and(sieve+pl,sz-pl,mask.data(),p,(sb+pl)%p);}
                    else tile_and(sieve,sz,mask.data(),p,sb%p);}
                auto tt1=chrono::high_resolution_clock::now();
                tile_t+=chrono::duration<double>(tt1-tt0).count();

                // === ENGRENAGEM 3: Scatter ===
                for(auto&l:scatter_stamps){
                    u64 p=l.prime,p2=p*p;if(p2>en)continue;
                    if(p2>sn){u64 pl=p2/30-sb,sm2=(sb+pl)%p;
                        for(int h=0;h<8;h++){u64 o=l.hits[h].byte_off;u8 m=l.hits[h].clear_mask;
                            u64 f=(o>=sm2)?(o-sm2):(o+p-sm2);
                            for(u64 pos=pl+f;pos<sz;pos+=p)sieve[pos]&=m;}}
                    else scatter8(sieve,sz,l.hits,p,sb);}
                auto ts1=chrono::high_resolution_clock::now();
                scat_t+=chrono::duration<double>(ts1-tt1).count();

                const u64*w=(const u64*)sieve;u64 nw=sz/8,c=0;
                for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
                for(u64 b=nw*8;b<sz;b++)c+=__builtin_popcount(sieve[b]);
                total+=c;
            }
        }
    }
    if(limit>=2)total++;if(limit>=3)total++;if(limit>=5)total++;
    double wall=chrono::duration<double>(chrono::high_resolution_clock::now()-t0).count();
    printf("  ps≤%llu tile≤%llu | presieve=%zuB | clone=%.4fs tile=%.4fs scat=%.4fs | Wall=%.4fs | %llu\n",
           (unsigned long long)presieve_max,(unsigned long long)tile_max,
           ps.pattern.size(),clone_t,tile_t,scat_t,wall,(unsigned long long)total);
    return total;
}

int main(){
    init_domain();
    printf("=== MOTOR BINARIO v5 — Pre-Sieving por Projecao ===\n\n");

    // Validação
    printf("[VALIDACAO]\n");
    struct{u64 l;u64 e;}T[]={{100,25},{1000,168},{10000,1229},{100000,9592},
        {1000000,78498},{10000000,664579},{100000000,5761455},{1000000000,50847534}};
    bool ok=true;
    for(auto&t:T){u64 g=count_v5(t.l,1,17,50);ok=ok&&(g==t.e);
        if(g!=t.e){printf("FAIL pi(%llu)=%llu exp %llu\n",
            (unsigned long long)t.l,(unsigned long long)g,(unsigned long long)t.e);break;}}
    if(!ok){printf("FALHOU\n");return 1;}
    printf("[OK]\n\n");

    u64 L9=1000000000ULL, L10=10000000000ULL;

    // === SWEEP: Quantos primos no presieve? ===
    printf("[SWEEP presieve depth — 10^9 ST]\n");
    printf("-- Baseline v4 (no presieve) --\n");
    count_v5(L9,1,5,50);  // presieve nenhum, tile até 50

    printf("\n-- presieve {7,11,13} tile {17..50} --\n");
    count_v5(L9,1,13,50);

    printf("-- presieve {7..17} tile {19..50} --\n");
    count_v5(L9,1,17,50);

    printf("-- presieve {7..19} tile {23..50} --\n");
    count_v5(L9,1,19,50);

    printf("-- presieve {7..23} tile {29..50} --\n");
    count_v5(L9,1,23,50);

    // LCM(7,11,13,17,19,23,29) = 223M bytes — testar se funciona
    printf("-- presieve {7..29} tile {31..50} --\n");
    count_v5(L9,1,29,50);

    // === SWEEP: Diferentes tile_max com melhor presieve ===
    printf("\n[SWEEP tile_max — 10^9 ST, presieve≤17]\n");
    count_v5(L9,1,17,50);
    count_v5(L9,1,17,100);
    count_v5(L9,1,17,200);

    // === Multi-thread best ===
    printf("\n[BEST-OF-3: 10^9 12T]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v5(L9,12,17,50);}

    printf("\n[BEST-OF-3: 10^10 ST]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v5(L10,1,17,50);}

    printf("\n[BEST-OF-3: 10^10 12T]\n");
    for(int r=0;r<3;r++){printf("Run%d:",r+1);count_v5(L10,12,17,50);}

    return 0;
}
