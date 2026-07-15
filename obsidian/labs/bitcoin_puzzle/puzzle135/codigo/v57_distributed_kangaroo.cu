/*
 * v57_distributed_kangaroo.cu — PUZZLE 135: Kangaroo Distribuido
 * 
 * Arquitetura:
 * - Cada instância roda independente em 1 GPU
 * - DPs são exportados periodicamente para arquivo binário compartilhado
 * - Instâncias importam DPs de outras instâncias
 * - Colisão tame×wild entre qualquer par de instâncias resolve k
 *
 * Uso:
 *   v57_distributed.exe <instance_id> [dp_dir]
 *   Instância 0,1,2... cada uma com seed diferente
 *   dp_dir = pasta compartilhada para DPs (default: ./dp_pool/)
 *
 * nvcc -O3 -arch=sm_86 v57_distributed_kangaroo.cu -o v57_distributed.exe
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <direct.h>   /* _mkdir on Windows */

#define CHECK_CUDA(call) do { \
    cudaError_t e = call; \
    if (e != cudaSuccess) { \
        printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
        fflush(stdout); exit(1); \
    } \
} while(0)

/* ================================================================
 * SECP256K1 ARITHMETIC (proven correct from V56)
 * ================================================================ */
struct u256 { uint32_t x[8]; };
struct Pt { u256 x, y; int inf; };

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
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p)>=0){uint32_t b2;r=sub256(r,p,&b2);}return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p,&c);}return r;
}
__host__ __device__ u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;
        for(int j=0;j<8;j++){uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}
        m[i+8]=(uint32_t)c;}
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
__host__ __device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__host__ __device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}
__host__ __device__ Pt ecadd(Pt A,Pt B){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        if(cmp256(&A.y,&B.y)==0){
            u256 z={0};if(cmp256(&A.y,&z)==0){Pt i={z,z,1};return i;}
            u256 n=mmul(A.x,A.x);u256 th={{3}};n=mmul(n,th);
            u256 tw={{2}};u256 d=mmul(A.y,tw);d=minv(d);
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
    for(int w=0;w<8;w++){uint32_t t=k.x[w];
        for(int i=0;i<32;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}
    return R;
}
__host__ __device__ Pt ecmul64(Pt P, uint64_t k){
    Pt R={{0},{0},1}; Pt Q=P;
    while(k>0){if(k&1)R=ecadd(R,Q);Q=ecadd(Q,Q);k>>=1;}
    return R;
}

/* ================================================================
 * DISTRIBUTED DP RECORD — Binary format for inter-instance sharing
 * ================================================================ */
#pragma pack(push,1)
struct DPRecord {
    uint64_t xlo;       /* Low 64 bits of X — collision key */
    uint32_t xhi;       /* Next 32 bits for false positive reduction */
    uint8_t  type;      /* 1=tame, 2=wild */
    uint8_t  inst_id;   /* Instance that generated this */
    uint16_t reserved;
    uint64_t slo;       /* Starting offset scalar */
    uint64_t dist;      /* Total distance walked */
};
#pragma pack(pop)
/* sizeof(DPRecord) = 32 bytes */

/* ================================================================
 * GPU CONFIG — Puzzle 135
 * ================================================================ */
#define NJ 64
#define DP_BITS 18
#define DP_MASK ((1u << DP_BITS) - 1)  /* 1 in 262144 */
#define HASH_SZ 8388617u    /* prime ~8M */
#define BATCH_K 8
#define EXPORT_INTERVAL 100 /* epochs between DP exports */
#define IMPORT_INTERVAL 200 /* epochs between DP imports */

struct DPE {
    uint32_t state;
    uint64_t xlo;
    uint32_t xhi;
    uint32_t type;
    uint64_t slo;
    uint64_t dist;
};

__constant__ Pt C_JUMP[NJ];
__constant__ uint64_t C_DIST[NJ];

__device__ int g_found = 0;
__device__ uint64_t g_tslo, g_td, g_wslo, g_wd;
__device__ unsigned long long g_dp_count = 0;

/* Export buffer: DPs that need to be written to disk */
#define EXPORT_BUF_SZ 65536
__device__ DPRecord g_export_buf[EXPORT_BUF_SZ];
__device__ unsigned int g_export_idx = 0;

__device__ int dp_insert(uint64_t xlo, uint32_t xhi, int type,
                         uint64_t slo, uint64_t dist, DPE* ht, uint8_t inst_id) {
    uint32_t h = (uint32_t)(xlo % HASH_SZ);
    for (int pr = 0; pr < 64; pr++) {
        int old = atomicCAS((int*)&ht[h].state, 0, 2);
        if (old == 0) {
            ht[h].xlo = xlo; ht[h].xhi = xhi; ht[h].type = type;
            ht[h].slo = slo; ht[h].dist = dist;
            __threadfence(); ht[h].state = 1;
            atomicAdd(&g_dp_count, 1ULL);
            /* Add to export buffer */
            unsigned int idx = atomicAdd(&g_export_idx, 1u);
            if (idx < EXPORT_BUF_SZ) {
                g_export_buf[idx].xlo = xlo;
                g_export_buf[idx].xhi = xhi;
                g_export_buf[idx].type = (uint8_t)type;
                g_export_buf[idx].inst_id = inst_id;
                g_export_buf[idx].slo = slo;
                g_export_buf[idx].dist = dist;
            }
            return 0;
        }
        if (old == 1) {
            if (ht[h].xlo == xlo && ht[h].xhi == xhi) {
                if (ht[h].type != (uint32_t)type) {
                    if (atomicCAS(&g_found, 0, 1) == 0) {
                        if (type == 1) {
                            g_tslo = slo; g_td = dist;
                            g_wslo = ht[h].slo; g_wd = ht[h].dist;
                        } else {
                            g_wslo = slo; g_wd = dist;
                            g_tslo = ht[h].slo; g_td = ht[h].dist;
                        }
                    }
                    return 1;
                }
                return 0;
            }
        }
        h = (h + 1) % HASH_SZ;
    }
    return 0;
}

__global__ void kern_init(Pt* pos, uint64_t* slo, uint64_t* dist, int* typ,
                          uint32_t N, Pt G, Pt Q, Pt START_PT,
                          uint32_t inst_id) {
    uint32_t gid = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid >= N) return;
    int type = (gid % 2 == 0) ? 1 : 2;
    /* Unique seed per instance + thread */
    uint64_t seed = 0xA5A5A5A5A5A5A5A5ULL
                  + (uint64_t)gid * 0x9E3779B97F4A7C15ULL
                  + (uint64_t)inst_id * 0x6C62272E07BB0142ULL;
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    uint64_t rlo = seed % 400000000000ULL;
    Pt RLO_G = ecmul64(G, rlo);
    if (type == 1) {
        pos[gid] = ecadd(START_PT, RLO_G);
    } else {
        pos[gid] = ecadd(Q, RLO_G);
    }
    slo[gid] = rlo; dist[gid] = 0; typ[gid] = type;
}

__global__ void kern_walk(Pt* pos, uint64_t* slo, uint64_t* dist, int* typ,
                          DPE* ht, uint32_t N, int steps, uint8_t inst_id) {
    __shared__ Pt sJP[NJ]; __shared__ uint64_t sJD[NJ];
    if(threadIdx.x < NJ) { sJP[threadIdx.x] = C_JUMP[threadIdx.x]; sJD[threadIdx.x] = C_DIST[threadIdx.x]; }
    __syncthreads();

    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid * BATCH_K >= N) return;

    Pt P[BATCH_K]; uint64_t d[BATCH_K], sl[BATCH_K];
    int tp[BATCH_K], valid[BATCH_K], J[BATCH_K];

    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<(int)N){P[k]=pos[gid];d[k]=dist[gid];sl[k]=slo[gid];tp[k]=typ[gid];valid[k]=1;}
        else{valid[k]=0;}
    }

    u256 dn[BATCH_K], nm[BATCH_K], cum[BATCH_K];

    for(int s=0;s<steps;s++){
        if(g_found) break;
        int nv=0;
        for(int k=0;k<BATCH_K;k++){
            if(!valid[k]) continue;
            J[k]=P[k].x.x[0]%NJ;
            nm[k]=msub(sJP[J[k]].y, P[k].y);
            dn[k]=msub(sJP[J[k]].x, P[k].x);
            if(nv==0){cum[k]=dn[k];}
            else{int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}cum[k]=mmul(cum[pk],dn[k]);}
            nv++;
        }
        if(nv>0){
            int lk=-1;for(int i=BATCH_K-1;i>=0;i--){if(valid[i]){lk=i;break;}}
            u256 ic=minv(cum[lk]);
            for(int k=BATCH_K-1;k>=0;k--){
                if(!valid[k]) continue;
                u256 id;
                int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}
                if(pk>=0){id=mmul(ic,cum[pk]);ic=mmul(ic,dn[k]);}else{id=ic;}
                u256 lm=mmul(nm[k],id);u256 l2=mmul(lm,lm);
                u256 rx=msub(l2,P[k].x);rx=msub(rx,sJP[J[k]].x);
                u256 ry=mmul(lm,msub(P[k].x,rx));ry=msub(ry,P[k].y);
                P[k].x=rx; P[k].y=ry;
                d[k]+=sJD[J[k]];
                if((P[k].x.x[0] & DP_MASK)==0){
                    uint64_t x64=((uint64_t)P[k].x.x[1]<<32)|P[k].x.x[0];
                    uint32_t xhi=P[k].x.x[2];
                    dp_insert(x64, xhi, tp[k], sl[k], d[k], ht, inst_id);
                }
            }
        }
    }
    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<(int)N){pos[gid]=P[k];dist[gid]=d[k];slo[gid]=sl[k];}
    }
}

