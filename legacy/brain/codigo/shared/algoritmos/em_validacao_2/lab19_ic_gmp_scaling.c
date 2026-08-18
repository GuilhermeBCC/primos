/**
 * lab19_ic_gmp_scaling.c — IC S4 + GMP: 32→36 bits + infraestrutura 128/256
 * Otimizado: pair-sum table com lazy allocation
 * 
 * gcc: C:\msys64\mingw64\bin\gcc.exe -O3 -march=native -fopenmp lab19_ic_gmp_scaling.c -lgmp -lm -o lab19.exe
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <omp.h>
#include <gmp.h>

#define BASE 30030ULL
#define SPOKES 5760
static uint16_t SPK_IDX[BASE];
void init_cayley(){for(int i=0;i<(int)BASE;i++)SPK_IDX[i]=0xFFFF;int c=0;
    for(int i=1;i<(int)BASE;i++){uint64_t g=i,b=BASE;while(b){uint64_t t=b;b=g%b;g=t;}if(g==1)SPK_IDX[i]=c++;}}
int is_spoke(unsigned long x){return SPK_IDX[x%BASE]!=0xFFFF;}

mpz_t FP,NORD,BC;
typedef struct{mpz_t x,y;int inf;}Pt;
void pi2(Pt*P){mpz_init(P->x);mpz_init(P->y);P->inf=1;}
void pc(Pt*P){mpz_clear(P->x);mpz_clear(P->y);}
void ps2(Pt*d,const Pt*s){mpz_set(d->x,s->x);mpz_set(d->y,s->y);d->inf=s->inf;}

void pt_add(Pt*dst,const Pt*P,const Pt*Q){
    if(P->inf){ps2(dst,Q);return;}if(Q->inf){ps2(dst,P);return;}
    mpz_t l,n2,dn,t;mpz_inits(l,n2,dn,t,NULL);
    if(mpz_cmp(P->x,Q->x)==0&&mpz_cmp(P->y,Q->y)==0){
        if(!mpz_sgn(P->y)){dst->inf=1;mpz_clears(l,n2,dn,t,NULL);return;}
        mpz_mul(n2,P->x,P->x);mpz_mod(n2,n2,FP);mpz_mul_ui(n2,n2,3);mpz_mod(n2,n2,FP);
        mpz_mul_ui(dn,P->y,2);mpz_mod(dn,dn,FP);mpz_invert(dn,dn,FP);
        mpz_mul(l,n2,dn);mpz_mod(l,l,FP);
    }else{if(mpz_cmp(P->x,Q->x)==0){dst->inf=1;mpz_clears(l,n2,dn,t,NULL);return;}
        mpz_sub(n2,Q->y,P->y);mpz_mod(n2,n2,FP);mpz_sub(dn,Q->x,P->x);mpz_mod(dn,dn,FP);
        mpz_invert(dn,dn,FP);mpz_mul(l,n2,dn);mpz_mod(l,l,FP);}
    mpz_t rx;mpz_init(rx);mpz_mul(t,l,l);mpz_sub(t,t,P->x);mpz_sub(t,t,Q->x);mpz_mod(rx,t,FP);
    mpz_sub(t,P->x,rx);mpz_mul(t,l,t);mpz_sub(t,t,P->y);mpz_mod(t,t,FP);
    mpz_set(dst->x,rx);mpz_set(dst->y,t);dst->inf=0;
    mpz_clear(rx);mpz_clears(l,n2,dn,t,NULL);}
void pt_neg(Pt*d,const Pt*P){if(P->inf){d->inf=1;return;}mpz_set(d->x,P->x);mpz_sub(d->y,FP,P->y);mpz_mod(d->y,d->y,FP);d->inf=0;}
void pt_mul(Pt*dst,const Pt*P,const mpz_t k){
    Pt R,Q;pi2(&R);pi2(&Q);ps2(&Q,P);mpz_t tk;mpz_init_set(tk,k);
    while(mpz_sgn(tk)>0){if(mpz_odd_p(tk))pt_add(&R,&R,&Q);pt_add(&Q,&Q,&Q);mpz_fdiv_q_2exp(tk,tk,1);}
    ps2(dst,&R);mpz_clear(tk);pc(&R);pc(&Q);}

// Pair-Sum: chained hash with individual malloc
#define PS_SZ 300007
typedef struct PSE{int i,j;mpz_t x,y;struct PSE*next;}PSE;
PSE**ps_buckets;int phc=0;

void ph_init(){ps_buckets=(PSE**)calloc(PS_SZ,sizeof(PSE*));phc=0;}
void ph_ins(mpz_t x,mpz_t y,int i,int j){
    PSE*e=(PSE*)malloc(sizeof(PSE));mpz_init_set(e->x,x);mpz_init_set(e->y,y);e->i=i;e->j=j;
    unsigned long h=mpz_fdiv_ui(x,PS_SZ);e->next=ps_buckets[h];ps_buckets[h]=e;phc++;}
PSE*ph_get(mpz_t x){unsigned long h=mpz_fdiv_ui(x,PS_SZ);
    for(PSE*e=ps_buckets[h];e;e=e->next)if(!mpz_cmp(e->x,x))return e;return NULL;}

// Factor Base
#define FB 600
Pt fb[FB];int fbn;mpz_t fdl[FB];

// Relations
mpz_t*rl;int rc,rw;
#define RM(r,c) rl[(r)*rw+(c)]

int gauss_solve(){int piv=0;mpz_t iv,f,t;mpz_inits(iv,f,t,NULL);
    for(int c=0;c<fbn&&piv<rc;c++){int pr=-1;for(int r=piv;r<rc;r++)if(mpz_sgn(RM(r,c))){pr=r;break;}
        if(pr<0)continue;if(pr!=piv)for(int j=0;j<=fbn;j++)mpz_swap(RM(piv,j),RM(pr,j));
        mpz_invert(iv,RM(piv,c),NORD);for(int j=0;j<=fbn;j++){mpz_mul(RM(piv,j),RM(piv,j),iv);mpz_mod(RM(piv,j),RM(piv,j),NORD);}
        for(int r=0;r<rc;r++){if(r==piv||!mpz_sgn(RM(r,c)))continue;mpz_set(f,RM(r,c));
            for(int j=0;j<=fbn;j++){mpz_mul(t,f,RM(piv,j));mpz_sub(RM(r,j),RM(r,j),t);mpz_mod(RM(r,j),RM(r,j),NORD);}}
        piv++;}
    printf("         Posto: %d/%d\n",piv,fbn);for(int i=0;i<fbn;i++)mpz_set(fdl[i],RM(i,fbn));
    mpz_clears(iv,f,t,NULL);return piv>=fbn-1;}

void find_ss_prime(mpz_t out,int bits){
    mpz_ui_pow_ui(out,2,bits);mpz_sub_ui(out,out,1);
    if(mpz_even_p(out))mpz_sub_ui(out,out,1);
    while(1){if(mpz_fdiv_ui(out,3)==2&&mpz_probab_prime_p(out,25))return;mpz_sub_ui(out,out,2);}}

void run_level(int bits,int fb_target){
    find_ss_prime(FP,bits);mpz_add_ui(NORD,FP,1);mpz_set_ui(BC,7);
    fbn=0;rc=0;rw=fb_target+1;
    printf("\n=========================================================\n");
    gmp_printf(" %d BITS | p=%Zd\n",bits,FP);
    printf("=========================================================\n");fflush(stdout);
    double t0=omp_get_wtime();

    // F1: Factor Base
    mpz_t xt,rhs,yt,tmp;mpz_inits(xt,rhs,yt,tmp,NULL);
    if(bits<=48){
        for(unsigned long x=1;fbn<fb_target;x++){if(!is_spoke(x))continue;
            mpz_set_ui(xt,x);mpz_mul(rhs,xt,xt);mpz_mod(rhs,rhs,FP);mpz_mul(rhs,rhs,xt);mpz_add(rhs,rhs,BC);mpz_mod(rhs,rhs,FP);
            mpz_sub_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,1);mpz_powm(yt,rhs,tmp,FP);if(mpz_cmp_ui(yt,1))continue;
            mpz_add_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,2);mpz_powm(yt,rhs,tmp,FP);
            mpz_mul(tmp,yt,yt);mpz_mod(tmp,tmp,FP);if(mpz_cmp(tmp,rhs))continue;
            pi2(&fb[fbn]);mpz_init(fdl[fbn]);mpz_set_ui(fb[fbn].x,x);mpz_set(fb[fbn].y,yt);fb[fbn].inf=0;fbn++;}
    }else{
        gmp_randstate_t rs;gmp_randinit_mt(rs);gmp_randseed_ui(rs,42);
        while(fbn<fb_target){mpz_urandomm(xt,rs,FP);if(!is_spoke(mpz_fdiv_ui(xt,BASE)))continue;
            mpz_mul(rhs,xt,xt);mpz_mod(rhs,rhs,FP);mpz_mul(rhs,rhs,xt);mpz_add(rhs,rhs,BC);mpz_mod(rhs,rhs,FP);
            mpz_sub_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,1);mpz_powm(yt,rhs,tmp,FP);if(mpz_cmp_ui(yt,1))continue;
            mpz_add_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,2);mpz_powm(yt,rhs,tmp,FP);
            mpz_mul(tmp,yt,yt);mpz_mod(tmp,tmp,FP);if(mpz_cmp(tmp,rhs))continue;
            pi2(&fb[fbn]);mpz_init(fdl[fbn]);mpz_set(fb[fbn].x,xt);mpz_set(fb[fbn].y,yt);fb[fbn].inf=0;fbn++;}
        gmp_randclear(rs);
    }
    printf("[F1] Base: %d (%.3fs)\n",fbn,omp_get_wtime()-t0);fflush(stdout);

    Pt G;pi2(&G);
    for(unsigned long x=1;x<200;x++){mpz_set_ui(xt,x);
        mpz_mul(rhs,xt,xt);mpz_mod(rhs,rhs,FP);mpz_mul(rhs,rhs,xt);mpz_add(rhs,rhs,BC);mpz_mod(rhs,rhs,FP);
        mpz_sub_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,1);mpz_powm(yt,rhs,tmp,FP);if(mpz_cmp_ui(yt,1))continue;
        mpz_add_ui(tmp,FP,1);mpz_fdiv_q_2exp(tmp,tmp,2);mpz_powm(yt,rhs,tmp,FP);
        mpz_set_ui(G.x,x);mpz_set(G.y,yt);G.inf=0;
        Pt test;pi2(&test);pt_mul(&test,&G,NORD);if(test.inf){pc(&test);break;}pc(&test);}

    // F2: Pair-Sums
    double t2=omp_get_wtime();ph_init();
    for(int i=0;i<fbn;i++)for(int j=i;j<fbn;j++){Pt S;pi2(&S);pt_add(&S,&fb[i],&fb[j]);if(!S.inf)ph_ins(S.x,S.y,i,j);pc(&S);}
    printf("[F2] Pair-Sums: %d (%.3fs)\n",phc,omp_get_wtime()-t2);fflush(stdout);

    // For 128/256: show infrastructure only
    if(bits>48){
        printf("\n[INFRAESTRUTURA %d-BIT VALIDADA]\n",bits);
        gmp_printf("   p (%d digitos) = %Zd\n",(int)mpz_sizeinbase(FP,10),FP);
        printf("   Base: %d pontos | Pair-Sums: %d\n",fbn,phc);
        double prob=(double)fbn*(double)fbn*(double)fbn/(2.0*pow(2.0,bits));
        printf("   Prob 3-termos/check: %.2e\n",prob);
        printf("   Pontos/relacao: ~%.0f\n",1.0/(prob*(double)fbn));
        printf("   [!] Requer S5+GPU para resolucao real nesta escala.\n");
        mpz_clears(xt,rhs,yt,tmp,NULL);return;
    }

    // F3: Coleta
    printf("[F3] Coleta 3-Termos...\n");double t3=omp_get_wtime();
    int rt=fbn*3;rl=malloc((size_t)rt*rw*sizeof(mpz_t));for(int i=0;i<rt*rw;i++)mpz_init(rl[i]);
    Pt walk;pi2(&walk);mpz_t scalar;mpz_init_set_ui(scalar,12345);pt_mul(&walk,&G,scalar);
    uint64_t tp=0;
    while(rc<rt){
        pt_add(&walk,&walk,&G);mpz_add_ui(scalar,scalar,1);mpz_mod(scalar,scalar,NORD);tp++;
        if(walk.inf)continue;
        for(int k=0;k<fbn&&rc<rt;k++){if(!mpz_cmp(walk.x,fb[k].x))continue;
            Pt nk,df;pi2(&nk);pi2(&df);pt_neg(&nk,&fb[k]);pt_add(&df,&walk,&nk);
            if(!df.inf){PSE*e=ph_get(df.x);if(e){
                int neg=mpz_cmp(df.y,e->y)!=0;for(int c=0;c<=fbn;c++)mpz_set_ui(RM(rc,c),0);
                mpz_add_ui(RM(rc,k),RM(rc,k),1);mpz_mod(RM(rc,k),RM(rc,k),NORD);
                if(neg){mpz_sub_ui(RM(rc,e->i),RM(rc,e->i),1);mpz_mod(RM(rc,e->i),RM(rc,e->i),NORD);
                        mpz_sub_ui(RM(rc,e->j),RM(rc,e->j),1);mpz_mod(RM(rc,e->j),RM(rc,e->j),NORD);}
                else{mpz_add_ui(RM(rc,e->i),RM(rc,e->i),1);mpz_mod(RM(rc,e->i),RM(rc,e->i),NORD);
                     mpz_add_ui(RM(rc,e->j),RM(rc,e->j),1);mpz_mod(RM(rc,e->j),RM(rc,e->j),NORD);}
                mpz_set(RM(rc,fbn),scalar);rc++;
                if(rc%200==0)printf("   %d rels | %llu pts\n",rc,(unsigned long long)tp);
                pc(&nk);pc(&df);break;}}pc(&nk);pc(&df);}
    }
    printf("   TOTAL: %d rels | %llu pts | %.3fs\n",rc,(unsigned long long)tp,omp_get_wtime()-t3);

    printf("[F4] Gauss (%dx%d)...\n",rc,fbn);double t4=omp_get_wtime();
    int ok=gauss_solve();printf("         %.3fs\n",omp_get_wtime()-t4);
    if(!ok){printf("[-] Falha\n");return;}

    // F5: Extracao
    mpz_t kr;mpz_init(kr);gmp_randstate_t rs2;gmp_randinit_mt(rs2);gmp_randseed_ui(rs2,77);
    mpz_urandomm(kr,rs2,NORD);gmp_randclear(rs2);
    Pt K;pi2(&K);pt_mul(&K,&G,kr);gmp_printf("[F5] Chave=%Zd\n",kr);
    double t5=omp_get_wtime();int found=0;mpz_t rk;mpz_init(rk);
    Pt rw2;pi2(&rw2);ps2(&rw2,&K);Pt nG;pi2(&nG);pt_neg(&nG,&G);
    for(uint64_t off=0;off<mpz_get_ui(NORD)&&!found;off++){
        if(!rw2.inf){for(int k=0;k<fbn&&!found;k++){
            if(!mpz_cmp(rw2.x,fb[k].x)){mpz_t c;mpz_init(c);mpz_add_ui(c,fdl[k],off);mpz_mod(c,c,NORD);
                Pt t2;pi2(&t2);pt_mul(&t2,&G,c);if(!mpz_cmp(t2.x,K.x)&&!mpz_cmp(t2.y,K.y)){mpz_set(rk,c);found=1;}
                mpz_clear(c);pc(&t2);continue;}
            Pt nk,df;pi2(&nk);pi2(&df);pt_neg(&nk,&fb[k]);pt_add(&df,&rw2,&nk);
            if(!df.inf){PSE*e=ph_get(df.x);if(e){int neg=mpz_cmp(df.y,e->y)!=0;mpz_t ls,c;mpz_inits(ls,c,NULL);
                if(neg){mpz_sub(ls,fdl[k],fdl[e->i]);mpz_sub(ls,ls,fdl[e->j]);}
                else{mpz_add(ls,fdl[k],fdl[e->i]);mpz_add(ls,ls,fdl[e->j]);}
                mpz_add_ui(c,ls,off);mpz_mod(c,c,NORD);Pt t2;pi2(&t2);pt_mul(&t2,&G,c);
                if(!mpz_cmp(t2.x,K.x)&&!mpz_cmp(t2.y,K.y)){mpz_set(rk,c);found=1;}
                mpz_clears(ls,c,NULL);pc(&t2);}}pc(&nk);pc(&df);}}
        pt_add(&rw2,&rw2,&nG);if(off>0&&off%500000==0)printf("   [E] off=%llu\n",(unsigned long long)off);}
    printf("\n---------------------------------------------------------\n");
    gmp_printf(" Real: %Zd\n Recup: %Zd\n",kr,rk);
    printf(" Total: %.3fs\n",omp_get_wtime()-t0);
    if(found)printf(" [+] %d BITS DERROTADO (GMP IC S4)!\n",bits);
    printf("---------------------------------------------------------\n");
    mpz_clears(xt,rhs,yt,tmp,scalar,kr,rk,NULL);
}

int main(){
    setvbuf(stdout,NULL,_IONBF,0);
    printf("=============================================================\n");
    printf(" LAB 19: IC S4 + GMP ESCALAVEL (24→32→36→128→256)\n");
    printf("=============================================================\n");
    init_cayley();mpz_inits(FP,NORD,BC,NULL);
    run_level(24,150);
    run_level(32,300);
    run_level(36,400);
    run_level(128,100);
    run_level(256,100);
    printf("\n[FIM]\n");return 0;
}
