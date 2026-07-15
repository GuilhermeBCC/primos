/*
 * analise_oraculo.cu — TESTE RIGOROSO DO CAMINHO B
 * Hipotese: X_{m*Q} mod W contem informacao sobre k mod W
 * Teste: chi-squared + Z-score do bin-alvo para multiplas chaves
 * Compilar: nvcc -O3 -arch=sm_86 analise_oraculo.cu -o analise_oraculo.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

struct u256 { uint32_t x[8]; };
struct Pt { u256 x, y; int inf; };

int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}
u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p)>=0){uint32_t b2;r=sub256(r,p,&b2);}return r;
}
u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p,&c);}return r;
}
u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;
        for(int j=0;j<8;j++){uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}
        m[i+8]=(uint32_t)c;}
    uint32_t t[8]; for(int i=0;i<8;i++) t[i]=m[i];
    uint64_t c=0;
    for(int i=0;i<8;i++){uint64_t p=t[i]+(uint64_t)m[i+8]*977ULL+c;t[i]=(uint32_t)p;c=(p>>32)+m[i+8];}
    uint64_t p2=t[0]+c*977ULL;t[0]=(uint32_t)p2;uint64_t c2=(p2>>32)+c;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    p2=t[0]+c2*977ULL;t[0]=(uint32_t)p2;c2=(p2>>32)+c2;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    u256 r; for(int i=0;i<8;i++) r.x[i]=t[i];
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p)>=0){uint32_t bo;r=sub256(r,p,&bo);}return r;
}
u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

Pt ecadd(Pt A,Pt B){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        if(cmp256(&A.y,&B.y)==0){
            u256 z={0};if(cmp256(&A.y,&z)==0){Pt i={z,z,1};return i;}
            u256 n=mmul(A.x,A.x);u256 th={{3,0,0,0,0,0,0,0}};n=mmul(n,th);
            u256 tw={{2,0,0,0,0,0,0,0}};u256 d=mmul(A.y,tw);d=minv(d);
            u256 l=mmul(n,d);u256 l2=mmul(l,l);
            u256 rx=msub(l2,A.x);rx=msub(rx,A.x);
            u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
            Pt r={rx,ry,0};return r;
        }Pt i={{0},{0},1};return i;
    }
    u256 n=msub(B.y,A.y);u256 d=msub(B.x,A.x);d=minv(d);
    u256 l=mmul(n,d);u256 l2=mmul(l,l);
    u256 rx=msub(l2,A.x);rx=msub(rx,B.x);
    u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
    Pt r={rx,ry,0};return r;
}
Pt ecmul64(Pt P, uint64_t k){
    Pt R={{0},{0},1}; Pt Q=P;
    while(k>0){if(k&1)R=ecadd(R,Q);Q=ecadd(Q,Q);k>>=1;}
    return R;
}

/* u256 mod small integer */
uint32_t u256_mod(u256 a, uint32_t m) {
    uint64_t r = 0;
    for(int i=7; i>=0; i--) { r = ((r << 32) | a.x[i]) % m; }
    return (uint32_t)r;
}

