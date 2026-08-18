// zeros_LE_v3.cpp — Zeros of L(E,s) via Approximate Functional Equation
// Curve: y²=x³+3x+5, Conductor N=12528, LMFDB: 12528.a1
//
// AFE: L(E,s) = Σ a_n/n^s · G(s,n) + ε·W(s)·Σ a_n/n^{2-s} · G(2-s,n)
// where G(s,n) = (1/Γ(s))·∫_{2πn/√N}^∞ t^{s-1} e^{-t} dt = Γ(s, 2πn/√N)/Γ(s)
// Only ~√(N/2π) ≈ 45 terms needed!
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

int count_ap_brute(i64 A,i64 B,i64 p){
    int count=1;
    for(i64 x=0;x<p;x++){
        i64 rhs=((x*x%p*x%p+A*x%p+B)%p+p)%p;
        if(rhs==0)count++;
        else if(powmod(rhs,(p-1)/2,p)==1)count+=2;
    }
    return p+1-count;
}

// ======= Complex Gamma & Incomplete Gamma =======
// Lanczos approximation for log Γ(z)
C lngamma(C z){
    static const double c[]={
        0.99999999999980993,676.5203681218851,-1259.1392167224028,
        771.32342877765313,-176.61502916214059,12.507343278686905,
        -0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7};
    if(z.real()<0.5) return log(M_PI/sin(M_PI*z))-lngamma(1.0-z);
    z-=1.0; C x=c[0];
    for(int i=1;i<9;i++)x+=c[i]/(z+(double)i);
    C t=z+7.5;
    return 0.5*log(2.0*M_PI)+(z+0.5)*log(t)-t+log(x);
}
C cgamma(C z){return exp(lngamma(z));}

