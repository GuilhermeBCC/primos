// zeros_LE_v5.cpp — Correct zeros via AFE with verified ground truth
// Curve: y²=x³+3x+5, N=12528, LMFDB: 12528.a1 (Cremona: 12528f1)
// L-function: 2-12528-1.1-c1-0-1 (ε=+1, rank 0, L(E,1)≈0.046)
// Ground truth zeros: 0.3950, 1.7977, 2.5107, 3.3564, 3.9518, ...
//
// Key fix: use NORMALIZED incomplete gamma to prevent overflow.
// Λ(s) = (√N/2π)^s · Γ(s) · L(E,s) = ε · Λ(2-s)
// AFE: L(E,s) = Σ a_n/n^s · G(s,y_n) + ε·R(s)·Σ a_n/n^{2-s} · G(2-s,y_n)
// where y_n = 2πn/√N, G(s,y) = Γ(s,y)/Γ(s), R(s) = (√N/2π)^{2-2s}·Γ(2-s)/Γ(s)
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

int count_ap(i64 A,i64 B,i64 p){
    int c=1;for(i64 x=0;x<p;x++){
        i64 r=((x*x%p*x%p+A*x%p+B)%p+p)%p;
        if(r==0)c++;else if(powmod(r,(p-1)/2,p)==1)c+=2;}
    return p+1-c;
}

// ===== Complex log-Gamma (Lanczos, g=7) =====
C lngamma(C z){
    static const double c[]={0.99999999999980993,676.5203681218851,-1259.1392167224028,
        771.32342877765313,-176.61502916214059,12.507343278686905,
        -0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7};
    if(z.real()<0.5)return log(M_PI/sin(M_PI*z))-lngamma(1.0-z);
    z-=1.0;C x=c[0];for(int i=1;i<9;i++)x+=c[i]/(z+(double)i);
    C t=z+7.5;return 0.5*log(2.0*M_PI)+(z+0.5)*log(t)-t+log(x);
}
C cgamma(C z){return exp(lngamma(z));}

