// zeros_LE_v9.cpp — Use EXACT LMFDB Euler factors as ground truth for a_p
// Then compute L(E,s) via theta integral and find zeros
// This bypasses any issues with our point counting for [0,0,0,3,5]
#define _USE_MATH_DEFINES
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <complex>
#include <algorithm>
#include <chrono>
using namespace std;
typedef complex<double> C;

C lngamma(C z){
    static const double c[]={0.99999999999980993,676.5203681218851,-1259.1392167224028,
        771.32342877765313,-176.61502916214059,12.507343278686905,
        -0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7};
    if(z.real()<0.5)return log(M_PI/sin(M_PI*z))-lngamma(1.0-z);
    z-=1.0;C x=c[0];for(int i=1;i<9;i++)x+=c[i]/(z+(double)i);
    C t=z+7.5;return 0.5*log(2.0*M_PI)+(z+0.5)*log(t)-t+log(x);
}

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();
    const int N=12528;
    const double eps=-1.0;
    double sqrtN=sqrt((double)N);
    double alpha=2.0*M_PI/sqrtN;

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  L(E,s) ZEROS — LMFDB Euler Factors as Input (v9)      ║\n");
    printf("║  L-function: 2-12528-1.1-c1-0-11, ε=-1, rank 1        ║\n");
    printf("╚══════════════════════════════════════════════════════════╝\n\n");

    // LMFDB Euler factors for 2-12528-1.1-c1-0-11
    // bad_lfactors: [2,[1]], [3,[1]], [29,[1,-1]]
    // For bad prime p with factor [1]: a_p = 0 (additive reduction)
    // For bad prime p=29 with [1,-1]: a_p = 1 (multiplicative reduction)
    // For good prime p with [1, c, p]: a_p = -c
    const int MAXN = 2000;
    vector<int>ap_lmfdb(MAXN+1, 0);
    // From LMFDB download:
    // Bad: p=2: a=0, p=3: a=0, p=29: a=1
    ap_lmfdb[2]=0; ap_lmfdb[3]=0; ap_lmfdb[29]=1;
    // Good primes (a_p = -coefficient of T in Euler factor):
    ap_lmfdb[5]=-4; ap_lmfdb[7]=-2; ap_lmfdb[11]=-6; ap_lmfdb[13]=5;
    ap_lmfdb[17]=3; ap_lmfdb[19]=-3; ap_lmfdb[23]=-5;
    ap_lmfdb[31]=-3; ap_lmfdb[37]=4; ap_lmfdb[41]=3; ap_lmfdb[43]=5;
    ap_lmfdb[47]=12; ap_lmfdb[53]=-14; ap_lmfdb[59]=-11; ap_lmfdb[61]=0;
    ap_lmfdb[67]=-6; ap_lmfdb[71]=9; ap_lmfdb[73]=14; ap_lmfdb[79]=8;
    ap_lmfdb[83]=15; ap_lmfdb[89]=-6; ap_lmfdb[97]=14;

    // Also compute a_p by brute force for primes up to MAXN
    // to fill in primes > 97
    typedef unsigned __int128 u128;
    auto powmod=[](long long a,long long e,long long m)->long long{
        long long r=1;a%=m;for(;e;e>>=1){if(e&1)r=(u128)r*a%m;a=(u128)a*a%m;}return r;};

    // The LMFDB curve 12528.a1 has ainvariants... we need to figure out
    // the actual equation. We know it's NOT [0,0,0,3,5] since a_7 differs.
    // Let me use SageMath format from LMFDB.
    // From page: "Minimal quadratic twist 6264.a1", twist by -4
    // The curve is a TWIST of 6264.a1 by -4.
    // 
    // Alternative: use LMFDB a_p for small primes, and for p > 97,
    // we need the correct Weierstrass equation.
    // From LMFDB download link: let's get the full q-expansion

    // For now, let's just use the first 97 primes from LMFDB
    // and build a_n from those. We have 25 primes, enough for n up to ~97²≈9400
    // if we only use prime powers of those primes.

    // Sieve primes
    vector<bool>isp(MAXN+1,true);isp[0]=isp[1]=false;
    for(int i=2;i*i<=MAXN;i++)if(isp[i])for(int j=i*i;j<=MAXN;j+=i)isp[j]=false;

    // For primes > 97 that we don't have from LMFDB, compute from [0,0,0,3,5]
    // BUT adjust: the LMFDB curve is a quadratic twist by d of [0,0,0,3,5]
    // Twist by d: a_p(twist) = (d/p) * a_p(original) where (d/p) = Legendre
    // Let's find d by comparing known a_p:
    // p=5: LMFDB=-4, ours=-4 → (d/5)=1
    // p=7: LMFDB=-2, ours=1 → (d/7)=-2/1=-2 — NOT ±1!
    // This means it's NOT a simple twist. The curves are genuinely different.
    
    // Let's just use the q-expansion from LMFDB
    // The LMFDB Dirichlet coefficients: [1,0,0,0,-4,0,-2,0,0,0,-6,0,5,0,0,0,3,0,-3,0,...]
    // These are a_n for the ANALYTIC normalization where a_n is defined from
    // the Dirichlet series as given. For n=p prime, good reduction: a_p from Euler.
    // For n=p^k (good): a_{p^k} = a_p·a_{p^{k-1}} - p·a_{p^{k-2}}
    // For n=p (bad, additive): a_p = 0
    // For n=p^k (bad, additive): a_{p^k} = 0
    // For n=p (bad, multiplicative): a_p = ±1
    // For n=p^k (bad, mult): a_{p^k} = (a_p)^k
    // For composite n=m·q with gcd(m,q)=1: a_n = a_m · a_q

    // LMFDB Dirichlet coefficients (first 102):
    int lmfdb_an[] = {0, // index 0 unused
        1, 0, 0, 0, -4, 0, -2, 0, 0, 0,    // 1-10
        -6, 0, 5, 0, 0, 0, 3, 0, -3, 0,     // 11-20
        0, 0, -5, 0, 11, 0, 0, 0, 1, 0,     // 21-30
        -3, 0, 0, 0, 8, 0, 4, 0, 0, 0,      // 31-40
        3, 0, 5, 0, 0, 0, 12, 0, -3, 0,     // 41-50
        0, 0, -14, 0, 24, 0, 0, 0, -11, 0,  // 51-60
        0, 0, 0, 0, -20, 0, -6, 0, 0, 0,    // 61-70
        9, 0, 14, 0, 0, 0, 12, 0, 8, 0,     // 71-80
        0, 0, 15, 0, -12, 0, 0, 0, -6, 0,   // 81-90
        -10, 0, 0, 0, 12, 0, 14, 0, 0, 0,   // 91-100
        1, 0};                                // 101-102

    // Build a_n multiplicatively using LMFDB ap values
    vector<int>an(MAXN+1,0);
    an[1]=1;
    vector<int>spf(MAXN+1,0);
    for(int p=2;p<=MAXN;p++){if(spf[p])continue;for(int j=p;j<=MAXN;j+=p)if(!spf[j])spf[j]=p;}

    auto is_bad_add=[](int p){return p==2||p==3;};
    auto is_bad_mult=[](int p){return p==29;};

    for(int n=2;n<=MAXN;n++){
        int p=spf[n],m=n,k=0;while(m%p==0){m/=p;k++;}

        int apk;
        if(is_bad_add(p)){
            apk=0; // additive bad: all a_{p^k}=0
        } else if(is_bad_mult(p)){
            apk=1;for(int i=0;i<k;i++)apk*=ap_lmfdb[p]; // a_{p^k}=(a_p)^k
        } else if(p<=97 && ap_lmfdb[p]!=0){
            // Use LMFDB a_p
            if(k==1)apk=ap_lmfdb[p];
            else{int p2=1,p1=ap_lmfdb[p];for(int i=2;i<=k;i++){int t=ap_lmfdb[p]*p1-p*p2;p2=p1;p1=t;}apk=p1;}
        } else if(p<=97){
            // ap=0 not in LMFDB list, assume 0
            apk=0;
        } else {
            apk=0; // Don't have a_p for this prime
        }
        an[n]=(m==1)?apk:apk*an[m];
    }

    // Verify against LMFDB Dirichlet coefficients
    printf("[1] Verify a_n against LMFDB:\n    n   ours  LMFDB  match\n");
    int mismatch=0;
    for(int n=1;n<=min(MAXN,102);n++){
        if(n<=102 && an[n]!=lmfdb_an[n]){
            printf("    %-4d %-5d %-5d ✗\n",n,an[n],lmfdb_an[n]);
            mismatch++;
            if(mismatch>15)break;
        }
    }
    if(mismatch==0)printf("    ALL MATCH for n=1..102 ✓✓✓\n");
    else printf("    %d mismatches found\n",mismatch);

    // Print first 20
    printf("    Our a_n:   ");for(int n=1;n<=20;n++)printf("%d ",an[n]);printf("\n");
    printf("    LMFDB a_n: ");for(int n=1;n<=20;n++)printf("%d ",lmfdb_an[n]);printf("\n");

    // Theta function using LMFDB coefficients
    auto eval_Phi=[&](double t)->double{
        double sum=0;
        for(int n=1;n<=MAXN;n++){
            if(an[n]==0)continue;
            double ex=exp(-alpha*n*t);
            if(ex<1e-18)break;
            sum+=an[n]*ex;
        }
        return sum;
    };

    // Compute Λ(s) = ∫_1^∞ Φ(t)[t^{s-1}+ε·t^{1-s}]dt via Simpson on log scale
    auto eval_Lambda=[&](C s, int npts)->C{
        double V_max=log(50.0/alpha);
        double dv=V_max/npts;
        C integral(0,0);
        for(int i=0;i<=npts;i++){
            double v=i*dv,t=exp(v);
            double phi=eval_Phi(t);
            C val=phi*(exp(v*s)+eps*exp(v*(2.0-s)));
            double w=(i==0||i==npts)?1.0:(i%2==1)?4.0:2.0;
            integral+=w*val*dv/3.0;
        }
        return integral;
    };

    auto eval_L=[&](C s,int npts)->C{
        C Lambda=eval_Lambda(s,npts);
        C factor=exp(s*log(2.0*M_PI)-s/2.0*log((double)N)-lngamma(s));
        return Lambda*factor;
    };

    auto adapt_npts=[](double gamma)->int{
        int n=400+(int)(50.0*fabs(gamma));if(n%2)n++;return n;};

    // [2] L(E,1)
    printf("\n[2] L(E,1) = ");
    C L1=eval_L(C(1,0),2000);
    printf("%.15f + %.15fi\n",L1.real(),L1.imag());

    // [3] Evaluate at LMFDB zeros
    double gt[]={0.8137754223,2.2703414640,3.1950677439,3.5963526157,
                 4.3109822712,5.0186123765,5.9672373251,6.3844764592,
                 7.4864511524,7.7689691154,8.2069225956,8.8977603970};
    int ngt=12;
    printf("\n[3] |L| at LMFDB zeros:\n");
    for(int i=0;i<ngt;i++){
        int np=adapt_npts(gt[i]);
        C v=eval_L(C(1,gt[i]),np);
        printf("    γ=%-14.10f  |L|=%10.4e (npts=%d) %s\n",gt[i],abs(v),np,
               abs(v)<1e-6?"✓✓ ZERO":abs(v)<0.01?"✓ ZERO":abs(v)<0.1?"~":"");
    }

    // [4] Scan
    printf("\n[4] Scanning for zeros...\n");
    auto T1=chrono::high_resolution_clock::now();
    double dt=0.01;
    int nt=(int)(12.0/dt)+1;
    vector<double>absLv(nt),tv(nt);
    for(int i=0;i<nt;i++){
        tv[i]=i*dt;int np=adapt_npts(tv[i]);
        absLv[i]=abs(eval_L(C(1,tv[i]),np));
    }
    auto T2=chrono::high_resolution_clock::now();
    printf("  %d pts in %.1fs\n",nt,chrono::duration<double>(T2-T1).count());

    struct Z{double t,v;};
    vector<Z>zeros;
    for(int i=1;i<nt-1;i++){
        if(absLv[i]<absLv[i-1]&&absLv[i]<absLv[i+1]&&absLv[i]<0.5){
            double lo=tv[i-1],hi=tv[i+1],gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<40;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                int n1=adapt_npts(t1),n2=adapt_npts(t2);
                if(abs(eval_L(C(1,t1),n1))<abs(eval_L(C(1,t2),n2)))hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;int np=adapt_npts(tz);
            zeros.push_back({tz,abs(eval_L(C(1,tz),np))});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("  Found %d:\n",(int)zeros.size());
    for(int i=0;i<(int)zeros.size()&&i<20;i++){
        const char*q=zeros[i].v<1e-6?"★★★":zeros[i].v<0.01?"★★":zeros[i].v<0.1?"★":"?";
        printf("  %-4d γ=%-14.10f  |L|=%.2e  %s\n",i+1,zeros[i].t,zeros[i].v,q);
    }

    // Match
    printf("\n=== MATCH ===\n");
    int matched=0;
    for(int i=0;i<ngt;i++){
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)zeros.size();j++){
            double e=fabs(zeros[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.15){
            printf("%-4d %-14.10f %-14.10f err=%-10.6f |L|=%-8.1e %s\n",
                   i+1,gt[i],zeros[bj].t,best,zeros[bj].v,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched++;
        }else printf("%-4d %-14.10f MISS\n",i+1,gt[i]);
    }

    auto T3=chrono::high_resolution_clock::now();
    printf("\n╔═════════════════════════════════════════════════════╗\n");
    printf("║  MATCHED: %2d / %2d  |  Time: %.1fs                ║\n",matched,ngt,
           chrono::duration<double>(T3-T0).count());
    printf("╚═════════════════════════════════════════════════════╝\n");
    return 0;
}
