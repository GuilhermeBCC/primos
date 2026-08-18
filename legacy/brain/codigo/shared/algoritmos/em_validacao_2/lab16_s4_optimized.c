#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>
#ifdef _WIN32
#include <windows.h>
static double now(void){LARGE_INTEGER f,c;QueryPerformanceFrequency(&f);QueryPerformanceCounter(&c);return(double)c.QuadPart/f.QuadPart;}
#else
static double now(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec/1e9;}
#endif
typedef unsigned __int128 u128;
typedef unsigned long long u64;
static u64 FP,NORD;

u64 fm(u64 a,u64 b){return(u64)((u128)a*b%FP);}
u64 fa(u64 a,u64 b){u64 r=a+b;return r>=FP?r-FP:r;}
u64 fs(u64 a,u64 b){return a>=b?a-b:FP-b+a;}
u64 fp(u64 b,u64 e){u64 r=1;b%=FP;while(e){if(e&1)r=fm(r,b);b=fm(b,b);e>>=1;}return r;}
u64 fi(u64 a){return fp(a,FP-2);}
u64 nm(u64 a,u64 b){return(u64)((u128)a*b%NORD);}
u64 na(u64 a,u64 b){u64 r=a+b;return r>=NORD?r-NORD:r;}
u64 ns(u64 a,u64 b){return a>=b?a-b:NORD-b+a;}
u64 np(u64 b,u64 e){u64 r=1;b%=NORD;while(e){if(e&1)r=nm(r,b);b=nm(b,b);e>>=1;}return r;}
u64 ni(u64 a){return np(a,NORD-2);}

typedef struct{u64 x,y;bool inf;}Pt;
Pt pa(Pt P,Pt Q){
    if(P.inf)return Q;if(Q.inf)return P;
    if(P.x==Q.x&&P.y!=Q.y)return(Pt){0,0,true};
    u64 lam;
    if(P.x==Q.x&&P.y==Q.y){if(P.y==0)return(Pt){0,0,true};lam=fm(fm(3,fm(P.x,P.x)),fi(fm(2,P.y)));}
    else lam=fm(fs(Q.y,P.y),fi(fs(Q.x,P.x)));
    Pt R;R.inf=false;R.x=fs(fm(lam,lam),fa(P.x,Q.x));R.y=fs(fm(lam,fs(P.x,R.x)),P.y);return R;
}
Pt pn(Pt P){if(P.inf)return P;return(Pt){P.x,fs(0,P.y),false};}
Pt pm(u64 k,Pt B){Pt R={0,0,true};while(k){if(k&1)R=pa(R,B);B=pa(B,B);k>>=1;}return R;}

bool mr(u64 n){if(n<4)return n>=2;if(n%2==0)return false;u64 d=n-1;int s=0;while(d%2==0){d/=2;s++;}
    u64 w[]={2,3,5,7,11,13,17,19,23,29,31,37};for(int i=0;i<12;i++){u64 a=w[i];if(a>=n)continue;
    u64 x=1,base=a%n,exp2=d;while(exp2){if(exp2&1)x=(u64)((u128)x*base%n);base=(u64)((u128)base*base%n);exp2>>=1;}
    if(x==1||x==n-1)continue;bool ok=false;for(int r=1;r<s;r++){x=(u64)((u128)x*x%n);if(x==n-1){ok=true;break;}}if(!ok)return false;}return true;}
u64 find_p(int bits){u64 p=(1ULL<<bits)-1;if(p%2==0)p--;while(1){if(p%3==2&&mr(p))return p;p-=2;}}
bool spoke(u64 x){u64 r=x%30;return(r%2&&r%3&&r%5);}

#define FB_MAX 1200
static Pt fb[FB_MAX];int fb_n;u64 fb_dl[FB_MAX];

// Pair-Sum Hash Table
#define PS_SZ 800009
typedef struct{u64 x,y;int i,j;bool u;}PSE;
static PSE*ps=NULL;int ps_c;
void ps_init(){ps=(PSE*)calloc(PS_SZ,sizeof(PSE));ps_c=0;}
void ps_ins(u64 x,u64 y,int i,int j){int h=x%PS_SZ;while(ps[h].u)h=(h+1)%PS_SZ;ps[h]=(PSE){x,y,i,j,true};ps_c++;}
PSE*ps_get(u64 x){int h=x%PS_SZ;while(ps[h].u){if(ps[h].x==x)return&ps[h];h=(h+1)%PS_SZ;}return NULL;}

// Relations
#define RL_MAX 6000
static u64*rl=NULL;int rl_c,rl_w;
#define R(r,c) rl[(r)*rl_w+(c)]

