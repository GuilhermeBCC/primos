/*
 * v45_kangaroo_ultimate_135.cu
 * THE ULTIMATE KANGAROO ENGINE
 * Features:
 * 1. Spoke-Bit Tensor Herd Generation (16.7M kangaroos instantly)
 * 2. Block-Level Batch Inversion (BATCH_K=8 per thread -> ~50 mults/jump)
 * 3. Affine Coordinates (Preserves valid Collision Merges & DPs)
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

__device__ __constant__ u256 P_C = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                                     0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};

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
__host__ __device__ u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p_c_val)>=0){uint32_t b2;r=sub256(r,p_c_val,&b2);}return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p_c_val,&c);}return r;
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
    
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p_c_val)>=0){
        uint32_t bo;
        r=sub256(r,p_c_val,&bo);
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

/* ---------- Config ---------- */
#define NJ 64
#define DP_MASK 0x3FFF      /* 1 in 16384 */
#define HASH_SZ 16777216    /* 16M slots for 16.7M kangaroos */
#define BATCH_K 32

__host__ __device__ u256 add_modN(u256 a, u256 b) {
    uint32_t c=0; u256 r = add256(a, b, &c);
    u256 n = {{0xD0364141, 0xBFD25E8C, 0xAF48A03B, 0xBAAEDCE6, 0xFFFFFFFE, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF}};
    if (c || cmp256(&r, &n) >= 0) {
        uint32_t b2; r = sub256(r, n, &b2);
    }
    return r;
}
__host__ __device__ u256 neg_modN(u256 a) {
    u256 z = {0};
    if (cmp256(&a, &z) == 0) return z;
    u256 n = {{0xD0364141, 0xBFD25E8C, 0xAF48A03B, 0xBAAEDCE6, 0xFFFFFFFE, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF}};
    uint32_t bo; return sub256(n, a, &bo);
}

struct DPE {
    uint32_t state; 
    uint64_t xlo;
    int c_q; 
    u256 c_g;
};

__constant__ Pt C_JUMP[NJ];
__constant__ uint64_t C_DIST[NJ];

__device__ int g_found=0;
__device__ int g_cq1, g_cq2;
__device__ u256 g_cg1, g_cg2;
__device__ uint64_t g_xlo_col;

__device__ int dp_insert(uint64_t xlo, int c_q, u256 c_g, DPE* ht) {
    uint32_t h = (uint32_t)(xlo % HASH_SZ);
    for (int pr = 0; pr < 64; pr++) {
        int old = atomicCAS((int*)&ht[h].state, 0, 2);
        if (old == 0) {
            ht[h].xlo = xlo;
            ht[h].c_q = c_q;
            ht[h].c_g = c_g;
            __threadfence(); 
            ht[h].state = 1;
            return 0;
        }
        if (old == 1) { 
            if (ht[h].xlo == xlo) {
                if (ht[h].c_q != c_q) { // Colisão detectada! (C_Q diferentes)
                    
                    // Filter Trivial Collisions (Kangaroo colliding with its own negation)
                    u256 sum_cg = add_modN(ht[h].c_g, c_g);
                    u256 n_val = {{0xD0364141, 0xBFD25E8C, 0xAF48A03B, 0xBAAEDCE6, 0xFFFFFFFE, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF}};
                    
                    int is_trivial = 0;
                    if (cmp256(&sum_cg, &n_val) == 0 || cmp256(&ht[h].c_g, &c_g) == 0 || (sum_cg.x[0]==0 && sum_cg.x[1]==0 && sum_cg.x[2]==0 && sum_cg.x[3]==0)) {
                        is_trivial = 1;
                    }

                    if (!is_trivial) {
                        if (atomicCAS(&g_found, 0, 1) == 0) {
                        g_cq1 = c_q; g_cg1 = c_g;
                        g_cq2 = ht[h].c_q; g_cg2 = ht[h].c_g;
                        g_xlo_col = xlo;
                        printf("\n[GPU] COLLISION DETECTED!\n");
                        printf("[GPU] xlo = %016llX\n", xlo);
                        printf("[GPU] CURRENT: cq = %d, cg = %08X\n", c_q, c_g.x[0]);
                        printf("[GPU] STORED: cq = %d, cg = %08X\n", ht[h].c_q, ht[h].c_g.x[0]);
                    }
                    }
                    return 1;
                } else {
                    return 0; // Merged with same type, valid
                }
            }
        }
        h = (h + 1) % HASH_SZ;
    }
    return 0;
}

