/*
 * mmul_audit.cpp - Pinpoint the mmul bug
 * Compares our mmul against a naive (but correct) schoolbook mod-p multiplication
 */
#include <stdio.h>
#include <stdint.h>
#include <string.h>

struct u256 { uint32_t x[8]; };

/* The secp256k1 prime p */
static const u256 P_MOD = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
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

/* OUR mmul (the one under audit) */
u256 mmul_ours(u256 a,u256 b){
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
    if(cmp256(&r,&P_MOD)>=0){uint32_t bo;r=sub256(r,P_MOD,&bo);}return r;
}

/* REFERENCE: Naive correct multiplication using 512-bit intermediate */
/* 512-bit number as 16 x uint32_t */
void mul512(uint32_t out[16], u256 a, u256 b) {
    memset(out, 0, 16*sizeof(uint32_t));
    for(int i=0;i<8;i++){
        uint64_t c=0;
        for(int j=0;j<8;j++){
            uint64_t p=(uint64_t)a.x[i]*b.x[j]+out[i+j]+c;
            out[i+j]=(uint32_t)p;c=p>>32;
        }
        out[i+8]=(uint32_t)c;
    }
}

/* Subtract 256-bit from 512-bit, return borrow */
int sub512_256(uint32_t r[16], const uint32_t a[16], const u256* b) {
    memcpy(r, a, 16*sizeof(uint32_t));
    int64_t c = 0;
    for(int i=0;i<8;i++){
        c += (int64_t)r[i] - b->x[i];
        r[i] = (uint32_t)c;
        c = (c < 0) ? -1 : 0;
    }
    for(int i=8;i<16;i++){
        c += (int64_t)r[i];
        r[i] = (uint32_t)c;
        c = (c < 0) ? -1 : 0;
    }
    return (c < 0) ? 1 : 0;
}

int is_zero_high(const uint32_t a[16]) {
    for(int i=8;i<16;i++) if(a[i]) return 0;
    return 1;
}

int cmp512_256(const uint32_t a[16], const u256* b) {
    for(int i=15;i>=8;i--) if(a[i]) return 1;
    for(int i=7;i>=0;i--){
        if(a[i]>b->x[i]) return 1;
        if(a[i]<b->x[i]) return -1;
    }
    return 0;
}

u256 mmul_ref(u256 a, u256 b) {
    uint32_t prod[16];
    mul512(prod, a, b);
    /* Naive: repeatedly subtract p until < p */
    /* This is slow but CORRECT */
    uint32_t tmp[16];
    while(cmp512_256(prod, &P_MOD) >= 0) {
        /* For efficiency, do secp256k1 reduction properly */
        /* prod = prod_lo + prod_hi * 2^256, and 2^256 = K mod p */
        if(is_zero_high(prod)) break; /* Already < 2^256 */
        uint64_t K = 0x1000003D1ULL;
        uint32_t lo[8], hi[8];
        for(int i=0;i<8;i++){lo[i]=prod[i]; hi[i]=prod[i+8];}
        /* new = lo + hi * K */
        uint64_t c = 0;
        for(int i=0;i<8;i++){
            uint64_t p = lo[i] + (uint64_t)hi[i]*K + c;
            lo[i]=(uint32_t)p; c=p>>32;
        }
        /* c is the remaining carry: new value = lo + c*2^256 = lo + c*K */
        while(c > 0) {
            uint64_t p2 = lo[0] + c*K;
            lo[0]=(uint32_t)p2; c=p2>>32;
            for(int i=1;i<8 && c>0;i++){
                uint64_t p3=lo[i]+c; lo[i]=(uint32_t)p3; c=p3>>32;
            }
        }
        for(int i=0;i<8;i++){prod[i]=lo[i]; prod[i+8]=0;}
    }
    u256 r;
    for(int i=0;i<8;i++) r.x[i]=prod[i];
    if(cmp256(&r, &P_MOD)>=0){uint32_t bo; r=sub256(r,P_MOD,&bo);}
    return r;
}

void print256(const char* name, u256 v){
    printf("  %s = %08x%08x%08x%08x%08x%08x%08x%08x\n", name,
           v.x[7],v.x[6],v.x[5],v.x[4],v.x[3],v.x[2],v.x[1],v.x[0]);
}

int main(){
    printf("=== MMUL BUG HUNT ===\n\n");

    /* G.x */
    u256 Gx={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    /* G.y */
    u256 Gy={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};

    /* Test 1: Gx * Gx */
    printf("[1] Gx * Gx\n");
    u256 r_ours = mmul_ours(Gx, Gx);
    u256 r_ref  = mmul_ref(Gx, Gx);
    print256("ours", r_ours);
    print256("ref ", r_ref);
    printf("  MATCH: %s\n\n", cmp256(&r_ours,&r_ref)==0 ? "YES" : "NO *** BUG ***");

    /* Test 2: Gx * Gy */
    printf("[2] Gx * Gy\n");
    r_ours = mmul_ours(Gx, Gy);
    r_ref  = mmul_ref(Gx, Gy);
    print256("ours", r_ours);
    print256("ref ", r_ref);
    printf("  MATCH: %s\n\n", cmp256(&r_ours,&r_ref)==0 ? "YES" : "NO *** BUG ***");

    /* Test 3: large values near p */
    printf("[3] (p-1) * (p-1)\n");
    u256 pm1;
    uint32_t bo;
    u256 one={{1,0,0,0,0,0,0,0}};
    pm1 = sub256(P_MOD, one, &bo);
    r_ours = mmul_ours(pm1, pm1);
    r_ref  = mmul_ref(pm1, pm1);
    print256("ours", r_ours);
    print256("ref ", r_ref);
    printf("  MATCH: %s\n\n", cmp256(&r_ours,&r_ref)==0 ? "YES" : "NO *** BUG ***");

    /* Test 4: chain of multiplications */
    printf("[4] Chain: Gx^8 (8 squarings)\n");
    u256 chain_ours = Gx;
    u256 chain_ref = Gx;
    for(int i=0;i<8;i++){
        chain_ours = mmul_ours(chain_ours, chain_ours);
        chain_ref  = mmul_ref(chain_ref, chain_ref);
    }
    print256("ours", chain_ours);
    print256("ref ", chain_ref);
    printf("  MATCH: %s\n\n", cmp256(&chain_ours,&chain_ref)==0 ? "YES" : "NO *** BUG ***");

    /* Test 5: mixed chain */
    printf("[5] Mixed chain: ((Gx*Gy)^2 * Gx)\n");
    u256 mix_o = mmul_ours(Gx, Gy);
    mix_o = mmul_ours(mix_o, mix_o);
    mix_o = mmul_ours(mix_o, Gx);
    u256 mix_r = mmul_ref(Gx, Gy);
    mix_r = mmul_ref(mix_r, mix_r);
    mix_r = mmul_ref(mix_r, Gx);
    print256("ours", mix_o);
    print256("ref ", mix_r);
    printf("  MATCH: %s\n\n", cmp256(&mix_o,&mix_r)==0 ? "YES" : "NO *** BUG ***");

    printf("=== DONE ===\n");
    return 0;
}
