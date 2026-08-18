// m2_ec_logdetrend_v2.cpp — OP-011 V2: Detrending avançado
// Novos modos: quadrático em ln(X), two-pass, running-window
// g++ -O3 -march=native -std=c++17 -o m2logv2 m2_ec_logdetrend_v2.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64=long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

bool cornacchia(i64 p,int&s_out,int&t_out){
    if(p==3){s_out=1;t_out=1;return true;}if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    i64 g=2;while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p),r=(2*w+1)%p;if(r<0)r+=p;
    if(mulmod(r,r,p)!=((p-3)%p+p)%p)r=p-r;
    i64 r0=r;if(r0>p)r0-=p;i64 a=p,b=r0,lim=(i64)(sqrt((double)p)*1.16)+1;
    while(b>lim){i64 t=a%b;a=b;b=t;}
    for(int sign=0;sign<2;sign++){i64 bb=sign?a:b;
        for(int k=0;k<4;k++){i64 u=bb;if(k>=2)u=2*p-bb;if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;i64 rem=4*p-u*u;if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3,v=(i64)round(sqrt((double)v2));if(v*v!=v2)continue;
            if((u-v)%2==0&&(u-v)>=0){s_out=(int)((u-v)/2);t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;}
            if((u+v)%2==0&&(u+v)>=0){s_out=(int)((u+v)/2);t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;}
            if((u-v)%2==0){int ss=abs((int)((u-v)/2)),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}}
    }}return false;
}
bool eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}}}return false;
}

