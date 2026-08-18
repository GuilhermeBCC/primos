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

// BUG-FIXED MMUL
u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){
        uint64_t c=0;
        for(int j=0;j<8;j++){
            uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;
            m[i+j]=(uint32_t)p;
            c=p>>32;
        }
        m[i+8]=(uint32_t)c;
    }
    
    uint32_t t[8];
    for(int i=0;i<8;i++) t[i]=m[i];
    
    uint64_t c=0;
    for(int i=0;i<8;i++){
        // FIX: Avoid 64-bit overflow by splitting K = 2^32 + 977
        uint64_t p = t[i] + (uint64_t)m[i+8]*977ULL + c;
        t[i] = (uint32_t)p;
        c = (p >> 32) + m[i+8]; // The m[i+8] acts as the * 2^32 part
    }
    
    // Now process the remaining carry 'c' (which can be up to ~33 bits)
    // We multiply 'c' by (2^32 + 977) and add to t.
    // Since 'c' affects t[0] and t[1], we do it carefully.
    uint64_t p2 = t[0] + c * 977ULL;
    t[0] = (uint32_t)p2;
    uint64_t c2 = (p2 >> 32) + c;
    
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    
    // Process one final possible carry out of the top
    p2 = t[0] + c2 * 977ULL;
    t[0] = (uint32_t)p2;
    c2 = (p2 >> 32) + c2;
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    
    u256 r;
    for(int i=0;i<8;i++) r.x[i] = t[i];
    if(cmp256(&r,&P_C)>=0){
        uint32_t bo;
        r = sub256(r,P_C,&bo);
    }
    return r;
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

int main() {
    u256 d;
    // d = ceea8935b59e18e86ffa91a5826c05f93f4c2a388930cabd8e3566a87c10b26f
    d.x[0] = 0x7c10b26f;
    d.x[1] = 0x8e3566a8;
    d.x[2] = 0x8930cabd;
    d.x[3] = 0x3f4c2a38;
    d.x[4] = 0x826c05f9;
    d.x[5] = 0x6ffa91a5;
    d.x[6] = 0xb59e18e8;
    d.x[7] = 0xceea8935;
    
    u256 inv_d = minv(d);
    print256("inv_d", inv_d);
    return 0;
}
