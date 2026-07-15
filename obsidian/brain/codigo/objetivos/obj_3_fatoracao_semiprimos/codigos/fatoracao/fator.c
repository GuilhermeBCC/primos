// Spoke Intersection Factorization (C + OMP)
// + QS-Primorial with GF(2) Gaussian Elimination
// gcc -O3 -march=native -mavx2 -fopenmp -o fator.exe fator.c -lm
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
#endif

typedef unsigned __int128 u128;
#define W210 210
#define NSPK 48

static int spokes[NSPK];
static int build_spokes(void){
    int n=0;
    for(int i=1;i<W210;i++)if(i%2&&i%3&&i%5&&i%7)spokes[n++]=i;
    return n;
}

// ═══════════════════════════════════════════════════════════
// 1. SPOKE INTERSECTION
// ═══════════════════════════════════════════════════════════
typedef struct{int sp;int sq;}SpokePair;

static int find_valid_pairs(uint64_t N, SpokePair* pairs){
    int spokeN=(int)(N%W210), np=0;
    for(int i=0;i<NSPK;i++)for(int j=i;j<NSPK;j++)
        if((spokes[i]*spokes[j])%W210==spokeN){
            pairs[np].sp=spokes[i]; pairs[np].sq=spokes[j]; np++;
            // Also add reverse if different
            if(spokes[i]!=spokes[j]){
                pairs[np].sp=spokes[j]; pairs[np].sq=spokes[i]; np++;
            }
        }
    return np;
}

typedef struct{uint64_t p; uint64_t q; int64_t attempts; int found;}FactResult;

static FactResult spoke_intersection(uint64_t N){
    SpokePair pairs[2400]; // max pairs
    int np=find_valid_pairs(N,pairs);
    uint64_t sqrtN=(uint64_t)sqrt((double)N);
    while((sqrtN+1)*(sqrtN+1)<=N)sqrtN++;
    while(sqrtN*sqrtN>N)sqrtN--;

    FactResult best={0,0,0,0};
    int64_t total_att=0;

    // Parallel search across spoke pairs
    #ifdef _OPENMP
    #pragma omp parallel for schedule(dynamic) reduction(+:total_att)
    #endif
    for(int pi=0;pi<np;pi++){
        if(best.found) continue;
        int sp=pairs[pi].sp;
        uint64_t p=(uint64_t)sp;
        if(p<2) p+=W210;
        int64_t att=0;
        while(p<=sqrtN){
            att++;
            if(N%p==0){
                #ifdef _OPENMP
                #pragma omp critical
                #endif
                { if(!best.found){best.p=p;best.q=N/p;best.found=1;} }
                break;
            }
            p+=W210;
        }
        total_att+=att;
    }
    best.attempts=total_att;
    return best;
}

// Baseline: trial division with Wheel 210
static FactResult trial_w210(uint64_t N){
    uint64_t sqrtN=(uint64_t)sqrt((double)N);
    while((sqrtN+1)*(sqrtN+1)<=N)sqrtN++;
    int64_t att=0;
    for(int si=0;si<NSPK;si++){
        uint64_t p=(uint64_t)spokes[si];
        if(p<2) p+=W210;
        while(p<=sqrtN){
            att++;
            if(N%p==0) return (FactResult){p,N/p,att,1};
            p+=W210;
        }
    }
    return (FactResult){0,0,att,0};
}

// ═══════════════════════════════════════════════════════════
// 2. QS-PRIMORIAL with GF(2) Gaussian Elimination
// ═══════════════════════════════════════════════════════════
#define MAX_FB 256    // max factor base size
#define MAX_REL 512   // max relations

typedef struct{
    uint64_t x;       // x value
    int64_t Q;        // Q = x²-N (signed)
    uint8_t exps[MAX_FB]; // exponent vector
    int sign;         // sign of Q
}Relation;

