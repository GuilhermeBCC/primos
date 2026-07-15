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

// ===== Parametros Globais (reconfigurados por nivel) =====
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
    }else{
        lam=fmul(fsub(Q.y,P.y),finv(fsub(Q.x,P.x)));
    }
    Pt R;R.inf=false;
    R.x=fsub(fmul(lam,lam),fadd(P.x,Q.x));
    R.y=fsub(fmul(lam,fsub(P.x,R.x)),P.y);
    return R;
}
Pt pt_neg(Pt P){if(P.inf)return P;return(Pt){P.x,fsub(0,P.y),false};}
Pt pt_mul(u64 k,Pt B){Pt R={0,0,true};while(k){if(k&1)R=pt_add(R,B);B=pt_add(B,B);k>>=1;}return R;}

bool miller_rabin(u64 n){
    if(n<4)return n>=2;
    if(n%2==0)return false;
    u64 d=n-1;int s=0;while(d%2==0){d/=2;s++;}
    u64 witnesses[]={2,3,5,7,11,13,17,19,23,29,31,37};
    for(int i=0;i<12;i++){
        u64 a=witnesses[i];if(a>=n)continue;
        u64 x=(u64)((u128)1);u64 base=a%n,exp=d,mod=n;
        u64 r2=1;base%=mod;
        while(exp){if(exp&1)r2=(u64)((u128)r2*base%mod);base=(u64)((u128)base*base%mod);exp>>=1;}
        x=r2;
        if(x==1||x==n-1)continue;
        bool ok=false;
        for(int r=1;r<s;r++){x=(u64)((u128)x*x%n);if(x==n-1){ok=true;break;}}
        if(!ok)return false;
    }
    return true;
}

u64 find_ss_prime(int bits){
    u64 p=(1ULL<<bits)-1;
    if(p%2==0)p--;
    while(1){if(p%3==2&&miller_rabin(p))return p;p-=2;}
}

bool is_spoke(u64 x){u64 r=x%30;return(r%2&&r%3&&r%5);}

// ===== Hash Table =====
#define HT_SZ 200003
static int ht_idx[HT_SZ];
static u64 ht_key[HT_SZ];
void ht_init(void){memset(ht_idx,-1,sizeof(ht_idx));}
void ht_ins(u64 x,int i){int h=x%HT_SZ;while(ht_idx[h]!=-1)h=(h+1)%HT_SZ;ht_key[h]=x;ht_idx[h]=i;}
int ht_get(u64 x){int h=x%HT_SZ;while(ht_idx[h]!=-1){if(ht_key[h]==x)return ht_idx[h];h=(h+1)%HT_SZ;}return-1;}

// ===== Factor Base & Relations =====
#define FB_MAX 2000
static Pt fb[FB_MAX];
static int fb_n;
static u64 fb_dlogs[FB_MAX];

#define REL_MAX 8000
static u64 *rel_mat=NULL; // [REL_MAX × (fb_n+1)]
static int rel_cnt;
static int rel_cols;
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
    for(int i=0;i<fb_n;i++)fb_dlogs[i]=REL(i,fb_n);
    return pivots>=fb_n-1;
}

// ===== Batch Decomposition Check =====
// Para cada ponto R, testa R - Fi para todos Fi da base usando batch inversion
static u64 diff_buf[FB_MAX], acc_buf[FB_MAX], inv_buf[FB_MAX];

int check_decomp(Pt R, u64 scalar){
    if(R.inf)return 0;
    // Compute all differences Rx - Fix
    int valid[FB_MAX], nv=0;
    for(int i=0;i<fb_n;i++){
        u64 d=fsub(R.x,fb[i].x);
        if(d==0){
            // R.x == Fi.x: R = ±Fi => relation: scalar = ±dlog(Fi)
            // Skip for now (will be caught in extraction)
            diff_buf[i]=1; // placeholder to avoid 0
            continue;
        }
        diff_buf[i]=d;
        valid[nv++]=i;
    }
    if(nv==0)return 0;

    // Batch inversion
    acc_buf[0]=diff_buf[0];
    for(int i=1;i<fb_n;i++)acc_buf[i]=fmul(acc_buf[i-1],diff_buf[i]);
    u64 inv_n=finv(acc_buf[fb_n-1]);
    for(int i=fb_n-1;i>0;i--){inv_buf[i]=fmul(inv_n,acc_buf[i-1]);inv_n=fmul(inv_n,diff_buf[i]);}
    inv_buf[0]=inv_n;

    // Check each R - Fi
    for(int i=0;i<fb_n;i++){
        u64 d=fsub(R.x,fb[i].x);
        if(d==0)continue;
        u64 lam=fmul(fsub(R.y,fb[i].y),inv_buf[i]);
        u64 x3=fsub(fsub(fmul(lam,lam),R.x),fb[i].x);
        int k=ht_get(x3);
        if(k>=0&&k!=i){
            // Determine sign
            u64 y3=fsub(fmul(lam,fsub(R.x,x3)),R.y);
            bool neg_y=(y3!=fb[k].y);
            // Record relation
            if(rel_cnt<REL_MAX){
                memset(&rel_mat[rel_cnt*rel_cols],0,rel_cols*sizeof(u64));
                REL(rel_cnt,i)=nadd(REL(rel_cnt,i),1);
                REL(rel_cnt,k)=neg_y?nsub(REL(rel_cnt,k),1):nadd(REL(rel_cnt,k),1);
                REL(rel_cnt,fb_n)=scalar%NORD;
                rel_cnt++;
                return 1;
            }
        }
    }
    return 0;
}

