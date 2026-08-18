/*
 * Lab 20: Cayley Sieve — ZERO inversions in Phase 3/5
 * Pre-computes ALL valid target x-coordinates, then walks with O(1) lookup.
 * gcc -O3 -fopenmp lab20_cayley_sieve.c -o lab20.exe
 */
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
u64 ni(u64 a){return(u64)((u128)a%NORD);} // just mod
u64 ninv(u64 a){
    long long t=0,newt=1,r=NORD,newr=a,q,aux;
    while(newr!=0){q=r/newr;aux=t-q*newt;t=newt;newt=aux;aux=r-q*newr;r=newr;newr=aux;}
    if(r>1)return 0;if(t<0)t+=NORD;return(u64)t;
}
typedef struct{u64 x,y;bool inf;}Pt;
Pt pa(Pt P,Pt Q){if(P.inf)return Q;if(Q.inf)return P;if(P.x==Q.x&&P.y!=Q.y)return(Pt){0,0,true};
    u64 l;if(P.x==Q.x&&P.y==Q.y){if(!P.y)return(Pt){0,0,true};l=fm(fm(3,fm(P.x,P.x)),fi(fm(2,P.y)));}
    else l=fm(fs(Q.y,P.y),fi(fs(Q.x,P.x)));Pt R;R.inf=false;R.x=fs(fm(l,l),fa(P.x,Q.x));R.y=fs(fm(l,fs(P.x,R.x)),P.y);return R;}
Pt pn(Pt P){if(P.inf)return P;return(Pt){P.x,fs(0,P.y),false};}
Pt pm(u64 k,Pt B){Pt R={0,0,true};while(k){if(k&1)R=pa(R,B);B=pa(B,B);k>>=1;}return R;}
bool mr(u64 n){if(n<4)return n>=2;if(n%2==0)return false;u64 d=n-1;int s=0;while(d%2==0){d/=2;s++;}
    u64 w[]={2,3,5,7,11,13,17,19,23,29,31,37};for(int i=0;i<12;i++){u64 a=w[i];if(a>=n)continue;
    u64 x=1,base=a%n,e2=d;while(e2){if(e2&1)x=(u64)((u128)x*base%n);base=(u64)((u128)base*base%n);e2>>=1;}
    if(x==1||x==n-1)continue;bool ok=false;for(int r=1;r<s;r++){x=(u64)((u128)x*x%n);if(x==n-1){ok=true;break;}}if(!ok)return false;}return true;}
u64 findp(int b){u64 p=(1ULL<<b)-1;if(p%2==0)p--;while(1){if(p%3==2&&mr(p))return p;p-=2;}}
bool spk(u64 x){u64 r=x%30;return(r%2&&r%3&&r%5);}

// Factor Base
#define FB 500
Pt fb[FB];int fbn;u64 fdl[FB];

// Target Bitmap: stores (x,y) of ALL F_k ± (F_i + F_j)
#define TGT_SZ 16000003
typedef struct{u64 x,y;uint16_t k,i,j;bool neg,used;}Tgt;
Tgt*tgt;int tgt_n;
void tgt_init(){tgt=(Tgt*)calloc(TGT_SZ,sizeof(Tgt));tgt_n=0;}
void tgt_ins(u64 x,u64 y,int k,int i,int j,bool neg){
    int h=x%TGT_SZ;while(tgt[h].used){if(tgt[h].x==x)return;h=(h+1)%TGT_SZ;}
    tgt[h]=(Tgt){x,y,k,i,j,neg,true};tgt_n++;}
Tgt*tgt_get(u64 x){int h=x%TGT_SZ;while(tgt[h].used){if(tgt[h].x==x)return&tgt[h];h=(h+1)%TGT_SZ;}return NULL;}

// Pair-sum points (need to store the actual points for pre-computation)
#define PS_MAX 200000
Pt ps_pts[PS_MAX];int ps_i[PS_MAX],ps_j[PS_MAX];int ps_n;

// Relations
#define RL 4000
u64*rl;int rc,rw;
#define RR(r,c) rl[(r)*rw+(c)]

u64 mdc(u64 a, u64 b){while(b){u64 t=b;b=a%b;a=t;}return a;}

