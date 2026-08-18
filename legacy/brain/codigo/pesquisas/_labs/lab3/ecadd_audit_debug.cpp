/*
 * ecadd_audit_debug.cpp - Debugging exactly why step 334 diverges.
 */
#include <stdio.h>
#include <stdint.h>
#include <string.h>

struct u256 { uint32_t x[8]; };

static const u256 P_C = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                          0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};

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
u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    if(bo){uint32_t c;r=add256(r,P_C,&c);}return r;
}
u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;for(int j=0;j<8;j++){
        uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}m[i+8]=(uint32_t)c;}
    uint64_t K=0x1000003D1ULL;uint32_t t[8];for(int i=0;i<8;i++)t[i]=m[i];
    uint64_t c=0;for(int i=0;i<8;i++){uint64_t p=t[i]+(uint64_t)m[i+8]*K+c;t[i]=(uint32_t)p;c=p>>32;}
    uint64_t p2=t[0]+c*K;t[0]=(uint32_t)p2;c=p2>>32;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c;t[i]=(uint32_t)p3;c=p3>>32;}
    p2=t[0]+c*K;t[0]=(uint32_t)p2;c=p2>>32;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c;t[i]=(uint32_t)p3;c=p3>>32;}
    u256 r;for(int i=0;i<8;i++)r.x[i]=t[i];
    if(cmp256(&r,&P_C)>=0){uint32_t bo;r=sub256(r,P_C,&bo);}return r;
}
u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

void print256(const char* name, u256 v){
    printf("%s = %08x%08x%08x%08x%08x%08x%08x%08x\n", name,
           v.x[7],v.x[6],v.x[5],v.x[4],v.x[3],v.x[2],v.x[1],v.x[0]);
}

struct Pt{u256 x,y;int inf;};

Pt ecadd_debug(Pt A,Pt B, int debug){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        // Double
        return A; // Simplified
    }
    u256 n=msub(B.y,A.y);
    u256 d=msub(B.x,A.x);
    u256 inv_d=minv(d);
    u256 l=mmul(n,inv_d);
    u256 l2=mmul(l,l);
    u256 rx=msub(l2,A.x);rx=msub(rx,B.x);
    u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
    Pt r={rx,ry,0};

    if(debug){
        print256("  A.x", A.x);
        print256("  A.y", A.y);
        print256("  B.x", B.x);
        print256("  B.y", B.y);
        print256("  n", n);
        print256("  d", d);
        print256("  inv_d", inv_d);
        print256("  l", l);
        print256("  rx", rx);
        print256("  ry", ry);
    }
    return r;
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
Pt ecmul(Pt P,uint64_t klo,uint64_t khi){
    Pt R={{0},{0},1};Pt Q=P;uint64_t k[2]={klo,khi};
    for(int w=0;w<2;w++){uint64_t t=k[w];
    for(int i=0;i<64;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}return R;
}

int main() {
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    Pt B = ecmul(G, 1, 0); 
    Pt D = ecmul(G, 1024, 0);

    for(int k = 1; k <= 334; k++) {
        if (k == 334) {
            printf("DEBUGGING STEP 334:\n");
            B = ecadd_debug(B, D, 1);
            
            uint64_t current_i = 1 + (uint64_t)k * 1024;
            Pt verify = ecmul(G, current_i, 0);
            printf("\nEXPECTED RESULTS (from ecmul direct):\n");
            print256("  rx", verify.x);
            print256("  ry", verify.y);
        } else {
            B = ecadd(B, D);
        }
    }

    return 0;
}