void run_level(int bits, int fb_target){
    u64 p=find_ss_prime(bits);
    FP=p; NORD=p+1;
    fb_n=0; rel_cnt=0;
    rel_cols=fb_target+1;

    printf("\n=========================================================\n");
    printf(" NIVEL %d BITS | p = %llu | n = p+1 = %llu\n",bits,p,NORD);
    printf(" Curva Supersingular: y^2 = x^3 + 7 mod p\n");
    printf("=========================================================\n");

    // Fase 1: Factor Base Spoke
    double t1=now();
    ht_init();
    for(u64 x=1;x<FP&&fb_n<fb_target;x++){
        if(!is_spoke(x))continue;
        u64 rhs=fadd(fmul(fmul(x,x),x),7);
        if(fpow(rhs,(FP-1)/2)!=1)continue;
        u64 y=fpow(rhs,(FP+1)/4);
        if(fmul(y,y)!=rhs)continue;
        fb[fb_n]=(Pt){x,y,false};
        ht_ins(x,fb_n);
        fb_n++;
    }
    double t1e=now();
    printf("[FASE 1] Base Spoke: %d pontos em %.3f s\n",fb_n,t1e-t1);

    // Encontrar gerador
    Pt G={0,0,true};
    for(u64 x=1;x<100;x++){
        u64 rhs=fadd(fmul(fmul(x,x),x),7);
        if(fpow(rhs,(FP-1)/2)!=1)continue;
        u64 y=fpow(rhs,(FP+1)/4);
        if(fmul(y,y)!=rhs)continue;
        Pt cand={x,y,false};
        if(!pt_mul(NORD,cand).inf)continue;
        // Check not in proper subgroup for small factors
        bool ok=true;
        u64 tmp=NORD;
        for(u64 d=2;d*d<=tmp&&ok;d++){
            if(tmp%d==0){if(pt_mul(NORD/d,cand).inf)ok=false;while(tmp%d==0)tmp/=d;}
        }
        if(tmp>1&&pt_mul(NORD/tmp,cand).inf)ok=false;
        if(ok){G=cand;break;}
    }
    if(G.inf){printf("[-] Gerador nao encontrado.\n");return;}
    printf("         G = (%llu, %llu)\n",G.x,G.y);

    // Fase 2+3: Trator OMP + Crivo Semaev com Batch Inversion
    printf("[FASE 2+3] Trator OMP + Crivo Semaev (Batch Inversion)...\n");
    double t2=now();
    int rel_target=fb_n*3;
    if(rel_target>REL_MAX)rel_target=REL_MAX;
    rel_mat=(u64*)calloc((size_t)rel_target*rel_cols,sizeof(u64));

    #define BATCH 256
    Pt pts[BATCH];
    u64 sca[BATCH];
    srand(42);
    for(int i=0;i<BATCH;i++){
        sca[i]=((u64)rand()<<16|rand())%(NORD-1)+1;
        pts[i]=pt_mul(sca[i],G);
    }

    u64 total_pts=0;
    while(rel_cnt<rel_target){
        #pragma omp parallel for schedule(dynamic,16)
        for(int i=0;i<BATCH;i++){
            pts[i]=pt_add(pts[i],G);
            sca[i]=nadd(sca[i],1);
        }
        total_pts+=BATCH;
        for(int i=0;i<BATCH&&rel_cnt<rel_target;i++){
            check_decomp(pts[i],sca[i]);
        }
        if(total_pts%500000<BATCH){
            printf("   [...] %llu pts | %d rels\n",total_pts,rel_cnt);
        }
    }
    double t3=now();
    printf("   Relacoes: %d | Pontos: %llu | Tempo: %.3f s\n",rel_cnt,total_pts,t3-t2);

    // Fase 4: Gauss-Jordan
    printf("[FASE 4] Gauss-Jordan (%d x %d)...\n",rel_cnt,fb_n);
    double t4=now();
    bool ok=gauss_solve();
    double t4e=now();
    printf("         Tempo: %.3f s | Sucesso: %s\n",t4e-t4,ok?"SIM":"NAO");
    if(!ok){printf("[-] Posto insuficiente.\n");free(rel_mat);return;}

    // Fase 5: Extrair chave usando mesma tecnica do Trator
    u64 k_real=((u64)rand()<<16|rand())%(NORD-1)+1;
    Pt K=pt_mul(k_real,G);
    printf("[FASE 5] Atacando chave %llu...\n",k_real);
    double t5=now();
    u64 k_cracked=0;
    bool cracked=false;

    // Caminhada incremental: R = K - off*G, testando decomposicao via batch inversion
    Pt R_walk = K;
    Pt neg_G = pt_neg(G);
    for(u64 off=0; off < NORD && !cracked; off++){
        if(!R_walk.inf){
            // Batch decomposition check: R_walk = Fj ± Fk?
            for(int i=0;i<fb_n;i++){
                u64 d=fsub(R_walk.x,fb[i].x);
                if(d==0){
                    // R_walk == ±Fi diretamente
                    if(R_walk.y==fb[i].y){
                        u64 cand=nadd(fb_dlogs[i],off);
                        Pt test=pt_mul(cand,G);
                        if(test.x==K.x&&test.y==K.y){k_cracked=cand;cracked=true;break;}
                    }else{
                        u64 cand=nadd(nsub(0,fb_dlogs[i]),off);
                        Pt test=pt_mul(cand,G);
                        if(test.x==K.x&&test.y==K.y){k_cracked=cand;cracked=true;break;}
                    }
                    continue;
                }
                diff_buf[i]=d;
            }
            if(!cracked){
                // Batch inversion
                acc_buf[0]=diff_buf[0];
                for(int i=1;i<fb_n;i++)acc_buf[i]=fmul(acc_buf[i-1],diff_buf[i]);
                u64 inv_n2=finv(acc_buf[fb_n-1]);
                for(int i=fb_n-1;i>0;i--){inv_buf[i]=fmul(inv_n2,acc_buf[i-1]);inv_n2=fmul(inv_n2,diff_buf[i]);}
                inv_buf[0]=inv_n2;

                for(int i=0;i<fb_n&&!cracked;i++){
                    if(fsub(R_walk.x,fb[i].x)==0)continue;
                    u64 lam=fmul(fsub(R_walk.y,fb[i].y),inv_buf[i]);
                    u64 x3=fsub(fsub(fmul(lam,lam),R_walk.x),fb[i].x);
                    int ki=ht_get(x3);
                    if(ki>=0){
                        u64 y3=fsub(fmul(lam,fsub(R_walk.x,x3)),R_walk.y);
                        bool neg=(y3!=fb[ki].y);
                        u64 ls=neg?nsub(fb_dlogs[i],fb_dlogs[ki]):nadd(fb_dlogs[i],fb_dlogs[ki]);
                        u64 cand=nadd(ls,off);
                        Pt test=pt_mul(cand,G);
                        if(test.x==K.x&&test.y==K.y){k_cracked=cand;cracked=true;}
                    }
                }
            }
        }
        R_walk=pt_add(R_walk,neg_G); // Avanca: R = K - (off+1)*G
        if(off>0 && off%500000==0)printf("   [Ext] offset %llu...\n",off);
    }
    double t5e=now();

    printf("\n---------------------------------------------------------\n");
    printf(" Chave Real       : %llu\n",k_real);
    printf(" Chave Recuperada : %llu\n",k_cracked);
    printf(" Tempo Total      : %.3f s\n",t5e-t1);
    if(cracked)printf(" [+] NIVEL %d BITS DERROTADO!\n",bits);
    else printf(" [-] Nao extraida neste nivel.\n");
    printf("---------------------------------------------------------\n");

    free(rel_mat);
}

int main(){
    printf("=============================================================\n");
    printf(" LAB 14: ESCALANDO O PIPELINE HIBRIDO TRATOR-SEMAEV\n");
    printf(" Motor: Batch Inversion + OMP + Gauss-Jordan\n");
    printf(" Curvas Supersingulares (p = 2 mod 3): n = p+1 (INSTANTANEO)\n");
    printf("=============================================================\n");

    run_level(20, 100);
    run_level(24, 200);
    run_level(28, 350);

    printf("\n[FIM] Pipeline Hibrido testado em 3 niveis de escala.\n");
    return 0;
}
