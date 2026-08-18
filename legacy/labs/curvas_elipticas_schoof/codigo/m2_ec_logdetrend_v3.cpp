// m2_ec_logdetrend_v3.cpp — OP-011 V3: M₂ com correção log
//
// INSIGHT V2: O drift é μ·π(X) com R²=1.0. O resíduo ~ √(X/ln X).
// O M₂ padrão busca S²/X^{2α}=const, mas S² ~ X/ln(X).
// SOLUÇÃO: M₂ modificado: S²·ln(X)/X^{2α} = const → α=0.5 sob GRH.
// Também: log-log slope direto de |S_det| vs X.
//
// g++ -O3 -march=native -std=c++17 -o m2logv3 m2_ec_logdetrend_v3.cpp -lm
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

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=1000000000LL;
    printf("============================================================\n");
    printf("  OP-011 V3: M2 MODIFICADO com correcao log\n");
    printf("  Busca: S^2*ln(X)/X^{2a} = const  (GRH => a=0.5)\n");
    printf("  Escala: %.0e\n",(double)MAX_P);
    printf("============================================================\n\n");

    // Sieve setup
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> ss(sqr+1,true);ss[0]=ss[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(ss[i])for(i64 j=i*i;j<=sqr;j+=i)ss[j]=false;
    vector<int> sp;for(i64 i=2;i<=sqr;i++)if(ss[i])sp.push_back((int)i);

    struct Sample{double X;double s2r;i64 pi_x;};
    vector<Sample> samples;
    vector<double> tgts;
    for(int i=0;i<1500;i++){double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1499.0;
        tgts.push_back(pow(10.0,e));}
    sort(tgts.begin(),tgts.end());int ns=0;
    double S2=0;i64 tp=0;

    for(int p:sp){int ap=compute_ap(p);S2+=ap/sqrt((double)p);tp++;
        while(ns<(int)tgts.size()&&(double)p>=tgts[ns]){samples.push_back({(double)p,S2,tp});ns++;}}

    const i64 SEG=1<<20;vector<bool> seg(SEG);i64 sc=0;
    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        i64 hi=min(lo+SEG-1,MAX_P),len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int s:sp){i64 st=((lo+s-1)/s)*s;if(st==(i64)s)st+=s;for(i64 j=st;j<=hi;j+=s)seg[j-lo]=false;}
        for(i64 i=0;i<len;i++){if(!seg[i])continue;i64 p=lo+i;
            int ap=compute_ap(p);S2+=ap/sqrt((double)p);tp++;
            while(ns<(int)tgts.size()&&(double)p>=tgts[ns]){samples.push_back({(double)p,S2,tp});ns++;}}
        sc++;if(sc%200==0){auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %.1f%% | %lld | %.0fs\n",100.0*hi/MAX_P,tp,chrono::duration<double>(tn-T0).count());}
    }
    printf("  Total: %lld primos, S2=%.2f (%.0fs)\n",tp,S2,chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());

    // Deduplicate
    vector<Sample> us;for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;us.push_back(samples[i]);}
    samples=us;
    printf("  %d amostras\n\n",(int)samples.size());

    double mu=S2/tp;
    printf("  mu = %.8f\n\n",mu);

    // Build detrended series: S_det = S2 - mu*pi(X)
    struct DS{double X; double sdet; double lnX;};
    vector<DS> ds;
    for(auto&s:samples){
        double det=s.s2r - mu*(double)s.pi_x;
        ds.push_back({s.X, det, log(s.X)});
    }

    // === WINDOWS ===
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    // === M₂ STANDARD: S²/X^{2α} ===
    printf("  === M2 STANDARD: S_det^2 / X^{2a} ===\n");
    double als[]={0.20,0.30,0.35,0.40,0.45,0.50,0.55,0.60};
    int NA=8;
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" a=%.2f",als[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){double M[8]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.sdet*s.sdet/pow(s.X,2*als[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f",M[i]);}printf(" %3d\n",c);}

    // === M₂ MODIFIED: S²·ln(X)/X^{2α} ===
    printf("\n  === M2 MODIFICADO: S_det^2 * ln(X) / X^{2a} ===\n");
    printf("  (Se GRH: estabiliza em a=0.50)\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" a=%.2f",als[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){double M[8]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.sdet*s.sdet*s.lnX/pow(s.X,2*als[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f",M[i]);}printf(" %3d\n",c);}

    // === M₂ MODIFIED V2: S²·ln(X)^β/X^{2α} for various β ===
    printf("\n  === Varredura beta: S^2*ln(X)^beta/X^{2*0.5} ===\n");
    printf("  (Busca beta tal que M2 seja constante com alpha=0.5)\n");
    double betas[]={0.0,0.5,1.0,1.5,2.0,2.5,3.0};
    int NB=7;
    printf("  %-12s","Janela");for(int i=0;i<NB;i++)printf(" b=%.1f",betas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){double M[7]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NB;i++)M[i]+=s.sdet*s.sdet*pow(s.lnX,betas[i])/pow(s.X,1.0);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NB;i++){if(c>0)M[i]/=c;printf(" %7.2f",M[i]);}printf(" %3d\n",c);}

    // === θ via log-log slope ===
    printf("\n  === LOG-LOG SLOPE: log|S_det| vs log(X) ===\n");
    printf("  (Slope direto, sem M2. GRH prediz slope ~ 0.5)\n\n");

    // Compute running average of log|S_det| vs log(X) in windows
    printf("  %-12s  log(X_mid)  <log|Sd|>  slope_local  theta_local\n","Janela");
    double prev_lx=0, prev_ls=0;
    for(int wi=0;wi<NW;wi++){
        double slx=0,sls=0;int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            if(fabs(s.sdet)>1e-10){slx+=log(s.X);sls+=log(fabs(s.sdet));c++;}}
        if(c<5)continue;
        double mlx=slx/c, mls=sls/c;
        double slope=(wi>0&&prev_lx>0)?(mls-prev_ls)/(mlx-prev_lx):0;
        printf("  %-12s  %8.2f   %8.2f    %8.4f     %.4f\n",
               wins[wi].nm, mlx, mls, slope, slope);
        prev_lx=mlx; prev_ls=mls;
    }

    // Global log-log fit via least squares
    double sx=0,sy=0,sxx=0,sxy=0;int nn=0;
    for(auto&s:ds){if(fabs(s.sdet)<1e-10||s.X<1000)continue;
        double lx=log(s.X),ly=log(fabs(s.sdet));
        sx+=lx;sy+=ly;sxx+=lx*lx;sxy+=lx*ly;nn++;}
    double slope_global=(nn*sxy-sx*sy)/(nn*sxx-sx*sx);
    double intercept=(sy-slope_global*sx)/nn;
    printf("\n  GLOBAL log-log fit (X>=1000): slope = %.4f (theta_direct)\n",slope_global);
    printf("  GRH prediz: slope = 0.5\n");

    // === θ com fit: log|S_det| = θ·log(X) - (1/2)·log(ln X) + C ===
    // Equivalente a |S_det| ~ X^θ / √(ln X)
    printf("\n  === FIT: log|Sd| = theta*log(X) - (1/2)*log(lnX) + C ===\n");
    // Redefine: y = log|Sd| + 0.5*log(lnX), x = log(X)
    // Then y = theta*x + C
    sx=sy=sxx=sxy=0;nn=0;
    for(auto&s:ds){if(fabs(s.sdet)<1e-10||s.X<1000)continue;
        double x=log(s.X), y=log(fabs(s.sdet))+0.5*log(log(s.X));
        sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;nn++;}
    double theta_corrected=(nn*sxy-sx*sy)/(nn*sxx-sx*sx);
    printf("  theta_corrigido = %.4f  (com correcao sqrt(lnX))\n",theta_corrected);
    printf("  GRH prediz: theta_corrigido = 0.5\n");

    // Summary
    printf("\n============================================================\n");
    printf("  RESULTADO FINAL\n");
    printf("============================================================\n");
    printf("  theta_M2_standard    = %.4f (V2: sem correcao log)\n",0.8934);
    printf("  theta_log-log_global = %.4f (slope direto)\n",slope_global);
    printf("  theta_corrigido      = %.4f (com sqrt(lnX))\n",theta_corrected);
    printf("  theta_Riemann (ref)  = 0.5030\n");
    printf("============================================================\n");
    printf("Tempo: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}
