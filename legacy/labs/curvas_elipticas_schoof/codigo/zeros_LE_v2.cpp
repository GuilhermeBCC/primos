// zeros_LE_v2.cpp — Compute zeros of L(E,s) for y²=x³+3x+5
// Conductor N=12528 (LMFDB: 12528.a1, Cremona: 12528f1)
// Method: Direct Dirichlet partial sum on Re(s)=1, |L|² minima detection.
// Ground truth (LMFDB): γ₁=0.3737, γ₂=2.0160, γ₃=2.2421, γ₄=3.2710, γ₅=4.3333
#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <complex>
#include <algorithm>
#include <chrono>
using namespace std;
typedef long long i64;
typedef complex<double> C;
typedef unsigned __int128 u128;
inline i64 mulmod(i64 a,i64 b,i64 m){return (u128)a*b%m;}
inline i64 powmod(i64 a,i64 e,i64 m){i64 r=1;a%=m;for(;e;e>>=1){if(e&1)r=mulmod(r,a,m);a=mulmod(a,a,m);}return r;}

// Brute force point count for p < SCHOOF_THRESHOLD
int count_points_brute(i64 A, i64 B, i64 p){
    int count=1; // point at infinity
    for(i64 x=0;x<p;x++){
        i64 rhs=((x*x%p*x%p+A*x%p+B)%p+p)%p;
        if(rhs==0)count++;
        else if(powmod(rhs,(p-1)/2,p)==1)count+=2;
    }
    return p+1-count; // a_p
}

