/*
 * v31_bsgs_cuda.cu - VRAM-Optimized Deterministic BSGS (Bitcoin Puzzle 66)
 *
 * M = 2^28 (268.4 Milhoes de Baby Steps) -> 4.29 GB VRAM
 * Giant Steps = 2^37 (137.4 Biliões de saltos)
 * Tempo Previsto Max: ~11.5 Minutos (100% Determinístico)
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

/* ---------- 256-bit Modular Arithmetic ---------- */
__device__ __host__ int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
__device__ __host__ u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
__device__ __host__ u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}
__device__ __host__ u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p_c)>=0){uint32_t b2;r=sub256(r,p_c,&b2);}return r;
}
__device__ __host__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p_c,&c);}return r;
}
__device__ __host__ u256 mmul(u256 a,u256 b){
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
    u256 p_c={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p_c)>=0){
        uint32_t bo;
        r=sub256(r,p_c,&bo);
    }
    return r;
}
__device__ __host__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__device__ __host__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

/* ---------- EC Point Operations ---------- */
struct Pt{u256 x,y;int inf;};

__device__ __host__ Pt ecadd(Pt A,Pt B){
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
__device__ __host__ Pt ecneg(Pt P){
    if(P.inf)return P;
    u256 z={0}; Pt R = P; R.y = msub(z, P.y); return R;
}
__device__ __host__ Pt ecmul(Pt P,uint64_t klo,uint64_t khi){
    Pt R={{0},{0},1};Pt Q=P;uint64_t k[2]={klo,khi};
    for(int w=0;w<2;w++){uint64_t t=k[w];
    for(int i=0;i<64;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}return R;
}

/* ---------- BSGS Config ---------- */
#define M_BABY 268435456ULL       // 2^28
#define HASH_SZ 536870912ULL      // 2^29 (4.29 GB of 8-byte entries)
#define BATCH_K 8                 // Giant Step Batch Inversion
#define NUM_SEQ 1048576ULL        // Number of parallel Giant Step sequences

__device__ int g_found=0;
__device__ uint32_t g_ans_i=0;
__device__ uint64_t g_ans_j=0;

/* ---------- Baby Steps Kernel ---------- */
/* Uses only 1024 threads to avoid register spilling in ecmul.
   D (stride) pre-computed on host. */
__global__ void kern_baby_steps(Pt G, Pt D, uint64_t* ht, uint64_t N_threads, int steps_per_thread) {
    uint64_t tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid >= N_threads) return;

    Pt B = ecmul(G, tid + 1, 0);       // B = (tid+1) * G

    for (int k = 0; k < steps_per_thread; k++) {
        uint32_t i = (uint32_t)(tid + 1 + (uint64_t)k * N_threads);
        uint64_t X_full = ((uint64_t)B.x.x[1] << 32) | B.x.x[0];
        
        uint32_t h = X_full & (HASH_SZ - 1);
        uint64_t high_35 = X_full >> 29;
        
        uint64_t entry = (high_35 << 29) | (uint64_t)i;
        
        while (true) {
            unsigned long long int old = atomicCAS((unsigned long long int*)&ht[h], 0xFFFFFFFFFFFFFFFFULL, (unsigned long long int)entry);
            if (old == 0xFFFFFFFFFFFFFFFFULL) break;
            h = (h + 1) & (HASH_SZ - 1);
        }
        
        B = ecadd(B, D);
    }
}

/* ---------- Giant Steps Init Kernel ---------- */
/* Pre-computed starting points uploaded from host. No kernel needed. */

/* ---------- Giant Steps Search Kernel ---------- */
/* NO ecmul inside — only ecadd + hash lookup. Verification done on host. */
__global__ void kern_giant_steps(Pt* P_seq, Pt D_giant, uint64_t* ht, uint64_t base_j) {
    int gid = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid >= NUM_SEQ) return;

    Pt P = P_seq[gid];

    /* Advance: P = P + D_giant (simple ecadd, no ecmul!) */
    if(cmp256(&P.x, &D_giant.x) != 0) {
        u256 nm = msub(D_giant.y, P.y);
        u256 dn = msub(D_giant.x, P.x);
        dn = minv(dn);
        u256 lm = mmul(nm, dn);
        u256 l2 = mmul(lm, lm);
        u256 rx = msub(l2, P.x); rx = msub(rx, D_giant.x);
        u256 ry = mmul(lm, msub(P.x, rx)); ry = msub(ry, P.y);
        P.x = rx; P.y = ry;
    } else {
        P = ecadd(P, D_giant);
    }

    /* Check Hash Table (no ecmul verification — just report candidate) */
    uint64_t X_full = ((uint64_t)P.x.x[1] << 32) | P.x.x[0];
    uint32_t h = X_full & (HASH_SZ - 1);
    uint64_t high_35 = X_full >> 29;

    for(int probe = 0; probe < 64; probe++) {
        uint64_t val = ht[h];
        if (val == 0xFFFFFFFFFFFFFFFFULL) break;
        if ((val >> 29) == high_35) {
            uint32_t i = (uint32_t)(val & 0x1FFFFFFF);
            if (atomicCAS(&g_found, 0, 1) == 0) {
                g_ans_i = i;
                g_ans_j = base_j + gid + NUM_SEQ; // FIX: P was advanced by D_giant BEFORE checking!
            }
        }
        h = (h + 1) & (HASH_SZ - 1);
    }

    P_seq[gid] = P;
}

