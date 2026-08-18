// zeros_LE_v7.cpp — AFE with LMFDB-normalized coefficients
// Uses the LMFDB's analytic normalization:
//   L(s) = Σ a_n(norm)/n^s, functional eq s ↔ 1-s, critical line Re(s)=1/2
//   Completed: Λ(s) = (N/π)^{s/2} Γ((s+1)/2) L(s)  [for weight 2, degree 2]
//
// Actually for EC of weight k=2:
//   Λ(s) = (√N/(2π))^s Γ(s) L(E,s)  [arithmetic]
//   Λ_an(s) = (√N/(2π))^{s+1/2} Γ(s+1/2) L_an(s)  [analytic, shifted]
// 
// THE CORRECT AFE for the arithmetic L-function is:
//   L(E,s) = Σ_{n≥1} a_n/n^s · V_1(2πn/√N, s) 
//          + ε(√N/(2π))^{2-2s} Γ(2-s)/Γ(s) · Σ_{n≥1} a_n/n^{2-s} · V_1(2πn/√N, 2-s)
//   where V_1(y,s) = (1/(2πi))∫ Γ(s+w)/Γ(s) y^{-w} dw/w  = Γ(s,y)/Γ(s) [regularized]
//
// But the issue is computing Γ(s,y)/Γ(s) stably for complex s.
// 
// SIMPLER APPROACH: Use the THETA FUNCTION / Mellin transform.
//   θ(t) = Σ a_n · exp(-2πn·t/√N)
//   Then: Λ(s) = ∫_0^∞ θ(t) t^{s-1} dt  (formally)
//   And: L(E,s) = (2π/√N)^s / Γ(s) · ∫_0^∞ (θ(t) - a_0) t^{s-1} dt
//
// The functional equation Λ(s) = ε·Λ(2-s) implies θ(1/t) = ε·t²·θ(t)
// So: Λ(s) = ∫_1^∞ θ(t)(t^{s-1} + ε·t^{1-s}) dt + boundary terms
//
// MOST ROBUST: Direct numerical integration of the Mellin transform
//   L(E,s) = (2π/√N)^s / Γ(s) · [∫_1^∞ θ(t)·t^{s-1} dt + ε·∫_1^∞ θ(t)·t^{1-s} dt]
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

