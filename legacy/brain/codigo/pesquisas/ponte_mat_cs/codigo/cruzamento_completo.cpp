// CRUZAMENTO COMPLETO: ZQ2 + ZQ3 + C02 + C09
// ============================================================
// ZQ2: Gaps e variância em streaming (escalar além de P₁₀)
// ZQ3: Mertens via tempo de scatter
// C09: Primeiro lixo em cada nível de fita
// C02: Portais de conjugação nos hits das masks
//
// g++ -O3 -march=native -std=c++17 -fopenmp cruzamento_completo.cpp -o cruzamento_completo.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <algorithm>
#include <numeric>
#include <map>
#include <set>
#include <omp.h>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];
void init_domain(){memset(r2b,-1,sizeof(r2b));for(int i=0;i<8;i++)r2b[RES[i]]=i;}

struct Hit{u32 off;u8 bit;};
void get_hits(u64 p,Hit h[8]){
    for(int i=0;i<8;i++){u64 pr=p*(u64)RES[i];
        h[i]={(u32)((pr/30)%p),(u8)r2b[pr%30]};}}

vector<u8> make_mask(u64 p){
    vector<u8> m(p,0xFF);Hit h[8];get_hits(p,h);
    for(int i=0;i<8;i++) m[h[i].off]&=~(1u<<h[i].bit);
    return m;}

u64 popcount_arr(const u8*d,u64 len){
    u64 c=0;const u64*w=(const u64*)d;u64 nw=len/8;
    for(u64 i=0;i<nw;i++)c+=__builtin_popcountll(w[i]);
    for(u64 i=nw*8;i<len;i++)c+=__builtin_popcount(d[i]);
    return c;}

const double GAMMA=0.5772156649015328606;

// ============================================================
// ZQ2: Streaming gap analysis — process tape in 32KB windows
// ============================================================
void zq2_streaming_gaps(){
    printf("============================================================\n");
    printf("  ZQ2: Analise de Gaps em Streaming\n");
    printf("============================================================\n\n");

    int primes[]={7,11,13,17,19,23,29};
    vector<u8> tape={0xFF};
    u64 period=1;
    double P_max=5;

    printf("%-5s %8s %12s %10s %10s %8s %8s %12s\n",
           "Nivel","P_k","phi","mean_gap","variance","min","max","var/mean^2");
    printf("-----+--------+------------+----------+----------+--------+--------+------------\n");

    for(int pi=0;pi<7;pi++){
        int p=primes[pi];
        u64 new_period=period*p;
        if(new_period>300*1024*1024) break; // 300MB limit

        vector<u8> nova(new_period);
        for(u64 c=0;c<(u64)p;c++) memcpy(nova.data()+c*period,tape.data(),period);
        auto mask=make_mask(p);
        for(u64 i=0;i<new_period;i++) nova[i]&=mask[i%p];

        // Streaming gap analysis: process in 32KB windows
        u64 total_gaps=0;
        double sum_gap=0, sum_gap2=0;
        int min_gap=999999, max_gap=0;
        int last_pos=-1;
        bool first=true;

        const u64 WIN=32768;
        for(u64 sb=0;sb<new_period;sb+=WIN){
            u64 sz=min(WIN,new_period-sb);
            for(u64 b=0;b<sz;b++){
                for(int bi=0;bi<8;bi++){
                    if(nova[sb+b]&(1u<<bi)){
                        int pos=(int)(sb+b)*8+bi;
                        if(!first){
                            int g=pos-last_pos;
                            sum_gap+=g; sum_gap2+=(double)g*g;
                            if(g<min_gap)min_gap=g;
                            if(g>max_gap)max_gap=g;
                            total_gaps++;
                        }
                        first=false;
                        last_pos=pos;
                    }
                }
            }
        }

        u64 phi=popcount_arr(nova.data(),new_period);
        double mean=sum_gap/total_gaps;
        double var=sum_gap2/total_gaps-mean*mean;
        double normalized=var/(mean*mean); // var/mean^2: RH predicts this stays bounded

        P_max=p;
        printf("P%-4d %8d %12llu %10.4f %10.4f %8d %8d %12.6f\n",
               pi+4,p,(unsigned long long)phi,mean,var,min_gap,max_gap,normalized);

        tape=move(nova);
        period=new_period;
    }

    printf("\n  >> Se var/mean^2 permanece limitado, eh consistente com RH.\n");
    printf("  >> Se diverge, indica irregularidade na distribuicao.\n\n");
}

