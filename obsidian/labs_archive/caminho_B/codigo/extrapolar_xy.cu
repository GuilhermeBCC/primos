/*
 * extrapolar_xy.cu — EXTRAPOLAÇÃO DO VIÉS (X·Y) mod W
 * 
 * Investiga:
 * 1. Decompor o viés por primo: mod 2, mod 3, mod 5, mod 7, mod 11...
 * 2. Produtos de ordem superior: X^a · Y^b mod W
 * 3. Remover componente estrutural e analisar RESÍDUO
 * 4. Testar se o resíduo depende de k
 *
 * nvcc -O3 -arch=sm_86 extrapolar_xy.cu -o extrapolar_xy.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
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
uint32_t u256_mod(u256 a,uint32_t m){uint64_t r=0;for(int i=7;i>=0;i--){r=((r<<32)|a.x[i])%m;}return(uint32_t)r;}
uint64_t u256_lo64(u256 a){return((uint64_t)a.x[1]<<32)|a.x[0];}

int main(){
    printf("================================================================\n");
    printf(" EXTRAPOLACAO DO VIES (X*Y) mod W\n");
    printf("================================================================\n\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    int N = 50000;
    uint64_t keys[] = {0x1018215c588fULL, 31337ULL, 0xDEADBEEFULL, 1ULL};
    int n_keys = 4;

    /* Pre-generate orbital data for each key */
    uint32_t** xm = (uint32_t**)malloc(n_keys*sizeof(uint32_t*));
    uint32_t** ym = (uint32_t**)malloc(n_keys*sizeof(uint32_t*));
    for(int ki=0;ki<n_keys;ki++){
        xm[ki]=(uint32_t*)malloc(N*sizeof(uint32_t));
        ym[ki]=(uint32_t*)malloc(N*sizeof(uint32_t));
    }

    printf(" Gerando orbitas para %d chaves x %d pontos...\n", n_keys, N);
    for(int ki=0;ki<n_keys;ki++){
        Pt Q=ecmul64(G,keys[ki]);
        Pt P=Q;
        for(int m=0;m<N;m++){
            /* Store full 256-bit mod result for accuracy */
            xm[ki][m]=u256_mod(P.x,30030); /* max primorial we test */
            ym[ki][m]=u256_mod(P.y,30030);
            P=ecadd(P,Q);
        }
        printf("   key%d done\n",ki);
    }

    /* ================================================================
     * PARTE 1: Decomposição por primo individual
     * ================================================================ */
    printf("\n======== PARTE 1: VIES (X*Y) mod p POR PRIMO ========\n");
    printf(" Qual primo contribui para o vies?\n\n");

    int primos[] = {2,3,5,7,11,13,17,19,23,29,31,37,41,43};
    int n_primos = 14;

    printf(" %5s | %8s | %40s | %s\n", "primo", "chi2", "histograma", "key-dep?");
    printf(" %5s-+-%8s-+-%40s-+-%s\n", "-----", "--------", "----------------------------------------", "--------");

    for(int pi=0;pi<n_primos;pi++){
        int p = primos[pi];

        /* Test with key 0 */
        uint32_t* hist = (uint32_t*)calloc(p, sizeof(uint32_t));
        for(int m=0;m<N;m++){
            uint64_t xv=xm[0][m], yv=ym[0][m];
            hist[(xv*yv)%p]++;
        }
        double exp=(double)N/p;
        double chi2=0;
        for(int b=0;b<p;b++){double d=hist[b]-exp;chi2+=d*d/exp;}

        /* Check key-dependence: correlation between key0 and key1 */
        uint32_t* hist2=(uint32_t*)calloc(p,sizeof(uint32_t));
        for(int m=0;m<N;m++){
            uint64_t xv=xm[1][m],yv=ym[1][m];
            hist2[(xv*yv)%p]++;
        }
        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int b=0;b<p;b++){
            double x=hist[b],y=hist2[b];
            sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;
        }
        double mx2=sx/p,my2=sy/p,vx=sxx/p-mx2*mx2,vy=syy/p-my2*my2;
        double cov=sxy/p-mx2*my2;
        double corr=(vx>0&&vy>0)?cov/sqrt(vx*vy):0;

        /* Print mini histogram */
        char hbuf[200]="";
        int hlen=0;
        for(int b=0;b<p&&hlen<180;b++){
            hlen+=sprintf(hbuf+hlen,"%u ",hist[b]);
        }

        printf(" %5d | %8.0f | %-40s | r=%.3f\n", p, chi2, hbuf, corr);
        free(hist); free(hist2);
    }

    /* ================================================================
     * PARTE 2: Produtos de ordem superior X^a · Y^b mod W
     * ================================================================ */
    printf("\n======== PARTE 2: PRODUTOS X^a * Y^b mod 30 ========\n");
    printf(" Quais combinacoes (a,b) geram vies?\n\n");

    int W=30;
    struct AB{int a,b;const char*nm;};
    AB combos[] = {
        {1,0,"X mod 30"},
        {0,1,"Y mod 30"},
        {1,1,"X*Y mod 30"},
        {2,1,"X^2*Y mod 30"},
        {1,2,"X*Y^2 mod 30"},
        {2,2,"X^2*Y^2 mod 30"},
        {3,1,"X^3*Y mod 30"},
        {1,3,"X*Y^3 mod 30"},
        {3,0,"X^3 mod 30"},
        {0,3,"Y^3 mod 30"},
        {2,0,"X^2 mod 30"},
        {0,2,"Y^2 mod 30"},
    };
    int n_combos=12;

    printf(" %-18s | %8s | %8s | %s\n", "f(X,Y)", "chi2_k0", "chi2_k1", "corr(k0,k1)");
    printf(" %-18s-+-%8s-+-%8s-+-%s\n", "------------------","--------","--------","-----------");

    for(int ci=0;ci<n_combos;ci++){
        int a=combos[ci].a, b=combos[ci].b;
        uint32_t h0[30]={0}, h1[30]={0};

        for(int m=0;m<N;m++){
            uint64_t xv0=xm[0][m]%W, yv0=ym[0][m]%W;
            uint64_t xv1=xm[1][m]%W, yv1=ym[1][m]%W;

            /* Compute X^a * Y^b mod W */
            uint64_t v0=1, v1=1;
            for(int i=0;i<a;i++){v0=(v0*xv0)%W; v1=(v1*xv1)%W;}
            for(int i=0;i<b;i++){v0=(v0*yv0)%W; v1=(v1*yv1)%W;}
            h0[v0]++; h1[v1]++;
        }

        double exp=(double)N/W;
        double c0=0,c1=0;
        for(int j=0;j<W;j++){double d0=h0[j]-exp;c0+=d0*d0/exp;double d1=h1[j]-exp;c1+=d1*d1/exp;}

        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int j=0;j<W;j++){double x=h0[j],y=h1[j];sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;}
        double mx2=sx/W,my2=sy/W,vx=sxx/W-mx2*mx2,vy=syy/W-my2*my2;
        double cov=sxy/W-mx2*my2;
        double corr=(vx>0&&vy>0)?cov/sqrt(vx*vy):0;

        printf(" %-18s | %8.0f | %8.0f | %+.4f %s\n",
               combos[ci].nm, c0, c1, corr,
               (c0>100&&fabs(corr)<0.5)?"*** KEY-DEP? ***":
               (c0>100?"STRUCT":"uniform"));
    }

    /* ================================================================
     * PARTE 3: Y^2 mod W vs (X^3+7) mod W — verificar a relação algébrica
     * ================================================================ */
    printf("\n======== PARTE 3: VERIFICACAO ALGEBRICA ========\n");
    printf(" Y^2 = X^3 + 7 na curva. Impacto no vies?\n\n");

    /* On the curve, Y² ≡ X³+7 (mod p). When we reduce mod W:
     * Y² mod W ≡ (X³+7) mod W ONLY IF W divides p (it doesn't!)
     * So Y² mod W ≠ (X³+7) mod W in general.
     * But Y² mod W has specific distribution because Y² is always a QR mod p */

    printf(" Distribuicao de Y^2 mod W (deve ser enviesada para QR):\n");
    for(int wi=0;wi<3;wi++){
        int Wt[]={2,3,5};
        int w=Wt[wi];
        uint32_t hist_y2[64]={0}, hist_x3p7[64]={0};
        for(int m=0;m<N;m++){
            uint64_t yv=ym[0][m]%w;
            uint64_t xv=xm[0][m]%w;
            hist_y2[(yv*yv)%w]++;
            hist_x3p7[(xv*xv%w*xv%w+7)%w]++;
        }
        printf("   mod %d: Y^2 mod %d = [", w, w);
        for(int b=0;b<w;b++) printf("%u%s",hist_y2[b],b<w-1?",":"");
        printf("]  (X^3+7) mod %d = [", w);
        for(int b=0;b<w;b++) printf("%u%s",hist_x3p7[b],b<w-1?",":"");
        printf("]\n");
    }

    /* ================================================================
     * PARTE 4: RESIDUO — subtrair componente estrutural, buscar sinal de k
     * ================================================================ */
    printf("\n======== PARTE 4: ANALISE DE RESIDUO ========\n");
    printf(" Calcula media estrutural (sobre 4 chaves) e verifica se\n");
    printf(" o desvio individual correlaciona com k mod W\n\n");

    /* Compute structural template: average histogram over all keys */
    double tmpl[30]={0};
    double key_hists[4][30]={0};

    for(int ki=0;ki<n_keys;ki++){
        for(int m=0;m<N;m++){
            uint64_t xv=xm[ki][m]%W, yv=ym[ki][m]%W;
            uint32_t v=(uint32_t)((xv*yv)%W);
            key_hists[ki][v]++;
        }
        for(int b=0;b<W;b++) tmpl[b]+=key_hists[ki][b];
    }
    for(int b=0;b<W;b++) tmpl[b]/=n_keys;

    printf(" Template estrutural (media sobre 4 chaves):\n ");
    for(int b=0;b<W;b++) printf(" %5.0f", tmpl[b]);
    printf("\n\n");

    /* For each key, compute residual = hist - template */
    printf(" Residuo por chave (hist - template):\n");
    for(int ki=0;ki<n_keys;ki++){
        printf(" k%d(mod%d=%2llu):", ki, W, keys[ki]%W);
        double res_norm=0;
        for(int b=0;b<W;b++){
            double r = key_hists[ki][b] - tmpl[b];
            res_norm += r*r;
        }
        printf(" |residuo|=%.1f", sqrt(res_norm));

        /* Does the residual peak at k mod W? */
        double max_r=-999; int max_b=-1;
        double tgt_r=0;
        int tgt_b=(int)(keys[ki]%W);
        for(int b=0;b<W;b++){
            double r=key_hists[ki][b]-tmpl[b];
            if(r>max_r){max_r=r;max_b=b;}
            if(b==tgt_b)tgt_r=r;
        }
        printf(" | peak_bin=%d(r=%.1f) | tgt_bin=%d(r=%.1f) %s\n",
               max_b, max_r, tgt_b, tgt_r,
               (max_b==tgt_b)?"*** MATCH ***":"");
    }

    /* ================================================================
     * PARTE 5: PROJECOES EXOTICAS COM Y^2 = X^3+7
     * Usar a relação algébrica diretamente
     * ================================================================ */
    printf("\n======== PARTE 5: FUNCOES QUE EXPLORAM Y^2=X^3+7 ========\n");

    struct Proj{const char*nm;int id;};
    Proj projs[]={
        {"(X^3+7-Y^2) mod W",0},  /* Should be ≡0 mod p but NOT mod W */
        {"(X^3+7) mod W",1},
        {"Y^2 mod W",2},
        {"(X^3+7-Y^2)^2 mod W",3},
        {"(X*Y^2) mod W",4},
        {"(X^3*Y) mod W",5},
    };
    int n_projs=6;

    printf(" %-25s | %8s | %8s | %s\n","Projecao","chi2_k0","chi2_k1","corr");
    printf(" %-25s-+-%8s-+-%8s-+-%s\n","-------------------------","--------","--------","--------");

    for(int pi=0;pi<n_projs;pi++){
        uint32_t h0[30]={0},h1[30]={0};
        for(int m=0;m<N;m++){
            for(int ki2=0;ki2<2;ki2++){
                uint64_t xv=xm[ki2][m]%W, yv=ym[ki2][m]%W;
                uint32_t v=0;
                switch(projs[pi].id){
                    case 0: v=(uint32_t)((xv*xv%W*xv%W+7+W-yv*yv%W)%W);break;
                    case 1: v=(uint32_t)((xv*xv%W*xv%W+7)%W);break;
                    case 2: v=(uint32_t)((yv*yv)%W);break;
                    case 3:{uint32_t d=(uint32_t)((xv*xv%W*xv%W+7+W-yv*yv%W)%W);v=(d*d)%W;break;}
                    case 4: v=(uint32_t)((xv*yv%W*yv)%W);break;
                    case 5: v=(uint32_t)((xv*xv%W*xv%W*yv)%W);break;
                }
                if(ki2==0)h0[v]++;else h1[v]++;
            }
        }
        double exp=(double)N/W;
        double c0=0,c1=0;
        for(int j=0;j<W;j++){double d0=h0[j]-exp;c0+=d0*d0/exp;double d1=h1[j]-exp;c1+=d1*d1/exp;}
        double sx=0,sy=0,sxx=0,syy=0,sxy=0;
        for(int j=0;j<W;j++){double x=h0[j],y=h1[j];sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;}
        double mx2=sx/W,my2=sy/W,vx=sxx/W-mx2*mx2,vy=syy/W-my2*my2;
        double cov=sxy/W-mx2*my2;
        double corr=(vx>0&&vy>0)?cov/sqrt(vx*vy):0;
        printf(" %-25s | %8.0f | %8.0f | %+.4f %s\n",
               projs[pi].nm, c0, c1, corr,
               (c0>100&&fabs(corr)<0.5)?"*** KEY-DEP? ***":
               (c0>100?"STRUCT":"unif"));
    }

    for(int ki=0;ki<n_keys;ki++){free(xm[ki]);free(ym[ki]);}
    free(xm);free(ym);
    printf("\n [*] Extrapolacao completa.\n");
    return 0;
}
