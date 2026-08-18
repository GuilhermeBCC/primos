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
static u64 FP, NORD;

u64 fmul(u64 a,u64 b){return(u64)((u128)a*b%FP);}
u64 fadd(u64 a,u64 b){u64 r=a+b;return r>=FP?r-FP:r;}
u64 fsub(u64 a,u64 b){return a>=b?a-b:FP-b+a;}
u64 fpow(u64 b,u64 e){u64 r=1;b%=FP;while(e){if(e&1)r=fmul(r,b);b=fmul(b,b);e>>=1;}return r;}
u64 finv(u64 a){return fpow(a,FP-2);}
u64 nmul(u64 a,u64 b){return(u64)((u128)a*b%NORD);}
u64 nadd(u64 a,u64 b){u64 r=a+b;return r>=NORD?r-NORD:r;}
u64 nsub(u64 a,u64 b){return a>=b?a-b:NORD-b+a;}
u64 npow(u64 b,u64 e){u64 r=1;b%=NORD;while(e){if(e&1)r=nmul(r,b);b=nmul(b,b);e>>=1;}return r;}
u64 ninv(u64 a){return npow(a,NORD-2);}

typedef struct{u64 x,y;bool inf;}Pt;
Pt pt_add(Pt P,Pt Q){
    if(P.inf)return Q;if(Q.inf)return P;
    if(P.x==Q.x&&P.y!=Q.y)return(Pt){0,0,true};
    u64 lam;
    if(P.x==Q.x&&P.y==Q.y){
        if(P.y==0)return(Pt){0,0,true};
        lam=fmul(fmul(3,fmul(P.x,P.x)),finv(fmul(2,P.y)));
    }else lam=fmul(fsub(Q.y,P.y),finv(fsub(Q.x,P.x)));
    Pt R;R.inf=false;
    R.x=fsub(fmul(lam,lam),fadd(P.x,Q.x));
    R.y=fsub(fmul(lam,fsub(P.x,R.x)),P.y);return R;
}
Pt pt_neg(Pt P){if(P.inf)return P;return(Pt){P.x,fsub(0,P.y),false};}
Pt pt_mul(u64 k,Pt B){Pt R={0,0,true};while(k){if(k&1)R=pt_add(R,B);B=pt_add(B,B);k>>=1;}return R;}

bool miller_rabin(u64 n){
    if(n<4)return n>=2;if(n%2==0)return false;
    u64 d=n-1;int s=0;while(d%2==0){d/=2;s++;}
    u64 w[]={2,3,5,7,11,13,17,19,23,29,31,37};
    for(int i=0;i<12;i++){u64 a=w[i];if(a>=n)continue;
        u64 x=1,base=a%n,exp2=d;while(exp2){if(exp2&1)x=(u64)((u128)x*base%n);base=(u64)((u128)base*base%n);exp2>>=1;}
        if(x==1||x==n-1)continue;bool ok=false;
        for(int r=1;r<s;r++){x=(u64)((u128)x*x%n);if(x==n-1){ok=true;break;}}
        if(!ok)return false;}return true;
}
u64 find_ss_prime(int bits){u64 p=(1ULL<<bits)-1;if(p%2==0)p--;while(1){if(p%3==2&&miller_rabin(p))return p;p-=2;}}
bool is_spoke(u64 x){u64 r=x%30;return(r%2&&r%3&&r%5);}

// Factor Base
#define FB_MAX 1200
static Pt fb[FB_MAX];
static int fb_n;
static u64 fb_dlogs[FB_MAX];

// Pair-Sum Hash Table: stores F_i + F_j for all pairs
#define PS_HT_SZ 500009
typedef struct{u64 x,y;int i,j;bool used;}PSEntry;
static PSEntry *ps_ht=NULL;
static int ps_count=0;

