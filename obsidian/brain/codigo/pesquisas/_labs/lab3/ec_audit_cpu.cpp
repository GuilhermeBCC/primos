/*
 * ec_audit.cu - Surgical audit of EC math used in V30/V31
 * Tests: mmul, minv, ecadd, ecmul, BSGS hash logic
 */
#include <stdio.h>
#include <stdint.h>

struct u256 { uint32_t x[8]; };

/* P = 2^256 - 2^32 - 977 (secp256k1 prime) */
/* Not using __constant__ since audit runs on CPU */

/* --- 256-bit arithmetic (same as V31) --- */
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
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p_c)>=0){uint32_t b2;r=sub256(r,p_c,&b2);}return r;
}
u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p_c,&c);}return r;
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
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p_c)>=0){uint32_t bo;r=sub256(r,p_c,&bo);}return r;
}
u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

struct Pt{u256 x,y;int inf;};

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
Pt ecneg(Pt P){
    if(P.inf)return P;
    u256 z={0}; Pt R = P; R.y = msub(z, P.y); return R;
}
Pt ecmul(Pt P,uint64_t klo,uint64_t khi){
    Pt R={{0},{0},1};Pt Q=P;uint64_t k[2]={klo,khi};
    for(int w=0;w<2;w++){uint64_t t=k[w];
    for(int i=0;i<64;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}return R;
}

void print256(const char* name, u256 v){
    printf("  %s = %08x%08x%08x%08x%08x%08x%08x%08x\n", name,
           v.x[7],v.x[6],v.x[5],v.x[4],v.x[3],v.x[2],v.x[1],v.x[0]);
}

int main(){
    printf("=== EC MATH AUDIT ===\n\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    Pt Q;
    Q.x={{0xdd74cbdd,0x7a6b7282,0x38feed5b,0x5befe229,0x58617dc4,0xf5a4a030,0x4e9f92d2,0x4ee2be2d}};
    Q.y={{0xe2eb2238,0xf4cf8e72,0x259b9bab,0x2a3d1902,0x59c29747,0x418e5164,0x62f21c90,0x7b4c61e9}};
    Q.inf=0;

    uint64_t key_lo = 0x832ed74f2b5e35eeULL;
    uint64_t key_hi = 0x2ULL;

    /* TEST 1: Verify key*G == Q */
    printf("[TEST 1] key*G == Q_pub?\n");
    Pt R = ecmul(G, key_lo, key_hi);
    int t1 = (cmp256(&R.x,&Q.x)==0 && cmp256(&R.y,&Q.y)==0);
    printf("  Result: %s\n", t1 ? "PASS" : "FAIL");
    if(!t1){print256("got.x",R.x);print256("exp.x",Q.x);print256("got.y",R.y);print256("exp.y",Q.y);}

    /* TEST 2: Verify 2*G */
    printf("\n[TEST 2] 2*G (point doubling)\n");
    Pt G2 = ecadd(G, G);
    Pt G2b = ecmul(G, 2, 0);
    int t2 = (cmp256(&G2.x,&G2b.x)==0 && cmp256(&G2.y,&G2b.y)==0);
    printf("  ecadd(G,G) == ecmul(G,2): %s\n", t2 ? "PASS" : "FAIL");
    // Known 2*G:
    u256 G2x_exp = {{0xE5C57D02,0x9680241A,0x206DA23E,0x30B0F09C,0x4DF28D18,0xDE258FEF,0xA3819167,0xC6047F94}};
    int t2b = (cmp256(&G2.x,&G2x_exp)==0);
    printf("  2*G.x matches known: %s\n", t2b ? "PASS" : "FAIL");
    if(!t2b){print256("got",G2.x);print256("exp",G2x_exp);}

    /* TEST 3: Verify 3*G */
    printf("\n[TEST 3] 3*G\n");
    Pt G3 = ecmul(G, 3, 0);
    u256 G3x_exp = {{0x34C0FE5C,0x7F0C2A4F,0x4A9C8AFB,0xB7A12C65,0x50F60898,0xAF02CDF7,0x20E86E45,0xF9308A01}};
    int t3 = (cmp256(&G3.x,&G3x_exp)==0);
    printf("  3*G.x matches known: %s\n", t3 ? "PASS" : "FAIL");
    if(!t3){print256("got",G3.x);print256("exp",G3x_exp);}

    /* TEST 4: mmul identity and basic */
    printf("\n[TEST 4] mmul basics\n");
    u256 one={{1,0,0,0,0,0,0,0}};
    u256 two={{2,0,0,0,0,0,0,0}};
    u256 r1 = mmul(G.x, one);
    printf("  G.x * 1 == G.x: %s\n", cmp256(&r1,&G.x)==0 ? "PASS" : "FAIL");
    u256 r2 = mmul(one, one);
    printf("  1 * 1 == 1: %s\n", cmp256(&r2,&one)==0 ? "PASS" : "FAIL");

    /* TEST 5: minv */
    printf("\n[TEST 5] minv\n");
    u256 inv_gx = minv(G.x);
    u256 check = mmul(G.x, inv_gx);
    printf("  G.x * inv(G.x) == 1: %s\n", cmp256(&check,&one)==0 ? "PASS" : "FAIL");

    /* TEST 6: BSGS offset calculation */
    printf("\n[TEST 6] BSGS offset k = key - 2^65\n");
    // key = key_hi * 2^64 + key_lo = 0x2 * 2^64 + 0x832ed74f2b5e35ee
    // 2^65 = 0x2 * 2^64
    // k = key - 2^65 = key_lo = 0x832ed74f2b5e35ee
    uint64_t k_offset = key_lo;  // since key_hi == 2 and 2^65 hi is also 2
    printf("  k = 0x%llx = %llu\n", k_offset, k_offset);

    // BSGS: k = i + j * M, M = 2^28
    uint64_t M = 268435456ULL; // 2^28
    uint64_t j_expected = k_offset / M;
    uint64_t i_expected = k_offset % M;
    // But BSGS baby steps are 1-indexed (i from 1 to M)
    // If i_expected == 0, then i = M, j = j_expected - 1
    if(i_expected == 0) { i_expected = M; j_expected--; }
    printf("  Expected: i=%llu, j=%llu\n", i_expected, j_expected);
    printf("  Verify: i + j*M = %llu (should be %llu)\n", i_expected + j_expected * M, k_offset);

    // Check if j < J_TOTAL (2^37)
    uint64_t J_TOTAL = 1ULL << 37;
    printf("  j=%llu < J_TOTAL=%llu: %s\n", j_expected, J_TOTAL, j_expected < J_TOTAL ? "IN RANGE" : "OUT OF RANGE!");

    /* TEST 7: Verify Q_target = Q - 2^65*G = k*G */
    printf("\n[TEST 7] Q_target = Q_pub - 2^65*G should equal k*G\n");
    Pt G_265 = ecmul(G, 0, 2);
    Pt Q_target = ecadd(Q, ecneg(G_265));
    Pt kG = ecmul(G, k_offset, 0);
    int t7 = (cmp256(&Q_target.x,&kG.x)==0 && cmp256(&Q_target.y,&kG.y)==0);
    printf("  Q_target == k*G: %s\n", t7 ? "PASS" : "FAIL");
    if(!t7){print256("Q_target.x",Q_target.x);print256("kG.x",kG.x);}

    /* TEST 8: Verify baby step point i*G */
    printf("\n[TEST 8] Baby step: i_expected*G\n");
    // i_expected could be > 2^32, check
    if(i_expected > 0xFFFFFFFF) {
        printf("  WARNING: i_expected=%llu > 2^32! Won't fit in uint32_t hash entry!\n", i_expected);
    }
    Pt iG = ecmul(G, i_expected, 0);
    print256("iG.x", iG.x);

    /* TEST 9: Verify giant step lands on baby step */
    printf("\n[TEST 9] Giant step: Q_target - j*M*G should equal i*G\n");
    Pt M_G = ecmul(G, M, 0);
    Pt jMG = ecmul(M_G, j_expected, 0);
    Pt giant_result = ecadd(Q_target, ecneg(jMG));
    int t9 = (cmp256(&giant_result.x,&iG.x)==0 && cmp256(&giant_result.y,&iG.y)==0);
    printf("  Q_target - j*M*G == i*G: %s\n", t9 ? "PASS" : "FAIL");
    if(!t9){print256("got.x",giant_result.x);print256("exp.x",iG.x);}

    /* TEST 10: Check hash entry encoding */
    printf("\n[TEST 10] Hash encoding for baby step i=%llu\n", i_expected);
    uint64_t X_full_baby = ((uint64_t)iG.x.x[1] << 32) | iG.x.x[0];
    uint32_t h_baby = X_full_baby & ((1ULL<<29)-1);
    uint64_t high_35_baby = X_full_baby >> 29;
    uint64_t entry = (high_35_baby << 29) | (uint64_t)(uint32_t)i_expected;
    printf("  X_full = 0x%016llx\n", X_full_baby);
    printf("  hash_slot = %u\n", h_baby);
    printf("  high_35 = 0x%llx\n", high_35_baby);
    printf("  stored i (29-bit) = %u\n", (uint32_t)(entry & 0x1FFFFFFF));
    printf("  i_expected = %llu (fits 29 bits: %s)\n", i_expected, i_expected < (1ULL<<29) ? "YES" : "NO!!! OVERFLOW!");

    /* TEST 11: Check giant step X lookup */
    printf("\n[TEST 11] Giant step X lookup\n");
    uint64_t X_full_giant = ((uint64_t)giant_result.x.x[1] << 32) | giant_result.x.x[0];
    uint64_t high_35_giant = X_full_giant >> 29;
    printf("  X_full_giant = 0x%016llx\n", X_full_giant);
    printf("  high_35 match: %s\n", high_35_baby == high_35_giant ? "MATCH" : "MISMATCH!");

    printf("\n=== AUDIT COMPLETE ===\n");
    return 0;
}