bool gauss(){
    int piv=0;
    for(int c=0;c<fb_n&&piv<rl_c;c++){
        int pr=-1;for(int r=piv;r<rl_c;r++)if(R(r,c)!=0){pr=r;break;}
        if(pr==-1)continue;
        if(pr!=piv)for(int j=0;j<=fb_n;j++){u64 t=R(piv,j);R(piv,j)=R(pr,j);R(pr,j)=t;}
        u64 iv=ni(R(piv,c));for(int j=0;j<=fb_n;j++)R(piv,j)=nm(R(piv,j),iv);
        for(int r=0;r<rl_c;r++){if(r==piv||R(r,c)==0)continue;u64 f=R(r,c);
            for(int j=0;j<=fb_n;j++)R(r,j)=ns(R(r,j),nm(f,R(piv,j)));}
        piv++;
    }
    printf("         Posto: %d/%d\n",piv,fb_n);
    for(int i=0;i<fb_n;i++)fb_dl[i]=R(i,fb_n);
    return piv>=fb_n-1;
}

static u64 db[FB_MAX],ab[FB_MAX],ib[FB_MAX];

// 3-term decomposition check with batch inversion
// Returns: found relation? Records it in matrix.
int check3(Pt R,u64 scalar){
    if(R.inf)return 0;
    for(int k=0;k<fb_n;k++){u64 d=fs(R.x,fb[k].x);db[k]=(d==0)?1:d;}
    ab[0]=db[0];for(int k=1;k<fb_n;k++)ab[k]=fm(ab[k-1],db[k]);
    u64 inv_n=fi(ab[fb_n-1]);
    for(int k=fb_n-1;k>0;k--){ib[k]=fm(inv_n,ab[k-1]);inv_n=fm(inv_n,db[k]);}ib[0]=inv_n;
    for(int k=0;k<fb_n;k++){
        if(fs(R.x,fb[k].x)==0)continue;
        u64 lam=fm(fs(R.y,fb[k].y),ib[k]);
        u64 x3=fs(fs(fm(lam,lam),R.x),fb[k].x);
        PSE*e=ps_get(x3);
        if(e&&rl_c<RL_MAX){
            u64 y3=fs(fm(lam,fs(R.x,x3)),R.y);
            bool neg=(y3!=e->y);int i=e->i,j=e->j;
            memset(&rl[rl_c*rl_w],0,rl_w*sizeof(u64));
            R(rl_c,k)=na(R(rl_c,k),1);
            if(neg){R(rl_c,i)=ns(R(rl_c,i),1);R(rl_c,j)=ns(R(rl_c,j),1);}
            else{R(rl_c,i)=na(R(rl_c,i),1);R(rl_c,j)=na(R(rl_c,j),1);}
            R(rl_c,fb_n)=scalar%NORD;
            rl_c++;return 1;
        }
    }
    return 0;
}

// 3-term key extraction (same probability as relation collection!)
bool extract3(Pt K,u64 k_real,Pt G,u64*k_out){
    printf("[FASE 5] Extracao Otimizada (mesma prob que coleta)...\n");
    double t=now();
    // Random walk: K + r*G, then decompose
    Pt walk=K;
    for(u64 off=0;off<NORD;off++){
        if(!walk.inf){
            for(int k=0;k<fb_n;k++){u64 d=fs(walk.x,fb[k].x);db[k]=(d==0)?1:d;}
            ab[0]=db[0];for(int i=1;i<fb_n;i++)ab[i]=fm(ab[i-1],db[i]);
            u64 inv_n=fi(ab[fb_n-1]);
            for(int i=fb_n-1;i>0;i--){ib[i]=fm(inv_n,ab[i-1]);inv_n=fm(inv_n,db[i]);}ib[0]=inv_n;

            for(int k=0;k<fb_n;k++){
                if(fs(walk.x,fb[k].x)==0){
                    // Direct hit: walk = ±F_k
                    u64 c1=na(fb_dl[k],off);Pt t1=pm(c1,G);
                    if(t1.x==K.x&&t1.y==K.y){*k_out=c1;printf("   Extraida em off=%llu (%.3fs)\n",off,now()-t);return true;}
                    u64 c2=na(ns(0,fb_dl[k]),off);t1=pm(c2,G);
                    if(t1.x==K.x&&t1.y==K.y){*k_out=c2;printf("   Extraida em off=%llu (%.3fs)\n",off,now()-t);return true;}
                    continue;
                }
                u64 lam=fm(fs(walk.y,fb[k].y),ib[k]);
                u64 x3=fs(fs(fm(lam,lam),walk.x),fb[k].x);
                PSE*e=ps_get(x3);
                if(e){
                    u64 y3=fs(fm(lam,fs(walk.x,x3)),walk.y);
                    bool neg=(y3!=e->y);
                    u64 ls;
                    if(neg)ls=ns(fb_dl[k],na(fb_dl[e->i],fb_dl[e->j]));
                    else ls=na(fb_dl[k],na(fb_dl[e->i],fb_dl[e->j]));
                    u64 cand=na(ls,off);Pt test=pm(cand,G);
                    if(test.x==K.x&&test.y==K.y){*k_out=cand;printf("   Extraida em off=%llu (%.3fs)\n",off,now()-t);return true;}
                }
            }
        }
        walk=pa(walk,pn(G));
        if(off>0&&off%500000==0)printf("   [Ext] off=%llu\n",off);
    }
    return false;
}

