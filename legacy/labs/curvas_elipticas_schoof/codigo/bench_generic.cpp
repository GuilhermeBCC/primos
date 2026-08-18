// bench_generic.cpp — Mede o custo real de Schoof para curva genérica vs CM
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
    Poly add(const Poly&o)const{int n=max(c.size(),o.c.size());vector<i64>r(n,0);for(int i=0;i<n;i++){i64 v1=i<c.size()?c[i]:0,v2=i<o.c.size()?o.c[i]:0;r[i]=v1+v2;if(r[i]>=p)r[i]-=p;}return Poly(r,p);}
    Poly sub(const Poly&o)const{int n=max(c.size(),o.c.size());vector<i64>r(n,0);for(int i=0;i<n;i++){i64 v1=i<c.size()?c[i]:0,v2=i<o.c.size()?o.c[i]:0;r[i]=v1-v2;if(r[i]<0)r[i]+=p;}return Poly(r,p);}
    Poly neg()const{vector<i64>r(c.size(),0);for(size_t i=0;i<c.size();i++)r[i]=c[i]==0?0:p-c[i];return Poly(r,p);}
    Poly scale(i64 k)const{k%=p;if(k<0)k+=p;vector<i64>r(c.size());for(size_t i=0;i<c.size();i++)r[i]=(i64)(((i128)c[i]*k)%p);return Poly(r,p);}
    Poly mul(const Poly&o)const{if(isZero()||o.isZero())return Poly(p);vector<i64>r(c.size()+o.c.size()-1,0);for(size_t i=0;i<c.size();i++){if(c[i]==0)continue;for(size_t j=0;j<o.c.size();j++){if(o.c[j]==0)continue;r[i+j]=(i64)((r[i+j]+(i128)c[i]*o.c[j])%p);}}return Poly(r,p);}
    Poly sqr()const{return mul(*this);}
    pair<Poly,Poly>divmod(const Poly&d)const{if(d.isZero())throw runtime_error("div0");if(deg()<d.deg())return{Poly(p),*this};Poly q(p),r=*this;int dd=d.deg();q.c.assign(deg()-dd+1,0);i64 inv=modinv(d.c.back(),p);while(r.deg()>=dd&&!r.isZero()){int ld=r.deg()-dd;i64 lc=(i64)(((i128)r.c.back()*inv)%p);q.c[ld]=lc;for(size_t i=0;i<=(size_t)dd;i++){i64 sv=(i64)(((i128)d.c[i]*lc)%p);r.c[ld+i]=r.c[ld+i]-sv;if(r.c[ld+i]<0)r.c[ld+i]+=p;}r.trim();}q.trim();return{q,r};}
    Poly mod(const Poly&d)const{return divmod(d).second;}
    Poly powMod(i64 e,const Poly&m)const{Poly r=Poly::one(p),b=this->mod(m);while(e>0){if(e&1)r=r.mul(b).mod(m);b=b.sqr().mod(m);e>>=1;}return r;}
    Poly gcd(Poly o)const{Poly a=*this,b=o;while(!b.isZero()){Poly t=b;b=a.mod(b);a=t;}if(a.deg()>0)a=a.scale(modinv(a.c.back(),p));return a;}
    pair<Poly,bool>inv(const Poly&m)const{Poly old_r=this->mod(m),r=m;Poly old_s=Poly::one(p),s=Poly::zero(p);while(!r.isZero()){auto[q,rem]=old_r.divmod(r);old_r=r;r=rem;Poly ns=old_s.sub(q.mul(s)).mod(m);old_s=s;s=ns;}if(old_r.deg()>0)return{Poly(p),false};return{old_s.scale(modinv(old_r.c[0],p)).mod(m),true};}
    bool eq(const Poly&o)const{if(c.size()!=o.c.size())return false;for(size_t i=0;i<c.size();i++)if(c[i]!=o.c[i])return false;return true;}
};

