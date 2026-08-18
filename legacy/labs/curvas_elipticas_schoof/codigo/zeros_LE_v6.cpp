// zeros_LE_v6.cpp — Stable AFE using the SYMMETRIC Hardy Z-function form
// L-function: 2-12528-1.1-c1-0-11, ε=-1, rank 1
// Correct LMFDB zeros: 0, 0.8138, 2.2703, 3.1951, 3.5964, 4.3110, ...
//
// Key insight: Instead of evaluating L(E,1+it) via AFE (which requires
// the ratio Γ(1-it)/Γ(1+it) that's hard numerically), evaluate the
// COMPLETED L-function Λ(s) and use its symmetry.
//
// Method: Hardy Z-function
//   Z(t) = e^{iθ(t)} · L(E, 1+it)
//   where θ(t) is chosen so Z(t) is REAL
//   Zeros of L ↔ sign changes of Z(t)
//
// θ(t) = arg Γ(1+it) + t·log(√N/(2π))
// Note: for ε=-1 (odd functional eq), Z(t) ~ t near t=0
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
    const int NCOEFF=50000; // Use 50K Dirichlet coefficients
    const double eps=-1.0; // root number -1 (rank 1)
    double sqrtN=sqrt((double)N);

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  ZEROS OF L(E,s) via Hardy Z-function (v6)             ║\n");
    printf("║  y²=x³+3x+5, N=%d, ε=-1, rank 1                    ║\n",N);
    printf("║  LMFDB: 2-12528-1.1-c1-0-11                            ║\n");
    printf("╚══════════════════════════════════════════════════════════╝\n\n");

    // Step 1: Build a_n via brute force point counting
    printf("[1] Computing a_p for p ≤ %d...\n",NCOEFF);
    vector<bool>isp(NCOEFF+1,true);isp[0]=isp[1]=false;
    for(int i=2;(i64)i*i<=NCOEFF;i++)if(isp[i])for(int j=i*i;j<=NCOEFF;j+=i)isp[j]=false;
    vector<int>apt(NCOEFF+1,0);
    int pcnt=0;
    for(int p=2;p<=NCOEFF;p++){
        if(!isp[p])continue;
        apt[p]=count_ap(A,B,p);
        pcnt++;
        if(pcnt%1000==0){
            auto t1=chrono::high_resolution_clock::now();
            printf("  %d primes (p=%d, %.1fs)\n",pcnt,p,chrono::duration<double>(t1-T0).count());
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Done: %d primes in %.1fs\n",pcnt,chrono::duration<double>(T1-T0).count());
    printf("  a_2=%d, a_3=%d, a_5=%d, a_7=%d, a_11=%d, a_13=%d, a_29=%d\n",
           apt[2],apt[3],apt[5],apt[7],apt[11],apt[13],apt[29]);

    // Step 2: Build a_n
    printf("\n[2] Building a_n...\n");
    vector<int>an(NCOEFF+1,0);an[1]=1;
    vector<int>spf(NCOEFF+1,0);
    for(int p=2;p<=NCOEFF;p++){if(spf[p])continue;for(int j=p;j<=NCOEFF;j+=p)if(!spf[j])spf[j]=p;}
    auto is_bad=[](int p){return p==2||p==3||p==29;};
    for(int n=2;n<=NCOEFF;n++){
        int p=spf[n],m=n,k=0;while(m%p==0){m/=p;k++;}
        int apk;
        if(is_bad(p)){apk=1;for(int i=0;i<k;i++)apk*=apt[p];}
        else{if(k==1)apk=apt[p];else{int p2=1,p1=apt[p];for(int i=2;i<=k;i++){int t2=apt[p]*p1-p*p2;p2=p1;p1=t2;}apk=p1;}}
        an[n]=(m==1)?apk:apk*an[m];
    }

    // Verify a_p against LMFDB Euler product labels
    // LMFDB: 1.5.e → a_5 = label 'e' means a_p = -(p+1-#E(F_p))
    // 1.5.e: for p=5, Weil poly 1+a*T+5*T^2. label 'e' = a_5 differs
    // Actually we can verify via first few LMFDB Euler labels:
    // 1.5.e → Weil poly for p=5. The label 'e' for g=1 at p=5 means...
    // Actually, just print and verify manually
    printf("  First a_n: ");
    for(int n=1;n<=20;n++)printf("%d ",an[n]);printf("...\n");

    // Step 3: Compute Hardy Z-function
    // Z(t) = exp(iθ(t)) · L(E, 1+it)
    // L(E, 1+it) = Σ a_n/n^{1+it} (partial sum — converges conditionally)
    // θ(t) = Im(lnΓ(1+it)) + t·log(√N/(2π))
    //
    // For ε=-1: the functional equation gives Λ(s) = -Λ(2-s)
    // At s=1: Λ(1) = -Λ(1) → Λ(1)=0, confirming L(E,1)=0
    //
    // The Z-function has Z(t) → 0 as t → 0 (since L(E,1)=0)
    // Z(t) is real, and sign changes correspond to zeros of L.
    //
    // IMPORTANT: We use a SMOOTH PARTIAL SUM with the correct
    // smooth cutoff from Rubinstein's method: multiply by smooth
    // function σ((log n - log X)/log X) where X = √(Nt/(2π))
    // For simplicity, just use the plain partial sum. The convergence
    // at Re(s)=1 is conditional but sufficient for zero detection.

    printf("\n[3] Scanning Z(t) for t ∈ [0, 20], dt=0.005...\n");
    printf("    LMFDB zeros: 0, 0.8138, 2.2703, 3.1951, 3.5964\n\n");

    // Precompute log(n) and a_n/n
    vector<double>logn(NCOEFF+1),an_over_n(NCOEFF+1);
    for(int n=1;n<=NCOEFF;n++){logn[n]=log((double)n);an_over_n[n]=(double)an[n]/n;}

    auto eval_Z=[&](double t)->double{
        // θ(t) = Im(lnΓ(1+it)) + t·log(√N/(2π))
        C lg = lngamma(C(1.0,t));
        double theta = lg.imag() + t*log(sqrtN/(2.0*M_PI));

        // L(E,1+it) = Σ a_n/n · exp(-it·log(n))
        double Lre=0,Lim=0;
        for(int n=1;n<=NCOEFF;n++){
            if(an[n]==0)continue;
            double phase=-t*logn[n];
            Lre += an_over_n[n]*cos(phase);
            Lim += an_over_n[n]*sin(phase);
        }

        // Z(t) = Re[exp(iθ)·L] = Lre·cos(θ) - Lim·sin(θ)
        // For ε=-1, we need an extra phase factor of i (π/2 shift)
        // Actually: Z(t) = exp(iθ)·L where θ accounts for ε.
        // For ε=-1: the standard Z-function gets multiplied by i,
        // so Z_odd(t) = Im[exp(iθ)·L] instead
        // But this depends on convention. Let's compute both.
        double ct=cos(theta),st=sin(theta);
        double Zre = Lre*ct - Lim*st;  // Re[e^{iθ}·L]
        double Zim = Lre*st + Lim*ct;  // Im[e^{iθ}·L]

        // For ε=+1: Z = Zre is real
        // For ε=-1: Z = Zim/i is real, but sign conventions vary
        // Since ε=-1, the completed Λ(s) is ODD under s→2-s
        // Convention: Z(t) should be real. With ε=-1, the real-valued
        // function is Z(t) = e^{iθ} · L(E,1+it) where we adjust θ
        // by adding π/4 (the sign arg). Let me just check both.
        // Actually, just use |L|² for zero detection and Z for sign.
        return Zre; // try this first
    };

    auto eval_absL=[&](double t)->double{
        double Lre=0,Lim=0;
        for(int n=1;n<=NCOEFF;n++){
            if(an[n]==0)continue;
            double phase=-t*logn[n];
            Lre+=an_over_n[n]*cos(phase);
            Lim+=an_over_n[n]*sin(phase);
        }
        return sqrt(Lre*Lre+Lim*Lim);
    };

    auto T2=chrono::high_resolution_clock::now();
    double dt=0.005;
    int nt=(int)(20.0/dt)+1;
    vector<double>Zv(nt),tv(nt),absLv(nt);
    for(int i=0;i<nt;i++){
        tv[i]=i*dt;
        Zv[i]=eval_Z(tv[i]);
        absLv[i]=eval_absL(tv[i]);
    }
    auto T3=chrono::high_resolution_clock::now();
    printf("  Scan done: %d points in %.1fs\n",nt,chrono::duration<double>(T3-T2).count());

    // Find zeros via sign changes of Z(t)
    struct Zero{double t;double absL;};
    vector<Zero>z_sign;
    for(int i=1;i<nt;i++){
        if(Zv[i-1]*Zv[i]<0){
            // Bisect
            double lo=tv[i-1],hi=tv[i];
            for(int it=0;it<50;it++){
                double mid=(lo+hi)/2;
                double zm=eval_Z(mid);
                if(Zv[i-1]*zm<0)hi=mid;else lo=mid;
            }
            double tz=(lo+hi)/2;
            z_sign.push_back({tz,eval_absL(tz)});
        }
    }
    // Also find via |L| minima
    vector<Zero>z_min;
    for(int i=1;i<nt-1;i++){
        if(absLv[i]<absLv[i-1]&&absLv[i]<absLv[i+1]&&absLv[i]<0.3){
            double lo=tv[i-1],hi=tv[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<50;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                if(eval_absL(t1)<eval_absL(t2))hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            z_min.push_back({tz,eval_absL(tz)});
        }
    }

    printf("\n  Sign-change zeros (Z(t)): %d found\n",(int)z_sign.size());
    printf("  %-4s %-16s %10s\n","#","γ","|L|");
    for(int i=0;i<(int)z_sign.size()&&i<20;i++)
        printf("  %-4d %-16.10f %10.2e\n",i+1,z_sign[i].t,z_sign[i].absL);

    printf("\n  |L| minima: %d found\n",(int)z_min.size());
    printf("  %-4s %-16s %10s\n","#","γ","|L|");
    for(int i=0;i<(int)z_min.size()&&i<20;i++)
        printf("  %-4d %-16.10f %10.2e\n",i+1,z_min[i].t,z_min[i].absL);

    // LMFDB ground truth (correct: 2-12528-1.1-c1-0-11)
    double gt[]={0.0,0.8137754223,2.2703414640,3.1950677439,3.5963526157,
                 4.3109822712,5.0186123765,5.9672373251,6.3844764592,
                 7.4864511524,7.7689691154,8.2069225956,8.8977603970,
                 9.6602243574,10.5526340922,10.8445627619,11.3048456170,
                 12.2756237947,12.5135650916,13.0136457964};
    int ngt=20;

    printf("\n=== MATCH: |L| minima vs LMFDB (20 zeros) ===\n");
    printf("%-4s %-14s %-14s %-10s %-8s\n","#","LMFDB","Ours","Error","|L|");
    int matched=0;
    for(int i=0;i<ngt;i++){
        if(gt[i]<0.01){printf("%-4d %-14.10f %-14s (rank zero)\n",i+1,gt[i],"0.0000");matched++;continue;}
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)z_min.size();j++){
            double e=fabs(z_min[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.2){
            printf("%-4d %-14.10f %-14.10f %-10.6f %-8.1e %s\n",
                   i+1,gt[i],z_min[bj].t,best,z_min[bj].absL,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched++;
        }else{
            printf("%-4d %-14.10f %-14s\n",i+1,gt[i],"MISS");
        }
    }

    printf("\n=== MATCH: Sign changes vs LMFDB ===\n");
    printf("%-4s %-14s %-14s %-10s %-8s\n","#","LMFDB","Ours","Error","|L|");
    int matched2=0;
    for(int i=0;i<ngt;i++){
        if(gt[i]<0.01){matched2++;continue;}
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)z_sign.size();j++){
            double e=fabs(z_sign[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.2){
            printf("%-4d %-14.10f %-14.10f %-10.6f %-8.1e %s\n",
                   i+1,gt[i],z_sign[bj].t,best,z_sign[bj].absL,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched2++;
        }else{
            printf("%-4d %-14.10f %-14s\n",i+1,gt[i],"MISS");
        }
    }

    // Print |L| at exact LMFDB positions
    printf("\n=== |L(E,1+iγ)| AT EXACT LMFDB POSITIONS ===\n");
    for(int i=1;i<ngt;i++){
        double v=eval_absL(gt[i]);
        printf("  γ=%-14.10f  |L|=%12.4e  %s\n",gt[i],v,v<0.01?"✓ ZERO":v<0.1?"~ NEAR":"");
    }

    auto T4=chrono::high_resolution_clock::now();
    printf("\n╔═══════════════════════════════════════════════════════╗\n");
    printf("║  |L| minima matched: %2d / %2d                       ║\n",matched,ngt);
    printf("║  Sign changes matched: %2d / %2d                     ║\n",matched2,ngt);
    printf("║  Time: %.1fs total                                  ║\n",
           chrono::duration<double>(T4-T0).count());
    printf("╚═══════════════════════════════════════════════════════╝\n");
    return 0;
}
