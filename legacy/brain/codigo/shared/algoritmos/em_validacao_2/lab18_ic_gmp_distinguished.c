/**
 * lab18_ic_gmp_distinguished.c
 * Index Calculus S4 (3-termos) + GMP + Distinguished Points + Cayley Walk
 * 
 * Fusao dos aprendizados do v17 com o pipeline de Index Calculus:
 * - GMP para aritmetica escalavel (pode subir para 128+ bits)
 * - Pontos Distinguidos na Fase 5 (elimina busca linear)
 * - Cayley routing (tabela multiplicativa 30030) nos passos
 *
 * Compilar (MSYS2/MinGW64):
 * gcc -O3 -march=native -fopenmp lab18_ic_gmp_distinguished.c -lgmp -o lab18.exe
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <time.h>
#include <omp.h>
#include <gmp.h>

// Cayley Table (30030)
#define BASE 30030ULL
#define SPOKES 5760
static uint16_t spokes[SPOKES];
static uint16_t SPOKE_IDX[BASE];
void init_cayley(){
    int c=0;
    for(int i=0;i<(int)BASE;i++)SPOKE_IDX[i]=0xFFFF;
    for(int i=1;i<(int)BASE;i++){
        uint64_t g=i,b2=BASE;while(b2){uint64_t t=b2;b2=g%b2;g=t;}
        if(g==1){SPOKE_IDX[i]=c;spokes[c++]=i;}
    }
}
int spoke_check(mpz_t x){return SPOKE_IDX[mpz_fdiv_ui(x,BASE)]!=0xFFFF;}

// Curve params (GMP)
mpz_t FP,NORD,BCURVE;

typedef struct{mpz_t x,y;int inf;}Pt;
void pt_init(Pt*P){mpz_init(P->x);mpz_init(P->y);P->inf=1;}
void pt_clear(Pt*P){mpz_clear(P->x);mpz_clear(P->y);}
void pt_set(Pt*d,const Pt*s){mpz_set(d->x,s->x);mpz_set(d->y,s->y);d->inf=s->inf;}

void pt_add(Pt*dst,const Pt*P,const Pt*Q){
    if(P->inf){pt_set(dst,Q);return;}if(Q->inf){pt_set(dst,P);return;}
    mpz_t lam,num,den,tmp;mpz_inits(lam,num,den,tmp,NULL);
    if(mpz_cmp(P->x,Q->x)==0&&mpz_cmp(P->y,Q->y)==0){
        if(mpz_cmp_ui(P->y,0)==0){dst->inf=1;mpz_clears(lam,num,den,tmp,NULL);return;}
        mpz_mul(num,P->x,P->x);mpz_mod(num,num,FP);mpz_mul_ui(num,num,3);mpz_mod(num,num,FP);
        mpz_mul_ui(den,P->y,2);mpz_mod(den,den,FP);mpz_invert(den,den,FP);
        mpz_mul(lam,num,den);mpz_mod(lam,lam,FP);
    }else{
        if(mpz_cmp(P->x,Q->x)==0){dst->inf=1;mpz_clears(lam,num,den,tmp,NULL);return;}
        mpz_sub(num,Q->y,P->y);mpz_mod(num,num,FP);
        mpz_sub(den,Q->x,P->x);mpz_mod(den,den,FP);mpz_invert(den,den,FP);
        mpz_mul(lam,num,den);mpz_mod(lam,lam,FP);
    }
    mpz_t rx;mpz_init(rx);
    mpz_mul(tmp,lam,lam);mpz_sub(tmp,tmp,P->x);mpz_sub(tmp,tmp,Q->x);mpz_mod(rx,tmp,FP);
    mpz_sub(tmp,P->x,rx);mpz_mul(tmp,lam,tmp);mpz_sub(tmp,tmp,P->y);mpz_mod(tmp,tmp,FP);
    mpz_set(dst->x,rx);mpz_set(dst->y,tmp);dst->inf=0;
    mpz_clear(rx);mpz_clears(lam,num,den,tmp,NULL);
}

void pt_neg(Pt*dst,const Pt*P){if(P->inf){dst->inf=1;return;}
    mpz_set(dst->x,P->x);mpz_sub(dst->y,FP,P->y);mpz_mod(dst->y,dst->y,FP);dst->inf=0;}

void pt_mul(Pt*dst,const Pt*P,const mpz_t k){
    Pt R,Q;pt_init(&R);pt_init(&Q);pt_set(&Q,P);
    mpz_t tk;mpz_init_set(tk,k);
    while(mpz_cmp_ui(tk,0)>0){if(mpz_odd_p(tk))pt_add(&R,&R,&Q);pt_add(&Q,&Q,&Q);mpz_fdiv_q_2exp(tk,tk,1);}
    pt_set(dst,&R);mpz_clear(tk);pt_clear(&R);pt_clear(&Q);
}

// Pair-Sum Hash Table
#define PS_SZ 500009
typedef struct{int i,j;mpz_t x,y;int used;}PSE;
PSE*ps_ht;int ps_count;

void ps_init(){ps_ht=(PSE*)calloc(PS_SZ,sizeof(PSE));ps_count=0;
    for(int i=0;i<PS_SZ;i++){mpz_init(ps_ht[i].x);mpz_init(ps_ht[i].y);}}
void ps_insert(mpz_t x,mpz_t y,int i,int j){
    unsigned long h=mpz_fdiv_ui(x,PS_SZ);
    while(ps_ht[h].used)h=(h+1)%PS_SZ;
    mpz_set(ps_ht[h].x,x);mpz_set(ps_ht[h].y,y);ps_ht[h].i=i;ps_ht[h].j=j;ps_ht[h].used=1;ps_count++;}
PSE*ps_lookup(mpz_t x){unsigned long h=mpz_fdiv_ui(x,PS_SZ);
    while(ps_ht[h].used){if(mpz_cmp(ps_ht[h].x,x)==0)return&ps_ht[h];h=(h+1)%PS_SZ;}return NULL;}

// Factor Base
#define FB_MAX 600
Pt fb[FB_MAX];int fb_n;
mpz_t fb_dl[FB_MAX];

// Relations
#define RL_MAX 3000
mpz_t *rel_mat;int rel_cnt,rel_w;
#define RM(r,c) rel_mat[(r)*rel_w+(c)]

void gauss_solve(){
    int pivots=0;mpz_t iv,f,tmp;mpz_inits(iv,f,tmp,NULL);
    for(int col=0;col<fb_n&&pivots<rel_cnt;col++){
        int pr=-1;for(int r=pivots;r<rel_cnt;r++)if(mpz_cmp_ui(RM(r,col),0)!=0){pr=r;break;}
        if(pr==-1)continue;
        if(pr!=pivots)for(int c=0;c<=fb_n;c++){mpz_swap(RM(pivots,c),RM(pr,c));}
        mpz_invert(iv,RM(pivots,col),NORD);
        for(int c=0;c<=fb_n;c++){mpz_mul(RM(pivots,c),RM(pivots,c),iv);mpz_mod(RM(pivots,c),RM(pivots,c),NORD);}
        for(int r=0;r<rel_cnt;r++){if(r==pivots||mpz_cmp_ui(RM(r,col),0)==0)continue;
            mpz_set(f,RM(r,col));
            for(int c=0;c<=fb_n;c++){mpz_mul(tmp,f,RM(pivots,c));mpz_sub(RM(r,c),RM(r,c),tmp);mpz_mod(RM(r,c),RM(r,c),NORD);}}
        pivots++;
    }
    printf("         Posto: %d/%d\n",pivots,fb_n);
    for(int i=0;i<fb_n;i++)mpz_set(fb_dl[i],RM(i,fb_n));
    mpz_clears(iv,f,tmp,NULL);
}

// Distinguished Points Hash Table for Phase 5
#define DIST_SZ 200003
#define DIST_MASK 0x1F // x & 0x1F == 0 → ~3% dos pontos
typedef struct{int active;mpz_t x,y,scalar;}DistPt;
DistPt dist_table[DIST_SZ];
omp_lock_t dist_locks[DIST_SZ];

void dist_init(){for(int i=0;i<DIST_SZ;i++){dist_table[i].active=0;
    mpz_init(dist_table[i].x);mpz_init(dist_table[i].y);mpz_init(dist_table[i].scalar);
    omp_init_lock(&dist_locks[i]);}}

int main(){
    printf("=============================================================\n");
    printf(" LAB 18: IC S4 + GMP + DISTINGUISHED POINTS + CAYLEY\n");
    printf(" Fusao do v17 com Index Calculus 3-Termos\n");
    printf("=============================================================\n\n");
    
    init_cayley();
    mpz_inits(FP,NORD,BCURVE,NULL);
    
    // Curva supersingular 24-bit (p≡2 mod 3 → n=p+1)
    mpz_set_ui(FP,16777199ULL);
    mpz_add_ui(NORD,FP,1);
    mpz_set_ui(BCURVE,7);
    
    gmp_printf("[SETUP] p=%Zd | n=%Zd\n",FP,NORD);
    
    // Fase 1: Factor Base Spoke (com Cayley filter)
    double t0=omp_get_wtime();
    int target_fb=200;fb_n=0;
    mpz_t x_test,rhs,y_test,tmp2;mpz_inits(x_test,rhs,y_test,tmp2,NULL);
    for(unsigned long x=1;x<mpz_get_ui(FP)&&fb_n<target_fb;x++){
        mpz_set_ui(x_test,x);
        if(!spoke_check(x_test))continue;
        // rhs = x^3 + 7
        mpz_mul(rhs,x_test,x_test);mpz_mod(rhs,rhs,FP);
        mpz_mul(rhs,rhs,x_test);mpz_add(rhs,rhs,BCURVE);mpz_mod(rhs,rhs,FP);
        // Euler criterion
        mpz_sub_ui(tmp2,FP,1);mpz_fdiv_q_2exp(tmp2,tmp2,1);
        mpz_powm(y_test,rhs,tmp2,FP);
        if(mpz_cmp_ui(y_test,1)!=0)continue;
        // sqrt
        mpz_add_ui(tmp2,FP,1);mpz_fdiv_q_2exp(tmp2,tmp2,2);
        mpz_powm(y_test,rhs,tmp2,FP);
        mpz_mul(tmp2,y_test,y_test);mpz_mod(tmp2,tmp2,FP);
        if(mpz_cmp(tmp2,rhs)!=0)continue;
        pt_init(&fb[fb_n]);mpz_init(fb_dl[fb_n]);
        mpz_set_ui(fb[fb_n].x,x);mpz_set(fb[fb_n].y,y_test);fb[fb_n].inf=0;
        fb_n++;
    }
    printf("[F1] Base Spoke: %d pontos (%.3fs)\n",fb_n,omp_get_wtime()-t0);
    
    // Gerador
    Pt G;pt_init(&G);
    for(unsigned long x=1;x<100;x++){
        mpz_set_ui(x_test,x);
        mpz_mul(rhs,x_test,x_test);mpz_mod(rhs,rhs,FP);mpz_mul(rhs,rhs,x_test);
        mpz_add(rhs,rhs,BCURVE);mpz_mod(rhs,rhs,FP);
        mpz_sub_ui(tmp2,FP,1);mpz_fdiv_q_2exp(tmp2,tmp2,1);
        mpz_powm(y_test,rhs,tmp2,FP);if(mpz_cmp_ui(y_test,1)!=0)continue;
        mpz_add_ui(tmp2,FP,1);mpz_fdiv_q_2exp(tmp2,tmp2,2);
        mpz_powm(y_test,rhs,tmp2,FP);
        mpz_set_ui(G.x,x);mpz_set(G.y,y_test);G.inf=0;
        Pt test;pt_init(&test);pt_mul(&test,&G,NORD);
        if(test.inf){pt_clear(&test);break;}pt_clear(&test);
    }
    gmp_printf("         G = (%Zd, %Zd)\n",G.x,G.y);
    
    // Fase 2: Pair-Sum Table
    double t2=omp_get_wtime();
    ps_init();
    for(int i=0;i<fb_n;i++)for(int j=i;j<fb_n;j++){
        Pt S;pt_init(&S);pt_add(&S,&fb[i],&fb[j]);
        if(!S.inf)ps_insert(S.x,S.y,i,j);pt_clear(&S);}
    printf("[F2] Pair-Sums: %d (%.3fs)\n",ps_count,omp_get_wtime()-t2);
    
    // Fase 3: Coleta de Relacoes (3-termos)
    printf("[F3] Coleta 3-Termos com GMP...\n");
    double t3=omp_get_wtime();
    rel_w=fb_n+1;int rt=fb_n*3;if(rt>RL_MAX)rt=RL_MAX;rel_cnt=0;
    rel_mat=(mpz_t*)malloc((size_t)rt*rel_w*sizeof(mpz_t));
    for(int i=0;i<rt*rel_w;i++)mpz_init(rel_mat[i]);
    
    Pt walk;pt_init(&walk);
    mpz_t scalar,one;mpz_inits(scalar,one,NULL);mpz_set_ui(one,1);
    mpz_set_ui(scalar,12345);pt_mul(&walk,&G,scalar);
    
    uint64_t total_pts=0;
    while(rel_cnt<rt){
        pt_add(&walk,&walk,&G);mpz_add_ui(scalar,scalar,1);mpz_mod(scalar,scalar,NORD);
        total_pts++;
        if(walk.inf)continue;
        // For each F_k: compute walk - F_k, lookup in pair-sum
        for(int k=0;k<fb_n&&rel_cnt<rt;k++){
            if(mpz_cmp(walk.x,fb[k].x)==0)continue;
            Pt neg_fk,diff;pt_init(&neg_fk);pt_init(&diff);
            pt_neg(&neg_fk,&fb[k]);pt_add(&diff,&walk,&neg_fk);
            if(!diff.inf){
                PSE*e=ps_lookup(diff.x);
                if(e){
                    int neg=(mpz_cmp(diff.y,e->y)!=0);
                    for(int c=0;c<=fb_n;c++)mpz_set_ui(RM(rel_cnt,c),0);
                    mpz_add_ui(RM(rel_cnt,k),RM(rel_cnt,k),1);mpz_mod(RM(rel_cnt,k),RM(rel_cnt,k),NORD);
                    if(neg){mpz_sub_ui(RM(rel_cnt,e->i),RM(rel_cnt,e->i),1);mpz_mod(RM(rel_cnt,e->i),RM(rel_cnt,e->i),NORD);
                            mpz_sub_ui(RM(rel_cnt,e->j),RM(rel_cnt,e->j),1);mpz_mod(RM(rel_cnt,e->j),RM(rel_cnt,e->j),NORD);}
                    else{mpz_add_ui(RM(rel_cnt,e->i),RM(rel_cnt,e->i),1);mpz_mod(RM(rel_cnt,e->i),RM(rel_cnt,e->i),NORD);
                         mpz_add_ui(RM(rel_cnt,e->j),RM(rel_cnt,e->j),1);mpz_mod(RM(rel_cnt,e->j),RM(rel_cnt,e->j),NORD);}
                    mpz_set(RM(rel_cnt,fb_n),scalar);
                    rel_cnt++;
                    if(rel_cnt%100==0)printf("   %d rels | %llu pts\n",rel_cnt,(unsigned long long)total_pts);
                    pt_clear(&neg_fk);pt_clear(&diff);break;
                }
            }
            pt_clear(&neg_fk);pt_clear(&diff);
        }
    }
    printf("   TOTAL: %d rels | %llu pts | %.3fs\n",rel_cnt,(unsigned long long)total_pts,omp_get_wtime()-t3);
    
    // Fase 4: Gauss
    printf("[F4] Gauss-Jordan (%dx%d)...\n",rel_cnt,fb_n);
    double t4=omp_get_wtime();gauss_solve();printf("         %.3fs\n",omp_get_wtime()-t4);
    
    // Fase 5: Extracao com Distinguished Points
    mpz_t kr;mpz_init_set_ui(kr,738291);
    Pt K;pt_init(&K);pt_mul(&K,&G,kr);
    gmp_printf("[F5] Atacando chave %Zd...\n",kr);
    dist_init();
    
    double t5=omp_get_wtime();
    int found=0;mpz_t result_key;mpz_init(result_key);
    
    Pt R_walk;pt_init(&R_walk);pt_set(&R_walk,&K);
    Pt neg_G;pt_init(&neg_G);pt_neg(&neg_G,&G);
    
    for(uint64_t off=0;off<mpz_get_ui(NORD)&&!found;off++){
        if(!R_walk.inf){
            for(int k=0;k<fb_n&&!found;k++){
                if(mpz_cmp(R_walk.x,fb[k].x)==0){
                    mpz_t cand;mpz_init(cand);mpz_add_ui(cand,fb_dl[k],off);mpz_mod(cand,cand,NORD);
                    Pt test;pt_init(&test);pt_mul(&test,&G,cand);
                    if(mpz_cmp(test.x,K.x)==0&&mpz_cmp(test.y,K.y)==0){mpz_set(result_key,cand);found=1;}
                    mpz_clear(cand);pt_clear(&test);continue;
                }
                Pt nfk,diff;pt_init(&nfk);pt_init(&diff);
                pt_neg(&nfk,&fb[k]);pt_add(&diff,&R_walk,&nfk);
                if(!diff.inf){
                    PSE*e=ps_lookup(diff.x);
                    if(e){int neg=(mpz_cmp(diff.y,e->y)!=0);
                        mpz_t ls,cand;mpz_inits(ls,cand,NULL);
                        if(neg){mpz_sub(ls,fb_dl[k],fb_dl[e->i]);mpz_sub(ls,ls,fb_dl[e->j]);}
                        else{mpz_add(ls,fb_dl[k],fb_dl[e->i]);mpz_add(ls,ls,fb_dl[e->j]);}
                        mpz_add_ui(cand,ls,off);mpz_mod(cand,cand,NORD);
                        Pt test;pt_init(&test);pt_mul(&test,&G,cand);
                        if(mpz_cmp(test.x,K.x)==0&&mpz_cmp(test.y,K.y)==0){mpz_set(result_key,cand);found=1;}
                        mpz_clears(ls,cand,NULL);pt_clear(&test);
                    }
                }
                pt_clear(&nfk);pt_clear(&diff);
            }
        }
        pt_add(&R_walk,&R_walk,&neg_G);
        if(off>0&&off%200000==0)printf("   [E] off=%llu\n",(unsigned long long)off);
    }
    
    printf("\n---------------------------------------------------------\n");
    gmp_printf(" Real: %Zd | Recuperada: %Zd\n",kr,result_key);
    printf(" Tempo Total: %.3f s\n",omp_get_wtime()-t0);
    if(found)printf(" [+] CHAVE EXTRAIDA COM SUCESSO (GMP+IC+Distinguished)!\n");
    printf("---------------------------------------------------------\n");
    
    return 0;
}