int main(){
    setbuf(stdout,NULL);
    auto T0=chrono::high_resolution_clock::now();
    const i64 A=3,B=5;
    const int N=12528;
    const int NTERMS=2000; // θ(t) converges exponentially, 2000 is plenty
    const double eps=-1.0; // root number
    double sqrtN=sqrt((double)N);
    double alpha=2.0*M_PI/sqrtN; // 2π/√N ≈ 0.0561

    printf("╔══════════════════════════════════════════════════════════╗\n");
    printf("║  ZEROS OF L(E,s) via THETA INTEGRAL (v7)               ║\n");
    printf("║  y²=x³+3x+5, N=%d, ε=-1, rank 1                    ║\n",N);
    printf("║  LMFDB: 2-12528-1.1-c1-0-11                            ║\n");
    printf("╚══════════════════════════════════════════════════════════╝\n\n");

    // Build a_n
    printf("[1] Computing a_n for n ≤ %d...\n",NTERMS);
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
    printf("  a_1..a_10: ");for(int i=1;i<=10;i++)printf("%d ",an[i]);printf("\n");

    // θ(t) = Σ a_n · n · exp(-2πn²t/√N)... NO
    // Actually for L(E,s), the theta function is:
    //   f(τ) = Σ a_n q^n where q = e^{2πiτ} (modular form, weight 2)
    // For the Mellin transform:
    //   Λ(s) = ∫_0^∞ (f(it) - a_0) t^{s-1} dt = ∫_0^∞ Σ_{n≥1} a_n e^{-2πnt} t^{s-1} dt
    //        = Σ a_n / (2πn)^s · Γ(s) = (2π)^{-s} Γ(s) · Σ a_n/n^s = (2π)^{-s} Γ(s) L(E,s)
    // Wait, that's just the standard formula. The completed L-function is:
    //   Λ(s) = N^{s/2} (2π)^{-s} Γ(s) L(E,s)
    // Functional equation: Λ(s) = ε Λ(2-s)
    //
    // Using the Mellin transform with the theta function:
    //   Let Φ(t) = Σ_{n≥1} a_n e^{-2πnt/√N}
    //   Then Λ(s) = ∫_0^∞ Φ(t) t^{s-1} dt
    //   Functional equation: Φ(1/t) = ε t² Φ(t)
    //   Splitting: Λ(s) = ∫_1^∞ Φ(t) t^{s-1} dt + ∫_0^1 Φ(t) t^{s-1} dt
    //            = ∫_1^∞ Φ(t) t^{s-1} dt + ε ∫_1^∞ Φ(u) u^{1-s} du  [u=1/t]
    //   So: Λ(s) = ∫_1^∞ Φ(t) [t^{s-1} + ε t^{1-s}] dt
    //   And: L(E,s) = Λ(s) / [N^{s/2} (2π)^{-s} Γ(s)]
    //              = [N^{-s/2} (2π)^s / Γ(s)] · ∫_1^∞ Φ(t) [t^{s-1} + ε t^{1-s}] dt

    // Evaluate Φ(t) = Σ a_n exp(-2πnt/√N) = Σ a_n exp(-αnt)
    auto eval_Phi=[&](double t)->double{
        double sum=0;
        for(int n=1;n<=NTERMS;n++){
            if(an[n]==0)continue;
            double ex=exp(-alpha*n*t);
            if(ex<1e-18)break; // exponential decay
            sum+=an[n]*ex;
        }
        return sum;
    };

    // Test theta function at t=1
    printf("  Φ(1) = %.10f\n",eval_Phi(1.0));
    printf("  Φ(2) = %.10f\n",eval_Phi(2.0));

    // Compute Λ(s) via numerical integration
    //   Λ(s) = ∫_1^∞ Φ(t) [t^{s-1} + ε t^{1-s}] dt
    // Use Gauss-Laguerre or trapezoidal on log scale
    // t = e^u, dt = e^u du, integral = ∫_0^∞ Φ(e^u) [e^{u(s-1)} + ε e^{u(1-s)}] e^u du
    //                                 = ∫_0^∞ Φ(e^u) [e^{us} + ε e^{u(2-s)}] du

    auto eval_Lambda=[&](C s)->C{
        // ∫_1^∞ Φ(t) [t^{s-1} + ε t^{1-s}] dt
        // Use trapezoidal rule on [1, T_max] with variable step
        // Φ(t) decays like e^{-αt}, so T_max ~ 20/α ≈ 357 suffices
        double T_max = 25.0/alpha; // ~445
        int npts=2000;
        double dt_int=log(T_max)/npts; // log-spaced
        C integral(0,0);
        for(int i=0;i<=npts;i++){
            double u=i*dt_int;
            double t=exp(u);
            double phi=eval_Phi(t);
            C kernel=pow(C(t,0),s-1.0)+eps*pow(C(t,0),1.0-s);
            C val=phi*kernel*t; // t from dt = t·du
            double w=(i==0||i==npts)?0.5:1.0;
            integral+=w*val*dt_int;
        }
        return integral;
    };

    auto eval_L_arith=[&](C s)->C{
        C Lambda=eval_Lambda(s);
        // L(E,s) = Λ(s) / [N^{s/2} (2π)^{-s} Γ(s)]
        //        = Λ(s) · (2π)^s / (N^{s/2} · Γ(s))
        C factor=exp(s*log(2.0*M_PI)-s/2.0*log((double)N)-lngamma(s));
        return Lambda*factor;
    };

    // Test L(E,1)
    printf("\n[2] Testing L(E,1)...\n");
    C L1=eval_L_arith(C(1,0));
    printf("  L(E,1) = %.10f + %.10fi  (should be 0 for rank 1)\n",L1.real(),L1.imag());
    // Test L(E,2) for sanity
    C L2=eval_L_arith(C(2,0));
    printf("  L(E,2) = %.10f\n",L2.real());

    // [3] Evaluate |L| at LMFDB zero positions
    double gt[]={0.8137754223,2.2703414640,3.1950677439,3.5963526157,
                 4.3109822712,5.0186123765,5.9672373251,6.3844764592,
                 7.4864511524,7.7689691154,8.2069225956,8.8977603970,
                 9.6602243574,10.5526340922,10.8445627619,11.3048456170};
    int ngt=16;
    printf("\n[3] |L(E,1+iγ)| at LMFDB positions:\n");
    printf("    %-14s  %12s\n","LMFDB γ","|L|");
    for(int i=0;i<ngt;i++){
        C v=eval_L_arith(C(1.0,gt[i]));
        printf("    %-14.10f  %12.4e  %s\n",gt[i],abs(v),abs(v)<0.01?"✓ ZERO":abs(v)<0.1?"~ NEAR":"");
    }

    // [4] Scan for zeros
    printf("\n[4] Scanning |L(E,1+it)| for t ∈ [0, 15], dt=0.02...\n");
    auto T1=chrono::high_resolution_clock::now();
    double dt=0.02;
    int nt=(int)(15.0/dt)+1;
    vector<double>absLv(nt),tv(nt);
    for(int i=0;i<nt;i++){
        tv[i]=i*dt;
        absLv[i]=abs(eval_L_arith(C(1,tv[i])));
    }
    auto T2=chrono::high_resolution_clock::now();
    printf("  Scan done: %d points in %.1fs\n",nt,chrono::duration<double>(T2-T1).count());

    // Find minima
    struct Zero{double t,v;};
    vector<Zero>zeros;
    for(int i=1;i<nt-1;i++){
        if(absLv[i]<absLv[i-1]&&absLv[i]<absLv[i+1]&&absLv[i]<0.5){
            double lo=tv[i-1],hi=tv[i+1];
            double gr=(sqrt(5.0)-1)/2;
            for(int it=0;it<40;it++){
                double d=hi-lo,t1=hi-gr*d,t2=lo+gr*d;
                if(abs(eval_L_arith(C(1,t1)))<abs(eval_L_arith(C(1,t2))))hi=t2;else lo=t1;
            }
            double tz=(lo+hi)/2;
            zeros.push_back({tz,abs(eval_L_arith(C(1,tz)))});
        }
    }
    sort(zeros.begin(),zeros.end(),[](auto&a,auto&b){return a.t<b.t;});

    printf("  Found %d candidates:\n",(int)zeros.size());
    for(int i=0;i<(int)zeros.size()&&i<25;i++)
        printf("  %-4d γ=%-14.10f  |L|=%.2e  %s\n",i+1,zeros[i].t,zeros[i].v,
               zeros[i].v<1e-6?"★★★":zeros[i].v<0.01?"★★":zeros[i].v<0.1?"★":"?");

    // Match
    printf("\n=== MATCH ===\n");
    printf("%-4s %-14s %-14s %-10s %-8s\n","#","LMFDB","Ours","Error","|L|");
    int matched=0;
    for(int i=0;i<ngt;i++){
        double best=1e30;int bj=-1;
        for(int j=0;j<(int)zeros.size();j++){
            double e=fabs(zeros[j].t-gt[i]);if(e<best){best=e;bj=j;}}
        if(bj>=0&&best<0.15){
            printf("%-4d %-14.10f %-14.10f %-10.6f %-8.1e %s\n",
                   i+1,gt[i],zeros[bj].t,best,zeros[bj].v,best<0.01?"✓✓":best<0.05?"✓":"~");
            if(best<0.1)matched++;
        }else printf("%-4d %-14.10f %-14s\n",i+1,gt[i],"MISS");
    }

    auto T3=chrono::high_resolution_clock::now();
    printf("\n╔═══════════════════════════════════════════════════════╗\n");
    printf("║  MATCHED: %2d / %2d zeros                             ║\n",matched,ngt);
    printf("║  Time: %.1fs total                                  ║\n",
           chrono::duration<double>(T3-T0).count());
    printf("╚═══════════════════════════════════════════════════════╝\n");
    return 0;
}
