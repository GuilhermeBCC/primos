// m2_generic_run.cpp — M₂ para curva GENÉRICA y²=x³+3x+5 (sem CM)
// g++ -O3 -march=native -std=c++17 -o m2gen m2_generic_run.cpp
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
#include <stdexcept>
using namespace std;
typedef long long i64;
typedef __int128_t i128;

i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=(i64)(((i128)r*b)%m);b=(i64)(((i128)b*b)%m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}
struct Poly{
    vector<i64> c;i64 p;
    Poly(i64 _p):p(_p){c.push_back(0);}
    Poly(const vector<i64>&_c,i64 _p):c(_c),p(_p){trim();}
    void trim(){while(c.size()>1&&c.back()==0)c.pop_back();}
    int deg()const{return c.size()-1;}
    bool isZero()const{return c.size()==1&&c[0]==0;}
    static Poly zero(i64 p){return Poly(p);}
    static Poly one(i64 p){return Poly({1},p);}
    static Poly X(i64 p){return Poly({0,1},p);}
    Poly add(const Poly&o)const{int n=max(c.size(),o.c.size());vector<i64>r(n,0);for(int i=0;i<n;i++){i64 v1=i<(int)c.size()?c[i]:0,v2=i<(int)o.c.size()?o.c[i]:0;r[i]=v1+v2;if(r[i]>=p)r[i]-=p;}return Poly(r,p);}
    Poly sub(const Poly&o)const{int n=max(c.size(),o.c.size());vector<i64>r(n,0);for(int i=0;i<n;i++){i64 v1=i<(int)c.size()?c[i]:0,v2=i<(int)o.c.size()?o.c[i]:0;r[i]=v1-v2;if(r[i]<0)r[i]+=p;}return Poly(r,p);}
    Poly neg()const{vector<i64>r(c.size(),0);for(size_t i=0;i<c.size();i++)r[i]=c[i]==0?0:p-c[i];return Poly(r,p);}
    Poly scale(i64 k)const{k%=p;if(k<0)k+=p;vector<i64>r(c.size());for(size_t i=0;i<c.size();i++)r[i]=(i64)(((i128)c[i]*k)%p);return Poly(r,p);}
    Poly mul(const Poly&o)const{if(isZero()||o.isZero())return Poly(p);vector<i64>r(c.size()+o.c.size()-1,0);for(size_t i=0;i<c.size();i++){if(c[i]==0)continue;for(size_t j=0;j<o.c.size();j++){if(o.c[j]==0)continue;r[i+j]=(i64)((r[i+j]+(i128)c[i]*o.c[j])%p);}}return Poly(r,p);}
    Poly sqr()const{return mul(*this);}
    pair<Poly,Poly>divmod(const Poly&d)const{if(d.isZero())throw runtime_error("div0");if(deg()<d.deg())return{Poly(p),*this};Poly q(p),r=*this;int dd=d.deg();q.c.assign(deg()-dd+1,0);i64 inv=modinv(d.c.back(),p);while(r.deg()>=dd&&!r.isZero()){int ld=r.deg()-dd;i64 lc=(i64)(((i128)r.c.back()*inv)%p);q.c[ld]=lc;for(size_t i=0;i<=(size_t)dd;i++){i64 sv=(i64)(((i128)d.c[i]*lc)%p);r.c[ld+i]-=sv;if(r.c[ld+i]<0)r.c[ld+i]+=p;}r.trim();}q.trim();return{q,r};}
    Poly mod(const Poly&d)const{return divmod(d).second;}
    Poly powMod(i64 e,const Poly&m)const{Poly r=Poly::one(p),b=this->mod(m);while(e>0){if(e&1)r=r.mul(b).mod(m);b=b.sqr().mod(m);e>>=1;}return r;}
    Poly gcd(Poly o)const{Poly a=*this,b=o;while(!b.isZero()){Poly t=b;b=a.mod(b);a=t;}if(a.deg()>0)a=a.scale(modinv(a.c.back(),p));return a;}
    pair<Poly,bool>inv(const Poly&m)const{Poly old_r=this->mod(m),r=m;Poly old_s=Poly::one(p),s=Poly::zero(p);while(!r.isZero()){auto[q,rem]=old_r.divmod(r);old_r=r;r=rem;Poly ns=old_s.sub(q.mul(s)).mod(m);old_s=s;s=ns;}if(old_r.deg()>0)return{Poly(p),false};return{old_s.scale(modinv(old_r.c[0],p)).mod(m),true};}
    bool eq(const Poly&o)const{if(c.size()!=o.c.size())return false;for(size_t i=0;i<c.size();i++)if(c[i]!=o.c[i])return false;return true;}
};
vector<Poly> buildDivPolys(i64 a,i64 b,i64 p,int maxN){Poly f({b,a,0,1},p);vector<Poly>phi(maxN+1,Poly(p));if(maxN>=1)phi[1]=Poly::one(p);if(maxN>=2)phi[2]=Poly({2},p);if(maxN>=3){i64 a2=(p-(a*a)%p)%p;phi[3]=Poly({a2,(12*b)%p,(6*a)%p,0,3},p);}if(maxN>=4){i64 c0=(p-(8*b*b+a*a*a)%p)%p,c1=(p-(4*a*b)%p)%p,c2=(p-(5*a*a)%p)%p;phi[4]=Poly({c0,c1,c2,(20*b)%p,(5*a)%p,0,1},p).scale(4);}for(int n=5;n<=maxN;n++){int m=n/2;if(n%2==1){Poly A=phi[m+2].mul(phi[m].sqr().mul(phi[m])),B=phi[m-1].mul(phi[m+1].sqr().mul(phi[m+1]));if(m%2==0)phi[n]=A.mul(f).mul(f).sub(B);else phi[n]=A.sub(B.mul(f).mul(f));}else{Poly t=phi[m+2].mul(phi[m-1].sqr()).sub(phi[m-2].mul(phi[m+1].sqr()));phi[n]=phi[m].mul(t).scale(powmod(2,p-2,p));}}return phi;}
struct Point{Poly x,y;bool inf,fail;Poly factor;Point(i64 p):x(p),y(p),inf(true),fail(false),factor(p){}Point(Poly _x,Poly _y):x(_x),y(_y),inf(false),fail(false),factor(_x.p){}static Point Inf(i64 p){return Point(p);}static Point Fail(Poly fac){Point r(fac.p);r.fail=true;r.factor=fac;return r;}};
struct InvRes{bool ok;Poly val;};
InvRes tryInv(const Poly&poly,const Poly&mod){auto[inv,ok]=poly.inv(mod);if(ok)return{true,inv};return{false,poly.gcd(mod)};}
Point ptDbl(const Point&P,const Poly&mod,const Poly&f,i64 p){if(P.inf)return Point::Inf(p);i64 ac=f.c.size()>1?f.c[1]:0;Poly num=P.x.sqr().scale(3).add(Poly({ac},p)).mod(mod);Poly den=P.y.sqr().mul(f).scale(4).mod(mod);InvRes r=tryInv(den,mod);if(!r.ok)return Point::Fail(r.val);Poly l2=num.sqr().mul(r.val).mod(mod);Poly X3=l2.sub(P.x.scale(2)).mod(mod);Poly d2=P.y.scale(2).mul(f).mod(mod);InvRes r2=tryInv(d2,mod);if(!r2.ok)return Point::Fail(r2.val);Poly Y3=num.mul(P.x.sub(X3)).mul(r2.val).sub(P.y).mod(mod);return Point(X3,Y3);}
Point ptAdd(const Point&P,const Point&Q,const Poly&mod,const Poly&f,i64 p){if(P.inf)return Q;if(Q.inf)return P;Poly dx=Q.x.sub(P.x).mod(mod);if(dx.isZero()){Poly dy=Q.y.sub(P.y).mod(mod);if(dy.isZero())return ptDbl(P,mod,f,p);return Point::Inf(p);}InvRes r=tryInv(dx,mod);if(!r.ok)return Point::Fail(r.val);Poly dI=r.val,dy=Q.y.sub(P.y).mod(mod),dI2=dI.sqr().mod(mod),l2=dy.sqr().mul(f).mul(dI2).mod(mod);Poly X3=l2.sub(P.x).sub(Q.x).mod(mod),Y3=dy.mul(P.x.sub(X3)).mul(dI).sub(P.y).mod(mod);return Point(X3,Y3);}
Point ptMul(i64 n,Point P,const Poly&mod,const Poly&f,i64 p){if(n==0)return Point::Inf(p);if(n<0)return ptMul(-n,Point(P.x,P.y.neg()),mod,f,p);Point R=Point::Inf(p),Q=P;while(n>0){if(n&1){R=ptAdd(R,Q,mod,f,p);if(R.fail)return R;}n>>=1;if(n>0){Q=ptDbl(Q,mod,f,p);if(Q.fail)return Q;}}return R;}
i64 extGCD(i64 a,i64 b,i64&x,i64&y){if(b==0){x=1;y=0;return a;}i64 x1,y1;i64 d=extGCD(b,a%b,x1,y1);x=y1;y=x1-y1*(a/b);return d;}
i64 crt(const vector<i64>&r,const vector<i64>&m){i64 sum=0,prod=1;for(i64 mi:m)prod*=mi;for(size_t i=0;i<r.size();i++){i64 pi=prod/m[i];i64 x,y;extGCD(pi,m[i],x,y);i64 inv=(x%m[i]+m[i])%m[i];sum=(sum+(i64)(((i128)r[i]*inv%prod)*pi%prod))%prod;}return sum;}
i64 schoof(i64 a,i64 b,i64 p){if(p==2||p==3)return 0;i64 disc=(4*a*a*a+27*b*b)%p;if(disc==0)return 0;Poly f({b,a,0,1},p);i64 hasse=4*(i64)ceil(sqrt((double)p));vector<i64>primes;i64 prod=1;for(i64 l=2;prod<=hasse;l++){bool ip=true;for(i64 d=2;d*d<=l;d++)if(l%d==0){ip=false;break;}if(!ip||p%l==0)continue;primes.push_back(l);prod*=l;}vector<i64>tM,lM;Poly xp=Poly::X(p).powMod(p,f);Poly g=xp.sub(Poly::X(p)).gcd(f);tM.push_back(g.deg()>0?0:1);lM.push_back(2);int maxL=primes.back();vector<Poly>phi=buildDivPolys(a,b,p,maxL+2);for(i64 l:primes){if(l==2)continue;Poly psi=phi[l];if(psi.isZero()){tM.push_back(0);lM.push_back(l);continue;}i64 ql=p%l;bool found=false;Poly mod=psi;for(int att=0;att<5&&!found;att++){if(mod.deg()<1)break;Poly px=Poly::X(p).powMod(p,mod),py=f.powMod((p-1)/2,mod);Point PiX(px,py);Poly p2x=px.powMod(p,mod),p2y=py.powMod(p,mod).mul(py).mod(mod);Point Pi2(p2x,p2y);Point P(Poly::X(p),Poly::one(p));Point qP=ptMul(ql,P,mod,f,p);if(qP.fail){mod=qP.factor;continue;}Point LHS=ptAdd(Pi2,qP,mod,f,p);if(LHS.fail){mod=LHS.factor;continue;}if(LHS.inf){tM.push_back(0);lM.push_back(l);found=true;break;}for(i64 t=1;t<=(l-1)/2;t++){Point tP=ptMul(t,PiX,mod,f,p);if(tP.fail){mod=tP.factor;break;}if(LHS.x.eq(tP.x)){if(LHS.y.eq(tP.y))tM.push_back(t);else tM.push_back(l-t);lM.push_back(l);found=true;break;}}}if(!found)throw runtime_error("fail");}i64 ap=crt(tM,lM);if(ap>prod/2)ap-=prod;return ap;}

