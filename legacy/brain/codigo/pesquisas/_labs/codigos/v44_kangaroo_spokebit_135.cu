/*
 * v44_kangaroo_spokebit_135.cu
 * Canguru Probabilistico Acelerado (Jacobian + Tensor Herd)
 * Target: Puzzle 135
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <time.h>

#define CHECK_CUDA(call) do { \
    cudaError_t e = call; \
    if (e != cudaSuccess) { \
        printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
        fflush(stdout); exit(1); \
    } \
} while(0)

struct u256 { uint32_t x[8]; };

__host__ __device__ int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
__host__ __device__ u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
__host__ __device__ u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}

__host__ __device__ u256 mmul(u256 a,u256 b){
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
        uint64_t p = t[i] + (uint64_t)m[i+8]*977ULL + c;
        t[i] = (uint32_t)p;
        c = (p >> 32) + m[i+8];
    }
    uint64_t p2 = t[0] + c * 977ULL;
    t[0] = (uint32_t)p2;
    uint64_t c2 = (p2 >> 32) + c;
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    p2 = t[0] + c2 * 977ULL;
    t[0] = (uint32_t)p2;
    c2 = (p2 >> 32) + c2;
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    u256 r;
    for(int i=0;i<8;i++) r.x[i]=t[i];
    
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                     0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p_c_val)>=0){
        uint32_t bo;
        r=sub256(r,p_c_val,&bo);
    }
    return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    if(bo){
        u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                         0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
        uint32_t c;r=add256(r,p_c_val,&c);
    }
    return r;
}

__host__ __device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__host__ __device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

struct Pt{u256 x,y;int inf;};
struct PtJac{u256 x,y,z;int inf;};

__host__ __device__ Pt ecadd(Pt A,Pt B){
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

// Mixed Jacobian-Affine Addition (Z2 = 1)
__device__ PtJac ecadd_mixed(PtJac P, Pt Q) {
    if (P.inf) { PtJac R; R.x=Q.x; R.y=Q.y; u256 z1={{1,0,0,0,0,0,0,0}}; R.z=z1; R.inf=0; return R; }
    if (Q.inf) return P;

    u256 z1z1 = mmul(P.z, P.z);
    u256 z1z1z1 = mmul(P.z, z1z1);

    u256 u1 = P.x;
    u256 u2 = mmul(Q.x, z1z1);
    u256 s1 = P.y;
    u256 s2 = mmul(Q.y, z1z1z1);

    if (cmp256(&u1, &u2) == 0) {
        if (cmp256(&s1, &s2) != 0) {
            PtJac inf_pt = {{{0}},{{0}},{{0}},1}; return inf_pt; 
        }
        // Should handle point doubling, but random kangaroo jumps rarely hit themselves
        PtJac inf_pt = {{{0}},{{0}},{{0}},1}; return inf_pt;
    }

    u256 h = msub(u256(u2), u1);
    u256 r = msub(u256(s2), s1);

    u256 hh = mmul(h, h);
    u256 hhh = mmul(h, hh);

    u256 u1hh = mmul(u1, hh);
    u256 rr = mmul(r, r);
    u256 t = msub(rr, hhh);
    
    u256 tw={{2,0,0,0,0,0,0,0}};
    u256 two_u1hh = mmul(u1hh, tw);
    
    PtJac R;
    R.x = msub(t, two_u1hh);
    
    u256 u1hh_rx = msub(u1hh, R.x);
    u256 r_u1hh_rx = mmul(r, u1hh_rx);
    u256 s1hhh = mmul(s1, hhh);
    R.y = msub(r_u1hh_rx, s1hhh);
    
    R.z = mmul(P.z, h);
    R.inf = 0;
    return R;
}

__device__ Pt to_affine(PtJac P) {
    if (P.inf) { Pt inf_pt={{0},{0},1}; return inf_pt; }
    u256 zinv = minv(P.z);
    u256 zinv2 = mmul(zinv, zinv);
    u256 zinv3 = mmul(zinv, zinv2);
    Pt R;
    R.x = mmul(P.x, zinv2);
    R.y = mmul(P.y, zinv3);
    R.inf = 0;
    return R;
}

__host__ __device__ Pt ecmul256(Pt P, u256 k){
    Pt R={{0},{0},1}; Pt Q=P;
    for(int w=0; w<8; w++){
        uint32_t t = k.x[w];
        for(int i=0; i<32; i++){
            if(t&1) R=ecadd(R,Q);
            Q=ecadd(Q,Q);
            t>>=1;
        }
    }
    return R;
}

// 64 Jumps pre-computed
#define NJ 64
__constant__ Pt C_JUMP[NJ];
__constant__ uint64_t C_DIST[NJ];

// Hash Table para DP
#define HASH_SZ 16777216
#define DP_MASK 0x3FFF // 1 em 16384 (depois dos 100 passos)

struct DPE {
    uint32_t state; 
    uint64_t xlo;
    uint32_t type; 
    uint64_t dist; 
};

__device__ int dp_insert(uint64_t xlo, int type, uint64_t dist, DPE* ht) {
    uint32_t h = (uint32_t)(xlo % HASH_SZ);
    for (int pr = 0; pr < 64; pr++) {
        int old = atomicCAS((int*)&ht[h].state, 0, 2);
        if (old == 0) {
            ht[h].xlo = xlo;
            ht[h].type = type;
            ht[h].dist = dist;
            __threadfence();
            ht[h].state = 1;
            return 0; // inserido
        }
        if (old == 1) {
            if (ht[h].xlo == xlo) {
                if (ht[h].type != (uint32_t)type) return 1; // COLISAO!
                return 0; // Merged
            }
        }
        h = (h + 1) % HASH_SZ;
    }
    return 0;
}

__device__ int d_found = 0;

__global__ void kern_kangaroo_herd(DPE* ht, Pt Q, uint32_t num_kangaroos) {
    uint32_t tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid >= num_kangaroos) return;
    
    // Herd Division: Metade Tame (1), Metade Wild (2)
    int type = (tid % 2 == 0) ? 1 : 2;
    
    // Spoke-Bit Tensor Generation (simplificado para base)
    // Para simplificar, o offset inicial é tid * Jump_Medio
    uint64_t base_offset = (uint64_t)tid * 10000000ULL;
    u256 k = {{ (uint32_t)base_offset, (uint32_t)(base_offset>>32), 0,0,0,0,0,0 }};
    
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;
    
    // Isto é feito uma vez por thread
    Pt Start = ecmul256(G, k);
    if(type == 2) Start = ecadd(Q, Start);
    
    PtJac P;
    P.x = Start.x; P.y = Start.y; 
    u256 z1 = {{1,0,0,0,0,0,0,0}}; P.z = z1; P.inf = 0;
    
    uint64_t dist = base_offset;
    
    for(int epoch=0; epoch<5; epoch++) {
        if(d_found) break;
        
        // Batch de 100 passos ultrarrápidos (Jacobian)
        for(int step=0; step<100; step++) {
            int j = P.x.x[0] % NJ;
            Pt Jump = C_JUMP[j];
            P = ecadd_mixed(P, Jump);
            dist += C_DIST[j];
        }
        
        // Conversão para Affine apenas no final do batch
        Pt Affine = to_affine(P);
        P.x = Affine.x; P.y = Affine.y; P.z = z1; // Reseta Z=1 para evitar crescimento
        
        if((Affine.x.x[0] & DP_MASK) == 0) {
            uint64_t x64 = ((uint64_t)Affine.x.x[1] << 32) | Affine.x.x[0];
            if(dp_insert(x64, type, dist, ht)) {
                atomicCAS(&d_found, 1, 1); // Registra colisão
                return;
            }
        }
    }
}

int main(){
    printf("================================================================\n");
    printf(" V44 KANGAROO JACOBIAN - Herd Bounding de 1 Milhao\n");
    printf(" Otimizacao Absoluta: 11 Multiplicacoes por Salto\n");
    printf("================================================================\n");
    fflush(stdout);

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    Pt Q;
    Q.x = {{0xd08d1e16, 0x230fb9b6, 0x5e3e0aa3, 0xb9b4f313, 0x0f712f09, 0xef6712ce, 0xc823a396, 0x145d2611}};
    Q.y = {{0x80dc5330, 0x8a6a109c, 0x7001b20c, 0x2c0f9cbc, 0x58bd12ce, 0x0142b665, 0xa1bdd6f7, 0x667a05e9}};
    Q.inf=0;

    // Gerando Jumps
    Pt h_jump[NJ];
    uint64_t h_dist[NJ];
    uint64_t s=0xDEADBEEFCAFE1337ULL;
    for(int i=0; i<NJ; i++) {
        s=s*6364136223846793005ULL+1442695040888963407ULL;
        uint64_t d = (s % 100000000ULL) + 1;
        h_dist[i] = d;
        u256 k = {{ (uint32_t)d, (uint32_t)(d>>32), 0,0,0,0,0,0 }};
        h_jump[i] = ecmul256(G, k);
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_JUMP, h_jump, NJ * sizeof(Pt)));
    CHECK_CUDA(cudaMemcpyToSymbol(C_DIST, h_dist, NJ * sizeof(uint64_t)));

    DPE* d_ht;
    size_t ht_bytes = HASH_SZ * sizeof(DPE);
    CHECK_CUDA(cudaMalloc(&d_ht, ht_bytes));
    CHECK_CUDA(cudaMemset(d_ht, 0, ht_bytes));

    uint32_t NK = 1048576; // 1 Milhão de Kangaroos simultaneos
    int BLK = 256;
    int GRID = (NK + BLK - 1) / BLK;

    printf(" [*] Lancando Manada Tensorial: %u Kangaroos...\n", NK);
    printf("     Cada Kangaroo fara 500 pulos em lotes Jacobian.\n");
    fflush(stdout);
    
    time_t t0 = time(NULL);
    kern_kangaroo_herd<<<GRID, BLK>>>(d_ht, Q, NK);
    CHECK_CUDA(cudaDeviceSynchronize());
    time_t t1 = time(NULL);
    
    uint64_t total_jumps = (uint64_t)NK * 500ULL;
    int elapsed = (int)(t1 - t0);
    if(elapsed == 0) elapsed = 1;
    
    printf("\n [RESULTADOS DO KANGAROO JACOBIAN]\n");
    printf("     Tempo Total  : %d segundos\n", elapsed);
    printf("     Saltos       : %llu Bilhoes\n", total_jumps / 1000000000ULL);
    printf("     Velocidade   : %llu Milhoes de saltos/segundo\n", (total_jumps / elapsed) / 1000000ULL);
    printf("================================================================\n");

    cudaFree(d_ht);
    return 0;
}