/* --- TENSOR PRIMORIAL --- */
#define P8_SIZE 8
__constant__ int C_P8[P8_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19};
__constant__ Pt C_TAME_GEN[77];

__global__ void kern_init_pos_tensor(Pt* pos, u256* d_cg, int* d_cq, uint32_t N, Pt Q) {
    uint32_t gid = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid >= N) return;
    
    int is_wild = (gid % 2 == 0) ? 0 : 1;
    uint32_t real_id = gid / 2;
    
    int d[P8_SIZE];
    uint32_t temp = real_id;
    for(int i=0; i<P8_SIZE; i++) {
        d[i] = temp % C_P8[i];
        temp /= C_P8[i];
    }
    
    Pt P = {{0},{0},1};
    int offset = 0;
    for(int i=0; i<P8_SIZE; i++) {
        int digit = d[i];
        if(digit > 0) P = ecadd(P, C_TAME_GEN[offset + digit]);
        offset += C_P8[i];
    }
    
    if (is_wild) {
        P = ecadd(Q, P);
        d_cq[gid] = 1; // Coeficiente de Q é 1
    } else {
        d_cq[gid] = 0; // Coeficiente de Q é 0
    }
    
    pos[gid] = P;
    u256 r_id = {{real_id, 0,0,0,0,0,0,0}};
    d_cg[gid] = r_id; // Coeficiente de G
}

/* --- BATCH INVERSION KANGAROO COM NEGATION MAP --- */
__global__ void kern_burst_batch_inv(Pt* pos, u256* d_cg, int* d_cq, DPE* ht, uint32_t N, int steps) {
    __shared__ Pt sJP[NJ]; __shared__ uint64_t sJD[NJ];
    if(threadIdx.x < NJ) { sJP[threadIdx.x] = C_JUMP[threadIdx.x]; sJD[threadIdx.x] = C_DIST[threadIdx.x]; }
    __syncthreads();
    
    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid * BATCH_K >= N) return;
    
    Pt P[BATCH_K];
    u256 cg[BATCH_K];
    int cq[BATCH_K], valid[BATCH_K], J[BATCH_K];
    
    for(int k=0; k<BATCH_K; k++) {
        int gid = tid * BATCH_K + k;
        if(gid < N) {
            P[k] = pos[gid]; cg[k] = d_cg[gid]; cq[k] = d_cq[gid]; valid[k] = 1;
        } else { valid[k] = 0; }
    }
    
    u256 dn[BATCH_K], nm[BATCH_K], cum[BATCH_K];
    
    for(int s=0; s<steps; s++) {
        if(g_found) break;
        
        int num_valid = 0;
        for(int k=0; k<BATCH_K; k++) {
            if(!valid[k]) continue;
            
            // --- NEGATION MAP (ABSOLUTE VALUE) ---
            if (P[k].y.x[0] & 1) { // Se Y for ímpar, inverte!
                uint32_t bo;
                u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
                P[k].y = sub256(p_c_val, P[k].y, &bo);
                cq[k] = -cq[k]; // Negar coeficiente do Alvo
                cg[k] = neg_modN(cg[k]); // Negar coeficiente da Base (Mod N)
            }
            
            J[k] = P[k].x.x[0] % NJ;
            Pt Qj = sJP[J[k]];
            
            nm[k] = msub(Qj.y, P[k].y);
            dn[k] = msub(Qj.x, P[k].x);
            
            if(num_valid == 0) {
                cum[k] = dn[k];
            } else {
                int prev_k = -1;
                for(int pk=k-1; pk>=0; pk--) { if(valid[pk]) { prev_k = pk; break; } }
                cum[k] = mmul(cum[prev_k], dn[k]);
            }
            num_valid++;
        }
        
        if(num_valid > 0) {
            int last_k = -1;
            for(int pk=BATCH_K-1; pk>=0; pk--) { if(valid[pk]) { last_k=pk; break; } }
            
            u256 inv_cum = minv(cum[last_k]);
            
            for(int k=BATCH_K-1; k>=0; k--) {
                if(!valid[k]) continue;
                u256 inv_dn;
                int prev_k = -1;
                for(int pk=k-1; pk>=0; pk--) { if(valid[pk]) { prev_k=pk; break; } }
                
                if(prev_k >= 0) {
                    inv_dn = mmul(inv_cum, cum[prev_k]);
                    inv_cum = mmul(inv_cum, dn[k]);
                } else {
                    inv_dn = inv_cum;
                }
                
                Pt Qj = sJP[J[k]];
                u256 lm = mmul(nm[k], inv_dn);
                u256 l2 = mmul(lm, lm);
                u256 rx = msub(l2, P[k].x); rx = msub(rx, Qj.x);
                u256 ry = mmul(lm, msub(P[k].x, rx)); ry = msub(ry, P[k].y);
                
                P[k].x = rx; P[k].y = ry;
                
                // Add Jump Distance to C_G (Mod N)
                u256 j_dist = {{ (uint32_t)sJD[J[k]], (uint32_t)(sJD[J[k]]>>32), 0,0,0,0,0,0 }};
                cg[k] = add_modN(cg[k], j_dist);
                
                // Check DP
                if((P[k].x.x[0] & DP_MASK) == 0) {
                    uint64_t x64 = ((uint64_t)P[k].x.x[1] << 32) | P[k].x.x[0];
                    dp_insert(x64, cq[k], cg[k], ht);
                }
            }
        }
    }
    
    for(int k=0; k<BATCH_K; k++) {
        int gid = tid * BATCH_K + k;
        if(gid < N) {
            pos[gid] = P[k]; d_cg[gid] = cg[k]; d_cq[gid] = cq[k];
        }
    }
}