int main(){
    printf("================================================================\n");
    printf("  V31 BSGS DETERMINISTICO - Bitcoin Puzzle #66\n");
    printf("  Time-Memory Trade-off: 4.29 GB VRAM | 137.4 Bilioes de Passos\n");
    printf("================================================================\n");fflush(stdout);

    cudaDeviceProp prop;CHECK_CUDA(cudaGetDeviceProperties(&prop,0));
    printf("  GPU: %s | VRAM: %zu MB\n\n", prop.name,prop.totalGlobalMem/(1024*1024));fflush(stdout);

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    Pt Q_pub; // Puzzle 66
    Q_pub.x={{0xdd74cbdd,0x7a6b7282,0x38feed5b,0x5befe229,0x58617dc4,0xf5a4a030,0x4e9f92d2,0x4ee2be2d}};
    Q_pub.y={{0xe2eb2238,0xf4cf8e72,0x259b9bab,0x2a3d1902,0x59c29747,0x418e5164,0x62f21c90,0x7b4c61e9}};
    Q_pub.inf=0;

    /* Q_target = Q_pub - 2^65 * G */
    printf("  [0] Computing Q_target = Q_pub - 2^65 * G...\n");
    Pt G_265 = ecmul(G, 0, 2); // 2^65
    Pt Q_target = ecadd(Q_pub, ecneg(G_265));

    printf("  [1] Allocating 4.29 GB Hash Table for Baby Steps...\n");
    uint64_t* d_ht;
    CHECK_CUDA(cudaMalloc(&d_ht, HASH_SZ * sizeof(uint64_t)));
    CHECK_CUDA(cudaMemset(d_ht, 0xFF, HASH_SZ * sizeof(uint64_t))); // 0xFF... is EMPTY

    /* Baby Steps — 1024 threads to avoid register spilling */
    uint64_t N_THREADS_BABY = 1024ULL;
    int STEPS_PER_THREAD = (int)(M_BABY / N_THREADS_BABY); // 262144
    
    time_t t0 = time(NULL);
    printf("  [2] Pre-computing stride D = %llu * G on host...\n", N_THREADS_BABY);
    Pt D_stride = ecmul(G, N_THREADS_BABY, 0);
    printf("  [2] Generating %llu Milhoes de Baby Steps (1024 threads x %d steps)...\n", M_BABY/1000000, STEPS_PER_THREAD);fflush(stdout);
    kern_baby_steps<<<4, 256>>>(G, D_stride, d_ht, N_THREADS_BABY, STEPS_PER_THREAD);
    CHECK_CUDA(cudaDeviceSynchronize());
    printf("      (Baby Steps OK! Tempo: %ld s)\n", (long)(time(NULL)-t0));

    /* Giant Steps Setup — ALL pre-computed on host */
    printf("  [3] Setup Giant Steps (host pre-computation)...\n");fflush(stdout);
    Pt* d_P_seq;
    CHECK_CUDA(cudaMalloc(&d_P_seq, NUM_SEQ * sizeof(Pt)));
    Pt M_G = ecmul(G, M_BABY, 0); // M*G on host

    /* Pre-compute all NUM_SEQ starting points on host using ecadd chain */
    printf("      Computing %llu starting points...\n", NUM_SEQ);fflush(stdout);
    Pt* h_P_seq = (Pt*)malloc(NUM_SEQ * sizeof(Pt));
    h_P_seq[0] = Q_target; // Q_target - 0*M*G
    Pt neg_MG = ecneg(M_G);
    for(uint64_t s = 1; s < NUM_SEQ; s++) {
        h_P_seq[s] = ecadd(h_P_seq[s-1], neg_MG);
        if(s % 100000 == 0) { printf("      %llu/%llu\n", s, NUM_SEQ); fflush(stdout); }
    }
    CHECK_CUDA(cudaMemcpy(d_P_seq, h_P_seq, NUM_SEQ * sizeof(Pt), cudaMemcpyHostToDevice));
    free(h_P_seq);
    printf("      Starting points uploaded to GPU.\n");

    Pt D_giant = ecmul(M_G, NUM_SEQ, 0);
    D_giant = ecneg(D_giant);

    uint64_t J_TOTAL = (1ULL << 37);
    uint64_t iters = J_TOTAL / NUM_SEQ;
    
    printf("  [4] SEARCHING: %.1f Bilioes de Giant Steps (Determinista)...\n", (double)J_TOTAL/1e9);fflush(stdout);
    time_t tg0 = time(NULL);
    for(uint64_t n = 0; n < iters; n++) {
        uint64_t base_j = n * NUM_SEQ;
        kern_giant_steps<<<NUM_SEQ/256, 256>>>(d_P_seq, D_giant, d_ht, base_j);
        CHECK_CUDA(cudaDeviceSynchronize());

        int found = 0;
        cudaMemcpyFromSymbol(&found, g_found, sizeof(int));
        if(found) {
            uint32_t ans_i = 0; uint64_t ans_j = 0;
            cudaMemcpyFromSymbol(&ans_i, g_ans_i, sizeof(uint32_t));
            cudaMemcpyFromSymbol(&ans_j, g_ans_j, sizeof(uint64_t));

            /* HOST-SIDE VERIFICATION using correct CPU ecmul */
            uint64_t k_candidate = (uint64_t)ans_i + ans_j * M_BABY;
            uint64_t key_lo = k_candidate;
            uint64_t key_hi = 2ULL;
            Pt verify = ecmul(G, key_lo, key_hi);
            if(cmp256(&verify.x, &Q_pub.x)==0 && cmp256(&verify.y, &Q_pub.y)==0) {
                printf("\n  ==============================================================\n");
                printf("  CHAVE PRIVADA ENCONTRADA (PUZZLE 66)!\n");
                printf("  Baby Step i = %u | Giant Step j = %llu\n", ans_i, ans_j);
                printf("  PRIVATE KEY: 0x%llx%016llx\n", key_hi, key_lo);
                printf("  Tempo de Busca: %ld segundos\n", (long)(time(NULL)-tg0));
                printf("  ==============================================================\n\n");
                fflush(stdout); break;
            } else {
                printf("      False positive: i=%u j=%llu (continuing...)\n", ans_i, ans_j);
                fflush(stdout);
                int zero = 0;
                cudaMemcpyToSymbol(g_found, &zero, sizeof(int));
            }
        }

        if (n > 0 && n % 1000 == 0) {
            double el = difftime(time(NULL), tg0);
            double steps_done = (double)n * NUM_SEQ;
            printf("      Progresso: %.1f%% | %.1fB passos | %.1fM passos/s | ETA: %.1fm\n", 
                   (steps_done / (double)J_TOTAL) * 100.0, steps_done/1e9, (steps_done/el)/1e6, (J_TOTAL - steps_done)/(steps_done/el)/60.0);
            fflush(stdout);
        }
    }

    cudaFree(d_ht); cudaFree(d_P_seq);
    return 0;
}