vector<Poly> buildDivPolys(i64 a,i64 b,i64 p,int maxN){
    Poly f({b,a,0,1},p);vector<Poly>phi(maxN+1,Poly(p));
    if(maxN>=1)phi[1]=Poly::one(p);if(maxN>=2)phi[2]=Poly({2},p);
    if(maxN>=3){i64 a2=(p-(a*a)%p)%p;phi[3]=Poly({a2,(12*b)%p,(6*a)%p,0,3},p);}
    if(maxN>=4){i64 c0=(p-(8*b*b+a*a*a)%p)%p,c1=(p-(4*a*b)%p)%p,c2=(p-(5*a*a)%p)%p;phi[4]=Poly({c0,c1,c2,(20*b)%p,(5*a)%p,0,1},p).scale(4);}
    for(int n=5;n<=maxN;n++){int m=n/2;if(n%2==1){Poly A=phi[m+2].mul(phi[m].sqr().mul(phi[m])),B=phi[m-1].mul(phi[m+1].sqr().mul(phi[m+1]));if(m%2==0)phi[n]=A.mul(f).mul(f).sub(B);else phi[n]=A.sub(B.mul(f).mul(f));}else{Poly t=phi[m+2].mul(phi[m-1].sqr()).sub(phi[m-2].mul(phi[m+1].sqr()));phi[n]=phi[m].mul(t).scale(powmod(2,p-2,p));}}
    return phi;
}

struct Point{Poly x,y;bool inf,fail;Poly factor;Point(i64 p):x(p),y(p),inf(true),fail(false),factor(p){}Point(Poly _x,Poly _y):x(_x),y(_y),inf(false),fail(false),factor(_x.p){}static Point Inf(i64 p){return Point(p);}static Point Fail(Poly fac){Point r(fac.p);r.fail=true;r.factor=fac;return r;}};
struct InvRes{bool ok;Poly val;};
InvRes tryInv(const Poly&poly,const Poly&mod){auto[inv,ok]=poly.inv(mod);if(ok)return{true,inv};return{false,poly.gcd(mod)};}
Point ptDbl(const Point&P,const Poly&mod,const Poly&f,i64 p){if(P.inf)return Point::Inf(p);i64 ac=f.c.size()>1?f.c[1]:0;Poly num=P.x.sqr().scale(3).add(Poly({ac},p)).mod(mod);Poly den=P.y.sqr().mul(f).scale(4).mod(mod);InvRes r=tryInv(den,mod);if(!r.ok)return Point::Fail(r.val);Poly l2=num.sqr().mul(r.val).mod(mod);Poly X3=l2.sub(P.x.scale(2)).mod(mod);Poly d2=P.y.scale(2).mul(f).mod(mod);InvRes r2=tryInv(d2,mod);if(!r2.ok)return Point::Fail(r2.val);Poly Y3=num.mul(P.x.sub(X3)).mul(r2.val).sub(P.y).mod(mod);return Point(X3,Y3);}
Point ptAdd(const Point&P,const Point&Q,const Poly&mod,const Poly&f,i64 p){if(P.inf)return Q;if(Q.inf)return P;Poly dx=Q.x.sub(P.x).mod(mod);if(dx.isZero()){Poly dy=Q.y.sub(P.y).mod(mod);if(dy.isZero())return ptDbl(P,mod,f,p);return Point::Inf(p);}InvRes r=tryInv(dx,mod);if(!r.ok)return Point::Fail(r.val);Poly dI=r.val,dy=Q.y.sub(P.y).mod(mod),dI2=dI.sqr().mod(mod),l2=dy.sqr().mul(f).mul(dI2).mod(mod);Poly X3=l2.sub(P.x).sub(Q.x).mod(mod),Y3=dy.mul(P.x.sub(X3)).mul(dI).sub(P.y).mod(mod);return Point(X3,Y3);}
Point ptMul(i64 n,Point P,const Poly&mod,const Poly&f,i64 p){if(n==0)return Point::Inf(p);if(n<0)return ptMul(-n,Point(P.x,P.y.neg()),mod,f,p);Point R=Point::Inf(p),Q=P;while(n>0){if(n&1){R=ptAdd(R,Q,mod,f,p);if(R.fail)return R;}n>>=1;if(n>0){Q=ptDbl(Q,mod,f,p);if(Q.fail)return Q;}}return R;}
i64 extGCD(i64 a,i64 b,i64&x,i64&y){if(b==0){x=1;y=0;return a;}i64 x1,y1;i64 d=extGCD(b,a%b,x1,y1);x=y1;y=x1-y1*(a/b);return d;}
i64 crt(const vector<i64>&r,const vector<i64>&m){i64 sum=0,prod=1;for(i64 mi:m)prod*=mi;for(size_t i=0;i<r.size();i++){i64 pi=prod/m[i];i64 x,y;extGCD(pi,m[i],x,y);i64 inv=(x%m[i]+m[i])%m[i];sum=(sum+(i64)(((i128)r[i]*inv%prod)*pi%prod))%prod;}return sum;}