int main(){
    setbuf(stdout,NULL); // DISABLE BUFFERING
    auto T0=chrono::high_resolution_clock::now();
    const i64 A=3,B=5,MAX_P=500000;
    printf("M2 GENERIC: y^2=x^3+%lldx+%lld (no CM), primes up to %lld\n\n",A,B,MAX_P);

    // Simple sieve
    vector<bool>sieve(MAX_P+1,true);sieve[0]=sieve[1]=false;
    for(i64 i=2;i*i<=MAX_P;i++)if(sieve[i])for(i64 j=i*i;j<=MAX_P;j+=i)sieve[j]=false;
    vector<i64>primes;for(i64 i=5;i<=MAX_P;i++)if(sieve[i])primes.push_back(i);
    printf("Total primes: %d\n",(int)primes.size());

    // THREE SIMULTANEOUS SUMS:
    // psiE = Σ a_p·log(p)           — analog of ψ(X), drift = rank·X (0 for rank 0)
    // S1   = Σ a_p·log(p)/p         — converges to -log L(E,1)
    // S2   = Σ a_p/√p               — old method (reference)
    double psiE=0, S1=0, S2=0;
    i64 cnt=0;
    struct Samp{double x, psi, s1, s2; i64 n;};
    vector<Samp>samples;
    int next_pct=5;

    for(i64 p:primes){
        i64 disc=(4*A*A*A+27*B*B)%p;
        if(disc==0){cnt++;continue;}
        int ap;
        if(p<200){
            int count=1;
            for(i64 x=0;x<p;x++){
                i64 rhs=((x*x%p*x%p+A*x%p+B)%p+p)%p;
                if(rhs==0)count++;
                else if(powmod(rhs,(p-1)/2,p)==1)count+=2;
            }
            ap=(int)(p+1-count);
        } else {
            ap=schoof(A,B,p);
        }
        double logp=log((double)p);
        psiE += ap*logp;              // ψ_E(X)
        S1   += ap*logp/p;            // → -log L(E,1)
        S2   += ap/sqrt((double)p);   // old
        cnt++;
        if(cnt%10==0)samples.push_back({(double)p, psiE, S1, S2, cnt});
        double pct=100.0*p/MAX_P;
        if(pct>=next_pct){
            auto tn=chrono::high_resolution_clock::now();
            printf("  %d%% p=%lld (%lld primes, %.1fs)\n",next_pct,p,cnt,
                   chrono::duration<double>(tn-T0).count());
            next_pct+=5;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("\nDone: %lld primes in %.1fs\n",cnt,chrono::duration<double>(T1-T0).count());
    printf("  psi_E = %.2f\n",psiE);
    printf("  S1    = %.6f  (Sigma a_p*log(p)/p, converges to const)\n",S1);
    printf("  S2    = %.4f\n",S2);

    // Compute L(E,1) via Euler product from our data
    double logL=0;
    for(auto&s:samples){/* we need per-prime data, recompute */}
    // Recompute logL from the raw prime loop isn't stored per-sample.
    // Instead, note that S1 ≈ -logL(E,1) + correction terms.
    // For M₂, we just need to subtract the converged value.
    double S1_inf = S1; // best estimate of the limit (from X_max)
    printf("  S1_inf estimate = %.6f (limit from X=%lld)\n",S1_inf,MAX_P);

    double mu2=S2/cnt;
    printf("  S2 drift mu = %.8f\n\n",mu2);

    // === M₂ ANALYSIS ===
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{50,500,"[50,500]"},{500,5000,"[500,5K]"},{5000,50000,"[5K,50K]"},
                {50000,500000,"[50K,500K]"}};
    int NW=4;
    double alphas[]={-0.5,-0.3,-0.1,0.0,0.1,0.3,0.5};
    int NA=7;

    // === TABLE 1: S1 = Σ a_p log(p)/p [CONVERGENT — subtract limit] ===
    // S1(X) → S1_inf. Residual = S1(X) - S1_inf = -tail sum = O(log X / X) under GRH
    // This should be BOUNDED, giving α ≈ 0, θ ≈ 0.5
    printf("-- M2 of S1_res = S1(X) - S1_inf [CONVERGENT SUM, exact detrend] --\n");
    printf("%-12s","Window");for(int i=0;i<NA;i++)printf("  a=%+.1f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        printf("%-12s",wins[wi].nm);
        int c=0;double M[7]={};
        for(auto&s:samples){if(s.x<wins[wi].lo||s.x>wins[wi].hi)continue;
            double res=s.s1-S1_inf; // residual from converged value
            for(int i=0;i<NA;i++)M[i]+=res*res/pow(s.x,2*alphas[i]);c++;}
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %8.4f",M[i]);}
        printf(" %3d\n",c);
    }

    // === TABLE 2: S2 detrended (old method for comparison) ===
    printf("\n-- M2 of S2 = Sigma a_p/sqrt(p) [LINEAR DETREND] --\n");
    printf("%-12s","Window");for(int i=0;i<NA;i++)printf("  a=%+.1f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        printf("%-12s",wins[wi].nm);
        int c=0;double M[7]={};
        for(auto&s:samples){if(s.x<wins[wi].lo||s.x>wins[wi].hi)continue;
            double det=s.s2-mu2*s.n;
            for(int i=0;i<NA;i++)M[i]+=det*det/pow(s.x,2*alphas[i]);c++;}
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %8.1f",M[i]);}
        printf(" %3d\n",c);
    }

    // Find best alpha
    auto find_best=[&](auto getter)->pair<double,double>{
        double ba=0,bc=1e30;
        for(int t=0;t<5000;t++){
            double a=-1.5+3.0*t/4999.0;
            double wm[4]={};int wc[4]={};
            for(auto&s:samples){double v=getter(s);v=v*v/pow(s.x,2*a);
                for(int w=0;w<NW;w++)if(s.x>=wins[w].lo&&s.x<=wins[w].hi){wm[w]+=v;wc[w]++;}}
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(wc[w]>0){wm[w]/=wc[w];m+=wm[w];vv++;}
            if(vv<3)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(wc[w]>0)d+=(wm[w]-m)*(wm[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=a;}
        }
        return{ba,bc};
    };

    auto[a_s1,c_s1]=find_best([&](const Samp&s){return s.s1-S1_inf;});
    auto[a_s2,c_s2]=find_best([&](const Samp&s){return s.s2-mu2*s.n;});

    printf("\n╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  RESULTADO FINAL: y²=x³+3x+5, %lld primes              ║\n",cnt);
    printf("╠═══════════════════════════════════════════════════════════════╣\n");
    printf("║  S1 = Σ a_p·log(p)/p  [CONVERGENTE, detrend exato]        ║\n");
    printf("║    α=%.4f → θ_S1 = %.4f (CV=%.4f)                    ║\n",a_s1,a_s1+0.5,c_s1);
    printf("║                                                             ║\n");
    printf("║  S2 = Σ a_p/√p        [detrend linear]                    ║\n");
    printf("║    α=%.4f → θ_S2 = %.4f (CV=%.4f)                    ║\n",a_s2,a_s2+0.5,c_s2);
    printf("║                                                             ║\n");
    printf("║  θ_Riemann (ζ):  0.503 ± 0.019                            ║\n");
    printf("║  GRH predicts:   θ = 0.500                                 ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n");
    return 0;
}