// ============================================================
// ZQ3: Mertens via scatter timing
// ============================================================
void zq3_scatter_mertens(){
    printf("============================================================\n");
    printf("  ZQ3: Constante de Mertens via Tempo de Scatter\n");
    printf("============================================================\n\n");

    printf("  scatter_time ~ seg_size * sum(1/p) para p > threshold\n");
    printf("  sum(1/p) ~ ln(ln(N)) + M, onde M = 0.2615...\n\n");

    // Measure scatter time at different scales
    const u32 SEG=32768;

    printf("%-10s %10s %12s %12s %12s %12s\n",
           "N","primos>50","sum(1/p)","ln(ln(N))","M_est","scatter_ms");
    printf("----------+----------+------------+------------+------------+------------\n");

    for(int exp=6;exp<=11;exp++){
        u64 N=1;for(int i=0;i<exp;i++)N*=10;
        u64 sq=(u64)sqrt((double)N);
        vector<bool>ip(sq+1,true);ip[0]=ip[1]=false;
        vector<u64>bp;
        for(u64 p=2;p<=sq;p++){if(ip[p]){bp.push_back(p);for(u64 m=p*p;m<=sq;m+=p)ip[m]=false;}}

        // Compute sum(1/p) for p > 50
        double sum_inv=0;
        int count_large=0;
        for(u64 p:bp){if(p<=50||p<=5)continue;sum_inv+=1.0/p;count_large++;}

        // Build presieve and scatter
        vector<u8> presieve(17017,0xFF);
        for(int pp:{7,11,13,17}){auto m=make_mask(pp);
            for(u64 i=0;i<17017;i++)presieve[i]&=m[i%pp];}

        struct Stamp{u64 prime;Hit hits[8];};
        vector<pair<u64,vector<u8>>> tiles;
        vector<Stamp> stamps;
        for(u64 p:bp){if(p<=17||p<=5)continue;
            if(p<=50){tiles.push_back({p,make_mask(p)});}
            else{Stamp s;s.prime=p;get_hits(p,s.hits);stamps.push_back(s);}}

        // Time only the scatter phase
        u64 tb=N/30+1;
        auto t0=chrono::high_resolution_clock::now();
        u8 sieve[SEG];
        for(u64 sb=0;sb<min(tb,(u64)SEG*100);sb+=SEG){ // sample 100 segments
            u64 sz=min((u64)SEG,tb-sb),sn=sb*30,en=sn+sz*30-1;
            u64 off=sb%17017;u64 p1=min(17017-off,sz);
            memcpy(sieve,presieve.data()+off,p1);u64 i=p1;
            while(i+17017<=sz){memcpy(sieve+i,presieve.data(),17017);i+=17017;}
            if(i<sz)memcpy(sieve+i,presieve.data(),sz-i);
            for(auto&[p,m]:tiles){u64 p2=p*p;if(p2>en)continue;
                u64 o=sb%p;u64 j=0,q=min(p-o,sz);
                for(u64 k=0;k<q;k++)sieve[k]&=m[o+k];j=q;
                while(j+p<=sz){for(u64 k=0;k<p;k++)sieve[j+k]&=m[k];j+=p;}
                for(u64 k=0;j+k<sz;k++)sieve[j+k]&=m[k];}
            for(auto&st:stamps){u64 p=st.prime,p2=p*p;if(p2>en)continue;
                u64 sm=sb%p;
                for(int h=0;h<8;h++){u64 o=st.hits[h].off;u8 m=~(1u<<st.hits[h].bit)&0xFF;
                    u64 f=(o>=sm)?(o-sm):(o+p-sm);
                    for(u64 pos=f;pos<sz;pos+=p)sieve[pos]&=m;}}
        }
        auto t1=chrono::high_resolution_clock::now();
        double scatter_ms=chrono::duration<double>(t1-t0).count()*1000.0;

        double lnlnN=log(log((double)N));
        double M_est=sum_inv-lnlnN+log(log(50.0)); // adjust for threshold

        printf("10^%-7d %10d %12.6f %12.6f %12.6f %12.3f\n",
               exp,count_large,sum_inv,lnlnN,M_est,scatter_ms);
    }
    printf("\n  >> M teorico = 0.2615... (constante de Meissel-Mertens)\n\n");
}