// Upper incomplete gamma Γ(s,x) via continued fraction (Legendre)
// Valid for |x| > |s|, which is our case since x = 2πn/√N ≥ 2π/√12528 ≈ 0.056
// For large x: Γ(s,x) = x^{s-1} e^{-x} · CF
C upper_inc_gamma(C s, double x){
    if(x<1e-10) return cgamma(s); // Γ(s,0) = Γ(s)
    // For small x, use series: Γ(s,x) = Γ(s) - γ(s,x) where γ(s,x) = Σ (-1)^n x^{s+n}/((s+n)n!)
    if(x < abs(s)+1.0){
        // Use lower incomplete gamma series: γ(s,x) = Σ_{n=0}^∞ (-1)^n x^{s+n}/((s+n)n!)
        C gamma_s = cgamma(s);
        C term = pow(C(x,0),s)/s;
        C sum = term;
        for(int n=1;n<200;n++){
            term *= -x/(double)n;
            term /= (s+(double)n);
            sum += term;
            if(abs(term)<abs(sum)*1e-15) break;
        }
        return gamma_s - sum; // Γ(s,x) = Γ(s) - γ(s,x)
    }
    // Continued fraction: Γ(s,x) = e^{-x} x^s · 1/(x+1-s- 1·(1-s)/(x+3-s- 2·(2-s)/(x+5-s-...)))
    // Modified Lentz method
    C f = C(1e-30,0);
    C Cf = f, Df = C(0,0);
    C a_cf, b_cf;
    b_cf = C(x,0) + 1.0 - s;
    Cf = b_cf; Df = 1.0/b_cf; f = Cf*Df;
    for(int n=1;n<300;n++){
        a_cf = -(double)n * ((double)n - s);
        b_cf = C(x,0) + (2.0*n+1.0) - s;
        Df = b_cf + a_cf*Df;
        if(abs(Df)<1e-30) Df=C(1e-30,0);
        Cf = b_cf + a_cf/Cf;
        if(abs(Cf)<1e-30) Cf=C(1e-30,0);
        Df = 1.0/Df;
        C delta = Cf*Df;
        f *= delta;
        if(abs(delta-1.0)<1e-15) break;
    }
    return exp(-x) * pow(C(x,0),s) / f;
}

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();
    const i64 A=3,B=5;
    const int N=12528;
    const int NTERMS=300; // More than enough (√N/2π ≈ 45)

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  ZEROS OF L(E,s) via Approximate Functional Equation   ║\n");
    printf("║  Curve: y²=x³+3x+5, Conductor N=%d                 ║\n",N);
    printf("╚══════════════════════════════════════════════════════════╝\n\n");

    // Step 1: Compute a_p for small primes
    printf("[1] Computing a_p for p ≤ %d...\n",NTERMS);
    vector<bool>is_p(NTERMS+1,true);is_p[0]=is_p[1]=false;
    for(int i=2;i*i<=NTERMS;i++)if(is_p[i])for(int j=i*i;j<=NTERMS;j+=i)is_p[j]=false;

    vector<int>ap_tab(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++) if(is_p[p]) ap_tab[p]=count_ap_brute(A,B,p);
    printf("  a_2=%d, a_3=%d, a_5=%d, a_7=%d, a_11=%d, a_13=%d, a_29=%d\n",
           ap_tab[2],ap_tab[3],ap_tab[5],ap_tab[7],ap_tab[11],ap_tab[13],ap_tab[29]);

    // Step 2: Build a_n multiplicatively
    printf("[2] Building a_n for n ≤ %d...\n",NTERMS);
    vector<int>an(NTERMS+1,0);
    an[1]=1;
    vector<int>spf(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++){if(spf[p])continue;for(int j=p;j<=NTERMS;j+=p)if(!spf[j])spf[j]=p;}

    // Bad primes: 12528 = 2^4 × 3 × 523... let me factor properly
    int cond=N;vector<int>bad_p;
    {int c=cond;for(int p=2;p*p<=c;p++)if(c%p==0){bad_p.push_back(p);while(c%p==0)c/=p;}if(c>1)bad_p.push_back(c);}
    printf("  N=%d = ",N);
    {int c=N;for(int p:bad_p){int k=0;while(c%p==0){c/=p;k++;}printf("%d^%d",p,k);if(c>1)printf(" × ");}printf("\n");}

    auto is_bad=[&](int p)->bool{for(int b:bad_p)if(p==b)return true;return false;};

    for(int n=2;n<=NTERMS;n++){
        int p=spf[n],m=n,k=0;
        while(m%p==0){m/=p;k++;}
        int apk;
        if(is_bad(p)){apk=1;for(int i=0;i<k;i++)apk*=ap_tab[p];}
        else{
            if(k==1)apk=ap_tab[p];
            else{int p2=1,p1=ap_tab[p];for(int i=2;i<=k;i++){int t=ap_tab[p]*p1-p*p2;p2=p1;p1=t;}apk=p1;}
        }
        an[n]=(m==1)?apk:apk*an[m];
    }

    // Step 3: Determine root number ε
    // Try both ε=+1 and ε=-1, see which gives L(E,1) closer to known value
    double sqrtN=sqrt((double)N);
    double scale=2.0*M_PI/sqrtN; // 2π/√N

    // Evaluate L(E,1) via AFE with both epsilon values
    auto eval_L_AFE=[&](C s, double epsilon)->C{
        C sum1(0,0), sum2(0,0);
        C gamma_s = cgamma(s);
        C gamma_2ms = cgamma(2.0-s);

        for(int n=1;n<=NTERMS;n++){
            if(an[n]==0)continue;
            double xn = scale * n; // 2πn/√N
            // Term 1: a_n/n^s · Γ(s, xn)/Γ(s)
            C ns = exp(-s*log((double)n));
            C g1 = upper_inc_gamma(s, xn) / gamma_s;
            sum1 += (double)an[n] * ns * g1;

            // Term 2: a_n/n^{2-s} · Γ(2-s, xn)/Γ(2-s)
            C n2ms = exp(-(2.0-s)*log((double)n));
            C g2 = upper_inc_gamma(2.0-s, xn) / gamma_2ms;
            sum2 += (double)an[n] * n2ms * g2;
        }

        // W(s) = ε · (√N/2π)^{2-2s} · Γ(2-s)/Γ(s)
        C W = epsilon * exp((2.0-2.0*s)*log(sqrtN/(2.0*M_PI))) * gamma_2ms / gamma_s;

        return sum1 + W * sum2;
    };

    printf("\n[3] Determining root number ε...\n");
    C L1_plus  = eval_L_AFE(C(1,0), +1.0);
    C L1_minus = eval_L_AFE(C(1,0), -1.0);
    printf("  L(E,1) with ε=+1: %.6f + %.6fi\n",L1_plus.real(),L1_plus.imag());
    printf("  L(E,1) with ε=-1: %.6f + %.6fi\n",L1_minus.real(),L1_minus.imag());

    // L(E,1) should be REAL (since s=1 is on the critical line and a_n are real)
    // The one with smaller imaginary part is correct
    double eps;
    if(fabs(L1_plus.imag())<fabs(L1_minus.imag())){
        eps=+1.0;printf("  => ε = +1 (rank 0)\n");
    }else{
        eps=-1.0;printf("  => ε = -1 (rank 1 or odd functional equation)\n");
    }
    C L1=eval_L_AFE(C(1,0),eps);
    printf("  L(E,1) = %.10f (should match LMFDB)\n\n",L1.real());

    // Step 4: Scan for zeros on critical line Re(s)=1
    printf("[4] Scanning L(E, 1+it) via AFE for t in [0, 25]...\n");
    printf("    LMFDB ground truth: 0.3737, 2.0160, 2.2421, 3.2710, 4.3333\n\n");

    auto T2=chrono::high_resolution_clock::now();

    // Coarse scan
    double dt=0.02;
    int nt=(int)(25.0/dt)+1;
    vector<double>absL2(nt);
    vector<double>tvals(nt);
    vector<C>Lvals(nt);
    for(int i=0;i<nt;i++){
        tvals[i]=i*dt;
        Lvals[i]=eval_L_AFE(C(1.0,tvals[i]),eps);
        absL2[i]=norm(Lvals[i]);
    }
    auto T3=chrono::high_resolution_clock::now();
    printf("  Coarse scan: %d points in %.1fs\n",nt,chrono::duration<double>(T3-T2).count());

    // Find minima
    struct Zero{double t;double absL;};
    vector<Zero>zeros;
    for(int i=1;i<nt-1;i++){
        if(absL2[i]<absL2[i-1]&&absL2[i]<absL2[i+1]&&absL2[i]<0.05){
            double lo=tvals[i-1],hi=tvals[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int iter=0;iter<50;iter++){
                double d=hi-lo;
                double t1=hi-gr*d,t2=lo+gr*d;
                double f1=norm(eval_L_AFE(C(1,t1),eps));
                double f2=norm(eval_L_AFE(C(1,t2),eps));
                if(f1<f2)hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            double az=abs(eval_L_AFE(C(1,tz),eps));
            zeros.push_back({tz,az});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("  Found %d zero candidates:\n\n",(int)zeros.size());
    printf("  %-4s %-16s %12s\n","#","γ (our)","  |L|");
    for(int i=0;i<(int)zeros.size();i++)
        printf("  %-4d %-16.10f  %.2e\n",i+1,zeros[i].t,zeros[i].absL);

    // Compare with LMFDB
    double gt[]={0.3736828301,2.0159807203,2.2420995607,3.2710144164,
                 4.3333113793,4.7612769882,5.2623608620,6.1302182263,
                 6.9452439566,7.6673889205,8.1732160727,8.3001536955,
                 9.4768729495,10.1145104086,10.4255181856,11.3379295585,
                 11.6539276987,12.2574884602,12.9642128517,13.3841816643,
                 14.2417282328,14.6370795284,15.1790371801,15.6932590097,
                 16.1908198373};
    int ngt=25;

    printf("\n=== MATCH WITH LMFDB ===\n");
    printf("%-4s %-14s %-14s %-10s %-8s\n","#","LMFDB","Ours","Error","|L|");
    int matched=0;
    for(int i=0;i<ngt;i++){
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)zeros.size();j++){
            double e=fabs(zeros[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.2){
            printf("%-4d %-14.8f %-14.8f %-10.6f %-8.1e %s\n",
                   i+1,gt[i],zeros[bj].t,best,zeros[bj].absL,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched++;
        }else{
            printf("%-4d %-14.8f %-14s %-10s\n",i+1,gt[i],"MISS","---");
        }
    }
    auto T4=chrono::high_resolution_clock::now();
    printf("\n╔═════════════════════════════════════════════════════════╗\n");
    printf("║  MATCHED: %2d / %2d LMFDB zeros                        ║\n",matched,ngt);
    printf("║  Time: %.1fs (a_p: %.1fs, scan: %.1fs)               ║\n",
           chrono::duration<double>(T4-T0).count(),
           chrono::duration<double>(T2-T0).count(),
           chrono::duration<double>(T4-T2).count());
    printf("╚═════════════════════════════════════════════════════════╝\n");
    return 0;
}