// ========== Schoof (simplified — use brute force for all p < MAX_P since MAX_P=500) ==========
// For this problem we only need a_p for SMALL primes to build a_n via multiplicativity.
// With MAX_N = 50000 and a_n built multiplicatively, we need a_p for p ≤ 50000.
// For p < 500, use brute force. For larger p, we need Schoof — but since computing
// Schoof for 5K primes takes 8 minutes, let's use a smarter approach:
// PRE-COMPUTE a_p via brute force up to a reasonable limit (p < 5000 ~ instant),
// then for larger p, a_{p^k} with k≥1 contributes to a_n only when p^k ≤ MAX_N.
// For p > √MAX_N ≈ 224, only a_p matters (k=1), and for p > MAX_N, it doesn't contribute.
// So we need a_p for ALL primes p ≤ MAX_N. Brute force up to 5000 is fast.
// For p in [5000, MAX_N], we STILL need a_p. Use brute force up to ~50000.
// At p=50000, brute force costs O(p) = 50000 iterations per prime. With ~5000 primes
// in [5000, 50000], total = ~250M iterations. Should take ~2 seconds.

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();

    const i64 A=3, B=5;
    const int CONDUCTOR = 12528;
    const int MAX_N = 50000; // Dirichlet coefficients a_n up to this

    printf("=== ZEROS OF L(E,s) FOR y^2=x^3+%lldx+%lld ===\n",A,B);
    printf("Conductor N=%d, Dirichlet series up to n=%d\n",CONDUCTOR,MAX_N);
    printf("LMFDB label: 12528.a1 (Cremona: 12528f1)\n\n");

    // Step 1: Compute a_p for all primes ≤ MAX_N via brute force
    // This is O(Σp) ≈ O(MAX_N²/2ln(MAX_N)) ≈ O(10^8) ~ few seconds
    printf("[1] Computing a_p via brute force for p ≤ %d...\n",MAX_N);
    vector<bool>is_prime(MAX_N+1,true);
    is_prime[0]=is_prime[1]=false;
    for(int i=2;(i64)i*i<=MAX_N;i++)if(is_prime[i])for(int j=i*i;j<=MAX_N;j+=i)is_prime[j]=false;

    vector<int>ap(MAX_N+1,0);
    int pcnt=0;
    for(int p=2;p<=MAX_N;p++){
        if(!is_prime[p])continue;
        ap[p]=count_points_brute(A,B,p);
        pcnt++;
        if(pcnt%1000==0){
            auto tn=chrono::high_resolution_clock::now();
            printf("  %d primes (p=%d, %.1fs)\n",pcnt,p,
                   chrono::duration<double>(tn-T0).count());
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Done: %d primes in %.1fs\n",pcnt,chrono::duration<double>(T1-T0).count());

    // Verify a few known values
    printf("  a_2=%d, a_3=%d, a_5=%d, a_7=%d, a_11=%d, a_13=%d\n",
           ap[2],ap[3],ap[5],ap[7],ap[11],ap[13]);

    // Step 2: Build a_n multiplicatively
    printf("\n[2] Building a_n for n ≤ %d...\n",MAX_N);
    vector<int>an(MAX_N+1,0);
    an[1]=1;

    // Smallest prime factor for each n
    vector<int>spf(MAX_N+1,0);
    for(int p=2;p<=MAX_N;p++){
        if(spf[p])continue;
        for(int j=p;j<=MAX_N;j+=p)if(!spf[j])spf[j]=p;
    }

    // Bad primes: primes dividing the conductor
    // 12528 = 2^4 × 3^3 × 29... let me factor it
    int cond=CONDUCTOR;
    vector<int>bad_primes;
    {int c=cond;for(int p=2;p*p<=c;p++)if(c%p==0){bad_primes.push_back(p);while(c%p==0)c/=p;}if(c>1)bad_primes.push_back(c);}
    printf("  Bad primes (dividing N=%d):",CONDUCTOR);
    for(int p:bad_primes)printf(" %d",p);printf("\n");

    auto is_bad=[&](int p)->bool{for(int b:bad_primes)if(p==b)return true;return false;};

    for(int n=2;n<=MAX_N;n++){
        int p=spf[n];
        int m=n,k=0;
        while(m%p==0){m/=p;k++;}

        // Compute a_{p^k}
        int apk;
        if(is_bad(p)){
            // For bad primes: a_{p^k} = (a_p)^k
            apk=1;for(int i=0;i<k;i++)apk*=ap[p];
        } else {
            // For good primes: a_{p^k} = a_p * a_{p^{k-1}} - p * a_{p^{k-2}}
            // a_{p^0}=1, a_{p^1}=a_p
            if(k==1)apk=ap[p];
            else{
                int prev2=1,prev1=ap[p];
                for(int i=2;i<=k;i++){int t=ap[p]*prev1-p*prev2;prev2=prev1;prev1=t;}
                apk=prev1;
            }
        }
        an[n]=(m==1)?apk:apk*an[m]; // multiplicativity
    }
    printf("  a_1=%d, a_2=%d, a_3=%d, a_4=%d, a_5=%d, a_6=%d\n",
           an[1],an[2],an[3],an[4],an[5],an[6]);

    // Ground truth: L(E,1) partial sum
    double L1=0;
    for(int n=1;n<=MAX_N;n++)L1+=an[n]/(double)n;
    printf("  L(E,1) ≈ %.6f (partial sum, %d terms)\n\n",L1,MAX_N);

    // Step 3: Evaluate L(E, 1+it) on a fine grid
    printf("[3] Scanning |L(E, 1+it)|² for t in [0, 25]...\n");
    printf("    Ground truth (LMFDB 12528.a1 positive zeros):\n");
    printf("    0.3737, 2.0160, 2.2421, 3.2710, 4.3333, 4.7613\n");
    printf("    5.2624, 6.1302, 6.9452, 7.6674, 8.1732, 8.3002\n\n");

    // Precompute log(n)
    vector<double>logn(MAX_N+1);
    for(int n=1;n<=MAX_N;n++)logn[n]=log((double)n);

    auto eval_L=[&](double t)->C{
        C s(1.0,t);
        C val(0,0);
        for(int n=1;n<=MAX_N;n++){
            if(an[n]==0)continue;
            // n^{-s} = n^{-1} * e^{-it*log(n)}
            double phase=-t*logn[n];
            val+=((double)an[n]/n)*C(cos(phase),sin(phase));
        }
        return val;
    };

    // Coarse scan: dt=0.005
    double dt=0.005;
    int nt=(int)(25.0/dt)+1;
    vector<double>absL2(nt);
    vector<double>tvals(nt);

    auto T2=chrono::high_resolution_clock::now();
    for(int i=0;i<nt;i++){
        tvals[i]=i*dt;
        C L=eval_L(tvals[i]);
        absL2[i]=norm(L); // |L|²
    }
    auto T3=chrono::high_resolution_clock::now();
    printf("  Coarse scan done: %d points in %.1fs\n",nt,
           chrono::duration<double>(T3-T2).count());

    // Find local minima of |L|²
    struct Zero{double t;double absL;};
    vector<Zero>zeros;

    for(int i=1;i<nt-1;i++){
        if(absL2[i]<absL2[i-1]&&absL2[i]<absL2[i+1]&&absL2[i]<0.1){
            // Refine with golden section search
            double lo=tvals[i-1],hi=tvals[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int iter=0;iter<60;iter++){
                double d=hi-lo;
                double t1=hi-gr*d,t2=lo+gr*d;
                double f1=norm(eval_L(t1)),f2=norm(eval_L(t2));
                if(f1<f2)hi=t2;else lo=t1;
            }
            double tzero=(lo+hi)/2;
            double az=abs(eval_L(tzero));
            if(az<0.5) // only real zeros
                zeros.push_back({tzero,az});
        }
    }

    // Sort by t
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("\n  Found %d zero candidates with |L| < 0.5:\n\n",(int)zeros.size());
    printf("  %-4s %-16s %-12s\n","#","t (our)","  |L(E,1+it)|");
    printf("  %-4s %-16s %-12s\n","--","-------","  ----------");
    for(int i=0;i<(int)zeros.size();i++){
        printf("  %-4d %-16.10f  %.6e\n",i+1,zeros[i].t,zeros[i].absL);
    }

    // Step 4: Compare with LMFDB
    double lmfdb_zeros[]={
        0.3736828300946308, 2.015980720258347, 2.242099560711393,
        3.271014416419036, 4.333311379304012, 4.761276988235653,
        5.262360862039535, 6.130218226268229, 6.945243956632316,
        7.667388920540315, 8.173216072731890, 8.300153695490957,
        9.476872949530569, 10.11451040863462, 10.42551818559099,
        11.33792955849739, 11.65392769872565, 12.25748846017716,
        12.96421285170330, 13.38418166429292, 14.24172823276872,
        14.63707952836739, 15.17903718014217, 15.69325900966542,
        16.19081983729338
    };
    int n_lmfdb=25;

    printf("\n=== COMPARISON WITH LMFDB (25 zeros) ===\n");
    printf("%-4s %-16s %-16s %-10s %-12s\n","#","LMFDB γ","Our γ","Error","  |L|");
    printf("%-4s %-16s %-16s %-10s %-12s\n","--","-------","-----","-----","  ---");

    int matched=0;
    for(int i=0;i<n_lmfdb;i++){
        double gt=lmfdb_zeros[i];
        // Find closest zero in our list
        double best_err=1e30;int best_j=-1;
        for(int j=0;j<(int)zeros.size();j++){
            double err=fabs(zeros[j].t-gt);
            if(err<best_err){best_err=err;best_j=j;}
        }
        if(best_j>=0&&best_err<0.5){
            printf("%-4d %-16.10f %-16.10f %-10.6f  %.2e  %s\n",
                   i+1,gt,zeros[best_j].t,best_err,zeros[best_j].absL,
                   best_err<0.05?"✓":"~");
            if(best_err<0.1)matched++;
        } else {
            printf("%-4d %-16.10f %-16s %-10s  %-12s  ✗\n",
                   i+1,gt,"NOT FOUND","---","---");
        }
    }

    auto T4=chrono::high_resolution_clock::now();
    printf("\n╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  RESULTADO: %d/%d zeros LMFDB matched (error < 0.1)       ║\n",matched,n_lmfdb);
    printf("║  Total time: %.1fs                                        ║\n",
           chrono::duration<double>(T4-T0).count());
    printf("╚═══════════════════════════════════════════════════════════════╝\n");
    return 0;
}
