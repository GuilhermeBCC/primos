/*
 * decompress_pubkey.cu — Decomprime chave publica comprimida secp256k1
 * Entrada: prefixo (02 ou 03) + X em hex
 * Saida: X e Y em formato u256 limbs
 *
 * nvcc -O3 decompress_pubkey.cu -o decompress_pubkey.exe && decompress_pubkey.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <string.h>

struct u256{uint32_t x[8];};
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
u256 mpow(u256 base,u256 exp){
    u256 r={{1}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}

u256 hex_to_u256(const char* hex) {
    u256 r = {{0}};
    int len = (int)strlen(hex);
    for(int i=0; i<len && i<64; i++) {
        int nibble = 0;
        char c = hex[len-1-i];
        if(c>='0'&&c<='9') nibble=c-'0';
        else if(c>='a'&&c<='f') nibble=c-'a'+10;
        else if(c>='A'&&c<='F') nibble=c-'A'+10;
        r.x[i/8] |= ((uint32_t)nibble) << ((i%8)*4);
    }
    return r;
}

int main() {
    /* Puzzle 135 compressed public key */
    /* 02 145d2611c823a396ef6712ce0f712f09b9b4f3135e3e0aa3230fb9b6d08d1e16 */
    int prefix = 0x02; /* even y */
    const char* x_hex = "145d2611c823a396ef6712ce0f712f09b9b4f3135e3e0aa3230fb9b6d08d1e16";

    u256 X = hex_to_u256(x_hex);
    u256 p = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};

    printf("X = ");
    for(int i=7;i>=0;i--) printf("%08X", X.x[i]);
    printf("\n");

    /* Compute Y^2 = X^3 + 7 mod p */
    u256 x2 = mmul(X, X);
    u256 x3 = mmul(x2, X);
    u256 seven = {{7}};
    u256 y2 = madd(x3, seven);

    /* Y = Y^2^((p+1)/4) mod p  — works because p ≡ 3 mod 4 */
    /* (p+1)/4 = (FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC30) / 4 */
    /* = 3FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFBFFFFF0C */
    u256 exp_p1d4;
    exp_p1d4.x[0] = 0xBFFFFF0C;
    exp_p1d4.x[1] = 0xFFFFFFFF;
    exp_p1d4.x[2] = 0xFFFFFFFF;
    exp_p1d4.x[3] = 0xFFFFFFFF;
    exp_p1d4.x[4] = 0xFFFFFFFF;
    exp_p1d4.x[5] = 0xFFFFFFFF;
    exp_p1d4.x[6] = 0xFFFFFFFF;
    exp_p1d4.x[7] = 0x3FFFFFFF;

    u256 Y = mpow(y2, exp_p1d4);

    /* Verify Y^2 == y2 */
    u256 Y2_check = mmul(Y, Y);
    printf("Y^2 == X^3+7: %s\n", cmp256(&Y2_check, &y2)==0 ? "YES" : "NO");

    /* Check parity — prefix 02 means y is even */
    int y_even = (Y.x[0] & 1) == 0;
    if ((prefix == 0x02 && !y_even) || (prefix == 0x03 && y_even)) {
        /* Negate Y: Y = p - Y */
        uint32_t bo;
        Y = sub256(p, Y, &bo);
        printf("(Y negated for parity)\n");
    }

    /* Final verify */
    Y2_check = mmul(Y, Y);
    printf("Final Y^2 == X^3+7: %s\n", cmp256(&Y2_check, &y2)==0 ? "YES" : "NO");

    printf("\nQ.x = ");
    for(int i=7;i>=0;i--) printf("%08X", X.x[i]);
    printf("\nQ.y = ");
    for(int i=7;i>=0;i--) printf("%08X", Y.x[i]);
    printf("\n");

    /* Print as C initializer */
    printf("\n// Copy-paste into V57:\n");
    printf("Q.x={{0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X}};\n",
           X.x[0],X.x[1],X.x[2],X.x[3],X.x[4],X.x[5],X.x[6],X.x[7]);
    printf("Q.y={{0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X,0x%08X}};\n",
           Y.x[0],Y.x[1],Y.x[2],Y.x[3],Y.x[4],Y.x[5],Y.x[6],Y.x[7]);

    return 0;
}
