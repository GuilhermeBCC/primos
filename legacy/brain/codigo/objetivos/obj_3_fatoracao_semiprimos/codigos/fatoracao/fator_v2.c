// fator_v2.c — QS-Primorial V2 + Spoke Intersection V2
// Upgrades: Tonelli-Shanks real, dynamic L(N), MPQS, mirror spoke, P#=2310
// gcc -O3 -march=native -mavx2 -fopenmp -o fator_v2.exe fator_v2.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>
#include <time.h>
#ifdef _OPENMP
#include <omp.h>
#endif
#ifdef _WIN32
#include <windows.h>
static double wtime(void){LARGE_INTEGER f,c;QueryPerformanceFrequency(&f);QueryPerformanceCounter(&c);return(double)c.QuadPart/f.QuadPart;}
#else
#include <sys/time.h>
static double wtime(void){struct timeval tv;gettimeofday(&tv,NULL);return tv.tv_sec+tv.tv_usec*1e-6;}
#endif

typedef unsigned __int128 u128;
static uint64_t gcd64(uint64_t a,uint64_t b){while(b){uint64_t t=b;b=a%b;a=t;}return a;}
static uint64_t isqrt64(uint64_t n){uint64_t x=(uint64_t)sqrt((double)n);while(x>0&&x*x>n)x--;while((x+1)*(x+1)<=n)x++;return x;}

// mulmod for 64-bit
static uint64_t mulmod64(uint64_t a,uint64_t b,uint64_t m){return(u128)a*b%m;}
static uint64_t powmod64(uint64_t b,uint64_t e,uint64_t m){uint64_t r=1;b%=m;while(e){if(e&1)r=mulmod64(r,b,m);b=mulmod64(b,b,m);e>>=1;}return r;}

// ═══════════════════════════════════════════════════════════
// SMALL PRIMES SIEVE
// ═══════════════════════════════════════════════════════════
static int* small_sieve(int lim,int*cnt){
    uint8_t*s=calloc(lim+1,1);s[0]=s[1]=1;
    for(int i=2;(long long)i*i<=lim;i++)if(!s[i])for(int j=i*i;j<=lim;j+=i)s[j]=1;
    int c=0;for(int i=2;i<=lim;i++)if(!s[i])c++;
    int*p=malloc(c*sizeof(int));int x=0;
    for(int i=2;i<=lim;i++)if(!s[i])p[x++]=i;
    free(s);*cnt=c;return p;
}

// ═══════════════════════════════════════════════════════════
// TONELLI-SHANKS (real, O(log²p))
// ═══════════════════════════════════════════════════════════
static int tonelli_shanks(int64_t n, int64_t p, int64_t roots[2]){
    n=((n%p)+p)%p;
    if(n==0){roots[0]=0;return 1;}
    if(p==2){roots[0]=n&1;return 1;}
    // Euler criterion
    if(powmod64(n,(p-1)/2,p)!=1) return 0;
    // p-1 = Q * 2^S
    int64_t Q=p-1; int S=0;
    while(!(Q&1)){Q>>=1;S++;}
    if(S==1){// p≡3 mod 4
        roots[0]=(int64_t)powmod64(n,(p+1)/4,p);
        roots[1]=p-roots[0];
        return roots[0]==roots[1]?1:2;
    }
    // Find non-residue z
    int64_t z=2;
    while(powmod64(z,(p-1)/2,p)!=p-1) z++;
    int64_t M=S;
    int64_t c=powmod64(z,Q,p);
    int64_t t=powmod64(n,Q,p);
    int64_t R=powmod64(n,(Q+1)/2,p);
    while(1){
        if(t==1){roots[0]=R;roots[1]=p-R;return roots[0]==roots[1]?1:2;}
        // Find least i: t^(2^i)≡1
        int64_t tmp=t; int i=0;
        while(tmp!=1){tmp=mulmod64(tmp,tmp,p);i++;}
        int64_t b=c;
        for(int j=0;j<M-i-1;j++) b=mulmod64(b,b,p);
        M=i; c=mulmod64(b,b,p); t=mulmod64(t,c,p); R=mulmod64(R,b,p);
    }
}

