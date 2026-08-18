// zeros_LE_v4.cpp — Diagnostic: evaluate L(E,1+it) at LMFDB positions + fine scan
// If |L| is small at LMFDB γ → our AFE is correct, just detection issue
// If |L| is large at LMFDB γ → wrong L-function or wrong conductor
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

C lngamma(C z){
    static const double c[]={0.99999999999980993,676.5203681218851,-1259.1392167224028,
        771.32342877765313,-176.61502916214059,12.507343278686905,
        -0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7};
    if(z.real()<0.5)return log(M_PI/sin(M_PI*z))-lngamma(1.0-z);
    z-=1.0;C x=c[0];for(int i=1;i<9;i++)x+=c[i]/(z+(double)i);
    C t=z+7.5;return 0.5*log(2.0*M_PI)+(z+0.5)*log(t)-t+log(x);
}
C cgamma(C z){return exp(lngamma(z));}

C upper_inc_gamma(C s,double x){
    if(x<1e-10)return cgamma(s);
    if(x<abs(s)+1.0){
        C gs=cgamma(s);C term=pow(C(x,0),s)/s;C sum=term;
        for(int n=1;n<200;n++){term*=-x/(double)n;term/=(s+(double)n);sum+=term;
            if(abs(term)<abs(sum)*1e-15)break;}return gs-sum;
    }
    C f=C(1e-30,0),Cf,Df,b0=C(x,0)+1.0-s;
    Cf=b0;Df=1.0/b0;f=Cf*Df;
    for(int n=1;n<300;n++){
        C a=-(double)n*((double)n-s);C b=C(x,0)+(2.0*n+1.0)-s;
        Df=b+a*Df;if(abs(Df)<1e-30)Df=C(1e-30,0);
        Cf=b+a/Cf;if(abs(Cf)<1e-30)Cf=C(1e-30,0);
        Df=1.0/Df;C d=Cf*Df;f*=d;if(abs(d-1.0)<1e-15)break;}
    return exp(-x)*pow(C(x,0),s)/f;
}

