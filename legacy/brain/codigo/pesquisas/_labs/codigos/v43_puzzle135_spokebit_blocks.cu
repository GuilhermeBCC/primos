/*
 * v43_puzzle135_spokebit_blocks.cu
 * Arquitetura de Distribuicao: Sieve Determinístico por Blocos
 * Target: Puzzle 135 (2^134 <= K < 2^135)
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

__host__ __device__ Pt ecsub(Pt A, Pt B){
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                     0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    uint32_t bo;
    B.y = sub256(p_c_val, B.y, &bo);
    return ecadd(A, B);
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

/* --- TENSOR PRIMORIAL (TAME) --- */
#define P8_SIZE 8
__constant__ int C_P8[P8_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19};
__constant__ Pt C_TAME[77]; 

/* --- TENSOR PRIMORIAL (WILD/GIANT) --- */
#define P11_SIZE 11
__constant__ int C_P11[P11_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31};
__constant__ Pt C_WILD[160]; 

/* --- HASH TABLE --- */
struct HTNode {
    uint64_t x64; 
    uint32_t tid; 
    uint32_t empty; 
};

#define HT_CAPACITY (33554432) 
#define HT_MASK (HT_CAPACITY - 1)

__device__ void ht_insert(HTNode* ht, uint64_t x, uint32_t tid) {
    uint32_t pos = (x ^ (x >> 32)) & HT_MASK;
    while (true) {
        uint32_t old = atomicCAS(&ht[pos].empty, 0, 1);
        if (old == 0) {
            ht[pos].x64 = x;
            ht[pos].tid = tid;
            return;
        }
        pos = (pos + 1) & HT_MASK;
    }
}

__device__ int ht_lookup(HTNode* ht, uint64_t x, uint32_t* out_tid) {
    uint32_t pos = (x ^ (x >> 32)) & HT_MASK;
    while (true) {
        if (ht[pos].empty == 0) return 0;
        if (ht[pos].x64 == x) {
            *out_tid = ht[pos].tid;
            return 1;
        }
        pos = (pos + 1) & HT_MASK;
    }
}

__device__ uint64_t d_found_tame = 0;
__device__ uint64_t d_found_wild = 0;
__device__ int d_success = 0;

__global__ void kern_build_tame(HTNode* ht, uint32_t N) {
    uint32_t tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid >= N) return;
    
    int d[P8_SIZE];
    uint32_t temp = tid;
    for(int i=0; i<P8_SIZE; i++) {
        d[i] = temp % C_P8[i];
        temp /= C_P8[i];
    }
    
    Pt P = {{0},{0},1};
    int offset = 0;
    for(int i=0; i<P8_SIZE; i++) {
        int digit = d[i];
        if(digit > 0) P = ecadd(P, C_TAME[offset + digit]);
        offset += C_P8[i];
    }
    
    if (!P.inf) {
        uint64_t x64 = ((uint64_t)P.x.x[1] << 32) | P.x.x[0];
        ht_insert(ht, x64, tid);
    }
}

__global__ void kern_search_wild(HTNode* ht, uint64_t batch_offset, uint32_t N, Pt Q_block) {
    uint32_t tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid >= N) return;
    
    uint64_t global_tid = batch_offset + tid;
    
    int d[P11_SIZE];
    uint64_t temp = global_tid;
    for(int i=0; i<P11_SIZE; i++) {
        d[i] = temp % C_P11[i];
        temp /= C_P11[i];
    }
    
    Pt Jump = {{0},{0},1};
    int offset = 0;
    for(int i=0; i<P11_SIZE; i++) {
        int digit = d[i];
        if(digit > 0) Jump = ecadd(Jump, C_WILD[offset + digit]);
        offset += C_P11[i];
    }
    
    Pt W = ecsub(Q_block, Jump);
    
    if (!W.inf) {
        uint64_t x64 = ((uint64_t)W.x.x[1] << 32) | W.x.x[0];
        uint32_t tame_id;
        if (ht_lookup(ht, x64, &tame_id)) {
            if (atomicCAS(&d_success, 0, 1) == 0) {
                d_found_tame = tame_id;
                d_found_wild = global_tid;
            }
        }
    }
}

