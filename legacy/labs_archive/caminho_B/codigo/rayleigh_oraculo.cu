/*
 * rayleigh_oraculo.cu — TESTE DE RAYLEIGH DO CAMINHO B
 * Projecao vetorial: acumula (cos theta, sin theta)
 * onde theta = 2*pi * (X_{m*Q} mod W) / W
 * Testa se ha direcionalidade (clustering circular) vs uniformidade
 *
 * ADICIONAL: DFT por frequencia — para cada canal r = 0..W-1:
 *   F(r) = sum_m exp(2*pi*i * r * X_m / W)
 *   Se |F(r)| >> sqrt(N), o canal r carrega sinal
 *
 * nvcc -O3 -arch=sm_86 rayleigh_oraculo.cu -o rayleigh_oraculo.exe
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
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;for(int j=0;j<8;j++){uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}m[i+8]=(uint32_t)c;}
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
        Pt i={{0},{0},1};return i;
    }
    u256 n=msub(B.y,A.y);u256 d=msub(B.x,A.x);d=minv(d);u256 l=mmul(n,d);u256 l2=mmul(l,l);u256 rx=msub(l2,A.x);rx=msub(rx,B.x);u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);Pt r={rx,ry,0};return r;
}
Pt ecmul64(Pt P,uint64_t k){Pt R={{0},{0},1};Pt Q=P;while(k>0){if(k&1)R=ecadd(R,Q);Q=ecadd(Q,Q);k>>=1;}return R;}

uint32_t u256_mod(u256 a,uint32_t m){uint64_t r=0;for(int i=7;i>=0;i--){r=((r<<32)|a.x[i])%m;}return(uint32_t)r;}

int main(){
    printf("================================================================\n");
    printf(" CAMINHO B: TESTE DE RAYLEIGH + DFT ESPECTRAL\n");
    printf(" Projecao vetorial (cos theta, sin theta)\n");
    printf("================================================================\n\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;
    u256 y2=mmul(G.y,G.y);u256 x3=mmul(mmul(G.x,G.x),G.x);u256 sv={{7}};u256 rhs=madd(x3,sv);
    if(cmp256(&y2,&rhs)!=0){printf("FATAL: G not on curve!\n");return 1;}
    printf(" [OK] G on curve.\n");

    uint64_t k = 0x1018215c588fULL; /* Puzzle 45 */
    Pt Q = ecmul64(G, k);
    printf(" [OK] k = 0x%llX\n", k);

    uint32_t W_vals[] = {30, 210, 2310};
    int n_W = 3;
    int N = 100000;

    for(int wi=0; wi<n_W; wi++){
        uint32_t W = W_vals[wi];
        uint32_t target = (uint32_t)(k % W);
        printf("\n======= W = %u | k mod W = %u | N = %d =======\n", W, target, N);
        fflush(stdout);

        /* ===== PARTE 1: RAYLEIGH GLOBAL ===== */
        /* Acumula (cos theta_m, sin theta_m) para theta_m = 2pi * (X_m mod W) / W */
        double Sx=0, Sy=0;
        Pt P = Q;
        time_t t0=time(NULL);

        /* Pre-allocate DFT accumulators for each frequency r = 0..W-1 */
        double* Fx = (double*)calloc(W, sizeof(double));
        double* Fy = (double*)calloc(W, sizeof(double));

        for(int m=1; m<=N; m++){
            uint32_t xmod = u256_mod(P.x, W);
            double theta = 2.0 * M_PI * xmod / W;
            double ct = cos(theta), st = sin(theta);

            /* Rayleigh global */
            Sx += ct; Sy += st;

            /* DFT por frequencia: F(r) += exp(2pi*i * r * xmod / W) */
            for(uint32_t r=0; r<W; r++){
                double phi = 2.0 * M_PI * ((uint64_t)r * xmod % W) / W;
                Fx[r] += cos(phi);
                Fy[r] += sin(phi);
            }

            P = ecadd(P, Q);

            if(m%20000==0){printf("    %d/%d...\r",m,N);fflush(stdout);}
        }
        time_t t1=time(NULL);

        double R = sqrt(Sx*Sx + Sy*Sy);
        double R_bar = R / N;
        double rayleigh_Z = (double)N * R_bar * R_bar;
        /* Under H0 (uniform), rayleigh_Z ~ chi2(2), mean=2 */
        /* p-value approx exp(-rayleigh_Z/2) for large N */
        double pval = exp(-rayleigh_Z / 2.0);

        printf("    Time: %.0fs\n", difftime(t1,t0));
        printf("    RAYLEIGH GLOBAL:\n");
        printf("      Sx=%.2f Sy=%.2f |S|=%.2f\n", Sx, Sy, R);
        printf("      R_bar = %.6f (expect ~1/sqrt(N) = %.6f)\n", R_bar, 1.0/sqrt(N));
        printf("      Rayleigh Z = %.2f (H0: chi2(2), mean=2)\n", rayleigh_Z);
        printf("      p-value ~ %.2e\n", pval);
        if(rayleigh_Z > 13.8) printf("      >>> SINAL SIGNIFICATIVO (p < 0.001)! <<<\n");
        else if(rayleigh_Z > 5.99) printf("      [?] Marginal (p < 0.05)\n");
        else printf("      [-] Consistente com ruido.\n");

        /* ===== PARTE 2: DFT POR FREQUENCIA ===== */
        printf("\n    DFT ESPECTRAL (|F(r)| por canal):\n");
        printf("      Esperado |F(r)| ~ sqrt(N) = %.1f\n", sqrt((double)N));

        /* Find top channels and specifically the target */
        double target_mag = sqrt(Fx[target]*Fx[target]+Fy[target]*Fy[target]);
        double target_z_dft = (target_mag - sqrt((double)N*0.5)) / sqrt((double)N*0.25);

        /* Normalized: |F(r)|^2 / N follows approximately Exp(1) under H0 */
        printf("      TARGET chan %u: |F|=%.1f, |F|^2/N=%.2f (H0: ~Exp(1), mean=1)\n",
               target, target_mag, target_mag*target_mag/N);

        /* Find top 10 channels by |F(r)| */
        typedef struct{uint32_t r;double mag;}CM;
        CM* all = (CM*)malloc(W*sizeof(CM));
        for(uint32_t r=0;r<W;r++){
            all[r].r=r;
            all[r].mag=sqrt(Fx[r]*Fx[r]+Fy[r]*Fy[r]);
        }
        /* Simple selection sort for top 10 */
        for(int t=0;t<10&&t<(int)W;t++){
            for(uint32_t j=t+1;j<W;j++){if(all[j].mag>all[t].mag){CM tmp=all[t];all[t]=all[j];all[j]=tmp;}}
            printf("      #%d: chan %u |F|=%.1f |F|^2/N=%.2f%s\n",
                   t+1, all[t].r, all[t].mag, all[t].mag*all[t].mag/N,
                   all[t].r==target?" *** TARGET ***":"");
        }

        /* Where does target rank? */
        int target_rank = 1;
        for(uint32_t r=0;r<W;r++){
            if(sqrt(Fx[r]*Fx[r]+Fy[r]*Fy[r]) > target_mag) target_rank++;
        }
        printf("      Target chan %u ranks #%d out of %u\n", target, target_rank, W);

        /* Bonferroni: for W channels, expect max |F|^2/N ~ ln(W) */
        double expected_max = log((double)W);
        printf("      Expected max |F|^2/N under H0 ~ ln(W) = %.1f\n", expected_max);
        printf("      Actual max |F|^2/N = %.2f\n", all[0].mag*all[0].mag/N);

        free(Fx); free(Fy); free(all);
    }

    printf("\n [*] Analise Rayleigh completa.\n");
    return 0;
}