void ps_init(void){ps_ht=(PSEntry*)calloc(PS_HT_SZ,sizeof(PSEntry));ps_count=0;}
void ps_insert(u64 x,u64 y,int i,int j){
    int h=x%PS_HT_SZ;
    while(ps_ht[h].used){h=(h+1)%PS_HT_SZ;}
    ps_ht[h]=(PSEntry){x,y,i,j,true};ps_count++;
}
PSEntry* ps_lookup(u64 x){
    int h=x%PS_HT_SZ;
    while(ps_ht[h].used){if(ps_ht[h].x==x)return&ps_ht[h];h=(h+1)%PS_HT_SZ;}
    return NULL;
}

// Relations
#define REL_MAX 5000
static u64 *rel_mat=NULL;
static int rel_cnt, rel_cols;
#define REL(r,c) rel_mat[(r)*rel_cols+(c)]

bool gauss_solve(void){
    int pivots=0;
    for(int col=0;col<fb_n&&pivots<rel_cnt;col++){
        int pr=-1;
        for(int r=pivots;r<rel_cnt;r++)if(REL(r,col)!=0){pr=r;break;}
        if(pr==-1)continue;
        if(pr!=pivots)for(int c=0;c<=fb_n;c++){u64 t=REL(pivots,c);REL(pivots,c)=REL(pr,c);REL(pr,c)=t;}
        u64 iv=ninv(REL(pivots,col));
        for(int c=0;c<=fb_n;c++)REL(pivots,c)=nmul(REL(pivots,c),iv);
        for(int r=0;r<rel_cnt;r++){
            if(r==pivots||REL(r,col)==0)continue;
            u64 f=REL(r,col);
            for(int c=0;c<=fb_n;c++)REL(r,c)=nsub(REL(r,c),nmul(f,REL(pivots,c)));
        }
        pivots++;
    }
    printf("         Posto: %d / %d\n",pivots,fb_n);
    for(int i=0;i<fb_n;i++)fb_dlogs[i]=REL(i,fb_n);
    return pivots>=fb_n-1;
}

// Batch decomposition buffers
static u64 diff_buf[FB_MAX],acc_buf[FB_MAX],inv_buf[FB_MAX];

