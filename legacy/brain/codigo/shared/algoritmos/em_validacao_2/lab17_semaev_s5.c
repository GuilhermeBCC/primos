#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>
#ifdef _WIN32
#include <windows.h>
static double now(void){LARGE_INTEGER f,c;QueryPerformanceFrequency(&f);QueryPerformanceCounter(&c);return(double)c.QuadPart/f.QuadPart;}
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
Pt pa(Pt P,Pt Q){if(P.inf)return Q;if(Q.inf)return P;if(P.x==Q.x&&P.y!=Q.y)return(Pt){0,0,true};
    u64 l;if(P.x==Q.x&&P.y==Q.y){if(P.y==0)return(Pt){0,0,true};l=fm(fm(3,fm(P.x,P.x)),fi(fm(2,P.y)));}
    else l=fm(fs(Q.y,P.y),fi(fs(Q.x,P.x)));Pt R;R.inf=false;R.x=fs(fm(l,l),fa(P.x,Q.x));R.y=fs(fm(l,fs(P.x,R.x)),P.y);return R;}
Pt pn(Pt P){if(P.inf)return P;return(Pt){P.x,fs(0,P.y),false};}
Pt pm(u64 k,Pt B){Pt R={0,0,true};while(k){if(k&1)R=pa(R,B);B=pa(B,B);k>>=1;}return R;}
bool mr(u64 n){if(n<4)return n>=2;if(n%2==0)return false;u64 d=n-1;int s=0;while(d%2==0){d/=2;s++;}
    u64 w[]={2,3,5,7,11,13,17,19,23,29,31,37};for(int i=0;i<12;i++){u64 a=w[i];if(a>=n)continue;
    u64 x=1,base=a%n,e2=d;while(e2){if(e2&1)x=(u64)((u128)x*base%n);base=(u64)((u128)base*base%n);e2>>=1;}
    if(x==1||x==n-1)continue;bool ok=false;for(int r=1;r<s;r++){x=(u64)((u128)x*x%n);if(x==n-1){ok=true;break;}}if(!ok)return false;}return true;}
u64 findp(int b){u64 p=(1ULL<<b)-1;if(p%2==0)p--;while(1){if(p%3==2&&mr(p))return p;p-=2;}}
bool spk(u64 x){u64 r=x%30;return(r%2&&r%3&&r%5);}

#define FB 800
Pt fb[FB];int fbn;u64 fdl[FB];
#define PS 800009
typedef struct{u64 x,y;int i,j;bool u;}PSE;
PSE*pst;int psc;
void psi(){pst=(PSE*)calloc(PS,sizeof(PSE));psc=0;}
void psn(u64 x,u64 y,int i,int j){int h=x%PS;while(pst[h].u)h=(h+1)%PS;pst[h]=(PSE){x,y,i,j,true};psc++;}
PSE*psg(u64 x){int h=x%PS;while(pst[h].u){if(pst[h].x==x)return&pst[h];h=(h+1)%PS;}return NULL;}

#define RL 6000
u64*rl;int rc,rw;
#define RR(r,c) rl[(r)*rw+(c)]

bool gauss(){int piv=0;for(int c=0;c<fbn&&piv<rc;c++){int pr=-1;for(int r=piv;r<rc;r++)if(RR(r,c)){pr=r;break;}
    if(pr==-1)continue;if(pr!=piv)for(int j=0;j<=fbn;j++){u64 t=RR(piv,j);RR(piv,j)=RR(pr,j);RR(pr,j)=t;}
    u64 iv=ni(RR(piv,c));for(int j=0;j<=fbn;j++)RR(piv,j)=nm(RR(piv,j),iv);
    for(int r=0;r<rc;r++){if(r==piv||!RR(r,c))continue;u64 f=RR(r,c);for(int j=0;j<=fbn;j++)RR(r,j)=ns(RR(r,j),nm(f,RR(piv,j)));}
    piv++;}printf("         Posto: %d/%d\n",piv,fbn);for(int i=0;i<fbn;i++)fdl[i]=RR(i,fbn);return piv>=fbn-1;}

u64 db[FB],ab[FB],ib[FB],db2[FB],ab2[FB],ib2[FB];

// Batch inversion helper: compute inverses of db[0..n-1]
void batch_inv(u64*d,u64*a,u64*inv,int n){
    a[0]=d[0];for(int i=1;i<n;i++)a[i]=fm(a[i-1],d[i]);
    u64 v=fi(a[n-1]);for(int i=n-1;i>0;i--){inv[i]=fm(v,a[i-1]);v=fm(v,d[i]);}inv[0]=v;
}

// Compute x-coord of P-Q given inv(Px-Qx)
u64 sub_x(Pt P,Pt Q,u64 inv_dx){u64 l=fm(fs(P.y,Q.y),inv_dx);return fs(fs(fm(l,l),P.x),Q.x);}
u64 sub_y(Pt P,u64 x3,u64 inv_dx){u64 l=fm(fs(P.y,0),inv_dx);/*not needed full*/return fs(fm(l,fs(P.x,x3)),P.y);}