/* ================================================================
 * HOST: DP EXPORT / IMPORT
 * ================================================================ */

void export_dps(const char* dp_dir, int inst_id, DPRecord* buf, unsigned int count) {
    if (count == 0) return;
    char fname[512];
    sprintf(fname, "%s/dps_inst%d.bin", dp_dir, inst_id);
    FILE* f = fopen(fname, "ab");
    if (!f) { printf("[!] Cannot open %s for writing\n", fname); return; }
    fwrite(buf, sizeof(DPRecord), count, f);
    fclose(f);
}

int import_foreign_dps(const char* dp_dir, int my_inst, DPE* h_ht) {
    int collisions = 0;
    /* Scan for other instance DP files */
    for (int other = 0; other < 256; other++) {
        if (other == my_inst) continue;
        char fname[512];
        sprintf(fname, "%s/dps_inst%d.bin", dp_dir, other);
        FILE* f = fopen(fname, "rb");
        if (!f) continue;

        DPRecord rec;
        while (fread(&rec, sizeof(DPRecord), 1, f) == 1) {
            uint32_t h = (uint32_t)(rec.xlo % HASH_SZ);
            for (int pr = 0; pr < 64; pr++) {
                if (h_ht[h].state == 0) {
                    h_ht[h].state = 1;
                    h_ht[h].xlo = rec.xlo;
                    h_ht[h].xhi = rec.xhi;
                    h_ht[h].type = rec.type;
                    h_ht[h].slo = rec.slo;
                    h_ht[h].dist = rec.dist;
                    break;
                }
                if (h_ht[h].xlo == rec.xlo && h_ht[h].xhi == rec.xhi) {
                    if (h_ht[h].type != rec.type) {
                        printf("\n  [!!!] CROSS-INSTANCE COLLISION! inst%d <-> inst%d\n",
                               my_inst, other);
                        printf("       xlo=0x%llX type_a=%u type_b=%u\n",
                               rec.xlo, h_ht[h].type, rec.type);
                        if (rec.type == 1) {
                            printf("       Tame: slo=%llu dist=%llu\n", rec.slo, rec.dist);
                            printf("       Wild: slo=%llu dist=%llu\n", h_ht[h].slo, h_ht[h].dist);
                        } else {
                            printf("       Tame: slo=%llu dist=%llu\n", h_ht[h].slo, h_ht[h].dist);
                            printf("       Wild: slo=%llu dist=%llu\n", rec.slo, rec.dist);
                        }
                        collisions++;
                    }
                    break;
                }
                h = (h + 1) % HASH_SZ;
            }
        }
        fclose(f);
    }
    return collisions;
}