int main(){
    setbuf(stdout,NULL);
    const i64 A=3,B=5;
    const int N_cond=12528;
    const int NTERMS=300;
    double sqrtN=sqrt((double)N_cond);
    double scale=2.0*M_PI/sqrtN;

    printf("╔═══════════════════════════════════════════════════════╗\n");
    printf("║  DIAGNOSTIC: L(E,s) evaluation at LMFDB zeros       ║\n");
    printf("║  y²=x³+3x+5, N=%d                                ║\n",N_cond);
    printf("╚═══════════════════════════════════════════════════════╝\n\n");

    // Build a_n
    vector<bool>isp(NTERMS+1,true);isp[0]=isp[1]=false;
    for(int i=2;i*i<=NTERMS;i++)if(isp[i])for(int j=i*i;j<=NTERMS;j+=i)isp[j]=false;
    vector<int>apt(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++)if(isp[p])apt[p]=count_ap(A,B,p);
    vector<int>an(NTERMS+1,0);an[1]=1;
    vector<int>spf(NTERMS+1,0);
    for(int p=2;p<=NTERMS;p++){if(spf[p])continue;for(int j=p;j<=NTERMS;j+=p)if(!spf[j])spf[j]=p;}
    // bad primes of 12528 = 2^4 × 3^3 × 29
    auto is_bad=[](int p){return p==2||p==3||p==29;};
    for(int n=2;n<=NTERMS;n++){
        int p=spf[n],m=n,k=0;while(m%p==0){m/=p;k++;}
        int apk;
        if(is_bad(p)){apk=1;for(int i=0;i<k;i++)apk*=apt[p];}
        else{if(k==1)apk=apt[p];else{int p2=1,p1=apt[p];for(int i=2;i<=k;i++){int t=apt[p]*p1-p*p2;p2=p1;p1=t;}apk=p1;}}
        an[n]=(m==1)?apk:apk*an[m];
    }

    // AFE evaluator
    auto eval_L=[&](double t, double eps)->C{
        C s(1.0,t);
        C gs=cgamma(s),g2s=cgamma(2.0-s);
        C sum1(0,0),sum2(0,0);
        for(int n=1;n<=NTERMS;n++){
            if(an[n]==0)continue;
            double xn=scale*n;
            C ns=exp(-s*log((double)n));
            sum1+=(double)an[n]*ns*upper_inc_gamma(s,xn)/gs;
            C n2s=exp(-(2.0-s)*log((double)n));
            sum2+=(double)an[n]*n2s*upper_inc_gamma(2.0-s,xn)/g2s;
        }
        C W=eps*exp((2.0-2.0*s)*log(sqrtN/(2.0*M_PI)))*g2s/gs;
        return sum1+W*sum2;
    };

    // Test both epsilon values
    printf("[1] Root number diagnostic:\n");
    for(double eps:{+1.0,-1.0}){
        C v=eval_L(0.0,eps);
        printf("  ε=%+.0f: L(E,1) = %.10f + %.10fi\n",eps,v.real(),v.imag());
    }
    double eps=-1.0; // from v3 result
    printf("  Using ε=-1 (L(E,1)=0 → rank ≥ 1)\n\n");

    // [2] Evaluate at LMFDB zeros (from L-function 2-12528-1.1-c1-0-0)
    double lmfdb_zeros[]={0.3736828301,2.0159807203,2.2420995607,3.2710144164,
        4.3333113793,4.7612769882,5.2623608620,6.1302182263,
        6.9452439566,7.6673889205};
    printf("[2] |L(E, 1+iγ)| at LMFDB zero positions:\n");
    printf("    (If |L| ≈ 0 → correct L-function. If |L| >> 0 → wrong zeros.)\n\n");
    printf("    %-14s  %12s  %12s\n","LMFDB γ","|L| (ε=-1)","|L| (ε=+1)");
    for(int i=0;i<10;i++){
        double t=lmfdb_zeros[i];
        double v1=abs(eval_L(t,-1));
        double v2=abs(eval_L(t,+1));
        printf("    %-14.10f  %12.4e  %12.4e  %s\n",t,v1,v2,
               (v1<0.01||v2<0.01)?"✓ ZERO":"✗ NOT ZERO");
    }

    // [3] Fine scan to find ALL zeros with dt=0.002
    printf("\n[3] Fine scan |L(E,1+it)| for t in [0, 20], dt=0.002:\n");
    auto T0=chrono::high_resolution_clock::now();
    double dt=0.002;
    int nt=(int)(20.0/dt)+1;
    vector<double>absL(nt),tv(nt);
    for(int i=0;i<nt;i++){tv[i]=i*dt;absL[i]=abs(eval_L(tv[i],eps));}
    auto T1=chrono::high_resolution_clock::now();
    printf("  %d points in %.1fs\n",nt,chrono::duration<double>(T1-T0).count());

    // Find ALL local minima (no threshold filter)
    struct Z{double t;double v;};
    vector<Z>zeros;
    for(int i=1;i<nt-1;i++){
        if(absL[i]<absL[i-1]&&absL[i]<absL[i+1]&&absL[i]<0.5){
            // Refine
            double lo=tv[i-1],hi=tv[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<50;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                double f1=abs(eval_L(t1,eps)),f2=abs(eval_L(t2,eps));
                if(f1<f2)hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            zeros.push_back({tz,abs(eval_L(tz,eps))});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});
    printf("  Found %d minima with |L| < 0.5:\n\n",(int)zeros.size());
    printf("  %-4s %-16s %12s  %s\n","#","γ","|L|","Quality");
    for(int i=0;i<(int)zeros.size();i++){
        const char*q=zeros[i].v<1e-8?"★★★ EXACT":zeros[i].v<0.01?"★★ GOOD":
                     zeros[i].v<0.1?"★ OK":"? MARGINAL";
        printf("  %-4d %-16.10f  %.4e  %s\n",i+1,zeros[i].t,zeros[i].v,q);
    }

    // [4] Print |L| profile at regular intervals for visualization
    printf("\n[4] |L(E, 1+it)| profile (sampled):\n");
    printf("    %-8s  %12s\n","t","|L|");
    for(double t=0;t<=20;t+=0.5){
        double v=abs(eval_L(t,eps));
        printf("    %-8.2f  %12.6f  ",t,v);
        int bars=(int)(min(v,2.0)*30);for(int i=0;i<bars;i++)printf("█");printf("\n");
    }

    return 0;
}
