/*
 * controle_xy.cu — CONTROLE: O sinal (X*Y) mod W depende de k?
 * Testa com MULTIPLAS chaves para distinguir:
 *   - Viés ESTRUTURAL da curva (y²=x³+7 vincula X,Y) → mesmo padrão para qualquer k
 *   - Vazamento de k → bin-alvo muda com k de forma previsível
 *
 * nvcc -O3 -arch=sm_86 controle_xy.cu -o controle_xy.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

struct u256{uint32_t x[8];};struct Pt{u256 x,y;int inf;};
int cmp256(const u256*a,const u256*b){for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;}
u256 add256(u256 a,u256 b,uint32_t*co){u256 r;uint64_t c=0;for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}if(co)*co=(uint32_t)c;return r;}
u256 sub256(u256 a,u256 b,uint32_t*bo){u256 r;int64_t c=0;for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}if(bo)*bo=(c<0)?1:0;return r;}
u256 madd(u256 a,u256 b){uint32_t c=0;u256 r=add256(a,b,&c);u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};if(c||cmp256(&r,&p)>=0){uint32_t b2;r=sub256(r,p,&b2);}return r;}
u256 msub(u256 a,u256 b){uint32_t bo=0;u256 r=sub256(a,b,&bo);u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};if(bo){uint32_t c;r=add256(r,p,&c);}return r;}
u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};for(int i=0;i<8;i++){uint64_t c=0;for(int j=0;j<8;j++){uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}m[i+8]=(uint32_t)c;}
    uint32_t t[8];for(int i=0;i<8;i++)t[i]=m[i];uint64_t c=0;
    for(int i=0;i<8;i++){uint64_t p=t[i]+(uint64_t)m[i+8]*977ULL+c;t[i]=(uint32_t)p;c=(p>>32)+m[i+8];}
    uint64_t p2=t[0]+c*977ULL;t[0]=(uint32_t)p2;uint64_t c2=(p2>>32)+c;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    p2=t[0]+c2*977ULL;t[0]=(uint32_t)p2;c2=(p2>>32)+c2;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    u256 r;for(int i=0;i<8;i++)r.x[i]=t[i];
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p)>=0){uint32_t bo;r=sub256(r,p,&bo);}return r;
}
u256 minv(u256 a){u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};u256 r={{1}};u256 t=a;for(int i=0;i<256;i++){if((e.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;}
Pt ecadd(Pt A,Pt B){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        if(cmp256(&A.y,&B.y)==0){u256 z={0};if(cmp256(&A.y,&z)==0){Pt i={z,z,1};return i;}u256 n=mmul(A.x,A.x);u256 th={{3}};n=mmul(n,th);u256 tw={{2}};u256 d=mmul(A.y,tw);d=minv(d);u256 l=mmul(n,d);u256 l2=mmul(l,l);u256 rx=msub(l2,A.x);rx=msub(rx,A.x);u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);Pt r={rx,ry,0};return r;}
        Pt i={{0},{0},1};return i;}
    u256 n=msub(B.y,A.y);u256 d=msub(B.x,A.x);d=minv(d);u256 l=mmul(n,d);u256 l2=mmul(l,l);u256 rx=msub(l2,A.x);rx=msub(rx,B.x);u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);Pt r={rx,ry,0};return r;}
Pt ecmul64(Pt P,uint64_t k){Pt R={{0},{0},1};Pt Q=P;while(k>0){if(k&1)R=ecadd(R,Q);Q=ecadd(Q,Q);k>>=1;}return R;}
uint64_t u256_lo64(u256 a){return((uint64_t)a.x[1]<<32)|a.x[0];}

int main(){
    printf("================================================================\n");
    printf(" CONTROLE: (X*Y) mod W — Estrutural ou Dependente de k?\n");
    printf("================================================================\n\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    uint32_t W = 30;
    int N = 50000;

    /* 8 different secret keys to test */
    uint64_t keys[] = {
        0x1018215c588fULL,    /* Puzzle 45 */
        7ULL,                 /* trivial */
        31337ULL,             /* small */
        0xDEADBEEFULL,        /* arbitrary */
        0x123456789ABCULL,    /* medium */
        0xFEDCBA987654ULL,    /* medium 2 */
        1ULL,                 /* k=1 (G itself) */
        0xAAAAAAAAAAAAULL     /* pattern */
    };
    int n_keys = 8;

    printf(" W=%u, N=%d pontos orbitais por chave\n\n", W, N);
    printf(" %-20s %8s %8s %8s  %s\n",
           "Chave", "k mod W", "chi2", "PeakBin", "Top-3 bins (count)");
    printf(" %-20s %8s %8s %8s  %s\n",
           "--------------------", "--------", "--------", "--------",
           "-------------------------------");

    /* Also collect ALL histograms to compare shapes */
    uint32_t all_hists[8][30] = {0};

    for(int ki=0; ki<n_keys; ki++){
        uint64_t k = keys[ki];
        Pt Q = ecmul64(G, k);

        uint32_t hist[30] = {0};
        Pt P = Q;
        for(int m=0; m<N; m++){
            uint64_t xv = u256_lo64(P.x);
            uint64_t yv = u256_lo64(P.y);
            uint32_t val = (uint32_t)((xv * yv) % W);
            hist[val]++;
            P = ecadd(P, Q);
        }

        /* Copy for comparison */
        for(int b=0;b<30;b++) all_hists[ki][b]=hist[b];

        /* Stats */
        double expected = (double)N/W;
        double chi2=0;
        double max_z=-999; int max_b=0;

        typedef struct{int b;uint32_t c;double z;}BZ;
        BZ ranked[30];
        for(int b=0;b<(int)W;b++){
            double d=hist[b]-expected;
            double z=d/sqrt(expected);
            chi2+=d*d/expected;
            ranked[b]={b,hist[b],z};
            if(z>max_z){max_z=z;max_b=b;}
        }
        /* Sort top 3 */
        for(int i=0;i<3;i++)
            for(int j=i+1;j<30;j++)
                if(ranked[j].z>ranked[i].z){BZ t=ranked[i];ranked[i]=ranked[j];ranked[j]=t;}

        printf(" 0x%014llX %8u %8.0f %8d  [%d]=%u(Z=%.1f) [%d]=%u(Z=%.1f) [%d]=%u(Z=%.1f)\n",
               k, (uint32_t)(k%W), chi2, max_b,
               ranked[0].b, ranked[0].c, ranked[0].z,
               ranked[1].b, ranked[1].c, ranked[1].z,
               ranked[2].b, ranked[2].c, ranked[2].z);
    }

    /* Compare histogram shapes: do all keys produce the SAME histogram? */
    printf("\n Comparando formas dos histogramas (correlacao entre chaves):\n");
    printf(" Se correlacao ~ 1.0 → vies ESTRUTURAL (independente de k)\n");
    printf(" Se correlacao ~ 0.0 → dependente de k\n\n");

    printf("       ");
    for(int j=0;j<n_keys;j++) printf("  key%d  ", j);
    printf("\n");

    for(int i=0;i<n_keys;i++){
        printf(" key%d  ", i);
        for(int j=0;j<n_keys;j++){
            /* Pearson correlation between hist shapes */
            double sx=0,sy=0,sxx=0,syy=0,sxy=0;
            for(int b=0;b<(int)W;b++){
                double x=all_hists[i][b], y=all_hists[j][b];
                sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;
            }
            double mx=sx/W,my=sy/W;
            double vx=sxx/W-mx*mx,vy=syy/W-my*my;
            double cov=sxy/W-mx*my;
            double r = (vx>0&&vy>0) ? cov/sqrt(vx*vy) : 0;
            printf(" %+.3f ", r);
        }
        printf("\n");
    }

    /* Print actual histogram for visual comparison */
    printf("\n Histograma (X*Y) mod 30 por chave:\n");
    printf(" bin:");
    for(int b=0;b<(int)W;b++) printf(" %5d", b);
    printf("\n");
    for(int ki=0;ki<n_keys;ki++){
        printf(" k%d: ", ki);
        for(int b=0;b<(int)W;b++) printf(" %5u", all_hists[ki][b]);
        printf("\n");
    }

    printf("\n [*] Controle concluido.\n");
    return 0;
}