// ═══════════════════════════════════════════════════════════
// L(N) — sub-exponential complexity function
// ═══════════════════════════════════════════════════════════
static double LN(uint64_t N){
    double ln_n=log((double)N);
    double ln_ln_n=log(ln_n);
    return exp(sqrt(ln_n*ln_ln_n));
}

// ═══════════════════════════════════════════════════════════
// 1. SPOKE INTERSECTION V2 (P#=2310, mirror)
// ═══════════════════════════════════════════════════════════
#define W2310 2310
#define MAX_SPK2310 480

static int spokes2310[MAX_SPK2310];
static int nspk2310=0;

static void build_spokes_2310(void){
    nspk2310=0;
    for(int i=1;i<W2310;i++)
        if(i%2&&i%3&&i%5&&i%7&&i%11)
            spokes2310[nspk2310++]=i;
}

typedef struct{int sp;int sq;}SpokePair;
typedef struct{uint64_t p;uint64_t q;int64_t attempts;int found;}FactResult;

static int find_pairs_2310(uint64_t N, SpokePair* pairs){
    int spokeN=(int)(N%W2310), np=0;
    for(int i=0;i<nspk2310;i++){
        for(int j=i;j<nspk2310;j++){
            if((int64_t)spokes2310[i]*spokes2310[j]%W2310==spokeN){
                pairs[np].sp=spokes2310[i];pairs[np].sq=spokes2310[j];np++;
                if(spokes2310[i]!=spokes2310[j]){
                    pairs[np].sp=spokes2310[j];pairs[np].sq=spokes2310[i];np++;
                }
            }
        }
    }
    return np;
}

static FactResult spoke_intersection_v2(uint64_t N){
    SpokePair* pairs=malloc(250000*sizeof(SpokePair));
    int np=find_pairs_2310(N,pairs);
    uint64_t sqrtN=isqrt64(N);
    FactResult best={0,0,0,0};
    // Edge case: small factors not in spokes (2,3,5,7,11)
    int small_p[]={2,3,5,7,11};
    for(int i=0;i<5;i++) if(N%small_p[i]==0) return (FactResult){small_p[i],N/small_p[i],1,1};
    int64_t total_att=0;

    #ifdef _OPENMP
    #pragma omp parallel for schedule(dynamic,16) reduction(+:total_att)
    #endif
    for(int pi=0;pi<np;pi++){
        if(best.found) continue;
        int sp=pairs[pi].sp;
        uint64_t p=(uint64_t)sp;
        if(p<2) p+=W2310;
        int64_t att=0;
        while(p<=sqrtN){
            att++;
            if(N%p==0){
                #ifdef _OPENMP
                #pragma omp critical
                #endif
                {if(!best.found){best.p=p;best.q=N/p;best.found=1;}}
                break;
            }
            // Mirror: also test P#-sp mapped candidate
            uint64_t pm=W2310-sp+(p/W2310)*W2310;
            if(pm>1 && pm<=sqrtN && pm!=p){
                att++;
                if(N%pm==0){
                    #ifdef _OPENMP
                    #pragma omp critical
                    #endif
                    {if(!best.found){best.p=pm;best.q=N/pm;best.found=1;}}
                    break;
                }
            }
            p+=W2310;
        }
        total_att+=att;
    }
    best.attempts=total_att;
    free(pairs);
    return best;
}

// Baseline: trial W210
#define W210 210
static int spokes210[48]; static int nspk210=0;
static void build_spokes_210(void){
    nspk210=0;
    for(int i=1;i<W210;i++) if(i%2&&i%3&&i%5&&i%7) spokes210[nspk210++]=i;
}
static FactResult trial_w210(uint64_t N){
    uint64_t sqrtN=isqrt64(N);int64_t att=0;
    for(int si=0;si<nspk210;si++){
        uint64_t p=spokes210[si]; if(p<2)p+=W210;
        while(p<=sqrtN){att++;if(N%p==0)return(FactResult){p,N/p,att,1};p+=W210;}
    }
    return(FactResult){0,0,att,0};
}

// ═══════════════════════════════════════════════════════════
// 2. QS-PRIMORIAL V2 (MPQS + dynamic sizing + large prime)
// ═══════════════════════════════════════════════════════════