i64 schoof(i64 a,i64 b,i64 p){
    if(p==2||p==3)return 0;
    i64 disc=(4*a*a*a+27*b*b)%p;if(disc==0)return 0;
    Poly f({b,a,0,1},p);i64 hasse=4*(i64)ceil(sqrt((double)p));
    vector<i64>primes;i64 prod=1;
    for(i64 l=2;prod<=hasse;l++){bool ip=true;for(i64 d=2;d*d<=l;d++)if(l%d==0){ip=false;break;}if(!ip||p%l==0)continue;primes.push_back(l);prod*=l;}
    vector<i64>tM,lM;Poly xp=Poly::X(p).powMod(p,f);Poly g=xp.sub(Poly::X(p)).gcd(f);tM.push_back(g.deg()>0?0:1);lM.push_back(2);
    int maxL=primes.back();vector<Poly>phi=buildDivPolys(a,b,p,maxL+2);
    for(i64 l:primes){if(l==2)continue;Poly psi=phi[l];if(psi.isZero()){tM.push_back(0);lM.push_back(l);continue;}i64 ql=p%l;bool found=false;Poly mod=psi;
        for(int att=0;att<5&&!found;att++){if(mod.deg()<1)break;Poly px=Poly::X(p).powMod(p,mod),py=f.powMod((p-1)/2,mod);Point PiX(px,py);Poly p2x=px.powMod(p,mod),p2y=py.powMod(p,mod).mul(py).mod(mod);Point Pi2(p2x,p2y);Point P(Poly::X(p),Poly::one(p));Point qP=ptMul(ql,P,mod,f,p);if(qP.fail){mod=qP.factor;continue;}Point LHS=ptAdd(Pi2,qP,mod,f,p);if(LHS.fail){mod=LHS.factor;continue;}if(LHS.inf){tM.push_back(0);lM.push_back(l);found=true;break;}
            for(i64 t=1;t<=(l-1)/2;t++){Point tP=ptMul(t,PiX,mod,f,p);if(tP.fail){mod=tP.factor;break;}if(LHS.x.eq(tP.x)){if(LHS.y.eq(tP.y))tM.push_back(t);else tM.push_back(l-t);lM.push_back(l);found=true;break;}}}
        if(!found)throw runtime_error("fail");}
    i64 ap=crt(tM,lM);if(ap>prod/2)ap-=prod;return ap;
}

int main(){
    // Benchmark: 10 primos perto de 1000, 10000, 100000
    i64 test_primes_1k[] = {1009,1013,1019,1021,1031};
    i64 test_primes_10k[] = {10007,10009,10037,10039,10061};
    i64 test_primes_100k[] = {100003,100019,100043,100049,100057};

    printf("=== BENCHMARK: Schoof Generico (a=3,b=5) vs CM (a=0,b=7) ===\n\n");

    for(int scale=0;scale<3;scale++){
        i64* primes = scale==0?test_primes_1k:scale==1?test_primes_10k:test_primes_100k;
        const char* label = scale==0?"~1K":scale==1?"~10K":"~100K";

        // Generic
        auto t0=chrono::high_resolution_clock::now();
        for(int i=0;i<5;i++) schoof(3,5,primes[i]);
        auto t1=chrono::high_resolution_clock::now();
        double gen_ms=chrono::duration<double,milli>(t1-t0).count()/5;

        // CM
        t0=chrono::high_resolution_clock::now();
        for(int i=0;i<5;i++) schoof(0,7,primes[i]);
        t1=chrono::high_resolution_clock::now();
        double cm_ms=chrono::duration<double,milli>(t1-t0).count()/5;

        printf("p ~ %-5s:  Generic=%.1fms  CM=%.1fms  ratio=%.1fx\n",label,gen_ms,cm_ms,gen_ms/cm_ms);
    }
    printf("\nTotal 100K primes (~9592): estimativa generic = %.0f min\n",
           9592*0.0 /* placeholder */);
    return 0;
}