// 4-TERM decomposition: R = F_k + F_l + F_i + F_j (via pair-sum)
int check4(Pt R,u64 scalar){
    if(R.inf)return 0;
    // Outer: R - F_k for all k
    for(int k=0;k<fbn;k++){u64 d=fs(R.x,fb[k].x);db[k]=d?d:1;}
    batch_inv(db,ab,ib,fbn);
    
    for(int k=0;k<fbn;k++){
        u64 dx=fs(R.x,fb[k].x);if(!dx)continue;
        u64 lam1=fm(fs(R.y,fb[k].y),ib[k]);
        u64 qx=fs(fs(fm(lam1,lam1),R.x),fb[k].x);
        u64 qy=fs(fm(lam1,fs(R.x,qx)),R.y);
        Pt Q={qx,qy,false};
        
        // 3-term check: Q in pair-sum table?
        PSE*e3=psg(qx);
        if(e3&&rc<RL){
            bool neg=(qy!=e3->y);
            memset(&rl[rc*rw],0,rw*sizeof(u64));
            RR(rc,k)=na(RR(rc,k),1);
            if(neg){RR(rc,e3->i)=ns(RR(rc,e3->i),1);RR(rc,e3->j)=ns(RR(rc,e3->j),1);}
            else{RR(rc,e3->i)=na(RR(rc,e3->i),1);RR(rc,e3->j)=na(RR(rc,e3->j),1);}
            RR(rc,fbn)=scalar%NORD;rc++;return 1;
        }
        
        // 4-term: Q - F_l for all l, check pair-sum
        for(int l=0;l<fbn;l++){u64 d2=fs(qx,fb[l].x);db2[l]=d2?d2:1;}
        batch_inv(db2,ab2,ib2,fbn);
        
        for(int l=0;l<fbn;l++){
            u64 dx2=fs(qx,fb[l].x);if(!dx2)continue;
            u64 lam2=fm(fs(qy,fb[l].y),ib2[l]);
            u64 rx=fs(fs(fm(lam2,lam2),qx),fb[l].x);
            PSE*e4=psg(rx);
            if(e4&&rc<RL){
                u64 ry=fs(fm(lam2,fs(qx,rx)),qy);
                bool neg=(ry!=e4->y);
                memset(&rl[rc*rw],0,rw*sizeof(u64));
                RR(rc,k)=na(RR(rc,k),1);
                RR(rc,l)=na(RR(rc,l),1);
                if(neg){RR(rc,e4->i)=ns(RR(rc,e4->i),1);RR(rc,e4->j)=ns(RR(rc,e4->j),1);}
                else{RR(rc,e4->i)=na(RR(rc,e4->i),1);RR(rc,e4->j)=na(RR(rc,e4->j),1);}
                RR(rc,fbn)=scalar%NORD;rc++;return 1;
            }
        }
    }
    return 0;
}

// 4-term extraction
bool ext4(Pt K,Pt G,u64*kout){
    Pt w=K;Pt nG=pn(G);
    for(u64 off=0;off<NORD;off++){
        if(!w.inf){
            for(int k=0;k<fbn;k++){u64 d=fs(w.x,fb[k].x);db[k]=d?d:1;}
            batch_inv(db,ab,ib,fbn);
            for(int k=0;k<fbn;k++){
                u64 dx=fs(w.x,fb[k].x);
                if(!dx){u64 c=na(fdl[k],off);Pt t=pm(c,G);if(t.x==K.x&&t.y==K.y){*kout=c;return true;}continue;}
                u64 l1=fm(fs(w.y,fb[k].y),ib[k]);
                u64 qx=fs(fs(fm(l1,l1),w.x),fb[k].x);u64 qy=fs(fm(l1,fs(w.x,qx)),w.y);
                // 3-term
                PSE*e3=psg(qx);
                if(e3){bool neg=(qy!=e3->y);
                    u64 ls;if(neg)ls=ns(fdl[k],na(fdl[e3->i],fdl[e3->j]));else ls=na(fdl[k],na(fdl[e3->i],fdl[e3->j]));
                    u64 c=na(ls,off);Pt t=pm(c,G);if(t.x==K.x&&t.y==K.y){*kout=c;return true;}}
                // 4-term
                for(int l=0;l<fbn;l++){u64 d2=fs(qx,fb[l].x);db2[l]=d2?d2:1;}
                batch_inv(db2,ab2,ib2,fbn);
                for(int l=0;l<fbn;l++){
                    u64 dx2=fs(qx,fb[l].x);if(!dx2)continue;
                    u64 l2=fm(fs(qy,fb[l].y),ib2[l]);
                    u64 rx=fs(fs(fm(l2,l2),qx),fb[l].x);
                    PSE*e4=psg(rx);
                    if(e4){u64 ry=fs(fm(l2,fs(qx,rx)),qy);bool neg=(ry!=e4->y);
                        u64 ls;if(neg)ls=ns(na(fdl[k],fdl[l]),na(fdl[e4->i],fdl[e4->j]));
                        else ls=na(na(fdl[k],fdl[l]),na(fdl[e4->i],fdl[e4->j]));
                        u64 c=na(ls,off);Pt t=pm(c,G);if(t.x==K.x&&t.y==K.y){*kout=c;return true;}}
                }
            }
        }
        w=pa(w,nG);
        if(off>0&&off%100000==0)printf("   [E] off=%llu\n",off);
    }
    return false;
}