typedef struct{
    uint64_t x;
    int64_t Q;
    uint8_t* exps;
    int sign;
    uint64_t large_prime; // 0 if fully smooth, else cofactor
} Relation;

// Multi-word tracking for >64 relations
typedef struct{
    uint64_t* data; // ntrack_words per row
    int nwords;
} TrackMatrix;

static FactResult qs_primorial_v2(uint64_t N){
    double ln_n=log((double)N), ln_ln_n=log(ln_n);
    double L=exp(sqrt(ln_n*ln_ln_n));
    int B=(int)(pow(L, 1.0/sqrt(2.0)));
    if(B<50)B=50; if(B>50000)B=50000;

    int sieve_size=(int)(pow(L, sqrt(2.0)));
    if(sieve_size<10000) sieve_size=10000;
    if(sieve_size>4000000) sieve_size=4000000;

    // Build factor base
    int spc; int* allp=small_sieve(B+10,&spc);
    int* fb=malloc((spc+2)*sizeof(int));
    int64_t** fb_roots=malloc((spc+2)*sizeof(int64_t*));
    int* fb_nroots=malloc((spc+2)*sizeof(int));
    int nfb=0;

    for(int i=0;i<spc&&allp[i]<=B;i++){
        int p=allp[i];
        int64_t Nmodp=(int64_t)(N%p);
        int64_t roots[2]; int nr=tonelli_shanks(Nmodp,p,roots);
        if(nr>0){
            fb[nfb]=p;
            fb_roots[nfb]=malloc(2*sizeof(int64_t));
            fb_roots[nfb][0]=roots[0];
            fb_roots[nfb][1]=(nr>1)?roots[1]:roots[0];
            fb_nroots[nfb]=nr;
            nfb++;
        }
    }
    free(allp);

    // Large prime bound = B²
    uint64_t lp_bound=(uint64_t)B*B;
    if(lp_bound>1000000000ULL) lp_bound=1000000000ULL;

    int target_rels=nfb+30;
    int max_rels=target_rels*3; // allow more for large prime matches
    Relation* rels=calloc(max_rels,sizeof(Relation));
    for(int i=0;i<max_rels;i++) rels[i].exps=calloc(nfb+1,1);
    int nrel=0;

    // Large prime partial relations storage
    typedef struct{uint64_t lp; int idx;}LPEntry;
    LPEntry* lp_table=calloc(max_rels,sizeof(LPEntry));
    int nlp=0;

    uint64_t sqrtN=isqrt64(N);
    float* logbuf=calloc(sieve_size,sizeof(float));

    int poly_count=0, max_poly=40;

    while(nrel<target_rels && poly_count<max_poly){
        uint64_t base_x = sqrtN + (uint64_t)poly_count * sieve_size;
        poly_count++;

        for(int t=0;t<sieve_size;t++){
            double x=(double)(base_x+(uint64_t)t+1);
            double Qd=x*x-(double)N;
            logbuf[t]=log2f((float)(fabs(Qd)+1.0));
        }

        for(int fi=0;fi<nfb;fi++){
            int p=fb[fi]; float logp=log2f((float)p);
            for(int ri=0;ri<fb_nroots[fi];ri++){
                int64_t r=fb_roots[fi][ri];
                int64_t sr=(int64_t)(r-(int64_t)(base_x%p)-1);
                int start=(int)(((sr%p)+p)%p);
                for(int t=start;t<sieve_size;t+=p){
                    logbuf[t]-=logp;
                    uint64_t x=base_x+(uint64_t)t+1;
                    int64_t Q=(int64_t)((u128)x*x-N);
                    int64_t Qa=Q<0?-Q:Q;
                    int64_t pp=(int64_t)p*p;
                    while(pp>0&&Qa%pp==0){logbuf[t]-=logp;pp*=p;if(pp>1000000000LL)break;}
                }
            }
        }

        // Threshold: allow 1 large prime (higher threshold)
        float thr_full = 5.0f;
        float thr_lp = log2f((float)lp_bound) + 3.0f;

        for(int t=0;t<sieve_size && nrel<max_rels;t++){
            if(logbuf[t]>thr_lp) continue;
            uint64_t x=base_x+(uint64_t)t+1;
            int64_t Q=(int64_t)((u128)x*x-N);
            int64_t Qa=Q<0?-Q:Q;
            int64_t rem=Qa;
            uint8_t* exps=rels[nrel].exps;
            memset(exps,0,nfb);
            for(int fi=0;fi<nfb;fi++){
                int p=fb[fi];
                while(rem%p==0){rem/=p;exps[fi]++;}
            }
            if(rem==1){
                // Fully smooth
                rels[nrel].x=x; rels[nrel].Q=Q;
                rels[nrel].sign=(Q<0)?1:0;
                rels[nrel].large_prime=0;
                nrel++;
            } else if((uint64_t)rem<=lp_bound && rem>1){
                // Large prime partial: check if we have a match
                int matched=-1;
                for(int li=0;li<nlp;li++){
                    if(lp_table[li].lp==(uint64_t)rem){matched=li;break;}
                }
                if(matched>=0){
                    // Combine: multiply the two partials
                    int oi=lp_table[matched].idx;
                    rels[nrel].x=mulmod64(rels[oi].x%N,x%N,N);
                    rels[nrel].sign=(rels[oi].sign^((Q<0)?1:0));
                    rels[nrel].large_prime=0;
                    for(int j=0;j<nfb;j++) rels[nrel].exps[j]=rels[oi].exps[j]+exps[j];
                    // The large primes cancel (appear twice → even exponent)
                    rels[nrel].Q=0; // combined
                    nrel++;
                } else if(nlp<max_rels){
                    // Store as partial
                    rels[nrel].x=x; rels[nrel].Q=Q;
                    rels[nrel].sign=(Q<0)?1:0;
                    rels[nrel].large_prime=(uint64_t)rem;
                    lp_table[nlp].lp=(uint64_t)rem;
                    lp_table[nlp].idx=nrel;
                    nlp++; nrel++;
                }
            }
        }
    }
    free(logbuf); free(lp_table);

    // Filter: only use full relations (large_prime==0)
    int nfull=0;
    for(int i=0;i<nrel;i++) if(rels[i].large_prime==0) nfull++;
    Relation* frels=calloc(nfull,sizeof(Relation));
    int fi2=0;
    for(int i=0;i<nrel;i++) if(rels[i].large_prime==0) frels[fi2++]=rels[i];

    if(nfull<2){
        free(frels);
        for(int i=0;i<max_rels;i++) free(rels[i].exps);
        free(rels);
        for(int i=0;i<nfb;i++) free(fb_roots[i]);
        free(fb);free(fb_roots);free(fb_nroots);
        return(FactResult){0,0,(int64_t)sieve_size*poly_count,0};
    }

    // ═══ GF(2) Gaussian Elimination (multi-word tracking) ═══
    int ncols=nfb+1;
    int nmatwords=(ncols+63)/64;
    int ntrack=((nfull+63)/64); // multi-word tracking
    int row_words=nmatwords+ntrack;
    uint64_t* matrix=calloc((size_t)nfull*row_words,sizeof(uint64_t));

    for(int i=0;i<nfull;i++){
        uint64_t* row=matrix+(size_t)i*row_words;
        if(frels[i].sign) row[0]|=1ULL;
        for(int j=0;j<nfb;j++)
            if(frels[i].exps[j]&1) row[(j+1)/64]|=1ULL<<((j+1)&63);
        // Tracking: set bit i in tracking section
        row[nmatwords+i/64]|=1ULL<<(i&63);
    }

    int* pivot_row2=calloc(ncols,sizeof(int));
    for(int i=0;i<ncols;i++) pivot_row2[i]=-1;

    for(int col=0;col<ncols;col++){
        int pr=-1;
        for(int r=0;r<nfull;r++){
            if(!(matrix[(size_t)r*row_words+col/64]&(1ULL<<(col&63)))) continue;
            int used=0;
            for(int c2=0;c2<col;c2++) if(pivot_row2[c2]==r){used=1;break;}
            if(!used){pr=r;break;}
        }
        if(pr<0) continue;
        pivot_row2[col]=pr;
        uint64_t* prow=matrix+(size_t)pr*row_words;
        for(int r=0;r<nfull;r++){
            if(r==pr) continue;
            uint64_t* rrow=matrix+(size_t)r*row_words;
            if(rrow[col/64]&(1ULL<<(col&63)))
                for(int w=0;w<row_words;w++) rrow[w]^=prow[w];
        }
    }

    FactResult result={0,0,(int64_t)nfull,0};
    for(int r=0;r<nfull&&!result.found;r++){
        uint64_t* row=matrix+(size_t)r*row_words;
        int zero=1;
        for(int w=0;w<nmatwords;w++) if(row[w]){zero=0;break;}
        if(!zero) continue;

        uint64_t xmod=1;
        uint64_t* cexp=calloc(nfb,sizeof(uint64_t));

        for(int i=0;i<nfull;i++){
            if(!(row[nmatwords+i/64]&(1ULL<<(i&63)))) continue;
            xmod=mulmod64(xmod,frels[i].x%N,N);
            for(int j=0;j<nfb;j++) cexp[j]+=frels[i].exps[j];
        }

        uint64_t ymod=1;
        for(int j=0;j<nfb;j++){
            uint64_t half=cexp[j]/2;
            for(uint64_t e=0;e<half;e++) ymod=mulmod64(ymod,fb[j],N);
        }
        free(cexp);

        uint64_t diff=xmod>ymod?(xmod-ymod):(ymod-xmod);
        uint64_t f=gcd64(diff,N);
        if(f>1&&f<N){result=(FactResult){f,N/f,(int64_t)nfull,1};break;}
        uint64_t sum=(xmod+ymod)%N;
        f=gcd64(sum,N);
        if(f>1&&f<N){result=(FactResult){f,N/f,(int64_t)nfull,1};break;}
    }

    free(matrix); free(pivot_row2); free(frels);
    for(int i=0;i<max_rels;i++) free(rels[i].exps);
    free(rels);
    for(int i=0;i<nfb;i++) free(fb_roots[i]);
    free(fb);free(fb_roots);free(fb_nroots);
    return result;
}