void run(int bits,int fbt){
    u64 p=find_p(bits);FP=p;NORD=p+1;fb_n=0;rl_c=0;rl_w=fbt+1;
    printf("\n=========================================================\n");
    printf(" NIVEL %d BITS | p=%llu | n=%llu\n",bits,p,NORD);
    printf("=========================================================\n");

    double t0=now();
    for(u64 x=1;x<FP&&fb_n<fbt;x++){if(!spoke(x))continue;
        u64 rhs=fa(fm(fm(x,x),x),7);if(fp(rhs,(FP-1)/2)!=1)continue;
        u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;
        fb[fb_n++]=(Pt){x,y,false};}
    printf("[F1] Base: %d (%.3fs)\n",fb_n,now()-t0);

    Pt G={0,0,true};
    for(u64 x=1;x<100;x++){u64 rhs=fa(fm(fm(x,x),x),7);if(fp(rhs,(FP-1)/2)!=1)continue;
        u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;Pt c={x,y,false};
        if(!pm(NORD,c).inf)continue;bool ok=true;u64 tmp=NORD;
        for(u64 d=2;d*d<=tmp&&ok;d++){if(tmp%d==0){if(pm(NORD/d,c).inf)ok=false;while(tmp%d==0)tmp/=d;}}
        if(tmp>1&&pm(NORD/tmp,c).inf)ok=false;if(ok){G=c;break;}}
    if(G.inf){printf("[-] Sem gerador\n");return;}

    double t2=now();ps_init();
    for(int i=0;i<fb_n;i++)for(int j=i;j<fb_n;j++){Pt S=pa(fb[i],fb[j]);if(!S.inf)ps_ins(S.x,S.y,i,j);}
    printf("[F2] Pair-Sums: %d (%.3fs)\n",ps_c,now()-t2);

    printf("[F3] Coleta 3-Termos...\n");
    double t3=now();int rt=fb_n*3;if(rt>RL_MAX)rt=RL_MAX;
    rl=(u64*)calloc((size_t)rt*rl_w,sizeof(u64));
    #define B2 256
    Pt pts[B2];u64 sc[B2];srand(42);
    for(int i=0;i<B2;i++){sc[i]=((u64)rand()<<16|rand())%(NORD-1)+1;pts[i]=pm(sc[i],G);}
    u64 tp=0;
    while(rl_c<rt){
        for(int i=0;i<B2;i++){pts[i]=pa(pts[i],G);sc[i]=na(sc[i],1);}tp+=B2;
        for(int i=0;i<B2&&rl_c<rt;i++)check3(pts[i],sc[i]);
        if(tp%200000<B2)printf("   %llu pts | %d rels\n",tp,rl_c);
    }
    printf("   Rels: %d | Pts: %llu | %.3fs\n",rl_c,tp,now()-t3);

    printf("[F4] Gauss (%dx%d)...\n",rl_c,fb_n);
    double t4=now();bool ok=gauss();printf("         %.3fs\n",now()-t4);
    if(!ok){printf("[-] Falha\n");free(rl);free(ps);return;}

    u64 kr=((u64)rand()<<16|rand())%(NORD-1)+1;
    Pt K=pm(kr,G);
    u64 kc=0;
    bool cracked=extract3(K,kr,G,&kc);
    double te=now();

    printf("\n---------------------------------------------------------\n");
    printf(" Real: %llu | Recuperada: %llu | Total: %.3fs\n",kr,kc,te-t0);
    if(cracked)printf(" [+] %d BITS DERROTADO!\n",bits);
    else printf(" [-] Falha na extracao\n");
    printf("---------------------------------------------------------\n");
    free(rl);free(ps);
}

int main(){
    printf("=============================================================\n");
    printf(" LAB 16: S4 OTIMIZADO + FASE 5 RAPIDA\n");
    printf(" 3-Termos com Extracao via Pair-Sum (mesma prob da coleta)\n");
    printf("=============================================================\n");
    run(24,200);
    run(28,300);
    run(32,400);
    printf("\n[FIM]\n");return 0;
}