int main(){
    printf("================================================================\n");
    printf(" CAMINHO B: TESTE RIGOROSO DO ORACULO ESPECTRAL\n");
    printf(" Hipotese: X_{m*Q} mod W revela k mod W\n");
    printf("================================================================\n\n");

    /* CORRECT secp256k1 G (V56 fix) */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    /* Verify G on curve */
    u256 y2=mmul(G.y,G.y); u256 x3=mmul(mmul(G.x,G.x),G.x);
    u256 seven={{7,0,0,0,0,0,0,0}}; u256 rhs=madd(x3,seven);
    if(cmp256(&y2,&rhs)!=0){printf("FATAL: G not on curve!\n");return 1;}
    printf(" [OK] G verified on curve.\n");

    /* Test keys: known private keys for validation */
    uint64_t test_keys[] = {
        0x1018215c588fULL      /* Puzzle 45 — known, fits in 64 bits */
    };
    const char* key_names[] = {"Puzzle45"};
    int num_keys = 1;

    /* Test with multiple primorial moduli */
    uint32_t W_values[] = {30, 210, 2310, 30030};
    int num_W = 4;

    int N_orbits = 50000; /* 50K orbital points per test */

    for(int ki = 0; ki < num_keys; ki++) {
        uint64_t k = test_keys[ki];
        Pt Q = ecmul64(G, k);

        /* Verify Q on curve */
        y2=mmul(Q.y,Q.y); x3=mmul(mmul(Q.x,Q.x),Q.x); rhs=madd(x3,seven);
        if(cmp256(&y2,&rhs)!=0){printf("FATAL: Q not on curve!\n");return 1;}

        printf("\n=== KEY: %s (k=0x%llx) ===\n", key_names[ki], k);

        for(int wi = 0; wi < num_W; wi++) {
            uint32_t W = W_values[wi];
            uint32_t target_bin = (uint32_t)(k % W);

            /* Allocate histogram */
            uint32_t* hist = (uint32_t*)calloc(W, sizeof(uint32_t));

            printf("\n  W = %u | target bin (k mod W) = %u | N = %d\n", W, target_bin, N_orbits);
            fflush(stdout);

            /* Generate orbital points: P_m = m*Q for m=1..N */
            Pt P = Q; /* P starts at 1*Q */
            time_t t0 = time(NULL);

            for(int m = 1; m <= N_orbits; m++) {
                uint32_t bin = u256_mod(P.x, W);
                hist[bin]++;
                P = ecadd(P, Q); /* P = (m+1)*Q */

                if(m % 10000 == 0) {
                    printf("    %d/%d orbits...\r", m, N_orbits);
                    fflush(stdout);
                }
            }

            time_t t1 = time(NULL);
            double elapsed = difftime(t1, t0);

            /* Statistical analysis */
            double expected = (double)N_orbits / W;
            double chi2 = 0;
            double max_z = -999; int max_z_bin = 0;
            double target_z = 0;

            for(uint32_t b = 0; b < W; b++) {
                double diff = hist[b] - expected;
                double z = diff / sqrt(expected);
                chi2 += (diff * diff) / expected;

                if(b == target_bin) target_z = z;
                if(z > max_z) { max_z = z; max_z_bin = b; }
            }

            /* Bonferroni threshold for W comparisons at alpha=0.05 */
            double bonferroni_z = 3.0 + 0.5 * log10((double)W);

            printf("    Time: %.0fs | Expected/bin: %.1f\n", elapsed, expected);
            printf("    TARGET BIN %u: count=%u Z=%.2f\n", target_bin, hist[target_bin], target_z);
            printf("    MAX Z BIN %d: count=%u Z=%.2f\n", max_z_bin, hist[max_z_bin], max_z);
            printf("    Chi-squared: %.1f (df=%u, expected~%u)\n", chi2, W-1, W-1);
            printf("    Bonferroni threshold: Z > %.1f\n", bonferroni_z);

            if(target_z > bonferroni_z) {
                printf("    >>> SIGNAL DETECTED! Target bin exceeds Bonferroni threshold! <<<\n");
            } else if(target_z > 2.0) {
                printf("    [?] Marginal signal (Z>2 but below Bonferroni)\n");
            } else {
                printf("    [-] No signal: target bin is consistent with noise.\n");
            }

            /* Show top 5 bins */
            printf("    Top-5 bins by Z-score:\n");
            for(int top=0; top<5; top++) {
                double best_z = -999; int best_b = 0;
                for(uint32_t b=0; b<W; b++) {
                    double z = (hist[b] - expected) / sqrt(expected);
                    if(z > best_z) {
                        int skip=0;
                        for(int t2=0;t2<top;t2++) { /* crude dedup */ }
                        best_z = z; best_b = b;
                    }
                }
                printf("      bin %d: %u (Z=%.2f)%s\n", best_b, hist[best_b], best_z,
                       best_b==(int)target_bin ? " *** TARGET ***" : "");
                hist[best_b] = (uint32_t)expected; /* zero out for next iteration */
            }

            free(hist);
        }
    }

    printf("\n [*] Analise completa.\n");
    return 0;
}