static uint64_t isqrt64(uint64_t n){
    uint64_t x=(uint64_t)sqrt((double)n);
    while(x*x>n)x--;
    while((x+1)*(x+1)<=n)x++;
    return x;
}

static uint64_t gcd64(uint64_t a,uint64_t b){while(b){uint64_t t=b;b=a%b;a=t;}return a;}

// Tonelli-Shanks: find r such that r²≡n (mod p)
static int sqrtmod(int n, int p, int roots[2]){
    n=((n%p)+p)%p;
    if(n==0){roots[0]=0;return 1;}
    if(p==2){roots[0]=n&1;return 1;}
    // Euler criterion
    int64_t pow=1; int64_t base=n; int exp=(p-1)/2;
    int64_t mod=p;
    {int64_t b=base,e=exp,r=1;while(e>0){if(e&1)r=r*b%mod;b=b*b%mod;e>>=1;}pow=r;}
    if(pow!=1) return 0; // n is not QR mod p

    // Simple sqrt for small p
    for(int r=0;r<p;r++) if((int64_t)r*r%p==n){roots[0]=r;roots[1]=p-r;return(roots[0]==roots[1])?1:2;}
    return 0;
}

static FactResult qs_primorial(uint64_t N, int B){
    // Build factor base: primes ≤ B where N is QR
    int fb[MAX_FB]; int nfb=0;
    // Small primes sieve
    uint8_t sieve[10001]; memset(sieve,0,sizeof(sieve));
    for(int i=2;i*i<=10000;i++)if(!sieve[i])for(int j=i*i;j<=10000;j+=i)sieve[j]=1;

    for(int p=2;p<=B&&p<=10000&&nfb<MAX_FB;p++){
        if(sieve[p])continue;
        int Nmodp=(int)(N%p);
        int roots[2]; int nr=sqrtmod(Nmodp,p,roots);
        if(nr>0) fb[nfb++]=p;
    }

    if(nfb<5) return (FactResult){0,0,0,0};

    // Collect smooth relations via sieving
    Relation rels[MAX_REL]; int nrel=0;
    uint64_t sqrtN=isqrt64(N);
    int sieve_size=100000;

    // Log-based sieve
    double* logbuf=calloc(sieve_size,sizeof(double));
    for(int t=0;t<sieve_size;t++){
        uint64_t x=sqrtN+(uint64_t)t+1;
        double Qd=(double)x*(double)x-(double)N;
        logbuf[t]=log2(fabs(Qd)+1);
    }

    // Subtract log(p) at sieve positions
    for(int fi=0;fi<nfb;fi++){
        int p=fb[fi]; double logp=log2(p);
        int Nmodp=(int)(N%p);
        int roots[2]; int nr=sqrtmod(Nmodp,p,roots);
        for(int ri=0;ri<nr;ri++){
            int start=((roots[ri]-(int)(sqrtN%p)-1)%p+p)%p;
            for(int t=start;t<sieve_size;t+=p){
                logbuf[t]-=logp;
                // Prime powers
                uint64_t x=sqrtN+(uint64_t)t+1;
                int64_t Q=(int64_t)(x*x-N);
                int64_t Qa=Q<0?-Q:Q;
                int64_t pp=(int64_t)p*p;
                while(Qa%pp==0){logbuf[t]-=logp;pp*=p;}
            }
        }
    }

    // Collect candidates
    double threshold=10.0;
    for(int t=0;t<sieve_size&&nrel<MAX_REL;t++){
        if(logbuf[t]>threshold)continue;
        uint64_t x=sqrtN+(uint64_t)t+1;
        int64_t Q=(int64_t)(x*x-N);
        int64_t Qa=Q<0?-Q:Q;

        // Verify by trial factoring
        int64_t rem=Qa;
        uint8_t exps[MAX_FB]; memset(exps,0,sizeof(exps));
        for(int fi=0;fi<nfb;fi++){
            int p=fb[fi];
            while(rem%p==0){rem/=p;exps[fi]++;}
        }
        if(rem!=1)continue; // not smooth

        rels[nrel].x=x;
        rels[nrel].Q=Q;
        rels[nrel].sign=(Q<0)?1:0;
        memcpy(rels[nrel].exps,exps,nfb);
        nrel++;
    }
    free(logbuf);

    if(nrel<2) return (FactResult){0,0,(int64_t)sieve_size,0};

    // ═══ GF(2) GAUSSIAN ELIMINATION via bitmatrix ═══
    // Matrix: nrel rows × (nfb+1) columns (including sign bit)
    int ncols=nfb+1;
    int nwords=(ncols+63)/64;
    uint64_t* matrix=calloc(nrel*(nwords+1),sizeof(uint64_t)); // +1 word for pivot tracking
    // Row i stores exponents mod 2, last bit = sign
    for(int i=0;i<nrel;i++){
        uint64_t* row=matrix+i*(nwords+1);
        if(rels[i].sign) row[0]|=1ULL; // bit 0 = sign
        for(int j=0;j<nfb;j++)
            if(rels[i].exps[j]&1) row[(j+1)/64]|=1ULL<<((j+1)&63);
        row[nwords]=1ULL<<(i&63); // identity for tracking which rows combined
    }

    // Forward elimination
    int pivot_row[MAX_FB+1]; memset(pivot_row,-1,sizeof(pivot_row));
    for(int col=0;col<ncols;col++){
        int pr=-1;
        for(int r=0;r<nrel;r++){
            if(matrix[r*(nwords+1)+col/64]&(1ULL<<(col&63))){
                int already=0;
                for(int c2=0;c2<col;c2++)if(pivot_row[c2]==r){already=1;break;}
                if(!already){pr=r;break;}
            }
        }
        if(pr<0)continue;
        pivot_row[col]=pr;
        uint64_t* prow=matrix+pr*(nwords+1);
        for(int r=0;r<nrel;r++){
            if(r==pr)continue;
            uint64_t* rrow=matrix+r*(nwords+1);
            if(rrow[col/64]&(1ULL<<(col&63))){
                for(int w=0;w<=nwords;w++) rrow[w]^=prow[w];
            }
        }
    }

    // Find zero rows (all exponents even) → linear dependency
    for(int r=0;r<nrel;r++){
        uint64_t* row=matrix+r*(nwords+1);
        // Check if row is zero (except tracking word)
        int zero=1;
        for(int w=0;w<nwords;w++) if(row[w]){zero=0;break;}
        if(!zero) continue;

        // This row is a dependency — combine the corresponding relations
        uint64_t track=row[nwords];
        u128 xprod=1, yprod_sq=1;
        uint64_t xmod=1, combined_exps[MAX_FB];
        memset(combined_exps,0,sizeof(combined_exps));

        // Collect which original relations were combined
        for(int i=0;i<nrel&&i<64;i++){
            if(!(track&(1ULL<<i)))continue;
            xmod=(u128)xmod*rels[i].x%N;
            for(int j=0;j<nfb;j++) combined_exps[j]+=rels[i].exps[j];
        }

        // Compute y = sqrt(product of Q's)
        uint64_t ymod=1;
        for(int j=0;j<nfb;j++){
            uint64_t half_exp=combined_exps[j]/2;
            for(uint64_t e=0;e<half_exp;e++) ymod=(u128)ymod*fb[j]%N;
        }

        uint64_t diff=xmod>ymod?(xmod-ymod):(ymod-xmod);
        uint64_t f=gcd64(diff,N);
        if(f>1&&f<N){
            free(matrix);
            return (FactResult){f,N/f,(int64_t)nrel,1};
        }
        uint64_t sum=(xmod+ymod)%N;
        f=gcd64(sum,N);
        if(f>1&&f<N){
            free(matrix);
            return (FactResult){f,N/f,(int64_t)nrel,1};
        }
    }
    free(matrix);
    return (FactResult){0,0,(int64_t)nrel,0};
}

