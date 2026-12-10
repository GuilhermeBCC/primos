// m2_ec_detrended.cpp — M₂ para L(E,s) COM detrending + escala 10M
//
// CORREÇÃO TEÓRICA:
// Para L(E,s) de peso 2, a linha crítica é Re(s)=1.
// Na normalização analítica (a_p/√p), é Re(s)=1/2.
// Sob GRH: Σ a_p/√p = O(√X · log X).
// O drift empírico μ = ⟨a_p/√p⟩ acumula como μ·π(X) ~ μ·X/ln X.
// Para X=2M: drift ~ 500, noise ~ √(74K) ~ 270. Drift domina!
// SOLUÇÃO: Subtrair drift → S2_det = Σ(a_p/√p - μ)
//
// g++ -O3 -march=native -std=c++17 -o m2det m2_ec_detrended.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
const long long D = 7;

long long mulmod(long long a, long long b, long long m) { return (__int128)a * b % m; }
long long powmod(long long b, long long e, long long m) {
    long long r=1; b%=m; if(b<0)b+=m;
    while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;} return r;
}
long long modinv(long long a, long long m) { return powmod(a, m-2, m); }

bool eisenstein(int p, int &s, int &t) {
    for(int ss=0;(long long)ss*ss<=p;ss++){
        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((long long)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(long long)ss*ss+(long long)ss*t+(long long)t*t==p){s=ss;return true;}
        }
    } return false;
}

long long sqrt_mod(long long n, long long p) {
    n=((n%p)+p)%p; if(n==0)return 0;
    if(powmod(n,(p-1)/2,p)!=1)return -1;
    if(p%4==3)return powmod(n,(p+1)/4,p);
    long long q=p-1,ss=0; while(q%2==0){q/=2;ss++;}
    long long z=2; while(powmod(z,(p-1)/2,p)!=p-1)z++;
    long long M=ss,c=powmod(z,q,p),t=powmod(n,q,p),R=powmod(n,(q+1)/2,p);
    while(true){if(t==1)return R;long long i=1;long long tmp=mulmod(t,t,p);
    while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}long long b=c;
    for(long long j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;c=mulmod(b,b,p);t=mulmod(t,c,p);R=mulmod(R,b,p);}
}