// ============================================================
// C09: Primeiro lixo em cada nível de fita
// ============================================================
void c09_primeiro_lixo(){
    printf("============================================================\n");
    printf("  C09: Primeiro Lixo em Cada Nivel de Fita\n");
    printf("============================================================\n\n");

    printf("  Em cada nivel, encontrar o primeiro composto (bit 0)\n");
    printf("  que NAO esta na base — o primeiro 'intruso'.\n\n");

    int primes[]={7,11,13,17,19,23,29};
    vector<u8> tape={0xFF};
    u64 period=1;

    // Track which primes are in the base
    set<int> base_primes={2,3,5};

    printf("%-5s %8s %15s %20s %20s\n",
           "Nivel","P_k","Primeiro Lixo","Valor","Fatoracao");
    printf("-----+--------+---------------+--------------------+--------------------\n");

    for(int pi=0;pi<7;pi++){
        int p=primes[pi];
        base_primes.insert(p);
        u64 new_period=period*p;
        if(new_period>300*1024*1024) break;

        vector<u8> nova(new_period);
        for(u64 c=0;c<(u64)p;c++) memcpy(nova.data()+c*period,tape.data(),period);
        auto mask=make_mask(p);
        for(u64 i=0;i<new_period;i++) nova[i]&=mask[i%p];

        // Restore base primes in first segment
        nova[0]&=0xFE; // 1 is not prime
        for(int pp:base_primes){
            u64 bi=pp/30;int bt=r2b[pp%30];
            if(bi<new_period&&bt>=0) nova[bi]|=(1u<<bt);
        }

        // Find first composite in the tape (bit=0) that is > P_k
        // and is NOT a multiple of a base prime (since those are already removed)
        // Actually: first bit=0 position corresponds to a composite
        // We need the first number N > 1 that is coprime to base but composite
        int next_prime=0;
        for(int pp:{7,11,13,17,19,23,29,31,37,41,43,47})
            if(pp>p){next_prime=pp;break;}

        // The first lixo should be next_prime^2 (if in safe zone)
        // or P# + next_prime (transition) or P# + 1 (large)
        u64 primeiro_lixo_pos=0;
        u64 primeiro_lixo_val=0;
        char fatoracao[100]="";

        // Scan: find first bit-0 position that represents a number > base primes
        for(u64 b=1;b<new_period&&primeiro_lixo_val==0;b++){
            if(nova[b]==0xFF) continue; // all 8 bits set, skip
            for(int bi=0;bi<8;bi++){
                if(!(nova[b]&(1u<<bi))){
                    u64 num=b*30+RES[bi];
                    if(num<=1) continue;
                    // Check it's actually composite and > max base prime
                    if(num>(u64)p){
                        primeiro_lixo_pos=b;
                        primeiro_lixo_val=num;
                        // Try to factor it
                        u64 n=num;
                        char*ptr=fatoracao;
                        for(u64 f=2;f*f<=n;f++){
                            if(n%f==0){
                                ptr+=sprintf(ptr,"%llu",(unsigned long long)f);
                                n/=f;
                                if(n>1) ptr+=sprintf(ptr,"x");
                                while(n%f==0){ptr+=sprintf(ptr,"%llu",(unsigned long long)f);n/=f;if(n>1)ptr+=sprintf(ptr,"x");}
                            }
                        }
                        if(n>1) ptr+=sprintf(ptr,"%llu",(unsigned long long)n);
                        break;
                    }
                }
            }
        }

        // Also compute P# and next_prime^2
        u64 primorial=1;for(int pp:base_primes)primorial*=pp;

        printf("P%-4d %8d %15llu %20llu %20s\n",
               pi+4,p,(unsigned long long)primeiro_lixo_val,
               (unsigned long long)primeiro_lixo_val,fatoracao);
        printf("  >> P#=%llu, P_next=%d, P_next^2=%d, P#+1=%llu, P#+P_next=%llu\n",
               (unsigned long long)primorial,next_prime,
               next_prime*next_prime,
               (unsigned long long)(primorial+1),
               (unsigned long long)(primorial+next_prime));

        tape=move(nova);
        period=new_period;
    }
    printf("\n");
}