// ===== Regularized upper incomplete gamma Q(s,x) = Γ(s,x)/Γ(s) =====
// Computed as 1 - P(s,x) for small x, or via CF for large x.
// This is NUMERICALLY STABLE (always between 0 and 1 for real s,x>0).
C reg_upper_gamma(C s, double x){
    if(x < 1e-15) return C(1.0,0); // Q(s,0)=1
    // For |x| < |s|+1: use series for P(s,x) = γ(s,x)/Γ(s) = e^{-x} x^s/Γ(s) · Σ x^n/Γ(s+n+1)
    //  P(s,x) = e^{-x} Σ_{n=0}^∞ x^{s+n} / (s(s+1)...(s+n) · Γ(s))
    //         = (e^{-x} x^s / Γ(s)) · Σ_{n=0}^∞ x^n / (s·(s+1)·...·(s+n))
    if(x < abs(s)+1.0){
        // P(s,x) series
        C term = 1.0/s;
        C sum = term;
        for(int n=1;n<300;n++){
            term *= x/(s+(double)n);
            sum += term;
            if(abs(term)<abs(sum)*1e-15) break;
        }
        // P = exp(-x + s*log(x) - lngamma(s)) * sum
        C logP = -x + s*log(C(x,0)) - lngamma(s) + log(sum);
        return 1.0 - exp(logP);
    }
    // Continued fraction for Q(s,x):
    // Q(s,x) = e^{-x} x^s / Γ(s) · 1/(x+1-s- 1(1-s)/(x+3-s- 2(2-s)/(x+5-s-...)))
    // Using modified Lentz
    C b0 = C(x,0)+1.0-s;
    C f=b0, Cf=b0, Df=1.0/b0;
    f=Cf*Df;
    for(int n=1;n<300;n++){
        C an = -(double)n*((double)n-s);
        C bn = C(x,0)+(2.0*n+1.0)-s;
        Df=bn+an*Df; if(abs(Df)<1e-30)Df=C(1e-30,0);
        Cf=bn+an/Cf; if(abs(Cf)<1e-30)Cf=C(1e-30,0);
        Df=1.0/Df; C delta=Cf*Df; f*=delta;
        if(abs(delta-1.0)<1e-15)break;
    }
    // Q = exp(-x + s*log(x) - lngamma(s)) / f
    C logQ = -x + s*log(C(x,0)) - lngamma(s) - log(f);
    return exp(logQ);
}

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();
    const i64 A=3,B=5;
    const int N=12528;
    const int NTERMS=300;
    const double eps=+1.0; // root number +1 (rank 0, order_of_vanishing=0)
    double sqrtN=sqrt((double)N);
    double scale=2.0*M_PI/sqrtN;

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  ZEROS OF L(E,s) — AFE v5 (stabilized)                 ║\n");
    printf("║  y²=x³+3x+5, N=%d, ε=+1, rank 0                    ║\n",N);
    printf("║  LMFDB: 2-12528-1.1-c1-0-1                             ║\n");
    printf("╚══════════════════════════════════════════════════════════╝\n\n");

    // Build a_n
    vector<bool>isp(NTERMS+1,true);isp[0]=isp[1]=false;
    for(int i=2;i*i<=NTERMS;i++)if(isp[i])for(int j=i*i;j<=NTERMS;j+=i)isp[j]=false;
    vector<int>apt(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++)if(isp[p])apt[p]=count_ap(A,B,p);
    vector<int>an(NTERMS+1,0);an[1]=1;
    vector<int>spf(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++){if(spf[p])continue;for(int j=p;j<=NTERMS;j+=p)if(!spf[j])spf[j]=p;}
    auto is_bad=[](int p){return p==2||p==3||p==29;};
    for(int n=2;n<=NTERMS;n++){
        int p=spf[n],m=n,k=0;while(m%p==0){m/=p;k++;}
        int apk;
        if(is_bad(p)){apk=1;for(int i=0;i<k;i++)apk*=apt[p];}
        else{if(k==1)apk=apt[p];else{int p2=1,p1=apt[p];for(int i=2;i<=k;i++){int t=apt[p]*p1-p*p2;p2=p1;p1=t;}apk=p1;}}
        an[n]=(m==1)?apk:apk*an[m];
    }
    printf("[1] a_n built. a_2=%d a_3=%d a_5=%d a_7=%d a_29=%d\n\n",an[2],an[3],an[5],an[7],an[29]);

    // AFE with regularized incomplete gamma (stable!)
    auto eval_L=[&](double t)->C{
        C s(1.0,t);
        C sum1(0,0),sum2(0,0);
        for(int n=1;n<=NTERMS;n++){
            if(an[n]==0)continue;
            double yn=scale*n; // 2πn/√N
            C ns=exp(-s*log((double)n));
            C g1=reg_upper_gamma(s,yn); // Γ(s,yn)/Γ(s)
            sum1+=(double)an[n]*ns*g1;

            C s2=2.0-s;
            C n2s=exp(-s2*log((double)n));
            C g2=reg_upper_gamma(s2,yn);
            sum2+=(double)an[n]*n2s*g2;
        }
        // R(s) = ε · exp((2-2s)·log(√N/2π)) · Γ(2-s)/Γ(s)
        // For s=1+it: 2-2s = -2it, so (√N/2π)^{-2it} is pure phase
        // Γ(1-it)/Γ(1+it) is also pure phase. So |R|=1.
        C R = eps * exp((2.0-2.0*s)*log(sqrtN/(2.0*M_PI))) * cgamma(2.0-s)/cgamma(s);
        return sum1 + R*sum2;
    };

    // [2] Verify at s=1
    C L1=eval_L(0.0);
    printf("[2] L(E,1) = %.10f + %.10fi\n",L1.real(),L1.imag());
    printf("    (should be ~0.046 for rank 0)\n\n");

    // [3] Evaluate at CORRECT LMFDB zeros (2-12528-1.1-c1-0-1)
    double gt[]={0.3950262216,1.7977047647,2.5106650297,3.3563697620,3.9517667718,
                 4.8340478408,5.5799485538,6.1093970096,6.7737624449,7.4857265596,
                 8.1377039957,8.7843040406,9.1909739339,10.1698207794};
    int ngt=14;
    printf("[3] |L(E,1+iγ)| at CORRECT LMFDB zeros (2-12528-1.1-c1-0-1):\n\n");
    printf("    %-4s %-14s  %12s  %s\n","#","γ (LMFDB)","|L|","Status");
    for(int i=0;i<ngt;i++){
        double v=abs(eval_L(gt[i]));
        printf("    %-4d %-14.10f  %12.4e  %s\n",i+1,gt[i],v,
               v<1e-6?"✓✓ EXACT ZERO":v<0.01?"✓ ZERO":v<0.1?"~ NEAR":"✗ NOT");
    }

    // [4] Fine scan
    printf("\n[4] Fine scan for zeros, t ∈ [0, 20], dt=0.002:\n");
    auto T1=chrono::high_resolution_clock::now();
    double dt=0.002;
    int nt=(int)(20.0/dt)+1;
    vector<double>absL(nt),tv(nt);
    for(int i=0;i<nt;i++){tv[i]=i*dt;absL[i]=abs(eval_L(tv[i]));}
    auto T2=chrono::high_resolution_clock::now();
    printf("  %d points in %.1fs\n",nt,chrono::duration<double>(T2-T1).count());

    // Find minima
    struct Z{double t,v;};
    vector<Z>zeros;
    for(int i=1;i<nt-1;i++){
        if(absL[i]<absL[i-1]&&absL[i]<absL[i+1]&&absL[i]<1.0){
            double lo=tv[i-1],hi=tv[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<50;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                if(abs(eval_L(t1))<abs(eval_L(t2)))hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            zeros.push_back({tz,abs(eval_L(tz))});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("  Found %d candidates:\n\n",(int)zeros.size());
    printf("  %-4s %-16s %12s  %s\n","#","γ (ours)","|L|","Quality");
    for(int i=0;i<(int)zeros.size()&&i<30;i++){
        const char*q=zeros[i].v<1e-8?"★★★":zeros[i].v<0.01?"★★":zeros[i].v<0.1?"★":"?";
        printf("  %-4d %-16.10f  %10.4e  %s\n",i+1,zeros[i].t,zeros[i].v,q);
    }

    // [5] Match
    printf("\n[5] MATCH: Our zeros vs LMFDB\n");
    printf("%-4s %-14s %-14s %-10s %-8s\n","#","LMFDB","Ours","Error","|L|");
    int matched=0;
    for(int i=0;i<ngt;i++){
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)zeros.size();j++){
            double e=fabs(zeros[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.2){
            printf("%-4d %-14.10f %-14.10f %-10.6f %-8.1e %s\n",
                   i+1,gt[i],zeros[bj].t,best,zeros[bj].v,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched++;
        }else printf("%-4d %-14.10f %-14s\n",i+1,gt[i],"MISS");
    }

    // Profile
    printf("\n[6] |L| profile:\n    %-6s %12s\n","t","|L|");
    for(double t=0;t<=20;t+=1.0){
        double v=abs(eval_L(t));
        printf("    %-6.1f %12.6f ",t,v);
        int b=min((int)(min(v,3.0)*20),60);for(int i=0;i<b;i++)printf("█");printf("\n");
    }

    auto T3=chrono::high_resolution_clock::now();
    printf("\n╔═════════════════════════════════════════════════════╗\n");
    printf("║  MATCHED: %2d / %2d  |  Time: %.1fs                ║\n",matched,ngt,
           chrono::duration<double>(T3-T0).count());
    printf("╚═════════════════════════════════════════════════════╝\n");
    return 0;
}
