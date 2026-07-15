// zeros_LE_v8.cpp — High-precision theta integral with adaptive quadrature
// Uses dense integration grid near t=1 and adaptive subdivision
// Key: t^{s-1} = exp((s-1)·log(t)) oscillates with period 2π/log(t)
//      At integration variable t=e^u, the period is 2π/|Im(s)|
//      For γ=10, period = 2π/10 ≈ 0.63 in u-space → need ~20 pts/period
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

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();
    const i64 A=3,B=5;
    const int N=12528;
    const int NTERMS=2000;
    const double eps=-1.0;
    double sqrtN=sqrt((double)N);
    double alpha=2.0*M_PI/sqrtN;

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  L(E,s) ZEROS via ADAPTIVE THETA INTEGRAL (v8)         ║\n");
    printf("║  y²=x³+3x+5, N=%d, ε=-1, rank 1                    ║\n",N);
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
        else{if(k==1)apk=apt[p];else{int p2=1,p1=apt[p];for(int i=2;i<=k;i++){int t2=apt[p]*p1-p*p2;p2=p1;p1=t2;}apk=p1;}}
        an[n]=(m==1)?apk:apk*an[m];
    }

    // Precompute exp(-alpha*n) coefficients
    // Φ(t) = Σ a_n exp(-α·n·t), where α = 2π/√N
    // Φ decays exponentially: |Φ(t)| ≤ C·exp(-α·t)
    // Upper limit: need α·t ≳ 40 → t ≳ 40/α ≈ 713

    auto eval_Phi=[&](double t)->double{
        double sum=0;
        for(int n=1;n<=NTERMS;n++){
            if(an[n]==0)continue;
            double ex=exp(-alpha*n*t);
            if(ex<1e-18)break;
            sum+=an[n]*ex;
        }
        return sum;
    };

    // Compute Λ(s) = ∫_1^∞ Φ(t) [t^{s-1} + ε·t^{1-s}] dt
    // Change variable: t = 1 + u²/(1-u) for u ∈ [0,1) — nah, simpler:
    // t = e^v for v ∈ [0, V_max], dt = e^v dv
    // Λ(s) = ∫_0^{V_max} Φ(e^v) [e^{v·s} + ε·e^{v·(2-s)}] dv
    // The integrand decays as exp(-α·e^v), so V_max = log(40/α) ≈ 6.6

    auto eval_Lambda=[&](C s, int npts)->C{
        double V_max = log(50.0/alpha); // ≈ 6.8
        double dv = V_max / npts;
        C integral(0,0);
        for(int i=0;i<=npts;i++){
            double v = i*dv;
            double t = exp(v);
            double phi = eval_Phi(t);
            // kernel = e^{v·s} + ε·e^{v·(2-s)} = t^s + ε·t^{2-s}
            C k1 = exp(v*s);
            C k2 = exp(v*(2.0-s));
            C val = phi * (k1 + eps*k2);
            // Simpson weights
            double w;
            if(i==0||i==npts) w=1.0;
            else if(i%2==1) w=4.0;
            else w=2.0;
            integral += w * val * dv / 3.0;
        }
        return integral;
    };

    auto eval_L=[&](C s, int npts)->C{
        C Lambda = eval_Lambda(s, npts);
        C factor = exp(s*log(2.0*M_PI) - s/2.0*log((double)N) - lngamma(s));
        return Lambda * factor;
    };

    // Determine required npts based on |Im(s)|
    // Period of oscillation in v-space: 2π/|γ|
    // Need ~30 pts per period: npts = 30 · |γ| · V_max / (2π) + base
    auto adaptive_npts=[](double gamma)->int{
        double V_max = 6.8;
        int base = 200;
        int extra = (int)(30.0 * fabs(gamma) * V_max / (2.0*M_PI));
        return base + extra;
    };

    // [1] Verify L(E,1) = 0
    printf("[1] Verification:\n");
    C L1 = eval_L(C(1,0), 1000);
    printf("  L(E,1) = %.15f + %.15fi\n", L1.real(), L1.imag());

    // [2] Test at LMFDB zero positions with adaptive npts
    double gt[]={0.8137754223,2.2703414640,3.1950677439,3.5963526157,
                 4.3109822712,5.0186123765,5.9672373251,6.3844764592,
                 7.4864511524,7.7689691154,8.2069225956,8.8977603970,
                 9.6602243574,10.5526340922};
    int ngt=14;

    printf("\n[2] |L(E,1+iγ)| at LMFDB zeros (adaptive quadrature):\n");
    printf("    %-14s  %12s  %6s\n","LMFDB γ","|L|","npts");
    for(int i=0;i<ngt;i++){
        int np = adaptive_npts(gt[i]);
        if(np%2==1) np++; // Simpson needs even
        C v = eval_L(C(1.0,gt[i]), np);
        printf("    %-14.10f  %12.4e  %6d  %s\n", gt[i], abs(v), np,
               abs(v)<0.01?"✓ ZERO":abs(v)<0.1?"~ NEAR":"");
    }

    // [3] Scan for zeros
    printf("\n[3] Scanning for zeros, t ∈ [0, 12], dt=0.01...\n");
    auto T1=chrono::high_resolution_clock::now();
    double dt=0.01;
    int nt=(int)(12.0/dt)+1;
    vector<double>absLv(nt),tv(nt);
    for(int i=0;i<nt;i++){
        tv[i]=i*dt;
        int np=adaptive_npts(tv[i]);if(np%2==1)np++;
        absLv[i]=abs(eval_L(C(1,tv[i]),np));
    }
    auto T2=chrono::high_resolution_clock::now();
    printf("  %d points in %.1fs\n",nt,chrono::duration<double>(T2-T1).count());

    // Find minima
    struct Zero{double t,v;};
    vector<Zero>zeros;
    for(int i=1;i<nt-1;i++){
        if(absLv[i]<absLv[i-1]&&absLv[i]<absLv[i+1]&&absLv[i]<0.3){
            double lo=tv[i-1],hi=tv[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<40;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                int np1=adaptive_npts(t1);if(np1%2==1)np1++;
                int np2=adaptive_npts(t2);if(np2%2==1)np2++;
                if(abs(eval_L(C(1,t1),np1))<abs(eval_L(C(1,t2),np2)))hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            int np=adaptive_npts(tz);if(np%2==1)np++;
            zeros.push_back({tz,abs(eval_L(C(1,tz),np))});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("  Found %d candidates:\n",(int)zeros.size());
    for(int i=0;i<(int)zeros.size()&&i<25;i++){
        const char*q=zeros[i].v<1e-8?"★★★":zeros[i].v<0.01?"★★":zeros[i].v<0.1?"★":"?";
        printf("  %-4d γ=%-14.10f  |L|=%.2e  %s\n",i+1,zeros[i].t,zeros[i].v,q);
    }

    // Match
    printf("\n=== MATCH WITH LMFDB ===\n");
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

    auto T3=chrono::high_resolution_clock::now();
    printf("\n╔═══════════════════════════════════════════════════════╗\n");
    printf("║  MATCHED: %2d / %2d zeros                             ║\n",matched,ngt);
    printf("║  Time: %.1fs                                        ║\n",
           chrono::duration<double>(T3-T0).count());
    printf("╚═══════════════════════════════════════════════════════╝\n");
    return 0;
}