// ============================================================
// C02: Portais de conjugação nos hits das masks
// ============================================================
void c02_portais(){
    printf("============================================================\n");
    printf("  C02: Portais de Conjugacao nos Hits das Masks\n");
    printf("============================================================\n\n");

    printf("  Para N=1(mod 30), os fatores (a,b) satisfazem:\n");
    printf("  (a mod 30)(b mod 30) = 1 (mod 30)\n");
    printf("  Portais: (1,1),(7,13),(11,11),(17,23),(19,19),(29,29)\n\n");

    // For each prime p, its mask has 8 hits.
    // Each hit clears bit at position (byte_off, bit_idx).
    // The bit_idx maps to a residue class.
    // The composite being cleared is p * RES[cofactor_idx].
    // Its residue mod 30 is (p%30 * RES[cofactor_idx]) % 30.
    // This means the hit encodes a (p%30, RES[cofactor_idx]) pair.

    printf("%-8s %8s %8s   Hits (residuo_primo x residuo_cofator = residuo_composto)\n",
           "Primo","p mod 30","");
    printf("--------+--------+--------+---------------------------------------------------\n");

    int test_primes[]={7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73};
    map<pair<int,int>,int> portal_count;

    for(int p:test_primes){
        int pmod=p%30;
        printf("%-8d %8d          ",p,pmod);
        Hit h[8]; get_hits(p,h);
        for(int i=0;i<8;i++){
            int cofactor_res=RES[i];
            int composite_res=(pmod*cofactor_res)%30;
            int hit_res=RES[h[i].bit]; // which residue is being cleared
            printf(" %d*%d=%d",pmod,cofactor_res,composite_res);
            // Track portal pairs
            portal_count[{min(pmod,cofactor_res),max(pmod,cofactor_res)}]++;
        }
        printf("\n");
    }

    printf("\n  Portal frequency (which residue pairs appear):\n");
    for(auto&[pair,count]:portal_count){
        printf("    (%2d, %2d) x %d\n",pair.first,pair.second,count);
    }

    // Verify: for composites landing on residue 1 (spoke 1),
    // the factor residues must form a portal pair
    printf("\n  Compostos no spoke 1 (mod 30 = 1):\n");
    printf("  Quais pares de residuos geram composto = 1 (mod 30)?\n");
    for(int a=0;a<8;a++){
        for(int b=a;b<8;b++){
            if((RES[a]*RES[b])%30==1){
                printf("    %d x %d = %d (mod 30) = 1  ✓ PORTAL\n",
                       RES[a],RES[b],(RES[a]*RES[b])%30);
            }
        }
    }
    printf("\n");
}

int main(){
    init_domain();
    printf("################################################################\n");
    printf("#  CRUZAMENTO COMPLETO: Motor Binario x Teorias               #\n");
    printf("################################################################\n\n");

    c09_primeiro_lixo();  // C09: First garbage per level
    c02_portais();        // C02: Portal pairs in mask hits
    zq2_streaming_gaps(); // ZQ2: Gap variance analysis
    zq3_scatter_mertens();// ZQ3: Mertens via scatter time

    printf("################################################################\n");
    printf("#  FIM DO CRUZAMENTO                                          #\n");
    printf("################################################################\n");
    return 0;
}