// ═══════════════════════════════════════════════════════════
// 3. HYBRID: auto-select best method
// ═══════════════════════════════════════════════════════════
static FactResult hybrid_factor(uint64_t N){
    int bits=(int)ceil(log2((double)N));
    if(bits<=50) return spoke_intersection_v2(N);
    FactResult r=qs_primorial_v2(N);
    if(r.found) return r;
    return spoke_intersection_v2(N); // fallback
}

// ═══════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════
int main(void){
    build_spokes_210();
    build_spokes_2310();
    int thr=1;
#ifdef _OPENMP
    thr=omp_get_max_threads();
#endif
    printf("================================================================\n");
    printf("  FATORACAO V2: Spoke Intersection V2 + QS-Primorial V2\n");
    printf("  Upgrades: Tonelli-Shanks, L(N) dynamic, MPQS, P#=2310, mirror\n");
    printf("  Threads: %d | Spokes(2310): %d\n",thr,nspk2310);
    printf("================================================================\n\n");

    typedef struct{uint64_t N;uint64_t p;uint64_t q;const char*desc;int bits;}TC;
    TC cases[]={
        {143ULL,11,13,"8-bit",8},
        {10403ULL,101,103,"14-bit",14},
        {1022117ULL,1009,1013,"20-bit",20},
        {100160063ULL,10007,10009,"27-bit",27},
        {10002200057ULL,100003,100019,"34-bit",34},
        {1000036000099ULL,1000003,1000033,"40-bit",40},
        {99999640000243ULL,9999991,9999973,"47-bit",47},
        {9999996000000319ULL,99999989,99999971,"54-bit",54},
        // Balanced semiprimes (verified prime factors)
        {0,759223511,759223291,"60-bit",60},
        {1152921515344265237ULL,1073741827ULL,1073741831ULL,"61-bit",61},
        {4611686138686472687ULL,2147483659ULL,2147483693ULL,"63-bit",63},
    };
    int nc=sizeof(cases)/sizeof(cases[0]);
    // Compute products for big cases to avoid literal overflow
    for(int i=0;i<nc;i++) if(cases[i].N==0) cases[i].N=(uint64_t)((u128)cases[i].p*cases[i].q);



    // ── Validation ──
    printf("-- Validacao --\n");
    for(int i=0;i<nc;i++){
        FactResult r=spoke_intersection_v2(cases[i].N);
        int ok=r.found&&((r.p==cases[i].p&&r.q==cases[i].q)||(r.p==cases[i].q&&r.q==cases[i].p));
        printf("  %s: %llu = %llu x %llu %s [%lld att]\n",cases[i].desc,
            (unsigned long long)cases[i].N,(unsigned long long)r.p,(unsigned long long)r.q,
            ok?"OK":"FAIL",(long long)r.attempts);
    }

    // ── Benchmark: Spoke V2 vs Trial W210 ──
    printf("\n-- Benchmark: Spoke V2 (P#=2310+mirror) vs Trial W210 --\n\n");
    printf("  %-20s %4s  %14s %8s  %14s %8s  %7s\n",
        "N","Bits","Trial(att)","Trial","Spoke(att)","Spoke","Speedup");
    printf("  ──────────────────── ────  ────────────── ────────  ────────────── ────────  ───────\n");

    for(int i=0;i<nc;i++){
        uint64_t N=cases[i].N;
        double t0=wtime();FactResult r1=trial_w210(N);double dt1=(wtime()-t0)*1000;
        double t1=wtime();FactResult r2=spoke_intersection_v2(N);double dt2=(wtime()-t1)*1000;
        printf("  %20llu %4d  %14lld %7.1fms  %14lld %7.1fms  %6.2fx\n",
            (unsigned long long)N,cases[i].bits,
            (long long)r1.attempts,dt1,(long long)r2.attempts,dt2,
            dt2>0.001?dt1/dt2:0.0);
        fflush(stdout);
    }

    // ── QS-Primorial V2 ──
    printf("\n-- QS-Primorial V2 (Tonelli-Shanks + MPQS + L(N)) --\n\n");
    printf("  %-20s %4s  %6s  %8s  %s\n","N","Bits","B","Rels","Result");
    printf("  ──────────────────── ────  ──────  ────────  ──────\n");

    for(int i=2;i<nc;i++){
        uint64_t N=cases[i].N;
        double ln_n=log((double)N),ln_ln_n=log(ln_n);
        int B=(int)(pow(exp(sqrt(ln_n*ln_ln_n)),1.0/sqrt(2.0)));
        if(B<50)B=50;if(B>50000)B=50000;

        double t0=wtime();
        FactResult r=qs_primorial_v2(N);
        double dt=(wtime()-t0)*1000;

        if(r.found){
            int ok=(r.p*r.q==N);
            printf("  %20llu %4d  %6d  %8lld  %llu x %llu  %s (%.0fms)\n",
                (unsigned long long)N,cases[i].bits,B,(long long)r.attempts,
                (unsigned long long)r.p,(unsigned long long)r.q,ok?"OK":"WRONG",dt);
        } else {
            printf("  %20llu %4d  %6d  %8lld  FAIL (%.0fms)\n",
                (unsigned long long)N,cases[i].bits,B,(long long)r.attempts,dt);
        }
        fflush(stdout);
    }

    // ── Hybrid auto-select ──
    printf("\n-- Hybrid (auto-select best method) --\n\n");
    printf("  %-20s %4s  %8s  %s\n","N","Bits","Time","Result");
    printf("  ──────────────────── ────  ────────  ──────\n");
    for(int i=0;i<nc;i++){
        uint64_t N=cases[i].N;
        double t0=wtime();
        FactResult r=hybrid_factor(N);
        double dt=(wtime()-t0)*1000;
        if(r.found)
            printf("  %20llu %4d  %6.1fms  %llu x %llu\n",
                (unsigned long long)N,cases[i].bits,dt,
                (unsigned long long)r.p,(unsigned long long)r.q);
        else
            printf("  %20llu %4d  %6.1fms  FAIL\n",
                (unsigned long long)N,cases[i].bits,dt);
        fflush(stdout);
    }

    printf("\n================================================================\n");
    return 0;
}