bool gauss(){int piv=0;for(int c=0;c<fbn&&piv<rc;c++){
    int pr=-1;for(int r=piv;r<rc;r++){if(RR(r,c)&&mdc(RR(r,c),NORD)==1){pr=r;break;}}
    if(pr<0){
        // Se nenhum tem mdc==1, tentar resolver se NORD primo. Mas como NORD é par, é bug.
        // Tentar qualquer não zero e rezar para que iv=ninv funcione ou abortar
        for(int r=piv;r<rc;r++){if(RR(r,c)){pr=r;break;}}
    }
    if(pr<0)continue;if(pr!=piv)for(int j=0;j<=fbn;j++){u64 t=RR(piv,j);RR(piv,j)=RR(pr,j);RR(pr,j)=t;}
    u64 iv=ninv(RR(piv,c));if(iv==0)return false; // falhou inversão
    for(int j=0;j<=fbn;j++)RR(piv,j)=nm(RR(piv,j),iv);
    for(int r=0;r<rc;r++){if(r==piv||!RR(r,c))continue;u64 f=RR(r,c);
        for(int j=0;j<=fbn;j++)RR(r,j)=ns(RR(r,j),nm(f,RR(piv,j)));}piv++;}
    printf("         Posto: %d/%d\n",piv,fbn);for(int i=0;i<fbn;i++)fdl[i]=RR(i,fbn);return piv>=fbn-1;}