struct Pt{i64 x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return INF_P;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return INF_P;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
Pt smul(i64 k,Pt P,i64 p){
    if(!k||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

const i64 D=7;
int compute_ap(i64 p){
    if(p<5||p%3==2||(27*D*D)%p==0)return 0;
    int s,t;if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    Pt P=INF_P;
    for(i64 x=1;x<200;x++){i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;if(powmod(rhs,(p-1)/2,p)==1){
            i64 y;if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{i64 q=p-1;int ss2=0;while(!(q&1)){q>>=1;ss2++;}
                i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;
                i64 M=ss2,cc=powmod(z,q,p),tt=powmod(rhs,q,p),R=powmod(rhs,(q+1)/2,p);
                while(tt!=1){i64 i=1;i64 tmp=mulmod(tt,tt,p);while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}
                i64 b=cc;for(i64 j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;cc=mulmod(b,b,p);tt=mulmod(tt,cc,p);R=mulmod(R,b,p);}y=R;}
            if(mulmod(y,y,p)==rhs){P={x,y,false};break;}}}
    if(P.inf)return 0;
    for(int i=0;i<6;i++){if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        if(smul(p+1-c[i],P,p).inf)return c[i];}
    return 0;
}

// Least-squares fit: y = Σ c_k * basis_k(x)
// For poly in ln(X): basis = {1, ln(X), ln²(X), ...}
struct PolyFit { double c[5]; int deg; double R2; };
PolyFit poly_fit(const vector<double>& xs, const vector<double>& ys, int deg) {
    int n=xs.size(), m=deg+1;
    // Normal equations: (X^T X) c = X^T y
    double XtX[5][5]={}, Xty[5]={};
    for(int i=0;i<n;i++){
        double basis[5]; basis[0]=1;
        for(int j=1;j<m;j++) basis[j]=basis[j-1]*xs[i];
        for(int j=0;j<m;j++){Xty[j]+=basis[j]*ys[i];
            for(int k=0;k<m;k++) XtX[j][k]+=basis[j]*basis[k];}
    }
    // Gauss elimination
    double A[5][6];
    for(int i=0;i<m;i++){for(int j=0;j<m;j++)A[i][j]=XtX[i][j];A[i][m]=Xty[i];}
    for(int i=0;i<m;i++){int mx=i;for(int j=i+1;j<m;j++)if(fabs(A[j][i])>fabs(A[mx][i]))mx=j;
        for(int j=0;j<=m;j++){double t=A[i][j];A[i][j]=A[mx][j];A[mx][j]=t;}
        for(int j=i+1;j<m;j++){double f=A[j][i]/A[i][i];for(int k=i;k<=m;k++)A[j][k]-=f*A[i][k];}}
    PolyFit r; r.deg=deg;
    for(int i=m-1;i>=0;i--){r.c[i]=A[i][m];for(int j=i+1;j<m;j++)r.c[i]-=A[i][j]*r.c[j];r.c[i]/=A[i][i];}
    // R²
    double ym=0;for(auto&y:ys)ym+=y;ym/=n;
    double ss_res=0,ss_tot=0;
    for(int i=0;i<n;i++){double pred=0;double b=1;for(int j=0;j<m;j++){pred+=r.c[j]*b;b*=xs[i];}
        ss_res+=(ys[i]-pred)*(ys[i]-pred);ss_tot+=(ys[i]-ym)*(ys[i]-ym);}
    r.R2=1-ss_res/(ss_tot+1e-30);
    return r;
}
double poly_eval(const PolyFit& f, double x){
    double r=0,b=1;for(int i=0;i<=f.deg;i++){r+=f.c[i]*b;b*=x;}return r;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=1000000000LL;
    printf("============================================================\n");
    printf("  OP-011 V2: Detrending Avancado M2 EC\n");
    printf("  y^2=x^3+7 | Escala: %.0e | Poly + Two-pass\n",(double)MAX_P);
    printf("============================================================\n\n");

    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> ss(sqr+1,true);ss[0]=ss[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(ss[i])for(i64 j=i*i;j<=sqr;j+=i)ss[j]=false;
    vector<int> sp;for(i64 i=2;i<=sqr;i++)if(ss[i])sp.push_back((int)i);

    struct Sample{double X;double s2r;i64 pi_x;};
    vector<Sample> samples;
    vector<double> tgts;
    for(int i=0;i<1200;i++){double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1199.0;
        tgts.push_back(pow(10.0,e));}
    sort(tgts.begin(),tgts.end());int ns=0;
    double S2=0;i64 tp=0;

    for(int p:sp){int ap=compute_ap(p);S2+=ap/sqrt((double)p);tp++;
        while(ns<(int)tgts.size()&&(double)p>=tgts[ns]){samples.push_back({(double)p,S2,tp});ns++;}}
    printf("  Small primes: %d done\n",(int)sp.size());

    const i64 SEG=1<<20;vector<bool> seg(SEG);i64 sc=0;
    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        i64 hi=min(lo+SEG-1,MAX_P),len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int s:sp){i64 st=((lo+s-1)/s)*s;if(st==(i64)s)st+=s;for(i64 j=st;j<=hi;j+=s)seg[j-lo]=false;}
        for(i64 i=0;i<len;i++){if(!seg[i])continue;i64 p=lo+i;
            int ap=compute_ap(p);S2+=ap/sqrt((double)p);tp++;
            while(ns<(int)tgts.size()&&(double)p>=tgts[ns]){samples.push_back({(double)p,S2,tp});ns++;}}
        sc++;if(sc%200==0){auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %.1f%% | %lld primos | %.0fs\n",100.0*hi/MAX_P,tp,chrono::duration<double>(tn-T0).count());}
    }
    printf("\n  Total: %lld primos, S2=%.2f (%.0fs)\n",tp,S2,chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());

    // Deduplicate
    vector<Sample> us;for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;us.push_back(samples[i]);}
    samples=us;
    printf("  %d amostras\n\n",(int)samples.size());

    // Prepare log-X values
    vector<double> lxs,sys;
    for(auto&s:samples){lxs.push_back(log(s.X));sys.push_back(s.s2r);}

    // === FIT MULTIPLE MODELS ===
    double mu=S2/tp;
    printf("  mu = %.8f\n",mu);

    // 1. Linear: S2 ~ A*lnX + B
    PolyFit f1=poly_fit(lxs,sys,1);
    printf("  Fit deg1: %.2f*lnX + %.2f  R2=%.4f\n",f1.c[1],f1.c[0],f1.R2);

    // 2. Quadratic: S2 ~ A*ln²X + B*lnX + C
    PolyFit f2=poly_fit(lxs,sys,2);
    printf("  Fit deg2: %.2f*ln2X + %.2f*lnX + %.2f  R2=%.4f\n",f2.c[2],f2.c[1],f2.c[0],f2.R2);

    // 3. Cubic: S2 ~ A*ln³X + B*ln²X + C*lnX + D
    PolyFit f3=poly_fit(lxs,sys,3);
    printf("  Fit deg3: R2=%.6f\n",f3.R2);

    // 4. Fit S2 vs pi(X) — should be nearly perfect linear
    vector<double> pxs;for(auto&s:samples)pxs.push_back((double)s.pi_x);
    PolyFit fp1=poly_fit(pxs,sys,1);
    printf("  Fit S2~pi: %.6f*pi + %.2f  R2=%.6f\n",fp1.c[1],fp1.c[0],fp1.R2);

    // 5. Quadratic in pi
    PolyFit fp2=poly_fit(pxs,sys,2);
    printf("  Fit S2~pi2: R2=%.6f\n",fp2.R2);

    // === BUILD DETRENDED SERIES ===
    // 6 modes: raw, lin(mu*pi), deg1(lnX), deg2(lnX), deg3(lnX), two-pass(lin+deg2 residual)
    struct DS{double X;double v[7];};
    vector<DS> ds;

    // Two-pass: first linear detrend, then fit residual to poly(lnX)
    vector<double> resid_lin;
    for(auto&s:samples) resid_lin.push_back(s.s2r - mu*(double)s.pi_x);
    PolyFit f_tp=poly_fit(lxs,resid_lin,2);
    printf("  Two-pass residual fit: R2=%.6f\n",f_tp.R2);

    // Quadratic in pi detrend
    for(int i=0;i<(int)samples.size();i++){
        double X=samples[i].X, lx=log(X), pi=(double)samples[i].pi_x;
        DS d;d.X=X;
        d.v[0]=samples[i].s2r;                         // raw
        d.v[1]=samples[i].s2r - mu*pi;                 // linear
        d.v[2]=samples[i].s2r - poly_eval(f1,lx);      // deg1 lnX
        d.v[3]=samples[i].s2r - poly_eval(f2,lx);      // deg2 lnX
        d.v[4]=samples[i].s2r - poly_eval(f3,lx);      // deg3 lnX
        d.v[5]=resid_lin[i] - poly_eval(f_tp,lx);      // two-pass
        d.v[6]=samples[i].s2r - poly_eval(fp2,pi);     // quad in pi
        ds.push_back(d);
    }

    // === M₂ ANALYSIS ===
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    const char* names[]={"RAW","LIN(mu*pi)","DEG1(lnX)","DEG2(lnX)","DEG3(lnX)","TWO-PASS","QUAD(pi)"};

    auto find_theta=[&](int mode)->pair<double,double>{
        double ba=0,bc=1e30;
        for(int ti=0;ti<4000;ti++){double alpha=-0.3+1.0*ti/3999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:ds){double val=s.v[mode]*s.v[mode]/pow(s.X,2*alpha);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}}
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);if(d<bc){bc=d;ba=alpha;}}
        return{ba+0.5,bc};};

    printf("\n============================================================\n");
    printf("  RESULTADO: theta por metodo\n");
    printf("============================================================\n");
    printf("  %-16s  theta     CV\n","Metodo");
    for(int i=0;i<7;i++){auto[t,cv]=find_theta(i);printf("  %-16s  %.4f    %.4f\n",names[i],t,cv);}
    printf("  %-16s  %.4f    (ref)\n","theta_Riemann",0.503);

    // M₂ table for best method
    printf("\n  M2 tabela — DEG2(lnX):\n");
    double als[]={0.0,0.1,0.2,0.3,0.4,0.5};
    printf("  %-12s","Janela");for(int i=0;i<6;i++)printf(" a=%+.1f ",als[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){double M[6]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<6;i++)M[i]+=s.v[3]*s.v[3]/pow(s.X,2*als[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<6;i++){if(c>0)M[i]/=c;printf(" %7.1f ",M[i]);}printf(" %3d\n",c);}

    printf("\n  M2 tabela — QUAD(pi):\n");
    printf("  %-12s","Janela");for(int i=0;i<6;i++)printf(" a=%+.1f ",als[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){double M[6]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<6;i++)M[i]+=s.v[6]*s.v[6]/pow(s.X,2*als[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<6;i++){if(c>0)M[i]/=c;printf(" %7.1f ",M[i]);}printf(" %3d\n",c);}

    printf("\n============================================================\n");
    printf("Tempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