/* ================================================================
 * MAIN
 * ================================================================ */
int main(int argc, char** argv) {
    int inst_id = 0;
    const char* dp_dir = "dp_pool";

    if (argc > 1) inst_id = atoi(argv[1]);
    if (argc > 2) dp_dir = argv[2];

    _mkdir(dp_dir);

    printf("================================================================\n");
    printf(" V57 DISTRIBUTED KANGAROO — Puzzle 135\n");
    printf(" Instance: %d | DP dir: %s\n", inst_id, dp_dir);
    printf(" BATCH_K=%d | DP_BITS=%d | HASH_SZ=%u\n", BATCH_K, DP_BITS, HASH_SZ);
    printf("================================================================\n");
    fflush(stdout);

    /* CORRECT secp256k1 G */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    /* Verify G on curve */
    u256 y2=mmul(G.y,G.y);u256 x3=mmul(mmul(G.x,G.x),G.x);
    u256 seven={{7}};u256 rhs=madd(x3,seven);
    printf(" [*] G on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");

    /* Puzzle 135 public key (decompressed from 02145d2611c823a396ef6712ce0f712f09b9b4f3135e3e0aa3230fb9b6d08d1e16) */
    Pt Q;
    Q.x={{0xD08D1E16,0x230FB9B6,0x5E3E0AA3,0xB9B4F313,0x0F712F09,0xEF6712CE,0xC823A396,0x145D2611}};
    Q.y={{0x80DC5330,0x8A6A109C,0x7001B20C,0x2C0F9CBC,0x58BD12CE,0x0142B665,0xA1BDD6F7,0x667A05E9}};
    Q.inf=0;

    y2=mmul(Q.y,Q.y);x3=mmul(mmul(Q.x,Q.x),Q.x);rhs=madd(x3,seven);
    printf(" [*] Q on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");
    printf(" [*] Q.x = %08X%08X...\n", Q.x.x[7], Q.x.x[6]);

    /* start_k = 2^134 */
    u256 start_k = {{0}};
    start_k.x[4] = 0x40; /* 2^134 = 0x40 << 128 */
    printf(" [*] Computing 2^134 * G...\n"); fflush(stdout);
    Pt START_PT = ecmul256(G, start_k);
    printf("     START.x = %08X%08X...\n", START_PT.x.x[7], START_PT.x.x[6]);

    /* Jump distances: avg ~2^67 for sqrt(2^134) */
    Pt h_jump[NJ]; uint64_t h_dist[NJ];
    uint64_t s = 0xDEADBEEFCAFE1337ULL + inst_id * 0x123456789ABCDEFULL;
    printf(" [*] Generating %d jump points...\n", NJ);
    for(int i=0;i<NJ;i++){
        s = s*6364136223846793005ULL + 1442695040888963407ULL;
        /* Mean distance ~2^67 / NJ, but we use uint64_t max for spread */
        h_dist[i] = (s % 0x3FFFFFFFFFFFFFFFULL) + 1;
        h_jump[i] = ecmul64(G, h_dist[i]);
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_JUMP, h_jump, NJ*sizeof(Pt)));
    CHECK_CUDA(cudaMemcpyToSymbol(C_DIST, h_dist, NJ*sizeof(uint64_t)));

    uint32_t NK = 524288; /* 512K kangaroos */
    Pt*d_pos; uint64_t*d_slo,*d_dist; int*d_typ; DPE*d_ht;
    CHECK_CUDA(cudaMalloc(&d_pos, NK*sizeof(Pt)));
    CHECK_CUDA(cudaMalloc(&d_slo, NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_dist, NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_typ, NK*sizeof(int)));
    CHECK_CUDA(cudaMalloc(&d_ht, (size_t)HASH_SZ*sizeof(DPE)));
    CHECK_CUDA(cudaMemset(d_ht, 0, (size_t)HASH_SZ*sizeof(DPE)));

    /* CPU mirror of hash table for imports */
    DPE* h_ht = (DPE*)calloc(HASH_SZ, sizeof(DPE));

    /* Export buffer on host */
    DPRecord* h_export = (DPRecord*)malloc(EXPORT_BUF_SZ * sizeof(DPRecord));

    printf(" [*] Spawning %u kangaroos (inst %d)...\n", NK, inst_id); fflush(stdout);
    int BLK=256, GRID=(NK+BLK-1)/BLK;
    kern_init<<<GRID,BLK>>>(d_pos,d_slo,d_dist,d_typ,NK,G,Q,START_PT,inst_id);
    CHECK_CUDA(cudaDeviceSynchronize());

    int GRID_W=((NK/BATCH_K)+BLK-1)/BLK;
    int stp=50;
    printf(" [*] Hunting (BATCH_K=%d, steps=%d)...\n\n", BATCH_K, stp); fflush(stdout);

    time_t t0=time(NULL);
    uint64_t total_exported = 0;

    for(int epoch=0;;epoch++){
        kern_walk<<<GRID_W,BLK>>>(d_pos,d_slo,d_dist,d_typ,d_ht,NK,stp,(uint8_t)inst_id);
        CHECK_CUDA(cudaDeviceSynchronize());

        /* Check for local collision */
        int found=0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&found, g_found, sizeof(int)));
        if(found){
            uint64_t tslo,td,wslo,wd;
            CHECK_CUDA(cudaMemcpyFromSymbol(&tslo, g_tslo, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&td, g_td, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wslo, g_wslo, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wd, g_wd, sizeof(uint64_t)));
            time_t t1=time(NULL);

            printf("\n\n [!!!] LOCAL COLLISION (Epoch %d, %.0fs) [!!!]\n", epoch, difftime(t1,t0));
            printf("       Tame: slo=%llu dist=%llu\n", tslo, td);
            printf("       Wild: slo=%llu dist=%llu\n", wslo, wd);

            int64_t offset = (int64_t)(tslo+td) - (int64_t)(wslo+wd);
            printf("       Offset: %lld\n", offset);

            /* Write collision to file */
            char cfile[512];
            sprintf(cfile, "%s/COLLISION_inst%d.txt", dp_dir, inst_id);
            FILE*fw=fopen(cfile,"w");
            if(fw){
                fprintf(fw,"COLLISION inst=%d epoch=%d\n",inst_id,epoch);
                fprintf(fw,"tame_slo=%llu tame_dist=%llu\n",tslo,td);
                fprintf(fw,"wild_slo=%llu wild_dist=%llu\n",wslo,wd);
                fprintf(fw,"offset=%lld\n",offset);
                fclose(fw);
            }
            break;
        }

        /* Periodic DP export */
        if(epoch % EXPORT_INTERVAL == 0 && epoch > 0){
            unsigned int exp_count = 0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&exp_count, g_export_idx, sizeof(unsigned int)));
            if(exp_count > 0){
                if(exp_count > EXPORT_BUF_SZ) exp_count = EXPORT_BUF_SZ;
                DPRecord* d_exp_ptr;
                CHECK_CUDA(cudaGetSymbolAddress((void**)&d_exp_ptr, g_export_buf));
                CHECK_CUDA(cudaMemcpy(h_export, d_exp_ptr, exp_count*sizeof(DPRecord), cudaMemcpyDeviceToHost));
                export_dps(dp_dir, inst_id, h_export, exp_count);
                total_exported += exp_count;

                /* Also update CPU hash table mirror */
                for(unsigned int i=0;i<exp_count;i++){
                    uint32_t h = (uint32_t)(h_export[i].xlo % HASH_SZ);
                    for(int pr=0;pr<64;pr++){
                        if(h_ht[h].state==0){
                            h_ht[h].state=1;h_ht[h].xlo=h_export[i].xlo;
                            h_ht[h].xhi=h_export[i].xhi;h_ht[h].type=h_export[i].type;
                            h_ht[h].slo=h_export[i].slo;h_ht[h].dist=h_export[i].dist;
                            break;
                        }
                        h=(h+1)%HASH_SZ;
                    }
                }

                /* Reset export buffer */
                unsigned int zero=0;
                CHECK_CUDA(cudaMemcpyToSymbol(g_export_idx,&zero,sizeof(unsigned int)));
            }
        }

        /* Periodic DP import from other instances */
        if(epoch % IMPORT_INTERVAL == 0 && epoch > 0){
            int cross = import_foreign_dps(dp_dir, inst_id, h_ht);
            if(cross > 0){
                printf("\n [!!!] CROSS-INSTANCE COLLISION FOUND! See output above.\n");
                break;
            }
        }

        /* Status */
        if(epoch%50==0){
            time_t t1=time(NULL); double el=difftime(t1,t0);
            double jt=(double)(epoch+1)*NK*stp;
            unsigned long long dpc=0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&dpc, g_dp_count, sizeof(unsigned long long)));
            if(el>0) printf("  [inst%d] Ep %d | %.0fs | %.2fB j | %.1fM j/s | DPs: %llu (exp: %llu)\r",
                            inst_id, epoch+1, el, jt/1e9, jt/el/1e6, dpc, total_exported);
            fflush(stdout);
        }
    }

    printf("\n [*] Instance %d finished.\n", inst_id);
    cudaFree(d_pos);cudaFree(d_slo);cudaFree(d_dist);cudaFree(d_typ);cudaFree(d_ht);
    free(h_ht); free(h_export);
    return 0;
}
