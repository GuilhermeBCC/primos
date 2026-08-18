/*
 * projecoes_exoticas.cu — CAMINHO B: TESTES DE ORDEM SUPERIOR
 * 1. Autocorrelacao lag-1: correlacao entre X_m e X_{m+1}
 * 2. Projecoes nao-lineares: f(X,Y) mod W
 * 3. Estatisticas k-pontos: tripletas (X_m, X_{m+1}, X_{m+2})
 *
 * nvcc -O3 -arch=sm_86 projecoes_exoticas.cu -o projecoes_exoticas.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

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
    printf(" CAMINHO B: PROJECOES EXOTICAS (Ordem Superior)\n");
    printf(" 1. Autocorrelacao lag-1  2. f(X,Y)  3. Tripletas\n");
    printf("================================================================\n\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;
    u256 y2=mmul(G.y,G.y);u256 x3=mmul(mmul(G.x,G.x),G.x);u256 sv={{7}};u256 rhs=madd(x3,sv);
    if(cmp256(&y2,&rhs)!=0){printf("FATAL: G bad\n");return 1;}

    uint64_t secret = 0x1018215c588fULL;
    Pt Q = ecmul64(G, secret);
    printf(" k = 0x%llX\n", secret);

    int N = 100000;
    uint32_t W = 30;
    uint32_t tgt = (uint32_t)(secret % W);
    printf(" W = %u | k mod W = %u | N = %d\n\n", W, tgt, N);

    /* Pre-compute all orbital points */
    uint32_t* Xmod = (uint32_t*)malloc(N*sizeof(uint32_t));
    uint32_t* Ymod = (uint32_t*)malloc(N*sizeof(uint32_t));
    uint64_t* Xlo  = (uint64_t*)malloc(N*sizeof(uint64_t));
    uint64_t* Ylo  = (uint64_t*)malloc(N*sizeof(uint64_t));

    printf(" Gerando %d pontos orbitais...\n", N); fflush(stdout);
    time_t t0=time(NULL);
    Pt P = Q;
    for(int m=0; m<N; m++){
        Xmod[m] = u256_mod(P.x, W);
        Ymod[m] = u256_mod(P.y, W);
        Xlo[m] = u256_lo64(P.x);
        Ylo[m] = u256_lo64(P.y);
        P = ecadd(P, Q);
        if((m+1)%25000==0){printf("   %d/%d\r",m+1,N);fflush(stdout);}
    }
    printf(" Pontos gerados em %.0fs.\n\n", difftime(time(NULL),t0));

    /* ================================================================
     * TESTE 1: AUTOCORRELACAO LAG-1
     * Correlacao de Pearson entre X_m e X_{m+1} (mod W)
     * + Histograma 2D (X_m, X_{m+1}) chi-squared
     * ================================================================ */
    printf("========== TESTE 1: AUTOCORRELACAO LAG-1 ==========\n");
    {
        double sum_x=0,sum_y=0,sum_xx=0,sum_yy=0,sum_xy=0;
        int pairs = N-1;
        uint32_t* hist2d = (uint32_t*)calloc(W*W, sizeof(uint32_t));

        for(int m=0; m<pairs; m++){
            double a = Xmod[m], b = Xmod[m+1];
            sum_x+=a; sum_y+=b; sum_xx+=a*a; sum_yy+=b*b; sum_xy+=a*b;
            hist2d[Xmod[m]*W + Xmod[m+1]]++;
        }
        double mx=sum_x/pairs, my=sum_y/pairs;
        double vx=sum_xx/pairs-mx*mx, vy=sum_yy/pairs-my*my;
        double cov=sum_xy/pairs-mx*my;
        double r_pearson = cov/sqrt(vx*vy);
        double t_stat = r_pearson * sqrt(pairs-2) / sqrt(1-r_pearson*r_pearson);

        printf("  Pearson r = %.6f (t-stat = %.2f, |t|>2 => significativo)\n", r_pearson, t_stat);

        /* Chi-squared do histograma 2D */
        double expected = (double)pairs / (W*W);
        double chi2=0;
        for(uint32_t i=0;i<W*W;i++){double d=hist2d[i]-expected;chi2+=d*d/expected;}
        uint32_t df2 = W*W-1;
        double z_chi2 = (chi2 - df2) / sqrt(2.0*df2);
        printf("  Chi2 2D: %.1f (df=%u, Z=%.2f)\n", chi2, df2, z_chi2);

        /* Conditional: dado X_m=tgt, distribuicao de X_{m+1} */
        printf("  Condicional: P(X_{m+1} | X_m = %u):\n", tgt);
        uint32_t cond_total = 0;
        for(uint32_t j=0;j<W;j++) cond_total += hist2d[tgt*W+j];
        if(cond_total>0){
            printf("    ");
            for(uint32_t j=0;j<W;j++){
                if(hist2d[tgt*W+j]>0)
                    printf("[%u]=%u(%.1f%%) ",j,hist2d[tgt*W+j],100.0*hist2d[tgt*W+j]/cond_total);
            }
            printf("\n    Total cond.: %u (esperado ~%d)\n", cond_total, pairs/W);
        }
        free(hist2d);
    }

    /* ================================================================
     * TESTE 2: PROJECOES NAO-LINEARES f(X,Y) mod W
     * ================================================================ */
    printf("\n========== TESTE 2: PROJECOES NAO-LINEARES ==========\n");
    {
        const char* proj_names[] = {
            "(X*Y) mod W",
            "(X+Y) mod W",
            "(X^2+Y^2) mod W",
            "(X xor Y) mod W",
            "(X*Y + X + Y) mod W"
        };
        int n_proj = 5;

        for(int pi=0; pi<n_proj; pi++){
            uint32_t* hist = (uint32_t*)calloc(W, sizeof(uint32_t));
            uint32_t tgt_proj = 0;

            for(int m=0; m<N; m++){
                uint64_t xv = Xlo[m], yv = Ylo[m];
                uint32_t val = 0;
                switch(pi){
                    case 0: val=(uint32_t)((xv*yv)%W); break;
                    case 1: val=(uint32_t)((xv+yv)%W); break;
                    case 2: val=(uint32_t)((xv*xv+yv*yv)%W); break;
                    case 3: val=(uint32_t)((xv^yv)%W); break;
                    case 4: val=(uint32_t)((xv*yv+xv+yv)%W); break;
                }
                hist[val]++;
            }

            /* Compute expected target for this projection using known key */
            Pt Q1 = ecmul64(G, secret);
            uint64_t qx = u256_lo64(Q1.x), qy = u256_lo64(Q1.y);
            switch(pi){
                case 0: tgt_proj=(uint32_t)((qx*qy)%W); break;
                case 1: tgt_proj=(uint32_t)((qx+qy)%W); break;
                case 2: tgt_proj=(uint32_t)((qx*qx+qy*qy)%W); break;
                case 3: tgt_proj=(uint32_t)((qx^qy)%W); break;
                case 4: tgt_proj=(uint32_t)((qx*qy+qx+qy)%W); break;
            }

            double expected = (double)N/W;
            double chi2=0, max_z=-999; int max_b=0;
            double tgt_z=0;
            for(uint32_t b=0;b<W;b++){
                double d=hist[b]-expected;
                double z=d/sqrt(expected);
                chi2+=d*d/expected;
                if(b==tgt_proj) tgt_z=z;
                if(z>max_z){max_z=z;max_b=b;}
            }

            printf("  %-25s chi2=%.1f tgt_bin=%u(Z=%.2f) max_bin=%d(Z=%.2f) %s\n",
                   proj_names[pi], chi2, tgt_proj, tgt_z, max_b, max_z,
                   (tgt_z > 3.0) ? "*** SIGNAL ***" : "noise");
            free(hist);
        }
    }

    /* ================================================================
     * TESTE 3: ESTATISTICAS K-PONTOS (Tripletas)
     * Hash: h = X_m*W^2 + X_{m+1}*W + X_{m+2}
     * Total de W^3 = 27000 bins, ~3.7 por bin com N=100K
     * Usar chi-squared e verificar se tripletas com k mod W sao anomalas
     * ================================================================ */
    printf("\n========== TESTE 3: ESTATISTICAS DE TRIPLETAS ==========\n");
    {
        int n_trips = N-2;
        uint32_t W3 = W*W*W; /* 27000 */
        uint32_t* hist3 = (uint32_t*)calloc(W3, sizeof(uint32_t));

        for(int m=0; m<n_trips; m++){
            uint32_t h = Xmod[m]*W*W + Xmod[m+1]*W + Xmod[m+2];
            hist3[h]++;
        }

        double expected3 = (double)n_trips / W3;
        double chi3=0;
        /* Count how many triples contain tgt in position 0, 1, or 2 */
        double sum_z_pos0=0, sum_z_pos1=0, sum_z_pos2=0;
        int cnt_pos0=0, cnt_pos1=0, cnt_pos2=0;
        double max_z3=-999; uint32_t max_h3=0;

        for(uint32_t h=0; h<W3; h++){
            double d=hist3[h]-expected3;
            double z=d/sqrt(expected3);
            chi3+=d*d/expected3;
            if(z>max_z3){max_z3=z;max_h3=h;}

            uint32_t a=h/(W*W), b=(h/W)%W, c=h%W;
            if(a==tgt){sum_z_pos0+=z;cnt_pos0++;}
            if(b==tgt){sum_z_pos1+=z;cnt_pos1++;}
            if(c==tgt){sum_z_pos2+=z;cnt_pos2++;}
        }

        double z_chi3 = (chi3 - (W3-1)) / sqrt(2.0*(W3-1));
        printf("  Tripletas (W^3=%u bins): chi2=%.1f Z_chi=%.2f\n", W3, chi3, z_chi3);
        printf("  Max tripleta: (%u,%u,%u) Z=%.2f\n",
               max_h3/(W*W), (max_h3/W)%W, max_h3%W, max_z3);
        printf("  Media Z das tripletas com tgt=%u:\n", tgt);
        printf("    pos[0]: avg_z=%.3f (sobre %d tripletas)\n", sum_z_pos0/cnt_pos0, cnt_pos0);
        printf("    pos[1]: avg_z=%.3f (sobre %d tripletas)\n", sum_z_pos1/cnt_pos1, cnt_pos1);
        printf("    pos[2]: avg_z=%.3f (sobre %d tripletas)\n", sum_z_pos2/cnt_pos2, cnt_pos2);

        /* Check: does knowing X_m=tgt predict ANYTHING about X_{m+1}, X_{m+2}? */
        /* Conditional entropy: H(X_{m+1},X_{m+2} | X_m=tgt) vs H uniform */
        uint32_t cond_total=0;
        double cond_entropy=0;
        for(uint32_t bc=0;bc<W*W;bc++){
            uint32_t h = tgt*W*W + bc;
            cond_total += hist3[h];
        }
        if(cond_total>0){
            for(uint32_t bc=0;bc<W*W;bc++){
                uint32_t h = tgt*W*W + bc;
                if(hist3[h]>0){
                    double p=(double)hist3[h]/cond_total;
                    cond_entropy -= p*log2(p);
                }
            }
            double max_entropy = log2((double)(W*W));
            printf("  Entropia condicional H(X_{m+1},X_{m+2}|X_m=%u):\n", tgt);
            printf("    H = %.3f bits (max = %.3f bits)\n", cond_entropy, max_entropy);
            printf("    Ratio H/Hmax = %.4f (1.0 = perfeitamente aleatorio)\n",
                   cond_entropy/max_entropy);
        }

        free(hist3);
    }

    /* ================================================================
     * TESTE 4: BITS DE BAIXA ORDEM (bit-level patterns)
     * Testa se os bits mais baixos de X carregam informacao sobre k
     * ================================================================ */
    printf("\n========== TESTE 4: BITS DE BAIXA ORDEM ==========\n");
    {
        /* For bits 0..15 of X, compute correlation with k mod 2^b */
        for(int nbits=1; nbits<=8; nbits++){
            uint32_t mask = (1u<<nbits)-1;
            uint32_t bins = 1u<<nbits;
            uint32_t tgt_bits = (uint32_t)(secret & mask);
            uint32_t* hist = (uint32_t*)calloc(bins, sizeof(uint32_t));

            for(int m=0;m<N;m++) hist[Xlo[m]&mask]++;

            double expected = (double)N/bins;
            double tgt_z = (hist[tgt_bits]-expected)/sqrt(expected);
            double max_z=-999; uint32_t max_b=0;
            for(uint32_t b=0;b<bins;b++){
                double z=(hist[b]-expected)/sqrt(expected);
                if(z>max_z){max_z=z;max_b=b;}
            }
            printf("  %d bits: tgt=0x%X Z=%.2f | max=0x%X Z=%.2f %s\n",
                   nbits, tgt_bits, tgt_z, max_b, max_z,
                   (tgt_z>3.0)?"***":"");
            free(hist);
        }
    }

    free(Xmod); free(Ymod); free(Xlo); free(Ylo);
    printf("\n [*] Todos os testes exoticos concluidos.\n");
    return 0;
}