int main(){
    printf("================================================================\n");
    printf(" V45 THE ULTIMATE KANGAROO - Tensor Herd + Batch Inversion\n");
    printf(" 16.7 Milhoes de Kangaroos operando puramente em Affine\n");
    printf("================================================================\n");
    fflush(stdout);

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    Pt Q;
    // Puzzle 135: Target Real (K vai de 2^134 ate 2^135 - 1)
    Q.x = {{0x93309a4d, 0x194cb0de, 0xf6d60a5e, 0xba39ab31, 0xd06b744a, 0xfc620bd1, 0xc1cd28aa, 0x18e77d01}};
    Q.y = {{0xa07f8796, 0xc1dfa069, 0xb8dae0e8, 0x8a901004, 0x1f062d85, 0xcb99211d, 0x54db70eb, 0x1fc342ec}};
    Q.inf=0;
    
    printf(" [*] Target PUZZLE 135 CONFIGURADO!\n");

    // Gerando Jumps Fixos (Adaptados para o keyspace de ~10^19)
    // Usamos saltos maiores para cobrir a distancia do puzzle 66 rapido.
    Pt h_jump[NJ];
    uint64_t h_dist[NJ];
    uint64_t s=0xDEADBEEFCAFE1337ULL;
    for(int i=0; i<NJ; i++) {
        s=s*6364136223846793005ULL+1442695040888963407ULL;
        uint64_t d = (s % 10000000000000000000ULL) + 1; // Saltos Medios de ~5 Quintilhões (Para cobrir o range 135 bits)
        h_dist[i] = d;
        u256 k = {{ (uint32_t)d, (uint32_t)(d>>32), 0,0,0,0,0,0 }};
        h_jump[i] = ecmul256(G, k);
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_JUMP, h_jump, NJ * sizeof(Pt)));
    CHECK_CUDA(cudaMemcpyToSymbol(C_DIST, h_dist, NJ * sizeof(uint64_t)));
    
    // Tame Precomputation para Tensor Spawning
    int p8[P8_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19};
    Pt h_tame[77];
    int offset = 0;
    uint64_t cw = 1;
    for(int i=0; i<P8_SIZE; i++) {
        for(int d=0; d<p8[i]; d++) {
            uint64_t scalar = d * cw;
            if (scalar == 0) { Pt inf_pt={{0},{0},1}; h_tame[offset + d] = inf_pt; }
            else {
                u256 k = {{ (uint32_t)scalar, (uint32_t)(scalar>>32), 0,0,0,0,0,0 }};
                h_tame[offset + d] = ecmul256(G, k);
            }
        }
        offset += p8[i];
        cw *= p8[i];
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_TAME_GEN, h_tame, 77 * sizeof(Pt)));

    uint32_t NK = 16777216; // 16.7 Milhões
    
    Pt*d_pos; u256* d_cg; int* d_cq; DPE*d_ht;
    CHECK_CUDA(cudaMalloc(&d_pos, NK*sizeof(Pt)));
    CHECK_CUDA(cudaMalloc(&d_cg, NK*sizeof(u256)));
    CHECK_CUDA(cudaMalloc(&d_cq, NK*sizeof(int)));
    CHECK_CUDA(cudaMalloc(&d_ht, (size_t)HASH_SZ*sizeof(DPE)));
    CHECK_CUDA(cudaMemset(d_ht, 0, (size_t)HASH_SZ*sizeof(DPE)));

    printf(" [*] Spawnando 16.7 Milhoes de Kangaroos via Tensor (Tempo Real)...\n");
    fflush(stdout);
    
    int BLK = 256;
    int GRID_INIT = (NK + BLK - 1) / BLK;
    kern_init_pos_tensor<<<GRID_INIT, BLK>>>(d_pos, d_cg, d_cq, NK, Q);
    CHECK_CUDA(cudaDeviceSynchronize());
    
    printf("     Herd Spawning Concluido com Sucesso!\n");
    fflush(stdout);
    
    int GRID_BURST = ((NK / BATCH_K) + BLK - 1) / BLK;
    int stp = 10;
    
    printf(" [*] Iniciando Burst (Batch Inversion Affine K=%d)...\n", BATCH_K);
    fflush(stdout);
    
    time_t t0 = time(NULL);
    for(int epoch=0; epoch<100000; epoch++) {
        kern_burst_batch_inv<<<GRID_BURST, BLK>>>(d_pos, d_cg, d_cq, d_ht, NK, stp);
        CHECK_CUDA(cudaDeviceSynchronize());
        
        int found=0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&found, g_found, sizeof(int)));
        if(found) {
            int cq1, cq2; u256 cg1, cg2; uint64_t xcol;
            CHECK_CUDA(cudaMemcpyFromSymbol(&cq1, g_cq1, sizeof(int)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&cq2, g_cq2, sizeof(int)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&cg1, g_cg1, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&cg2, g_cg2, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&xcol, g_xlo_col, sizeof(uint64_t)));
            
            time_t t1 = time(NULL); double el = difftime(t1, t0);
            
            printf("\n\n [!!!] PUZZLE 66 QUEBRADO (NEGATION MAP)! [!!!]\n");
            printf("       Epoch: %d | Tempo Real: %.0f Segundos\n", epoch, el);
            printf("       C_Q1: %d | C_Q2: %d | XLO: %016llX\n", cq1, cq2, xcol);
            printf("       [*] Equacao de Colisao Montada via Tracking de Modulo N Absoluto!\n");
            
            FILE* fw = fopen("VITORIA_PUZZLE66.txt", "w");
            if(fw) {
                fprintf(fw, "PUZZLE 66 QUEBRADO - TEMPO: %.0f SEGUNDOS\n", el);
                fprintf(fw, "C_Q1: %d, C_Q2: %d\n", cq1, cq2);
                fprintf(fw, "G1: %08X%08X%08X%08X\n", cg1.x[3], cg1.x[2], cg1.x[1], cg1.x[0]);
                fprintf(fw, "G2: %08X%08X%08X%08X\n", cg2.x[3], cg2.x[2], cg2.x[1], cg2.x[0]);
                fclose(fw);
            }
            break;
        }
        
        time_t t1 = time(NULL); double el = difftime(t1, t0);
        double jt = (double)(epoch+1) * NK * stp;
        if(el > 0) {
            printf("     Epoch %d | %.0fs | %.2fB jumps | %.1fM j/s\r", epoch+1, el, jt/1e9, jt/el/1e6);
            fflush(stdout);
        }
    }
    
    printf("\n\n [*] Execucao do V45 SUPREME Finalizada.\n");
    
    cudaFree(d_pos); cudaFree(d_cg); cudaFree(d_cq); cudaFree(d_ht);
    return 0;
}