// ═══════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════
int main(void){
    build_spokes();
    int thr=1;
#ifdef _OPENMP
    thr=omp_get_max_threads();
#endif
    printf("================================================================\n");
    printf("  FATORACAO PRIMORIAL: Spoke Intersection + QS-Primorial\n");
    printf("  Threads: %d\n",thr);
    printf("================================================================\n\n");

    typedef struct{uint64_t N;uint64_t p;uint64_t q;const char*desc;}TC;
    TC cases[]={
        {143ULL,11,13,"8-bit"},
        {10403ULL,101,103,"14-bit"},
        {1022117ULL,1009,1013,"20-bit"},
        {100160063ULL,10007,10009,"27-bit"},
        {10002200057ULL,100003,100019,"34-bit"},
        {1000036000099ULL,1000003,1000033,"40-bit"},
        {99999640000243ULL,9999991,9999973,"47-bit"},
        {9999996000000319ULL,99999989,99999971,"54-bit"},
    };
    int nc=sizeof(cases)/sizeof(cases[0]);

    // Validation
    printf("-- Validacao --\n");
    for(int i=0;i<nc;i++){
        FactResult r=spoke_intersection(cases[i].N);
        int ok=r.found&&((r.p==cases[i].p&&r.q==cases[i].q)||(r.p==cases[i].q&&r.q==cases[i].p));
        printf("  %s: %llu = %llu x %llu %s\n",cases[i].desc,
            (unsigned long long)cases[i].N,(unsigned long long)r.p,(unsigned long long)r.q,ok?"OK":"ERRO!");
    }

    // Benchmark: Spoke Intersection vs Trial Division
    printf("\n-- Benchmark: Spoke Intersection vs Trial W210 --\n\n");
    printf("  %-18s  %4s  %14s %8s  %14s %8s  %7s\n",
        "N","Bits","Trial(att)","Trial(ms)","Spoke(att)","Spoke(ms)","Speedup");
    printf("  ────────────────  ────  ────────────── ────────  ────────────── ────────  ───────\n");

    for(int i=0;i<nc;i++){
        uint64_t N=cases[i].N;
        int bits=(int)ceil(log2((double)N));

        double t0=wtime();FactResult r1=trial_w210(N);double dt1=(wtime()-t0)*1000;
        double t1=wtime();FactResult r2=spoke_intersection(N);double dt2=(wtime()-t1)*1000;

        printf("  %18llu  %4d  %14lld %7.1fms  %14lld %7.1fms  %6.2fx\n",
            (unsigned long long)N,bits,
            (long long)r1.attempts,dt1,
            (long long)r2.attempts,dt2,
            dt1/fmax(dt2,0.001));
        fflush(stdout);
    }

    // QS-Primorial benchmark
    printf("\n-- QS-Primorial (GF2 Gaussian Elimination) --\n\n");
    printf("  %-18s  %4s  %6s  %8s  %14s  %s\n","N","Bits","B","Rels","Factor","Status");
    printf("  ────────────────  ────  ──────  ────────  ──────────────  ──────\n");

    for(int i=2;i<nc;i++){
        uint64_t N=cases[i].N;
        int bits=(int)ceil(log2((double)N));
        int B=(int)fmax(50,exp(sqrt(log((double)N)*log(log((double)N)))));
        if(B>5000)B=5000;

        double t0=wtime();
        FactResult r=qs_primorial(N,B);
        double dt=(wtime()-t0)*1000;

        if(r.found)
            printf("  %18llu  %4d  %6d  %8lld  %llu×%llu  OK (%.0fms)\n",
                (unsigned long long)N,bits,B,(long long)r.attempts,
                (unsigned long long)r.p,(unsigned long long)r.q,dt);
        else
            printf("  %18llu  %4d  %6d  %8lld  —  FAIL (%.0fms)\n",
                (unsigned long long)N,bits,B,(long long)r.attempts,dt);
        fflush(stdout);
    }

    printf("\n================================================================\n");
    return 0;
}