int main(int argc, char** argv) {
    uint32_t block_id = 0;
    uint64_t start_batch = 0;
    
    FILE* fp = fopen("checkpoint_135.txt", "r");
    if (fp != NULL) {
        if (fscanf(fp, "%u %llu", &block_id, &start_batch) == 2) {
            printf(" [+] Checkpoint detectado! Retomando Bloco %u a partir do Lote %llu...\n", block_id, start_batch);
        }
        fclose(fp);
    } else if (argc > 1) {
        block_id = atoi(argv[1]);
    }

    printf("================================================================\n");
    printf(" V43 PUZZLE 135 DISTRIBUTED - Spoke-Bit Tensor Blocks\n");
    printf(" Target: 2^134 <= K < 2^135 | Block Size: 2^63\n");
    printf(" Processando Bloco ID: %u\n", block_id);
    printf("================================================================\n");

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    // Puzzle 135 Target
    Pt Q;
    Q.x = {{0xd08d1e16, 0x230fb9b6, 0x5e3e0aa3, 0xb9b4f313, 0x0f712f09, 0xef6712ce, 0xc823a396, 0x145d2611}};
    Q.y = {{0x80dc5330, 0x8a6a109c, 0x7001b20c, 0x2c0f9cbc, 0x58bd12ce, 0x0142b665, 0xa1bdd6f7, 0x667a05e9}};
    Q.inf=0;

    int p8[P8_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19};
    uint64_t P8 = 1;
    for(int i=0; i<P8_SIZE; i++) P8 *= p8[i]; // 9,699,690
    
    int p11[P11_SIZE] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31};
    uint64_t P11 = 1;
    for(int i=0; i<P11_SIZE; i++) P11 *= p11[i]; // 2.00 x 10^11
    
    // Calcular Start(K) = 2^134 + BlockID * 2^63
    u256 start_k = {{0}};
    start_k.x[4] = (1U << 6); // 2^134
    
    uint64_t offset_63 = (uint64_t)block_id << 31; 
    u256 offset_k = {{0}};
    offset_k.x[1] = (uint32_t)offset_63;
    offset_k.x[2] = (uint32_t)(offset_63 >> 32);
    
    u256 final_k = add256(start_k, offset_k, NULL);
    
    printf(" [*] Start(K) para o Bloco %u: \n", block_id);
    printf("     %08x%08x%08x%08x%08x%08x%08x%08x\n", 
           final_k.x[7], final_k.x[6], final_k.x[5], final_k.x[4],
           final_k.x[3], final_k.x[2], final_k.x[1], final_k.x[0]);
           
    Pt Q_start = ecmul256(G, final_k);
    Pt Q_block = ecsub(Q, Q_start);
    
    printf(" [*] Q_block calculado. Reduzindo busca para dominio do bloco.\n");
    
    // Tame Precomputation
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
    CHECK_CUDA(cudaMemcpyToSymbol(C_TAME, h_tame, 77 * sizeof(Pt)));
    
    // Wild Precomputation
    Pt h_wild[160];
    offset = 0;
    uint64_t cw2 = 1;
    for(int i=0; i<P11_SIZE; i++) {
        for(int d=0; d<p11[i]; d++) {
            uint64_t scalar = d * cw2;
            if (scalar == 0) { Pt inf_pt={{0},{0},1}; h_wild[offset + d] = inf_pt; }
            else {
                u256 k = {{ (uint32_t)P8, 0, 0, 0, 0, 0, 0, 0 }};
                u256 s = {{ (uint32_t)scalar, (uint32_t)(scalar>>32), 0, 0, 0, 0, 0, 0 }};
                u256 real_scalar = mmul(k, s);
                h_wild[offset + d] = ecmul256(G, real_scalar);
            }
        }
        offset += p11[i];
        cw2 *= p11[i];
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_WILD, h_wild, 160 * sizeof(Pt)));
    
    HTNode* d_ht;
    size_t ht_bytes = HT_CAPACITY * sizeof(HTNode); 
    CHECK_CUDA(cudaMalloc(&d_ht, ht_bytes));
    CHECK_CUDA(cudaMemset(d_ht, 0, ht_bytes));
    
    int BLK = 256;
    int GRID_TAME = (P8 + BLK - 1) / BLK;
    kern_build_tame<<<GRID_TAME, BLK>>>(d_ht, P8);
    CHECK_CUDA(cudaDeviceSynchronize());
    
    // 2^63 Giant steps total in this block
    uint64_t giant_per_block = 9223372036854775808ULL / P8; // 950,893,485,757
    uint32_t BATCH_SIZE = 16777216; 
    uint64_t total_batches = giant_per_block / BATCH_SIZE + 1;
    
    printf(" [*] Lancando GPU Work Unit: %llu Batches...\n", total_batches);
    
    for(uint64_t b = start_batch; b < total_batches; b++) {
        uint64_t offset_val = b * BATCH_SIZE;
        printf("     [Batch %llu/%llu] Offset: %llu\r", b, total_batches, offset_val);
        fflush(stdout);
        
        kern_search_wild<<<((BATCH_SIZE + BLK - 1) / BLK), BLK>>>(d_ht, offset_val, BATCH_SIZE, Q_block);
        CHECK_CUDA(cudaDeviceSynchronize());
        
        int success = 0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&success, d_success, sizeof(int)));
        if (success) {
            uint64_t found_t = 0;
            uint64_t found_w = 0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&found_t, d_found_tame, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&found_w, d_found_wild, sizeof(uint64_t)));
            
            printf("\n\n [!!!] CHAVE ENCONTRADA NO BLOCO %u [!!!]\n", block_id);
            printf("       Offset Interno = %llu + (%llu * %llu)\n", found_t, found_w, P8);
            
            FILE* fw = fopen("VITORIA_PUZZLE_135.txt", "w");
            fprintf(fw, "CHAVE ENCONTRADA NO BLOCO %u\n", block_id);
            fprintf(fw, "Offset = %llu + (%llu * %llu)\n", found_t, found_w, P8);
            fclose(fw);
            
            return 0;
        }
        
        // Salvar checkpoint a cada 400 lotes (aprox. 1 minuto)
        if (b % 400 == 0) {
            FILE* fw = fopen("checkpoint_135.txt", "w");
            if (fw) {
                fprintf(fw, "%u %llu\n", block_id, b);
                fclose(fw);
            }
        }
    }
    
    // Ao terminar o bloco, avança para o próximo bloco do zero
    FILE* fw = fopen("checkpoint_135.txt", "w");
    if (fw) {
        fprintf(fw, "%u 0\n", block_id + 1);
        fclose(fw);
    }
    
    printf("\n\n [*] Execucao do Bloco %u concluida 100%%. Avance para o proximo.\n", block_id);
    cudaFree(d_ht);
    return 0;
}