struct Pt{long long x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,long long p){
    if(P.inf)return Q;if(Q.inf)return P;long long lam,num,den;
    if(P.x==Q.x){if(P.y==Q.y){if(P.y==0)return INF_P;num=mulmod(3,mulmod(P.x,P.x,p),p);den=mulmod(2,P.y,p);}
    else return INF_P;}else{num=((Q.y-P.y)%p+p)%p;den=((Q.x-P.x)%p+p)%p;}
    lam=mulmod(num,modinv(den,p),p);
    long long rx=((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p,ry=((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return{rx,ry,false};
}
Pt smul(long long k,Pt P,long long p){
    if(k==0||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

// OTIMIZADO: find_point com poucos testes (prob 1/2 por tentativa)
Pt find_point(long long DD, long long p) {
    for(long long x=1;x<p&&x<1000;x++){
        long long rhs=((mulmod(mulmod(x,x,p),x,p)+DD)%p+p)%p;
        if(rhs==0)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            long long y=sqrt_mod(rhs,p);
            if(y>=0&&mulmod(y,y,p)==rhs)return{x,y,false};
        }
    }
    return INF_P;
}

int compute_ap(int p) {
    if(p==2||p==3)return 0; if(p%3==2)return 0; if((27LL*D*D)%p==0)return 0;
    int s,t; if(!eisenstein(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    int u[6];int nc=0;
    for(int i=0;i<6;i++){bool d=false;for(int j=0;j<nc;j++)if(u[j]==c[i]){d=true;break;}if(!d&&c[i]!=0)u[nc++]=c[i];}
    Pt P=find_point(D,p); if(P.inf)return 0;
    int res[6];int nr=0;
    for(int i=0;i<nc;i++){long long N=(long long)p+1-u[i];Pt Q=smul(N,P,p);if(Q.inf)res[nr++]=u[i];}
    if(nr>=1)return res[0]; return 0;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ DETRENDED para L(E,s): θ_EC com subtração de drift        ║\n");
    printf("║  y² = x³ + 7 (secp256k1)  |  Escala: 10M primos               ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    const int MAX_P = 10000000;  // 10M
    printf("── Fase 0: Crivo + a_p (V9) até %dM ──\n\n", MAX_P/1000000);

    vector<bool> is_p(MAX_P+1,true); is_p[0]=is_p[1]=false;
    for(int i=2;(long long)i*i<=MAX_P;i++)if(is_p[i])for(int j=i*i;j<=MAX_P;j+=i)is_p[j]=false;
    vector<int> primes; for(int i=2;i<=MAX_P;i++)if(is_p[i])primes.push_back(i);
    printf("  Primos: %d\n",(int)primes.size());

    vector<int> ap(primes.size());
    int ns=0,ni=0;
    for(int i=0;i<(int)primes.size();i++){
        ap[i]=compute_ap(primes[i]);
        if(primes[i]%3==1)ns++;else ni++;
        if((i+1)%100000==0){
            auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %d/%d (%.0fs)\n",i+1,(int)primes.size(),
                    chrono::duration<double>(tn-T0).count());
        }
    }
    printf("  Split: %d, Inert: %d\n\n",ns,ni);

    // ── Fase 1: Acumular S2 = Σ a_p/√p e calcular drift ──
    printf("── Fase 1: Acumular e calcular drift ──\n\n");
    vector<double> S2(primes.size());
    S2[0] = ap[0]/sqrt((double)primes[0]);
    double sum_apsp = S2[0];
    int count_nonzero = (ap[0]!=0)?1:0;
    for(int i=1;i<(int)primes.size();i++){
        double v = ap[i]/sqrt((double)primes[i]);
        S2[i]=S2[i-1]+v;
        sum_apsp += v;
        if(ap[i]!=0) count_nonzero++;
    }
    double mu_total = sum_apsp / primes.size();  // drift per primo
    double mu_split = sum_apsp / count_nonzero;  // drift per split primo
    printf("  S2(final) = %.2f\n", S2.back());
    printf("  μ_total = %.6f (por primo)\n", mu_total);
    printf("  μ_split = %.6f (por split primo)\n", mu_split);
    printf("  Drift em X=10M: μ × π(X) = %.1f\n", mu_total * primes.size());
    printf("  Noise esperado: √π(X) = %.1f\n\n", sqrt((double)primes.size()));

    // S2 detrended: subtrair μ × (indice+1)
    vector<double> S2d(primes.size());
    S2d[0] = ap[0]/sqrt((double)primes[0]) - mu_total;
    for(int i=1;i<(int)primes.size();i++)
        S2d[i] = S2d[i-1] + ap[i]/sqrt((double)primes[i]) - mu_total;

    // Amostrar 800 pontos
    struct Sample{double X; double s2, s2d;};
    vector<Sample> samples;
    int pidx=-1;
    for(int si=0;si<800;si++){
        double exp_v = log10(500.0) + (log10((double)MAX_P)-log10(500.0))*si/799.0;
        double tgt = pow(10.0, exp_v);
        auto it = lower_bound(primes.begin(),primes.end(),(int)tgt);
        if(it==primes.end())it--;
        int idx=(int)(it-primes.begin());
        if(idx==pidx)continue; pidx=idx;
        samples.push_back({(double)primes[idx], S2[idx], S2d[idx]});
    }
    printf("  %d amostras em [%.0f, %.0f]\n\n",(int)samples.size(),samples.front().X,samples.back().X);

    // ── Fase 2: M₂ para S2 raw vs detrended ──
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,1e7,"[5M,10M]"}};
    int NW=5;

    printf("── Fase 2: M₂ COMPARADO: raw vs detrended ──\n\n");

    // Raw S2
    double alphas[]={-0.10, 0.00, 0.10, 0.20, 0.30, 0.40};
    int NA=6;
    printf("  S2 RAW (Σ a_p/√p):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2*s.s2/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // Detrended S2
    printf("\n  S2 DETRENDED (Σ a_p/√p - μ):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // ── Fase 3: θ_eff global ──
    printf("\n── Fase 3: θ_eff GLOBAL ──\n\n");

    auto find_theta = [&](bool detrended) -> pair<double,double> {
        double best_a=0,best_cv=1e30;
        for(int ti=0;ti<3000;ti++){
            double alpha=-0.2+0.8*ti/2999.0;
            double mv[5]={};int cc[5]={};
            for(auto&s:samples){
                double val = detrended ? s.s2d*s.s2d : s.s2*s.s2;
                val /= pow(s.X,2*alpha);
                for(int wi=0;wi<NW;wi++)
                    if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){mv[wi]+=val;cc[wi]++;}
            }
            double mean=0;int v=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];v++;}
            if(v<3)continue;mean/=v;
            double dev=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)dev+=(mv[wi]-mean)*(mv[wi]-mean);
            dev=sqrt(dev/v)/(mean+1e-30);
            if(dev<best_cv){best_cv=dev;best_a=alpha;}
        }
        return{best_a,best_cv};
    };

    auto [a_raw, cv_raw] = find_theta(false);
    auto [a_det, cv_det] = find_theta(true);
    double t_raw = a_raw + 0.5;  // θ = α + 1/2 (analytic normalization)
    double t_det = a_det + 0.5;

    printf("  RAW:       α = %.4f → θ_EC = %.4f  (CV=%.4f)\n", a_raw, t_raw, cv_raw);
    printf("  DETRENDED: α = %.4f → θ_EC = %.4f  (CV=%.4f)\n\n", a_det, t_det, cv_det);

    // ── Fase 4: Diagnóstico S2d/X^α ──
    printf("── Fase 4: S2_det(X)/X^α para α=%.2f ──\n\n", a_det);
    printf("| X          | S2_raw   | S2_det   | S2d/X^%.2f | S2r/X^%.2f |\n", a_det, a_raw);
    printf("|------------|----------|----------|-----------|----------|\n");
    double px=0;
    for(auto&s:samples){
        if(s.X<px*3.0&&s.X>2000)continue;
        printf("| %10.0f | %8.2f | %8.2f | %9.4f | %8.4f |\n",
               s.X, s.s2, s.s2d, s.s2d/pow(s.X,a_det), s.s2/pow(s.X,a_raw));
        px=s.X;
    }

    // ── Conclusão ──
    printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║                    RESULTADO FINAL                              ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                 ║\n");
    printf("║  θ_Riemann    (ψ-x, ζ(s)):          0.503 ± 0.019              ║\n");
    printf("║  θ_EC(raw)    (Σ a_p/√p):            %.3f ± %.3f              ║\n", t_raw, cv_raw);
    printf("║  θ_EC(detr.)  (Σ a_p/√p - μ):       %.3f ± %.3f              ║\n", t_det, cv_det);
    printf("║                                                                 ║\n");
    if(fabs(t_det - 0.5) < 0.15){
        printf("║  ✅ CONSISTENTE COM GRH: θ_EC(detrended) ≈ 0.5               ║\n");
        printf("║     UNIVERSALIDADE: zeros de L(E,s) e ζ(s) governam          ║\n");
        printf("║     o erro com o MESMO expoente θ ≈ 1/2.                     ║\n");
    } else if(t_det < t_raw - 0.05){
        printf("║  ⬇️  Detrending REDUZIU θ: %.3f → %.3f                      ║\n", t_raw, t_det);
        printf("║     Drift secular parcialmente removido.                     ║\n");
        printf("║     Escala pode ainda ser insuficiente para convergir a 0.5. ║\n");
    } else {
        printf("║  ⚠️  Detrending insuficiente. Requer escala > 10⁸.           ║\n");
    }
    printf("║                                                                 ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");

    auto T1=chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}