void run_level(int bits,int fb_target){
    u64 p=find_ss_prime(bits);FP=p;NORD=p+1;
    fb_n=0;rel_cnt=0;rel_cols=fb_target+1;

    printf("\n=========================================================\n");
    printf(" NIVEL %d BITS | p = %llu | n = %llu\n",bits,p,NORD);
    printf(" Decomposicao em 3 TERMOS (Pair-Sum Precomputation)\n");
    printf("=========================================================\n");

    // Fase 1: Factor Base
    double t1=now();
    for(u64 x=1;x<FP&&fb_n<fb_target;x++){
        if(!is_spoke(x))continue;
        u64 rhs=fadd(fmul(fmul(x,x),x),7);
        if(fpow(rhs,(FP-1)/2)!=1)continue;
        u64 y=fpow(rhs,(FP+1)/4);
        if(fmul(y,y)!=rhs)continue;
        fb[fb_n++]=(Pt){x,y,false};
    }
    printf("[FASE 1] Base: %d pontos (%.3fs)\n",fb_n,now()-t1);

    // Gerador
    Pt G={0,0,true};
    for(u64 x=1;x<100;x++){
        u64 rhs=fadd(fmul(fmul(x,x),x),7);
        if(fpow(rhs,(FP-1)/2)!=1)continue;
        u64 y=fpow(rhs,(FP+1)/4);
        if(fmul(y,y)!=rhs)continue;
        Pt c={x,y,false};if(!pt_mul(NORD,c).inf)continue;
        bool ok=true;u64 tmp=NORD;
        for(u64 d=2;d*d<=tmp&&ok;d++){if(tmp%d==0){if(pt_mul(NORD/d,c).inf)ok=false;while(tmp%d==0)tmp/=d;}}
        if(tmp>1&&pt_mul(NORD/tmp,c).inf)ok=false;
        if(ok){G=c;break;}
    }
    if(G.inf){printf("[-] Sem gerador\n");return;}

    // Fase 2: Precomputar Pair-Sum Table
    double t2=now();
    ps_init();
    for(int i=0;i<fb_n;i++){
        for(int j=i;j<fb_n;j++){
            Pt S=pt_add(fb[i],fb[j]);
            if(!S.inf)ps_insert(S.x,S.y,i,j);
        }
    }
    printf("[FASE 2] Pair-Sums: %d entradas (%.3fs)\n",ps_count,now()-t2);

    // Fase 3: Trator OMP + 3-Term Semaev
    printf("[FASE 3] Trator + Crivo 3-Termos...\n");
    double t3=now();
    int rel_target=fb_n*3;if(rel_target>REL_MAX)rel_target=REL_MAX;
    rel_mat=(u64*)calloc((size_t)rel_target*rel_cols,sizeof(u64));

    #define BATCH 256
    Pt pts[BATCH];u64 sca[BATCH];
    srand(42);
    for(int i=0;i<BATCH;i++){sca[i]=((u64)rand()<<16|rand())%(NORD-1)+1;pts[i]=pt_mul(sca[i],G);}

    u64 total_pts=0;
    while(rel_cnt<rel_target){
        #pragma omp parallel for schedule(dynamic,16)
        for(int i=0;i<BATCH;i++){pts[i]=pt_add(pts[i],G);sca[i]=nadd(sca[i],1);}
        total_pts+=BATCH;

        for(int p2=0;p2<BATCH&&rel_cnt<rel_target;p2++){
            Pt R=pts[p2];u64 a=sca[p2];
            if(R.inf)continue;

            // Batch inversion: compute R - F_k for all k
            for(int k=0;k<fb_n;k++){
                u64 d=fsub(R.x,fb[k].x);
                diff_buf[k]=(d==0)?1:d;
            }
            acc_buf[0]=diff_buf[0];
            for(int k=1;k<fb_n;k++)acc_buf[k]=fmul(acc_buf[k-1],diff_buf[k]);
            u64 inv_n=finv(acc_buf[fb_n-1]);
            for(int k=fb_n-1;k>0;k--){inv_buf[k]=fmul(inv_n,acc_buf[k-1]);inv_n=fmul(inv_n,diff_buf[k]);}
            inv_buf[0]=inv_n;

            for(int k=0;k<fb_n&&rel_cnt<rel_target;k++){
                if(fsub(R.x,fb[k].x)==0)continue;
                u64 lam=fmul(fsub(R.y,fb[k].y),inv_buf[k]);
                u64 x3=fsub(fsub(fmul(lam,lam),R.x),fb[k].x);

                // Lookup in pair-sum table
                PSEntry*e=ps_lookup(x3);
                if(e){
                    u64 y3=fsub(fmul(lam,fsub(R.x,x3)),R.y);
                    bool neg=(y3!=e->y);
                    int i=e->i,j=e->j;
                    // Relation: a*G = F_k + sign*(F_i + F_j)
                    if(rel_cnt<REL_MAX){
                        memset(&rel_mat[rel_cnt*rel_cols],0,rel_cols*sizeof(u64));
                        REL(rel_cnt,k)=nadd(REL(rel_cnt,k),1);
                        if(neg){
                            REL(rel_cnt,i)=nsub(REL(rel_cnt,i),1);
                            REL(rel_cnt,j)=nsub(REL(rel_cnt,j),1);
                        }else{
                            REL(rel_cnt,i)=nadd(REL(rel_cnt,i),1);
                            REL(rel_cnt,j)=nadd(REL(rel_cnt,j),1);
                        }
                        REL(rel_cnt,fb_n)=a%NORD;
                        rel_cnt++;
                        if(rel_cnt%50==0||rel_cnt<=3)
                            printf("   [Rel %d] pts=%llu\n",rel_cnt,(u64)total_pts);
                    }
                    break;
                }
            }
        }
    }
    double t3e=now();
    printf("   Relacoes: %d | Pontos: %llu | Tempo: %.3f s\n",rel_cnt,(u64)total_pts,t3e-t3);

    // Fase 4: Gauss
    printf("[FASE 4] Gauss-Jordan (%d x %d)...\n",rel_cnt,fb_n);
    double t4=now();bool ok=gauss_solve();double t4e=now();
    printf("         Tempo: %.3f s\n",t4e-t4);
    if(!ok){printf("[-] Posto insuficiente\n");free(rel_mat);free(ps_ht);return;}

    // Fase 5: Extrair chave
    u64 k_real=((u64)rand()<<16|rand())%(NORD-1)+1;
    Pt K=pt_mul(k_real,G);
    printf("[FASE 5] Atacando chave %llu...\n",k_real);
    double t5=now();
    u64 k_cracked=0;bool cracked=false;

    Pt R_walk=K;Pt neg_G=pt_neg(G);
    for(u64 off=0;off<NORD&&!cracked;off++){
        if(!R_walk.inf){
            // Check R_walk - F_k in pair-sum table
            for(int k=0;k<fb_n;k++){
                u64 d=fsub(R_walk.x,fb[k].x);
                diff_buf[k]=(d==0)?1:d;
            }
            acc_buf[0]=diff_buf[0];
            for(int k=1;k<fb_n;k++)acc_buf[k]=fmul(acc_buf[k-1],diff_buf[k]);
            u64 inv_n2=finv(acc_buf[fb_n-1]);
            for(int k=fb_n-1;k>0;k--){inv_buf[k]=fmul(inv_n2,acc_buf[k-1]);inv_n2=fmul(inv_n2,diff_buf[k]);}
            inv_buf[0]=inv_n2;

            for(int k=0;k<fb_n&&!cracked;k++){
                if(fsub(R_walk.x,fb[k].x)==0){
                    u64 cand=nadd(fb_dlogs[k],off);
                    Pt test=pt_mul(cand,G);
                    if(test.x==K.x&&test.y==K.y){k_cracked=cand;cracked=true;}
                    continue;
                }
                u64 lam=fmul(fsub(R_walk.y,fb[k].y),inv_buf[k]);
                u64 x3=fsub(fsub(fmul(lam,lam),R_walk.x),fb[k].x);
                PSEntry*e=ps_lookup(x3);
                if(e){
                    u64 y3=fsub(fmul(lam,fsub(R_walk.x,x3)),R_walk.y);
                    bool neg=(y3!=e->y);
                    u64 ls;
                    if(neg)ls=nsub(fb_dlogs[k],nadd(fb_dlogs[e->i],fb_dlogs[e->j]));
                    else ls=nadd(fb_dlogs[k],nadd(fb_dlogs[e->i],fb_dlogs[e->j]));
                    u64 cand=nadd(ls,off);
                    Pt test=pt_mul(cand,G);
                    if(test.x==K.x&&test.y==K.y){k_cracked=cand;cracked=true;}
                }
            }
        }
        R_walk=pt_add(R_walk,neg_G);
        if(off>0&&off%200000==0)printf("   [Ext] off=%llu\n",off);
    }
    double t5e=now();

    printf("\n---------------------------------------------------------\n");
    printf(" Chave Real       : %llu\n",k_real);
    printf(" Chave Recuperada : %llu\n",k_cracked);
    printf(" Tempo Total      : %.3f s\n",t5e-t1);
    if(cracked)printf(" [+] NIVEL %d BITS DERROTADO (3-TERMOS)!\n",bits);
    else printf(" [-] Nao extraida.\n");
    printf("---------------------------------------------------------\n");
    free(rel_mat);free(ps_ht);
}

int main(){
    printf("=============================================================\n");
    printf(" LAB 15: SEMAEV S4 — DECOMPOSICAO EM 3 TERMOS\n");
    printf(" R = F_i + F_j + F_k via Pair-Sum Precomputation\n");
    printf(" Probabilidade: B^3/n (vs B^2/n do 2-termos)\n");
    printf("=============================================================\n");
    run_level(24, 200);
    run_level(28, 300);
    run_level(32, 400);
    printf("\n[FIM]\n");
    return 0;
}