void run(int bits,int fbt){
    u64 p=findp(bits);FP=p;NORD=p+1;fbn=0;rc=0;rw=fbt+1;
    printf("\n=========================================================\n");
    printf(" NIVEL %d BITS | p=%llu | n=%llu\n",bits,p,NORD);
    printf(" Decomposicao em 4 TERMOS (S5)\n");
    printf("=========================================================\n");
    double t0=now();
    for(u64 x=1;x<FP&&fbn<fbt;x++){if(!spk(x))continue;u64 rhs=fa(fm(fm(x,x),x),7);
        if(fp(rhs,(FP-1)/2)!=1)continue;u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;fb[fbn++]=(Pt){x,y,false};}
    printf("[F1] Base: %d (%.3fs)\n",fbn,now()-t0);
    Pt G={0,0,true};
    for(u64 x=1;x<100;x++){u64 rhs=fa(fm(fm(x,x),x),7);if(fp(rhs,(FP-1)/2)!=1)continue;
        u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;Pt c={x,y,false};if(!pm(NORD,c).inf)continue;
        bool ok=true;u64 tmp=NORD;for(u64 d=2;d*d<=tmp&&ok;d++){if(tmp%d==0){if(pm(NORD/d,c).inf)ok=false;while(tmp%d==0)tmp/=d;}}
        if(tmp>1&&pm(NORD/tmp,c).inf)ok=false;if(ok){G=c;break;}}
    if(G.inf){printf("[-] Sem gerador\n");return;}
    
    double t2=now();psi();
    for(int i=0;i<fbn;i++)for(int j=i;j<fbn;j++){Pt S=pa(fb[i],fb[j]);if(!S.inf)psn(S.x,S.y,i,j);}
    printf("[F2] Pair-Sums: %d (%.3fs)\n",psc,now()-t2);

    printf("[F3] Coleta 4-Termos (S5)...\n");
    double t3=now();int rt=fbn*3;if(rt>RL)rt=RL;
    rl=(u64*)calloc((size_t)rt*rw,sizeof(u64));
    Pt pts[128];u64 sc[128];srand(42);
    for(int i=0;i<128;i++){sc[i]=((u64)rand()<<16|rand())%(NORD-1)+1;pts[i]=pm(sc[i],G);}
    u64 tp=0;
    while(rc<rt){for(int i=0;i<128;i++){pts[i]=pa(pts[i],G);sc[i]=na(sc[i],1);}tp+=128;
        for(int i=0;i<128&&rc<rt;i++)check4(pts[i],sc[i]);
        if(rc%100==0&&rc>0)printf("   %llu pts | %d rels\n",tp,rc);}
    printf("   TOTAL: %d rels | %llu pts | %.3fs\n",rc,tp,now()-t3);

    printf("[F4] Gauss (%dx%d)...\n",rc,fbn);
    double t4=now();bool ok=gauss();printf("         %.3fs\n",now()-t4);
    if(!ok){printf("[-] Falha\n");free(rl);free(pst);return;}

    u64 kr=((u64)rand()<<16|rand())%(NORD-1)+1;Pt K=pm(kr,G);
    printf("[F5] Atacando %llu...\n",kr);double t5=now();
    u64 kc=0;bool crk=ext4(K,G,&kc);
    printf("\n---------------------------------------------------------\n");
    printf(" Real: %llu | Recup: %llu | Total: %.3fs\n",kr,kc,now()-t0);
    if(crk)printf(" [+] %d BITS DERROTADO (4-TERMOS S5)!\n",bits);
    else printf(" [-] Falha\n");
    printf("---------------------------------------------------------\n");
    free(rl);free(pst);
}

int main(){
    printf("=============================================================\n");
    printf(" LAB 17: SEMAEV S5 — DECOMPOSICAO EM 4 TERMOS\n");
    printf(" R = F_k + F_l + F_i + F_j (Prob: B^4/n)\n");
    printf("=============================================================\n");
    run(28,200);
    run(32,300);
    run(36,400);
    printf("\n[FIM]\n");return 0;
}