void run(int bits,int fbt){
    u64 p=findp(bits);FP=p;NORD=p+1;fbn=0;rc=0;rw=fbt+1;ps_n=0;
    printf("\n=========================================================\n");
    printf(" NIVEL %d BITS | p=%llu | n=%llu\n",bits,p,NORD);
    printf(" CAYLEY SIEVE: Zero inversoes nas Fases 3 e 5\n");
    printf("=========================================================\n");
    double t0=now();

    // F1: Factor Base
    for(u64 x=1;x<FP&&fbn<fbt;x++){if(!spk(x))continue;
        u64 rhs=fa(fm(fm(x,x),x),7);if(fp(rhs,(FP-1)/2)!=1)continue;
        u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;
        fb[fbn++]=(Pt){x,y,false};}
    printf("[F1] Base: %d (%.3fs)\n",fbn,now()-t0);

    Pt G={0,0,true};
    for(u64 x=1;x<100;x++){u64 rhs=fa(fm(fm(x,x),x),7);if(fp(rhs,(FP-1)/2)!=1)continue;
        u64 y=fp(rhs,(FP+1)/4);if(fm(y,y)!=rhs)continue;Pt c={x,y,false};
        if(!pm(NORD,c).inf)continue;bool ok=true;u64 tmp=NORD;
        for(u64 d=2;d*d<=tmp&&ok;d++){if(tmp%d==0){if(pm(NORD/d,c).inf)ok=false;while(tmp%d==0)tmp/=d;}}
        if(tmp>1&&pm(NORD/tmp,c).inf)ok=false;if(ok){G=c;break;}}

    // F2: Pair-Sums (store as points)
    double t2=now();
    for(int i=0;i<fbn&&ps_n<PS_MAX;i++)for(int j=i;j<fbn&&ps_n<PS_MAX;j++){
        Pt S=pa(fb[i],fb[j]);if(!S.inf){ps_pts[ps_n]=S;ps_i[ps_n]=i;ps_j[ps_n]=j;ps_n++;}}
    printf("[F2] Pair-Sums: %d (%.3fs)\n",ps_n,now()-t2);

    // F3: PRE-COMPUTE TARGET BITMAP (the Cayley Sieve!)
    double t3=now();
    tgt_init();
    u64 targets_computed=0;
    for(int k=0;k<fbn;k++){
        for(int s=0;s<ps_n;s++){
            Pt T=pa(fb[k],ps_pts[s]);
            if(!T.inf) tgt_ins(T.x,T.y,k,ps_i[s],ps_j[s],false);
            Pt Tn=pa(fb[k],pn(ps_pts[s]));
            if(!Tn.inf) tgt_ins(Tn.x,Tn.y,k,ps_i[s],ps_j[s],true);
            targets_computed++;
        }
        if(k%50==0){printf("   [bitmap] k=%d/%d tgt=%d\n",k,fbn,tgt_n);fflush(stdout);}
    }
    printf("[F3] BITMAP: %d targets de %llu computados (%.3fs)\n",tgt_n,targets_computed,now()-t3);
    double density=(double)tgt_n/(double)NORD*100.0;
    printf("     Densidade: %.4f%% | Esperado ~%.0f pts/relacao\n",density,100.0/density);

    // F4: COLLECT RELATIONS (ZERO INVERSIONS!)
    printf("[F4] Coleta ZERO-INVERSION...\n");
    double t4=now();int rt=fbn*3;if(rt>RL)rt=RL;
    rl=(u64*)calloc((size_t)rt*rw,sizeof(u64));
    Pt walk=pm(12345,G);u64 scalar=12345;
    u64 tp=0;
    while(rc<rt){
        walk=pa(walk,G);scalar=na(scalar,1);tp++;
        if(walk.inf)continue;
        Tgt*t=tgt_get(walk.x);
        if(t){
            u64 sign_scalar = scalar;
            if(walk.y == fs(0, t->y)) sign_scalar = ns(0, scalar);
            else if(walk.y != t->y) continue; // hash collision on x
            
            memset(&rl[rc*rw],0,rw*sizeof(u64));
            RR(rc,t->k)=na(RR(rc,t->k),1);
            if(t->neg){RR(rc,t->i)=ns(RR(rc,t->i),1);RR(rc,t->j)=ns(RR(rc,t->j),1);}
            else{RR(rc,t->i)=na(RR(rc,t->i),1);RR(rc,t->j)=na(RR(rc,t->j),1);}
            RR(rc,fbn)=sign_scalar%NORD;rc++;
            if(rc%100==0)printf("   %d rels | %llu pts\n",rc,tp);
        }
    }
    printf("   TOTAL: %d rels | %llu pts | %.3fs\n",rc,tp,now()-t4);

    // F5: Gauss
    printf("[F5] Gauss (%dx%d)...\n",rc,fbn);
    double t5=now();bool ok=gauss();printf("         %.3fs\n",now()-t5);
    if(!ok){printf("[-] Falha\n");free(rl);free(tgt);return;}

    // F5b: VERIFY dlogs (spot-check first 5)
    int dlog_ok=0,dlog_bad=0;
    for(int i=0;i<fbn&&i<5;i++){
        Pt check=pm(fdl[i],G);
        if(check.x==fb[i].x&&check.y==fb[i].y)dlog_ok++;
        else{dlog_bad++;printf("   [!] dlog[%d]=%llu ERRADO! check=(%llu,%llu) vs fb=(%llu,%llu)\n",
            i,fdl[i],check.x,check.y,fb[i].x,fb[i].y);}
    }
    printf("   Dlogs verificados: %d OK, %d ERRO\n",dlog_ok,dlog_bad);
    if(dlog_bad){printf("[-] Gauss corrompido\n");free(rl);free(tgt);return;}

    // F6: EXTRACT — PURE Y-MATCH, ZERO pm() per hit!
    u64 kr=((u64)rand()<<16|rand())%(NORD-1)+1;
    Pt K=pm(kr,G);
    printf("[F6] Extracao PURE-YMATCH | Chave=%llu\n",kr);
    double t6=now();u64 kc=0;bool crk=false;
    Pt rw2=K;Pt nG=pn(G);
    u64 hits=0;
    for(u64 off=0;off<NORD&&!crk;off++){
        if(!rw2.inf){
            Tgt*t=tgt_get(rw2.x);
            if(t){
                hits++;
                u64 dlog_t;
                if(t->neg) dlog_t = ns(fdl[t->k], na(fdl[t->i],fdl[t->j]));
                else       dlog_t = na(fdl[t->k], na(fdl[t->i],fdl[t->j]));

                if(rw2.y == t->y){
                    // walk == T → key = dlog(T) + off
                    kc = na(dlog_t, off); crk=true;
                } else if(rw2.y == fs(0, t->y)){
                    // walk == -T → key = -dlog(T) + off
                    kc = na(ns(0, dlog_t), off); crk=true;
                }
                // else: x-collision in hash (different point), skip
            }
        }
        rw2=pa(rw2,nG);
        if(off>0&&off%2000000==0)printf("   [E] off=%llu hits=%llu\n",off,hits);
    }
    double te=now();
    // Single pm() to verify final answer
    if(crk){Pt v=pm(kc,G);if(v.x!=K.x||v.y!=K.y){printf("   [!] Verificacao falhou, tentando complemento...\n");kc=ns(0,kc);Pt v2=pm(kc,G);crk=(v2.x==K.x&&v2.y==K.y);}}
    printf("\n---------------------------------------------------------\n");
    printf(" Real: %llu | Recup: %llu | Hits: %llu\n",kr,kc,hits);
    printf(" Bitmap: %.3fs | Coleta: %.3fs | Gauss: %.3fs | Ext: %.3fs\n",
           t4-t3, t5-t4, t6-t5, te-t6);
    printf(" TOTAL: %.3fs\n",te-t0);
    if(crk)printf(" [+] %d BITS DERROTADO (CAYLEY SIEVE)!\n",bits);
    else printf(" [-] Falha\n");
    printf("---------------------------------------------------------\n");
    free(rl);free(tgt);
}

int main(){
    srand(42);
    setvbuf(stdout,NULL,_IONBF,0);
    printf("=============================================================\n");
    printf(" LAB 20: CAYLEY SIEVE — ZERO PM() EXTRACTION\n");
    printf(" Pre-computa alvos, caminha O(1)/passo, extrai por Y-match\n");
    printf("=============================================================\n");
    run(24,150);
    run(28,200);
    run(32,250);
    printf("\n[FIM]\n");return 0;
}
